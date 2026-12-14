
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 29029ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 539ms
   ✓ requires selected other-workflow success at the exact pushed head 783ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 422ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 568ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 542ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 554ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 536ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1049ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 310ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 424ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 715ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 324ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 384ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 407ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 583ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 454ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 437ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 423ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1118ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 827ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 998ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (111 tests) 40725ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 686ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 772ms
     ✓ says so when the adopted worktree has no hooks directory 404ms
     ✓ names no package install for a missing hooks directory outside the checkout 316ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 315ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 405ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 434ms
     ✓ debug in place on dev from a linked worktree records its own checkout 454ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 389ms
     ✓ a new run of the same FID rewrites startSha 688ms
     ✓ a resume of the same FID reuses the record 647ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 806ms
       ✓ drops a commit id that is not on the branch 832ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 786ms
       ✓ writes an empty commit list when the run has no run-commits row 732ms
       ✓ ignores a row from before the open run started 795ms
       ✓ restores the commits from the row on origin/dev when the handover landed 984ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1014ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 908ms
       ✓ ignores the row on origin/dev when the run there is closed 1043ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 908ms
         ✓ wins over the row on origin/dev, which is then not needed 1045ms
         ✓ wins over the row in the checkout's own log while the run is open 895ms
         ✓ still drops a commit id that is not on the branch 938ms
         ✓ is ignored and removed when the checkout's log shows the run closed 807ms
         ✓ is ignored when it was parked for another workflow 914ms
         ✓ is removed once the record is rebuilt 932ms
         ✓ is removed when the live record already stands for the open run 790ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 406ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 409ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 491ms
     ✓ a stale record without a lock is replaced 536ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 433ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1419ms
     ✓ names inherited commits and ship recovery in the refusal 341ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 428ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 433ms
   ✓ bkit worktrees remove (28)
     ✓ --branch (22)
       ✓ preserves staged-only content during landed cleanup 425ms
       ✓ preserves staged-only mode during landed cleanup 421ms
       ✓ preserves staged-only type during landed cleanup 423ms
       ✓ preserves staged-only deletion during landed cleanup 387ms
       ✓ removes landed staged content when both index and working contents are on dev 421ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 475ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 755ms
         ✓ still refuses appended friction rows as uncommitted 458ms
         ✓ still refuses friction rows alone as uncommitted 404ms
         ✓ still refuses another dirty path as uncommitted 476ms
         ✓ still refuses an edited committed row as uncommitted 476ms
         ✓ still refuses a removed committed row as uncommitted 481ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 430ms
       ✓ deletes the proved local and remote branch at their landed tips 522ms
       ✓ retains the remote branch when origin refuses its conditional deletion 756ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 803ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 828ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 361ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (290 tests) 44390ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1086ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 316ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 371ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 359ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 377ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 377ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 338ms
     ✓ writeStepRow refuses when a recorded path changed 408ms
     ✓ writeStepRow appends its commit sha to the record 402ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 358ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 315ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 355ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 426ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 342ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 405ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 372ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 321ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 335ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 324ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 377ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 391ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 377ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1319ms
     ✓ the gaps-remediate and holistic steps build the output too 795ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 516ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 505ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 502ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 327ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 493ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 627ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 349ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 523ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 447ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 429ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 620ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1117ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 400ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 403ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 309ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 435ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 349ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 374ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 371ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 505ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 349ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 19848ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 437ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits a deleted literal file and a filename beginning with two dots 303ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ --path records its commit on the run's record, like every other commit mode 377ms
     ✓ a recorded ledger commits only the rows the run appended 380ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 461ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 384ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1967ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 327ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 496ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (121 tests) 6709ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 562ms
   ✓ bkit context diff (10)
     ✓ --reset-log empties the step's clamp log before the record lands 395ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 332ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 349ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 17783ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2910ms
     ✓ a foreign commit made mid-run never reaches the remote 2169ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2123ms
     ✓ push from a level local dev is a plain push 996ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2235ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1425ms
     ✓ two records on dev: each push selects its own FID's commits 2078ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 822ms
     ✓ close commit tree excludes foreign files 1435ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1586ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 13153ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 425ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 424ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2072ms
     ✓ resolves a pending ledger intent after its invocation is stale 305ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 4651ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 720ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 960ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 782ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4023ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 488ms
     ✓ workflow progress command wiring progress specialized completion producers 2056ms
     ✓ progress excludes noncompletions 630ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (118 tests) 2442ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 642ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4018ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1304ms
     ✓ runGit names ENOBUFS when output passes the limit 384ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 376ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 932ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 1258ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (54 tests) 1218ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1000ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 460ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 434ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 606ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 279ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 217ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (374 tests) 487ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 184ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 46ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 42ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (195 tests) 19473ms
   ✓ bkit decisions counts (42)
     ✓ Try again is offered for every base verdict 355ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 426ms
   ✓ bkit decisions route (6)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2274ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1253ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1470ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1200ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1358ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 937ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 503ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 72587ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 721ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1310ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1072ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1543ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2474ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1284ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 660ms
     ✓ uses tested on a local formal row with no source discriminator 1655ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3110ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2453ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3207ms
     ✓ diagnostic comparison runs each unchanged failed file once 932ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 797ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 451ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 711ms
     ✓ cannot verify a comparison when the runner edits the tracked source 845ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1504ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 840ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2947ms
     ✓ does not attribute a later report generation to the original suite 1370ms
     ✓ compares distinct classes in one file with one runner invocation 1357ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2896ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 851ms
     ✓ keeps gate generations separate across resume and reused log retries 1783ms
     ✓ recognizes passing reports and custom logs by captured provenance 1128ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2689ms
     ✓ rejects source edits and unsafe generated output claims 4979ms
     ✓ invalidates passing observations when source or capture changes during comparison 2946ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1707ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 490ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 377ms
     ✓ copies the worktreeCopy entries into the base checkout 342ms
     ✓ a base file run that writes no report reads unknown 344ms
     ✓ a CI run that cannot settle the base falls back to the local run 1953ms
     ✓ a pull_request-event CI run at the base sha does not settle none 394ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 365ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 368ms
     ✓ the base test run does not inherit the hooks-off git config 373ms
     ✓ adopt follows the run's runtimeWorktrees 754ms
     ✓ preserves pinned plain base numbers and nested-report case order 1803ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1665ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4309ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2578ms
     ✓ refuses to overwrite a symlink target at --out 2000ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1257ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1417ms

 Test Files  25 passed (25)
   Affected  25 of 268 test files (related to 3 files)
      Tests  2305 passed (2305)
   Start at  14:43:39
   Duration  72.77s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797223419135-99063-c14f837d121b-yteojU/reports/vitest-99274.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/ledgers/compact.test.ts .bkit/core/engine/ledgers/journal.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 29857ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8185ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8204ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 322ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1659ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 425ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 369ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 352ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 721ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 613ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 742ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 315ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 656ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests) 53277ms
   ✓ closed workflow runs do not supply a slop base to the full gate 725ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 513ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2670ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1025ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 859ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 329ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 316ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 780ms
     ✓ numbers runs within the workflow's active run and per step 771ms
     ✓ tests run --file records the tested snapshot on its test-run row 343ms
     ✓ a FAIL test-run row records each failing case as file and name 364ms
     ✓ a PASS test-run row records no failed tests 799ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 328ms
     ✓ preserves the formal result when local evidence capture is unavailable 942ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 462ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 423ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 865ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 684ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1121ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 788ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 581ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 563ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 507ms
     ✓ a deleted file that no file mentions passes and the log says so 391ms
     ✓ a failed importer search runs the whole check 639ms
     ✓ --changed-since=feature-base starts at the feature's start commit 640ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 499ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 713ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 317ms
     ✓ uncommitted code blocks the receipt until it is committed 561ms
     ✓ only the required push gate records a receipt 406ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 476ms
   ✓ bkit tests red / green (48)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 548ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 415ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 654ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 360ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 497ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 399ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 339ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 377ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 469ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 336ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 452ms
       ✓ a resumed tests red skips a taken-over entry 375ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 441ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 630ms
     ✓ green: a passed-accepted test is already landed, not a gap 321ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 367ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 344ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 378ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 455ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 324ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 494ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 323ms
     ✓ green: lists each gap kind, with the runner output 339ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 675ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 308ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 357ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 336ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 306ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 335ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 964ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 334ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 36143ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 531ms
     ✓ names each net-new and worsened finding in the log and the JSON 315ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 316ms
     ✓ treats a net score at or below 0.001 as float noise 307ms
     ✓ passes when the change only resolves findings 329ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 322ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 333ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 348ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 318ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 335ms
     ✓ exits 4 on a dropped net field instead of silently passing 346ms
     ✓ exits 4 on no summary instead of silently passing 307ms
     ✓ exits 4 on output that is not JSON instead of silently passing 311ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 521ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3584ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2754ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 726ms
     ✓ a genuinely new finding fails the gate 546ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 540ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 558ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 552ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1073ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 383ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 464ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 458ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 538ms
     ✓ exits 7 when a commit or its base cannot be read 300ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 314ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 336ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 309ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 317ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 329ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 325ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 325ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 372ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 392ms
     ✓ --target=main refuses a change to an audit template's project section only 491ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 452ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 409ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 327ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 319ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 426ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 385ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 326ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 367ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 340ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 349ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 311ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 458ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 346ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 337ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 627ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 583ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 134496ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 308ms
     ✓ .husky/pre-push: empty stdin → gates still run 304ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 446ms
     ✓ tag pushed with a branch → gates run 444ms
     ✓ branch with files no origin dev / main tip has → gates run 413ms
     ✓ dev push with the files origin/dev already has → gates run 415ms
     ✓ main push with the files origin/main already has → gates run 417ms
     ✓ no origin dev / main ref fetched → a branch push gates 446ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 395ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 411ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 650ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 458ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 645ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 471ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 715ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 688ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 472ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 510ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 539ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 492ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 497ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 509ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 764ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 790ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 539ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 546ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 338ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 319ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 365ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 316ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 350ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 321ms
     ✓ .husky/pre-push: a gate fails → no disk prune 337ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 345ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 318ms
     ✓ the dependency audit runs before any gate, when its script is present 348ms
     ✓ no dependency-audit script → skipped, the gates still run 316ms
     ✓ no register script → skipped, the gates still run 312ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 448ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 385ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 435ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 377ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 461ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 423ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 471ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 412ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 316ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 320ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 411ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 443ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 533ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2404ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 2280ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1446ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2593ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1196ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1357ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1480ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1468ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1901ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1736ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1961ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1518ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1795ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2064ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1787ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1603ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1504ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1376ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1505ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2359ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2325ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1761ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2994ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1396ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1532ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1699ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1603ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1805ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1801ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2030ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1602ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1803ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1902ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1685ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1259ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1408ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1313ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1394ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1159ms
     ✓ .husky/pre-push: a code push still runs them 1207ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1514ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1209ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 707ms
     ✓ no .envrc → no direnv call 461ms
     ✓ direnv not on PATH → gates run, no warning 1097ms
     ✓ CI set → no direnv call 476ms
     ✓ delete-only push through direnv exec → exit 0, no gate 379ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 716ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 721ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1136ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1439ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1765ms
     ✓ open PR that merges cleanly → gates run, no message 1816ms
     ✓ no open PR → no fetch, gates run 1561ms
     ✓ gh not on PATH → warns, gates run 1301ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1309ms
     ✓ base fetch fails → warns, gates run 1703ms
     ✓ dev push → no PR lookup 1294ms
     ✓ min push of a conflicting PR → blocked 1720ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1500ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2339ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1847ms
     ✓ fork PR with the same head branch name → ignored, gates run 1585ms
     ✓ shallow clone → no base fetch, warns, gates run 1858ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1444ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1478ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1751ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 33396ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 574ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 1827ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 400ms
     ✓ bounds rendered cold-start time and complete response size 1354ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 886ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 859ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1372ms
   ✓ edit tiers › a ledger hand edit is a hard deny 861ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1084ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1086ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1080ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 670ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 719ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 883ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 922ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 789ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 649ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 33328ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 372ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 309ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 713ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 363ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 336ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 346ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 325ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 306ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 416ms
     ✓ commits a deleted literal file and a filename beginning with two dots 492ms
     ✓ commits a new dangling symlink as one file 312ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 348ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 467ms
     ✓ --path records its commit on the run's record, like every other commit mode 618ms
     ✓ a recorded ledger commits only the rows the run appended 672ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 776ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 693ms
     ✓ commitBookkeeping refuses when a recorded path changed 363ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 459ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 455ms
     ✓ under --mode=commit counts the squashed paths as something to commit 453ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 383ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 410ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3323ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 475ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 365ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 353ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 514ms
     ✓ real ledger append refuses supplied attribution without changing bytes 473ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 813ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (195 tests) 30239ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 373ms
   ✓ bkit decisions counts (42)
     ✓ counts prints gateRerun false when an item stands beside the loop question 392ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 356ms
     ✓ recommends Decide when the last round changed no source 371ms
     ✓ recommends Try again when the last round made progress 433ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 331ms
     ✓ Try again is offered for every base verdict 604ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 605ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 373ms
   ✓ bkit decisions route (6)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3788ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2108ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2449ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1589ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1661ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1054ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 640ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 324ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (11 tests) 19540ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 444ms
     ✓ stops the step when the command crashed or was misused 500ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1675ms
     ✓ ship gates on CI and merges the pinned head 2785ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (6)
     ✓ the build, debug and design lines end in summaries listing every choice 2802ms
     ✓ the comment body and the final message carry the same section 2859ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 3435ms
     ✓ CLI decision provenance survives persistence and resume 3095ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1320ms
     ✓ a status file written before the change still produces a summary 384ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (40 tests) 17646ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 323ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 318ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 379ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 398ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 853ms
     ✓ counts files committed since --base 402ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 567ms
     ✓ runs nothing and exits 0 when no file changed 348ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 406ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 616ms
     ✓ runs the --fallback gate even when no file changed, as it did before 618ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 374ms
     ✓ exits 4 when the gate could not run 547ms
     ✓ changed-since exits 81 with the holder read from the status file 588ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 556ms
     ✓ exits 1 when the gate exits 75 and writes no status file 544ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1348ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1594ms
     ✓ lists a file the subagent committed after the last step-done commit 482ms
     ✓ lists the same file when it is left uncommitted 441ms
     ✓ leaves out a file only the previous step's own commit touched 481ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 460ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 618ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 473ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 679ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 667ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 17709ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 536ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 575ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 369ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 333ms
     ✓ completes missing subagent attribution before a real append 351ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 385ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2256ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 385ms
     ✓ resolves a pending ledger intent after its invocation is stale 467ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 343ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6059ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 935ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1325ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 326ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1235ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 597ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 248ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 5161ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 387ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 415ms
     ✓ cursor: files no agent reads get no authoring advisory 343ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 468ms
     ✓ codex: agent-read file gets § All Agent-Read Files 306ms
     ✓ codex: files no agent reads get no authoring advisory 345ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 497ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 319ms
     ✓ opencode: files no agent reads get no authoring advisory 349ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 205ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 174ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests) 99ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 310ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 229378ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 632ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 325ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 411ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 358ms
       ✓ workflows start writes a session row with platform unknown when no host is found 351ms
       ✓ a run resumed in another host gets a second session row naming that host 673ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 799ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 316ms
     ✓ aborts a rebase only when one is in progress 324ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 670ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 558ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 579ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 332ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 369ms
       ✓ counts subagents of an earlier chat the run's session rows name 390ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 432ms
       ✓ records no context block, and still closes, outside a Claude Code session 441ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 429ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 443ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 662ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 488ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 445ms
     ✓ records ending held and publish false on the workflow-done row 435ms
     ✓ defaults the close row to ending done 413ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 442ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 443ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 442ms
     ✓ always writes the telemetry, whatever the runtime 437ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 343ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 393ms
     ✓ an unwritable stats path is logged and never fails the close 386ms
     ✓ appends the completeness row before the workflow-done row 455ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 466ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 461ms
     ✓ writes one completeness row per close 789ms
     ✓ leaves out the previous run's rows that share a second with this run's start 450ms
     ✓ still closes when the completeness check throws 639ms
     ✓ still closes when the completeness row write throws 552ms
     ✓ ship: run.pr, size of the squash commit, and coverage 558ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 822ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 504ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 506ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 669ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 627ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 688ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 574ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 613ms
     ✓ --record-step writes the close step's row before workflow-done 437ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 512ms
     ✓ --number without --outbox is a usage error 443ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 551ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 564ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 593ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 625ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 483ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1480ms
     ✓ --flush with nothing to record commits and pushes nothing 845ms
     ✓ --flush carries the named worktree's logs into the dev commit 1524ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1893ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2179ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1893ms
     ✓ closePr titles the PR by the record it carries 2034ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14410ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3388ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3305ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2214ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1917ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1978ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2001ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2167ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2939ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13112ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1742ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1946ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2612ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2211ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1978ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2215ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2223ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2250ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1909ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2114ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1930ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2931ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3140ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3037ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2077ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2232ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3108ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2150ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2075ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 635ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 484ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 619ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 654ms
       ✓ --ref, no push → route stop, no message 366ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 521ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1753ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2139ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1758ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2019ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1696ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1680ms
     ✓ --push on dev never carries a row whose references name another feature 1730ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1621ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3064ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1546ms
     ✓ --push commits in the named worktree, not the checkout it runs from 836ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2015ms
     ✓ preserves unlanded file deletions and ledger additions on close 3731ms
     ✓ preserves dirty work and uncertain branch evidence during close 4066ms
     ✓ preserves a local feature ref changed after its cleanup proof 3946ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1909ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1676ms
     ✓ a close that landed releases the lock 2072ms
     ✓ removes the worktree before it releases the lock 2094ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2423ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13484ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4167ms
       ✓ closePr refuses when the PR base is unknown 1518ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1042ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 414ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 471ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 786ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 303ms
     ✓ a second run's record does not let this FID's close commit 312ms
     ✓ record is present after workflows close and before the push 617ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1211ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1225ms
       ✓ a run closed by workflow-failed keeps no parked copy 1214ms
       ✓ a run closed by workflow-done keeps no parked copy 1284ms
       ✓ a FAILED run gets no row 1243ms
       ✓ a DONE run gets no row 1138ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1036ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 501ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 384ms
     ✓ puts each --line after the summary, in flag order 380ms
     ✓ --summary prints the file and keeps a copy in --outbox 402ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 390ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 229871ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 336ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 406ms
     ✓ a refused --continue carries git's own reason 360ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 475ms
     ✓ produces byte-identical output to merge=union 488ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 409ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 345ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 549ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 482ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 455ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 458ms
     ✓ refuses and aborts when both sides changed the hand-written region 312ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 314ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 368ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 495ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 367ms
     ✓ removes a stale sentinel when the rebase succeeds 380ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 482ms
     ✓ resolves a conflict in each of two replayed commits across rounds 408ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 365ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 511ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 406ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 461ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 438ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 423ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 413ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 310ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 375ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 346ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 361ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 420ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 492ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) when nothing landed since the base 313ms
       ✓ runs (0) with the landed path count once dev moved 545ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 586ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 354ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 506ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 759ms
     ✓ runs exactly one git push 647ms
     ✓ --set-upstream records the upstream 406ms
     ✓ refuses with no branch checked out 312ms
     ✓ --mode=dev refuses a feature checkout 306ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 809ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1246ms
     ✓ --require-ci pushes as-is when dev has not moved 522ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 960ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1523ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 498ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 643ms
     ✓ --mode=abort pushes when the branch has no open PR 502ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 392ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 363ms
     ✓ --open-pr carries the MCP answer and skips gh 478ms
     ✓ --mode=abort on dev pushes plainly without probing 516ms
     ✓ rejects an unknown mode 370ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1601ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 797ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 973ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2081ms
     ✓ skip-ci HEAD on the replay is refused 585ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1590ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2102ms
     ✓ a level local dev is a plain push, recording nothing extra 831ms
     ✓ a record with no commits pushes nothing 638ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 452ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 821ms
     ✓ a rewritten branch is refused, never forced 593ms
     ✓ refuses dev and main with exit 21 and pushes nothing 404ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 981ms
     ✓ refuses a detached HEAD (exit 5) 397ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 821ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 772ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 783ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 994ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 473ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1049ms
     ✓ an up-to-date branch is a no-op 716ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1022ms
     ✓ a fetch that fails exits 10 546ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 611ms
     ✓ scan-diff still reports a new skip when its test … 554ms
     ✓ scan-diff reports a skip moved onto a different t… 565ms
     ✓ scan-diff does not cancel a skip moved between am… 529ms
     ✓ scan-diff does not spend an unchanged duplicate t… 483ms
     ✓ scan-diff recognizes a renamed test file 468ms
     ✓ scan-diff recognizes a suite moved into a differe… 527ms
     ✓ scan-diff does not let unrelated additions hide a… 454ms
     ✓ scan-diff attributes deletion to its old test ins… 503ms
     ✓ scan-diff consumes each moved assertion once and … 527ms
     ✓ scan-diff does not match identical assertions fro… 511ms
     ✓ scan-diff does not match the same leaf test name … 516ms
     ✓ scan-diff does not match a same-named test with d… 514ms
     ✓ scan-diff does not match a same-named test with c… 456ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 500ms
     ✓ --paths with no match exits 1 456ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 351ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 607ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 657ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 461ms
     ✓ --marker reads a diff over 1 MiB 495ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 561ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 493ms
     ✓ scan-diff finds an added skip 682ms
     ✓ scan-diff ignores a skip predating the base 795ms
     ✓ scan-diff reports a disabled test with its line 585ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 569ms
     ✓ scan-diff ignores a removed comment in a test file 528ms
     ✓ scan-diff ignores an assertion moved within the file 533ms
     ✓ scan-diff still reports a removed assertion 560ms
     ✓ scan-diff reports an assertion re-added only outside the test file 523ms
     ✓ scan-diff finds an added pytest mark skip 590ms
     ✓ scan-diff finds an added unittest skip 545ms
     ✓ scan-diff finds an added bare skip call 522ms
     ✓ scan-diff ignores a quoted skip in a documentation file 550ms
     ✓ scan-diff ignores a marker literal in a non-test source file 542ms
     ✓ scan-diff ignores an assertion whose expectation changed 637ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 560ms
     ✓ scan-diff reports a deleted test file 550ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 411ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1113ms
     ✓ a title that already carries the marker is left alone 737ms
     ✓ with no open PR: pushes the marker commit and edits no title 789ms
     ✓ a re-run is deduped: no second marker commit 953ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1099ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 398ms
     ✓ --title-set skips gh entirely 685ms
     ✓ refuses dev and main (exit 21) 327ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1452ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2459ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1371ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2679ms
     ✓ continues only the explicitly recorded target through the public merge command 1678ms
     ✓ fetches the unseen feature head before classifying the base 1179ms
     ✓ fast forwards the feature before either base path is chosen 2462ms
     ✓ merges divergent feature tips without rebasing either side 1407ms
     ✓ continues the feature merge before starting a dev merge 2315ms
     ✓ publishes local code with a CI running head before bookkeeping 2753ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3949ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2862ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1839ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1402ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2431ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1354ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1530ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2270ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1338ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1331ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 933ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 889ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 531ms
     ✓ Path B once dev moved; --head checks a given commit 704ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 707ms
     ✓ --merge-docs merges dev when docs/ is behind 889ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 930ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1197ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1176ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 981ms
     ✓ --merge-docs skips an empty bkit:generate script 857ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 775ms
     ✓ --merge-docs never merges on dev itself 680ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1134ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1138ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1040ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1094ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 586ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1347ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1160ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1669ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1144ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1409ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1845ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1287ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1573ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1078ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 503ms
     ✓ exits 10 when the fetch fails 472ms
     ✓ refuses --merge-docs with --head, and an unknown --head 492ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1248ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1174ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1022ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1043ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1079ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1103ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 582ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 518ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3159ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 949ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1034ms
     ✓ a failed install stops ship (16) 912ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 977ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 904ms
     ✓ exits 10 when the fetch fails 677ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 426ms
     ✓ preserves unlanded file type changes in the shared landed comparison 463ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1019ms
     ✓ names only the file whose branch version never reached dev 1120ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1057ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1287ms
     ✓ a path under a directory named : that dev never touched is not reported landed 547ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 406ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 481ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2282ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2224ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1985ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2304ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4272ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4640ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 702ms
     ✓ local: names unpushed dev as the cause when the branch carries it 960ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1000ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1614ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1665ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1190ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6084ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1875ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1157ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1018ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 637ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2011ms
     ✓ land removes the worktree when only the copied .env is untracked 1751ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1287ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1462ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2278ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1497ms
     ✓ landPr refuses a main-based PR without retrying 488ms
     ✓ landPr refuses when the PR base is unknown 469ms
     ✓ PR not open (closed): stops (17) at once, no retry 606ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 518ms
     ✓ --attempt names the merge round in a fix commit 564ms
     ✓ commits a rewritten and a deleted tracked file 552ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 487ms
     ✓ reports undeclared and runs nothing with no scripts 354ms
     ✓ reports undeclared and runs nothing with an empty script 348ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 424ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 489ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 363ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 470ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 430ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 488ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 486ms

 Test Files  20 passed (20)
      Tests  2631 passed (2631)
   Start at  14:44:52
   Duration  230.08s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797223419135-99063-c14f837d121b-yteojU/reports/vitest-52459.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts dist/commands/workflow/decisions.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
