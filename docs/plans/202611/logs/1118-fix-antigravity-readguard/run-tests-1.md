
> @cbartens/bkit@6.2.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'

[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1118-fix-antigravity-readguard build-run-tests is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:static-unit-integration 1718-detect-conflicting-phone build-run-tests — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1718-detect-conflicting-phone (pid 91149, since 20:24:31), last run took 37m10s; bkit tests run bkit:gate:changed 1218-mint-own-handoff build-group-gate-7 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1218-mint-own-handoff (pid 57183, since 20:02:16), last run took 1m1s

> @cbartens/bkit@6.2.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.2.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.2.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

Found 0 warnings and 0 errors.
Finished in 445ms on 373 files with 5 rules using 10 threads.

> @cbartens/bkit@6.2.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.2.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/156 files need formatting

> @cbartens/bkit@6.2.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'

[bkit-ci] .vale/styles/write-good absent (fresh checkout or worktree) - restoring

 .agents/rules.md
 33:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 33:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 152 files.
passed: true
skipped: null
files: 152

> @cbartens/bkit@6.2.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> bkit ci slop

[bkit-ci] base 97a350fd6c2b006ba2491395459a1516cfa740dc (97a350fd6c2b006ba2491395459a1516cfa740dc) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 97a350fd6c2b006ba2491395459a1516cfa740dc
base: 97a350fd6c2b006ba2491395459a1516cfa740dc
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.2.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1118-fix-antigravity-readguard
      Coverage enabled with v8

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 58912ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1227ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 501ms
     ✓ a failed commit leaves no row staged in the index 590ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 539ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 309ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 524ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 526ms
   ✓ bkit steps finish (30)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 350ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 330ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 654ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 336ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 361ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 404ms
     ✓ writeStepRow refuses when a recorded path changed 464ms
     ✓ writeStepRow appends its commit sha to the record 411ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1021ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 323ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 316ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 339ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 660ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 452ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 397ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 505ms
     ✓ the tests step's finish passes its own group's and taken-over tests 378ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 323ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 369ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 479ms
     ✓ refuses a later code step that changes a BLOCKED change again 357ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 575ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 576ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 412ms
     ✓ the refusal of a re-change says the logged reason is already recorded 448ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 343ms
     ✓ the same contradicted finish run again adds no second task or row 336ms
     ✓ a mixed refusal names both tests and words the problem for each kind 329ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 379ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 402ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 312ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 422ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 370ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 523ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4886ms
     ✓ the gaps-remediate and holistic steps build the output too 901ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 584ms
     ✓ an empty bkit:generate script counts as undeclared 564ms
     ✓ a step that is not a code step never runs bkit:generate 551ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 518ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 533ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 542ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1400ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 502ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 766ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 380ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1286ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 576ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 593ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 943ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1343ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 493ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 560ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 396ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 567ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 386ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 467ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 420ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1055ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 59466ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 867ms
   ✓ preserves the requested event for selected-workflow verification 697ms
   ✓ requires selected other-workflow success at the exact pushed head 1129ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1131ms
     ✓ saves the failed job count without the capstone job 455ms
     ✓ a CI selection keeps the failed job names, capstone left out 700ms
     ✓ counts the capstone job when it is the only failed job 390ms
     ✓ saves no failed job count when no job failed 369ms
     ✓ filters branch and PR discovery by configured workflow and exact head 821ms
     ✓ freezes explicit workflow run attempt and all failed job pages 412ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 740ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1175ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 574ms
     ✓ rejects a workflow result count smaller than its returned records 304ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 710ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 870ms
     ✓ checks the named repository base and fails closed on missing evidence 462ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 414ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 453ms
     ✓ rejects MCP capstone jobs belonging to another run 608ms
     ✓ --fetch refreshes origin/<branch> before gating 324ms
     ✓ --validated carry-forward (17) (6)
       ✓ the validated sha's own CI still has to be green (failed -> 12) 308ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 416ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 857ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1085ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 336ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 696ms
     ✓ a failed re-trigger push names the cause in the log 826ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 853ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 993ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 565ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 553ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 615ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 372ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 767ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 865ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 326ms
     ✓ CLI: verdict JSON, body scan, exit codes 663ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 469ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 767ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 855ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 903ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 966ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 407ms
     ✓ re-trigger on dev only uses the record of its own FID 449ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 502ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 573ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1116ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 714ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 310ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 302ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 645ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 559ms
     ✓ debug: a failure test run is a failed run 534ms
     ✓ debug: a timed_out test run is a failed run 534ms
     ✓ debug: a startup_failure test run is a failed run 884ms
     ✓ debug: a test run still in progress or cancelled is not returned 485ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 597ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 756ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1165ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 358ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 392ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 391ms
     ✓ --file and --step go together 380ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1816ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 432ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 469ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 463ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 557ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 530ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 575ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 563ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 571ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 614ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (111 tests) 48268ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 28452ms
     ✓ every prompt, workflow and utility agent has the three header blocks 565ms
     ✓ sync has nothing left to rewrite 16587ms
     ✓ every clause reaches the cut-off of one surface it applies to 1945ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 68711ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1223ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 363ms
     ✓ the adopted linked worktree holds the log directory 426ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 399ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1829ms
     ✓ says so when the adopted worktree has no hooks directory 860ms
     ✓ does not report a ~ hooks directory that exists 673ms
     ✓ names no package install for a missing hooks directory outside the checkout 624ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 654ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 911ms
     ✓ may debug in place on dev 385ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 776ms
     ✓ debug in place on dev from a linked worktree records its own checkout 913ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 739ms
     ✓ a new run of the same FID rewrites startSha 1147ms
     ✓ a resume of the same FID reuses the record 1150ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1347ms
       ✓ drops a commit id that is not on the branch 1415ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2408ms
       ✓ writes an empty commit list when the run has no run-commits row 1524ms
       ✓ ignores a row from before the open run started 1564ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1713ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1830ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1560ms
       ✓ ignores the row on origin/dev when the run there is closed 1804ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2081ms
         ✓ wins over the row on origin/dev, which is then not needed 1755ms
         ✓ wins over the row in the checkout's own log while the run is open 1550ms
         ✓ still drops a commit id that is not on the branch 1533ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1462ms
         ✓ is ignored when it was parked for another workflow 1557ms
         ✓ is removed once the record is rebuilt 1494ms
         ✓ is removed when the live record already stands for the open run 1288ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 694ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 653ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1078ms
     ✓ a stale record without a lock is replaced 910ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 805ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2712ms
     ✓ names inherited commits and ship recovery in the refusal 636ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 746ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 757ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 357ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 319ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 325ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 374ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 687ms
       ✓ preserves staged-only mode during landed cleanup 718ms
       ✓ preserves staged-only type during landed cleanup 815ms
       ✓ preserves staged-only deletion during landed cleanup 706ms
       ✓ removes landed staged content when both index and working contents are on dev 794ms
       ✓ deletes the proved local and remote branch at their landed tips 907ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1506ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1465ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1504ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 407ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 377ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 410ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 575ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 46759ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1365ms
     ✓ runs code.ts through its declared gate in the built checkout 1401ms
     ✓ runs code.ts through its declared gate in the built checkout 1329ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1163ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1452ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1087ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1028ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1155ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 673ms
     ✓ runs the full gate for replayed debug code 1153ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1400ms
     ✓ installs local dependencies against the built target tree 1839ms
     ✓ runs the configured frozen install even without root dependencies 1482ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1250ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1361ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1438ms
     ✓ never pushes local dev commits missing from origin/dev 1284ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2329ms
     ✓ dev moved before every push: exhausted, nothing landed 3789ms
     ✓ any other refusal is returned, not retried 1446ms
     ✓ pushToDev replays a commit range onto origin/dev 1447ms
     ✓ a replay retries on the new dev when dev moved 2605ms
     ✓ pushToDev log line names what it lands 1238ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1280ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1689ms
     ✓ a push that fails without a server answer is returned once, never retried 1546ms
     ✓ a failed fetch is returned before anything is built 845ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2302ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1710ms
     ✓ lands from a clone whose fetch refspec omits dev 2024ms
     ✓ build throwing stops the landing and removes the throwaway checkout 623ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (250 tests) 71501ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 994ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 620ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 536ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 402ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 435ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 435ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 438ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 418ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 383ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 573ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 423ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 419ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 443ms
     ✓ PASS is 0 failures with or without reports 577ms
     ✓ clears a previous attempt's reports before the gate runs 441ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 410ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 470ms
     ✓ a log under the outbox is named main-checkout relative in the record 490ms
     ✓ a log small enough is copied whole: not clamped, raw null 439ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 619ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 984ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 509ms
     ✓ numbers runs within the workflow's active run and per step 933ms
     ✓ tests run --file records the tested snapshot on its test-run row 544ms
     ✓ a FAIL test-run row records each failing case as file and name 527ms
     ✓ a PASS test-run row records no failed tests 1052ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 525ms
     ✓ without --file no row is written and the output carries row null 458ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 758ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 644ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 321ms
     ✓ the nothing-to-run row records the tested snapshot 363ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 370ms
     ✓ an empty selection whose raw log cannot be written records no PASS 368ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1267ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1379ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1111ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 792ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 663ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 690ms
     ✓ a deleted file that no file mentions passes and the log says so 379ms
     ✓ a failed importer search runs the whole check 739ms
     ✓ --changed-since=feature-base starts at the feature's start commit 845ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1032ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 551ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 570ms
     ✓ a failing required push gate leaves the failed marker 536ms
     ✓ uncommitted code blocks the receipt until it is committed 1165ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 622ms
     ✓ only the required push gate records a receipt 696ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 796ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 544ms
     ✓ a planned test that passes is a vacuous gap, exit 1 439ms
     ✓ a planned test absent from a loaded report is a missing gap 464ms
     ✓ a file that fails to load is a red of kind red-not-loaded 554ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 730ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 738ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 465ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 563ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 936ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 531ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 783ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 769ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 848ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 562ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 664ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 782ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 729ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 776ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 460ms
       ✓ a resumed tests red skips a taken-over entry 653ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 705ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 919ms
     ✓ green: a passed-accepted test is already landed, not a gap 637ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 636ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 666ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 725ms
       ✓ green leaves a changed test the plan no longer names out of changed 1064ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 983ms
       ✓ green lists a changed test when test-first is not enforced 406ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 595ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 625ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 638ms
     ✓ green: --group audits only that group's tasks 691ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 747ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 810ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 709ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 812ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 953ms
     ✓ green: lists each gap kind, with the runner output 584ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1069ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 372ms
       ✓ green clears an exception-only task from a human commit 309ms
[feat/test acdb555] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 38079ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2438ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2799ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 589ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 569ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 541ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 391ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3123ms
     ✓ does not fall back through a malformed later success receipt 1556ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1091ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1116ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1495ms
     ✓ a gate that has not finished leaves no failed receipt 657ms
     ✓ the restore step leaves another worktree's .failed file alone 643ms
     ✓ a pending attempt whose process is gone is not treated as running 2433ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2387ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1478ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1353ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1725ms
     ✓ requires proof even when the pushed increment changes no files 901ms
     ✓ ignores malformed receipts 1083ms
     ✓ does not record a tracked tree 452ms
     ✓ does not record a untracked tree 436ms
     ✓ does not record a mutated tree 627ms
     ✓ does not record a committed tree 608ms
     ✓ records no proof for a failed gate or lighter gate 1001ms
     ✓ requires integration proof when integration is declared 1402ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2621ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 1162ms
     ✓ invalidates proof when the gate definition changes 895ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 500ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 47930ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 776ms
     ✓ names each net-new and worsened finding in the log and the JSON 639ms
     ✓ fails on a net score rise with no net count change 557ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 606ms
     ✓ treats a net score at or below 0.001 as float noise 614ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 713ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 411ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 621ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 759ms
     ✓ exits 4 on a dropped net field instead of silently passing 737ms
     ✓ exits 4 on no summary instead of silently passing 1017ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 1136ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 1258ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 953ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1126ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 461ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 431ms
     ✓ fails (exit 1) when vale reports alerts 463ms
     ✓ exits 6 on a vale runtime error 454ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 482ms
     ✓ falls back to vale sync when the main worktree has none 483ms
     ✓ fails when vale sync cannot restore the required styles 397ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 495ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 330ms
     ✓ exits 1 naming the files outside, whatever the commit message says 309ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 590ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 532ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 418ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ prMarker writes a FID-only marker with github wired and no issue 366ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 361ms
     ✓ retries a failed create once, and exits 5 when it fails twice 458ms
     ✓ exits 5 when the open-PR probe errors 491ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 352ms
     ✓ prs open still opens against any other base 365ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 470ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 796ms
     ✓ exits 4 when gh errors and 80 when it needs auth 792ms
     ✓ refuses a bad --state or --number 397ms
   ✓ bkit prs scan-body (10)
     ✓ flags [ci skip] in the landed commit body (exit 1) 347ms
     ✓ flags [actions skip] in the landed commit body (exit 1) 674ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 429ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 662ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 726ms
     ✓ runs no merge when the PR is already MERGED 488ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 1076ms
     ✓ prs merge refuses a PR whose base is main 453ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 459ms
     ✓ prs merge refuses when the PR base is unknown 444ms
     ✓ prs merge reads the base from the one pr view it already makes 396ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 626ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 356ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 402ms
     ✓ never reads dev's required checks without --only-if-required 362ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ counts an unfinished check run and a PENDING commit status as pending 364ms
     ✓ is not green on an empty rollup (total 0) 304ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 510ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 310ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 306ms
     ✓ a refused --continue carries git's own reason 306ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 601ms
     ✓ produces byte-identical output to merge=union 570ms
     ✓ restores a trailing newline so the next append starts on its own line 346ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 498ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 892ms
     ✓ refuses a lockfile whose regenerate command fails 471ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 424ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 458ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 423ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 386ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 503ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 429ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1148ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1584ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 356ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 770ms
     ✓ --mode=abort pushes when the branch has no open PR 703ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 865ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 310ms
     ✓ --open-pr carries the MCP answer and skips gh 399ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 811ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 741ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2552ms
     ✓ skip-ci HEAD on the replay is refused 349ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1367ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 524ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 782ms
     ✓ a fetch that fails exits 10 337ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 459ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 560ms
     ✓ scan-diff attributes deletion to its old test ins… 560ms
     ✓ scan-diff consumes each moved assertion once and … 629ms
     ✓ scan-diff does not match identical assertions fro… 641ms
     ✓ scan-diff does not match the same leaf test name … 623ms
     ✓ scan-diff does not match a same-named test with d… 621ms
     ✓ scan-diff does not match a same-named test with c… 590ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 544ms
     ✓ --paths with no match exits 1 512ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 424ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 921ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 863ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 531ms
     ✓ scan-diff ignores a removed comment in a test file 563ms
     ✓ scan-diff ignores an assertion moved within the file 554ms
     ✓ scan-diff still reports a removed assertion 593ms
     ✓ scan-diff reports an assertion re-added only outside the test file 572ms
     ✓ scan-diff finds an added pytest mark skip 548ms
     ✓ scan-diff finds an added unittest skip 562ms
     ✓ scan-diff finds an added bare skip call 587ms
     ✓ scan-diff ignores a quoted skip in a documentation file 628ms
     ✓ scan-diff ignores a marker literal in a non-test source file 599ms
     ✓ scan-diff ignores an assertion whose expectation changed 575ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 567ms
     ✓ scan-diff reports a deleted test file 593ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 442ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3168ms
     ✓ publishes local code with a CI running head before bookkeeping 3596ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4704ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3024ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1998ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1544ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1355ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1255ms
     ✓ --merge-docs skips an empty bkit:generate script 1280ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1016ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1615ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2112ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2014ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1492ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2000ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1090ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 756ms
     ✓ exits 10 when the fetch fails 489ms
     ✓ refuses --merge-docs with --head, and an unknown --head 672ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1022ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1260ms
     ✓ a failed install stops ship (16) 1473ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1053ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1036ms
     ✓ exits 10 when the fetch fails 924ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 540ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2181ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1954ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1834ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1154ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5167ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 542ms
     ✓ reports undeclared and runs nothing with an empty script 493ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 700ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 883ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 647ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start (18)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 514ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 353ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 315ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 413ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 412ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 424ms
   ✓ bkit workflows close (26)
     ✓ context peaks (3)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 367ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 372ms
     ✓ an unwritable stats path is logged and never fails the close 342ms
     ✓ appends the completeness row before the workflow-done row 439ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 414ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 372ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 455ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 311ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 453ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 499ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 372ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1283ms
     ✓ --flush with nothing to record commits and pushes nothing 687ms
     ✓ --flush carries the named worktree's logs into the dev commit 1429ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2162ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2996ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2138ms
     ✓ closePr titles the PR by the record it carries 2189ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14591ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3496ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4420ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2609ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3178ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2711ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2774ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2519ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4220ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14285ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2629ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2608ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5008ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2811ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2049ms
     ✓ a close that landed releases the lock 2832ms
     ✓ removes the worktree before it releases the lock 2718ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 3599ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2140ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 520ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 395ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2444ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1924ms
       ✓ a run closed by workflow-failed keeps no parked copy 1862ms
       ✓ a run closed by workflow-done keeps no parked copy 1933ms
       ✓ a FAILED run gets no row 2013ms
       ✓ a DONE run gets no row 1604ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1492ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 349ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 315ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 314ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 319ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 325ms
     ✓ fetches the issue and its comments as GitHub returns them 324ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 450ms
     ✓ invalidates missing corrupt and unsupported progress cache 878ms
     ✓ contains cache read and write failures as standalone degradation 347ms
     ✓ uses legacy receipts and contains receipt failures 822ms
     ✓ records an engine-action row and skips the same key + body on a re-run 455ms
     ✓ a recent identical comment counts as done (the final close comment) 527ms
     ✓ a failed post reports done false with the reason and never leaks a token 547ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 569ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ github: a recent comment carrying the same marker hash is done 550ms
     ✓ a different marker hash posts 1099ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 706ms
(node:26353) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 909ms
     ✓ counts files committed since --base 444ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 688ms
     ✓ runs nothing and exits 0 when no file changed 617ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 766ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 18431ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 747ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 528ms
     ✓ follows summary cursors even when the first page is shorter than the limit 640ms
     ✓ reports excluded intervals as unread even when pagination finishes 541ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 594ms
     ✓ reports an unread remainder at the page cap 581ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 686ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 494ms
     ✓ rejects missing summaries instead of treating them as empty results 624ms
     ✓ reports a failed first page as unavailable 499ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 382ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 588ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 468ms
     ✓ follows summary cursors even when the first page is shorter than the limit 687ms
     ✓ reports excluded intervals as unread even when pagination finishes 561ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 581ms
     ✓ reports an unread remainder at the page cap 472ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 718ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 380ms
     ✓ rejects missing summaries instead of treating them as empty results 544ms
     ✓ reports a failed first page as unavailable 586ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 450ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (45 tests) 21621ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 921ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 565ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 1009ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 492ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 678ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 567ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 479ms
     ✓ an unpinned repo reports nulls and asks no registry 417ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 708ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 454ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 492ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 821ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 534ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1356ms
     ✓ a refused dev push is logged, never fails the close 1777ms
     ✓ an unreachable remote is logged, never fails the close 1762ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 6346ms
   ✓ repo facts on a real repository (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 304ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1435ms
     ✓ runGit names ENOBUFS when output passes the limit 1167ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1004ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 401ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 411ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 344ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 375ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 359ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 349ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 410ms
     ✓ --file into a missing directory is refused, not created 343ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1214ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1385ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 537ms
     ✓ challenge gate without --base sizes only the branch's own lines 557ms
     ✓ challenge gate exits 5 when --base names no commit 602ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ judges codeChanged on source only, from the rounds' parent commits 476ms
     ✓ judges codeChanged between the compared same-scope rounds 338ms
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests | 1 failed) 6963ms
   ❯ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 247ms
     ✓ bounds acquisition and preserves unverifiable owners 187ms
     × reclaims only a proven dead matching process identity 869ms
     ✓ releases only its delivery token on every exit 500ms
   ✓ bkit locks acquire --kind=workflow — month bucket (5)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a taken lock prints heldBy null 275ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 188ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 329ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 121ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 137ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 651ms
     ✓ passes every rule on a clean head 332ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 518ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (52 tests) 5814ms
   ✓ bkit tasks currency (6)
> [bkit] TRUNCATED HERE — 719 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 613 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/launch.test.ts (38 tests) 72ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 167ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 52ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 67ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 107ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests) 388ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (16 tests) 278ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests) 1134ms
   ✓ the repo (7)
     ✓ has no coverage findings 873ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 126ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 188ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (28 tests) 1145ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 321ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (89 tests) 1186ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 33ms
 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests | 2 failed) 329ms
   ✓ the test budget is CI-strict and a fixed multiple locally (7)
     ✓ limitFactor returns 1 under CI 4ms
     ✓ limitFactor returns LOCAL_HANG_FACTOR off CI 1ms
     ✓ tierTimeouts gives the strict bases under CI 2ms
     ✓ tierTimeouts gives 6x the bases locally 0ms
     ✓ localLimit scales a file's own limit locally only 0ms
     ✓ keeps the 5s unit and 30s integration bases 0ms
     ✓ the budget reads no load 0ms
   ✓ the configs read the fixed budget (2)
     ✓ vitest.config.ts spreads unitTimeouts and plans no load 2ms
     ✓ the bats local default matches the integration hang limit 2ms
   ❯ no test file sets a bare limit (2)
     × no test file sets a bare numeric test or hook limit 199ms
     ✓ CONTROL — a bare numeric test limit is caught 1ms
   ❯ no test file sets a limit through a named constant (2)
     ✓ CONTROL — a test limit set through a named numeric constant is caught 1ms
     × no test file sets a numeric test limit through a named constant 112ms
   ✓ the runners re-read the budget per test file (4)
     ✓ vitest.config.ts spreads the unit budget 1ms
     ✓ vitest.setup.ts re-reads it with vi.setConfig 0ms
     ✓ CONTROL — a setup that hard-codes a timeout is caught 0ms
     ✓ CONTROL — a config without the spread is caught 0ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ps0QLz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-HG70TI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-tXwScG/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-wNqTZG/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-SY3GNm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-8Tm04z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 1198ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 372ms
     ✓ rows with different identity keys are preserved (not over-deduped) 378ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1008ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (15 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 5909ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 2162ms
     ✓ emits complete receipts only after all selected job logs succeed 2609ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1134ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 5795ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 607ms
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 751ms
     ✓ resolves config from the repo root when run from a subdirectory 386ms
     ✓ exits 6 when the PUT fails 395ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 374ms
   ✓ bkit setup protect-main — pre-flight (6)
     ✓ exits 4 when the CI workflow file is missing, before any write 741ms
     ✓ exits 5 when no CI job carries the capstone name — a check nobody reports wedges every PR 448ms
     ✓ asks a human to log in when gh is not authenticated 336ms
   ✓ bkit setup protect-main --print (4)
     ✓ returns the current rule and skips the pre-flight 304ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 444ms
     ✓ exits 6 when the api answer is not JSON 301ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 66ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 75ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 40ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 36ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795948710839.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795948710842.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1795948710843.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1795948710853.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 29ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 39ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 54ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 206ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 32ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 182ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 327ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 23ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (9 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 12ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (7 tests) 395ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1499ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 45ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (10 tests) 1219ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 496ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 708ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 27ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

(node:97927) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:97927) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:97927) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:97927) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 80ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (12 tests) 651ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 99ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 30ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 963ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 344ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (9 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 97ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 13ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 20ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 28ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1086ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 8365ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 8350ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 56ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 39ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1431ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 309ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/shared/json.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 105ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 23ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1130ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 320ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 516ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 78ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 36ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 11ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 34ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 8ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 21527ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 12186ms
     ✓ every fence parses under zsh -n 9267ms
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (45 tests) 36311ms
   ✓ bkit-text-ceiling check (4)
     ✓ names only the files that grew since the record's last commit 357ms
   ✓ bkit-text-ceiling lower and raise (7)
     ✓ raise from a non-interactive caller refuses and leaves the record unchanged 476ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 782ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 550ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 493ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 490ms
     ✓ lower names every counted file whose staged change is not yet committed 580ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 595ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 625ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 732ms
     ✓ raise leaves out an unstaged edit and names it as not counted 444ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 626ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1149ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1329ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1453ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1354ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1391ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1186ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1408ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1775ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 2257ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1589ms
     ✓ lower refuses while a text file is still unmerged 1137ms
     ✓ check and raise on a record in a merge conflict name the lower command 1042ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1465ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1331ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1239ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1110ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1960ms
     ✓ lower refuses a revert run while a rebase is paused 1177ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1044ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1156ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a bare limit > no test file sets a bare numeric test or hook limit
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts",
+ ]

 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:121:23
    119|     );
    120|     const offenders = files.filter((f) => BARE.test(read(f)));
    121|     expect(offenders).toEqual([]);
       |                       ^
    122|   });
    123|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts > no test file sets a limit through a named constant > no test file sets a numeric test limit through a named constant
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts:HOOK_TIMEOUT_MS",
+ ]

 ❯ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:181:23
    179|     );
    180|     const offenders = files.flatMap((f) => namedLimits(read(f)).map((n…
    181|     expect(offenders).toEqual([]);
       |                       ^
    182|   });
    183| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > publication ownership lock > reclaims only a proven dead matching process identity
TypeError: Cannot read properties of null (reading 'owner')
 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:152:17
    150|     expect(child.status).toBe(0);
    151|     const dead: PublicationLock = JSON.parse(child.stdout.trim());
    152|     expect(dead.owner.pid).not.toBe(process.pid);
       |                 ^
    153|     const reclaimed = ownedPublication(await api.acquire(cwd, options)…
    154|     expect(reclaimed).not.toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  2 failed | 182 passed (184)
      Tests  3 failed | 8896 passed | 3 skipped (8902)
   Start at  20:32:38
   Duration  377.74s (tests 97%, import 1%, setup 1%, transform 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1118-fix-antigravity-readguard/run-tests-1.log.reports/vitest-42812.xml
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |    88.5 |    83.12 |   94.42 |   90.01 |                   
 engine            |   76.44 |    79.79 |      90 |   76.66 |                   
  cli.ts           |   76.44 |    79.79 |      90 |   76.66 | ...1076,1081-1083 
 ...e/checks/after |   91.12 |    87.03 |   95.53 |   94.64 |                   
  auth.ts          |   99.04 |    94.94 |     100 |     100 | ...05,215,228,241 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.54 |    92.46 |     100 |   97.08 | 275-276,287-288   
  index.ts         |   85.71 |    72.47 |     100 |   97.23 | ...05,325,423-424 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.33 |    91.66 |     100 |   93.29 | ...60,576,589,612 
 .../checks/before |   94.53 |    88.64 |   95.87 |   97.92 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |   94.79 |    91.93 |   95.65 |   98.66 | 187               
  index.ts         |   82.71 |    71.42 |     100 |     100 | ...41,149,157-182 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   93.38 |    93.75 |    87.5 |   93.61 | 194-202           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   88.59 |    83.37 |   93.44 |   89.96 |                   
  analysis.ts      |     100 |    90.51 |     100 |     100 | ...84,393,461,594 
  comply.ts        |   68.62 |    69.01 |   86.66 |   66.66 | ...18-319,352-397 
  land.ts          |   89.92 |    81.44 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    92.59 |     100 |     100 | 63,66             
  lib.ts           |   90.52 |     86.4 |   96.59 |    93.9 | ...5,902-917,1175 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |   80.95 |    68.75 |   71.42 |      80 | ...18-231,257-258 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    66.66 |     100 |     100 | 27                
 ...ne/commands/ci |   95.59 |    88.46 |   91.86 |   97.85 |                   
  ci.ts            |   96.79 |    88.82 |      96 |    98.5 | ...8,834,915,1099 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   93.75 |    87.24 |     100 |    99.2 | 258               
 ...mmands/install |   48.09 |    45.56 |   57.14 |   48.52 |                   
  check.ts         |    9.09 |        0 |   33.33 |    9.09 | 46-62             
  doctor.ts        |   54.47 |    54.16 |      70 |   53.57 | 162-289           
  install.ts       |   18.35 |    22.15 |      50 |   16.48 | ...30-134,205-616 
  uninstall.ts     |   69.15 |    65.39 |   67.56 |   70.25 | ...1113,1136-1303 
  upgrade.ts       |    31.9 |     30.5 |   33.33 |   32.97 | 360-395,572-1086  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |    89.7 |    83.81 |   94.95 |   91.25 |                   
  audit-report.ts  |   81.81 |       62 |    93.1 |   86.86 | 91-92,163,237-251 
  branches.ts      |   89.27 |    83.35 |   98.88 |   90.96 | ...3387,3412,3555 
  challenge.ts     |   97.41 |    86.85 |     100 |    98.5 | 392-394,682       
  completeness.ts  |   89.58 |       80 |   66.66 |    90.9 | 32,39,41,94       
  context.ts       |   96.24 |    87.03 |   98.19 |   97.12 | ...2040,2064,2067 
  counters.ts      |   98.23 |    96.04 |     100 |   99.17 | 300,751           
  decisions.ts     |   95.41 |    87.53 |   97.77 |   96.97 | ...98,687,789,827 
  disk.ts          |   91.89 |    86.89 |   93.22 |   95.16 | ...39,550-558,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.32 |    94.83 |   98.73 |   98.88 | 160,446,927-928   
  issues.ts        |   96.32 |    90.93 |   96.55 |   97.25 | ...1107,1127-1137 
  junit.ts         |   90.32 |    74.32 |     100 |    90.9 | 58-61,64          
  ledgers.ts       |   88.92 |    79.95 |   95.87 |   91.62 | ...2844,2850-2851 
  locks.ts         |   90.27 |    78.26 |   92.85 |    91.3 | ...54-355,542-543 
  loops.ts         |     100 |      100 |     100 |     100 |                   
  open-decision.ts |   97.06 |    91.23 |     100 |   98.24 | 430,433,437,443   
  plan-blocks.ts   |   91.64 |    84.03 |     100 |   91.81 | ...23-725,728-729 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   98.66 |    88.37 |     100 |     100 | 101-124,148,191   
  prs.ts           |    91.1 |    88.35 |     100 |   93.08 | ...1456,1472-1473 
  repo.ts          |   98.91 |     96.2 |     100 |     100 | 72-73,225         
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...01,521-523,527 
  run-facts.ts     |   96.78 |    90.53 |     100 |   98.87 | 495-496           
  runs.ts          |   90.98 |    84.18 |   99.28 |    92.5 | ...3041,3085-3089 
  runtime.ts       |   97.84 |    86.66 |   94.44 |     100 | ...55,301,321-326 
  skills.ts        |     100 |     92.3 |     100 |     100 | 98,103            
  status.ts        |   95.26 |    93.82 |     100 |   96.15 | ...24,740,757,950 
  step-base.ts     |   93.75 |    79.41 |     100 |   97.95 | 108               
  step-table.ts    |   98.79 |    97.89 |     100 |     100 | 272,383           
  steps.ts         |   92.91 |     86.1 |    95.4 |   93.88 | ...2701,2706,2708 
  ...y-findings.ts |   95.89 |    90.62 |     100 |   96.77 | 94,128            
  summary.ts       |   98.16 |     93.8 |     100 |   99.05 | 841,910-911,974   
  tasks.ts         |   89.85 |    79.59 |   95.52 |   93.06 | ...20,737,768,772 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  tests-base.ts    |   24.53 |    27.04 |   22.22 |   21.96 | 121-130,157-318   
  tests-changed.ts |   96.26 |    86.81 |     100 |     100 | ...05-210,253,277 
  tests-jump.ts    |   96.29 |       75 |     100 |      96 | 27                
  tests.ts         |   97.03 |     90.6 |   98.19 |   98.38 | ...3113,3210-3212 
  tracker.ts       |   91.03 |    82.86 |   97.43 |   93.28 | ...2090,2116-2121 
  workflows.ts     |   93.61 |    84.23 |   98.95 |   95.33 | ...2195,2425,3199 
  worktrees.ts     |   44.66 |    50.43 |   52.75 |   46.77 | ...2303,2306-2307 
 engine/install    |    91.8 |    82.71 |   93.89 |   94.84 |                   
  cloud-env.ts     |   96.66 |    91.01 |     100 |    99.3 | 239,254           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 603-610           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   53.26 |    32.81 |   33.33 |   58.33 | ...24-159,172-189 
  version-file.ts  |     100 |    95.91 |     100 |     100 | 71,303            
  write.ts         |   91.19 |    82.64 |   92.64 |    94.7 | ...27-347,599,847 
 engine/ledgers    |   95.34 |    92.49 |   98.38 |   96.85 |                   
  status.ts        |   93.96 |    92.63 |   97.95 |   97.64 | ...1022-1028,1062 
  telemetry.ts     |   96.11 |    92.41 |   98.65 |   96.43 | ...1856,2011,2372 
 engine/render     |   90.95 |    83.33 |   98.43 |      93 |                   
  hosts.ts         |   90.23 |    82.19 |   96.55 |    91.3 | ...54-264,660-661 
  models.ts        |   90.06 |    81.11 |     100 |    94.3 | ...80,266,288,322 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |      99 |    97.07 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |   99.06 |    98.57 |     100 |     100 | 272,323           
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.93 |    85.54 |   95.87 |   90.71 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.61 |    86.02 |   96.03 |   91.54 | ...1817-1902,1907 
-------------------|---------|----------|---------|---------|-------------------
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 1848 of 3776 lines (142 KB of 301 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
