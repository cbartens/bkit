
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/summary.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/summary.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 235268ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2259ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4534ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4781ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 6660ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 10476ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3876ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2262ms
     ✓ uses tested on a local formal row with no source discriminator 5945ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9428ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7009ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9916ms
     ✓ diagnostic comparison runs each unchanged failed file once 3366ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2705ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1379ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2116ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2379ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 5427ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2926ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 8534ms
     ✓ does not attribute a later report generation to the original suite 3601ms
     ✓ compares distinct classes in one file with one runner invocation 3620ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 8466ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 3436ms
     ✓ keeps gate generations separate across resume and reused log retries 6696ms
     ✓ recognizes passing reports and custom logs by captured provenance 4064ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 9884ms
     ✓ rejects source edits and unsafe generated output claims 17496ms
     ✓ invalidates passing observations when source or capture changes during comparison 9235ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 5276ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1533ms
     ✓ a failing file absent at the base commit is the branch's 848ms
     ✓ no JUnit report reads unknown 315ms
     ✓ an undeclared bkit:test:file reads unknown 763ms
     ✓ a failed base install reads unknown and removes the worktree 849ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1236ms
     ✓ copies the worktreeCopy entries into the base checkout 1161ms
     ✓ no origin/dev ref reads unknown 467ms
     ✓ a base file run that writes no report reads unknown 979ms
     ✓ a missing required flag is a usage error 427ms
     ✓ a passing CI run at the exact base sha settles none without a local run 677ms
     ✓ a CI run that cannot settle the base falls back to the local run 6892ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1353ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1228ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1218ms
     ✓ the base test run does not inherit the hooks-off git config 1222ms
     ✓ adopt follows the run's runtimeWorktrees 2560ms
     ✓ worktreeInstall off reads unknown 494ms
     ✓ preserves pinned plain base numbers and nested-report case order 5701ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 4895ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 13671ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 7092ms
     ✓ refuses to overwrite a symlink target at --out 4513ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2402ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5010ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 381277ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 48519ms
     ✓ a foreign commit made mid-run never reaches the remote 42415ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 50510ms
     ✓ push from a level local dev is a plain push 3449ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 52154ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 44133ms
     ✓ two records on dev: each push selects its own FID's commits 48903ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2852ms
     ✓ close commit tree excludes foreign files 45239ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 43099ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 147201ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 372ms
     ✓ plan refuses to work in place on dev 329ms
     ✓ build refuses to work in place on dev 375ms
     ✓ design and plan in place on main are refused 468ms
     ✓ still adopts a cloud session branch whose upstream is main 494ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2244ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 520ms
     ✓ the adopted linked worktree holds the log directory 561ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 896ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2764ms
     ✓ says so when the adopted worktree has no hooks directory 1416ms
     ✓ does not report a ~ hooks directory that exists 1012ms
     ✓ names no package install for a missing hooks directory outside the checkout 956ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1172ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1357ms
     ✓ may debug in place on dev 589ms
     ✓ adopts in place when the session is already on feat/{fid} 352ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1187ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1483ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1286ms
     ✓ a new run of the same FID rewrites startSha 2089ms
     ✓ a resume of the same FID reuses the record 2006ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2720ms
       ✓ drops a commit id that is not on the branch 2259ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2410ms
       ✓ writes an empty commit list when the run has no run-commits row 2689ms
       ✓ ignores a row from before the open run started 2739ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3481ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3403ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3266ms
       ✓ ignores the row on origin/dev when the run there is closed 3363ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 3122ms
         ✓ wins over the row on origin/dev, which is then not needed 3344ms
         ✓ wins over the row in the checkout's own log while the run is open 2686ms
         ✓ still drops a commit id that is not on the branch 2971ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2700ms
         ✓ is ignored when it was parked for another workflow 3089ms
         ✓ is removed once the record is rebuilt 3067ms
         ✓ is removed when the live record already stands for the open run 2509ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1446ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1370ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1710ms
     ✓ a stale record without a lock is replaced 1866ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1308ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4629ms
     ✓ names inherited commits and ship recovery in the refusal 983ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1259ms
     ✓ ship names a missing feat branch 407ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1154ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 433ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 392ms
     ✓ fails with a fetch error when there is no origin to rebase onto 613ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 314ms
       ✓ checks no disk when there are no cleanup step files 645ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 721ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 698ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 382ms
     ✓ never commits an entry only the main checkout's copy list names 399ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 541ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 306ms
     ✓ tells a caller inside the removed worktree where to cd 417ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1259ms
       ✓ preserves staged-only mode during landed cleanup 1230ms
       ✓ preserves staged-only type during landed cleanup 1433ms
       ✓ preserves staged-only deletion during landed cleanup 1317ms
       ✓ removes landed staged content when both index and working contents are on dev 1217ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1546ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2851ms
         ✓ still refuses appended friction rows as uncommitted 1617ms
         ✓ still refuses friction rows alone as uncommitted 1416ms
         ✓ still refuses another dirty path as uncommitted 1946ms
         ✓ still refuses an edited committed row as uncommitted 1543ms
         ✓ still refuses a removed committed row as uncommitted 1526ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1473ms
       ✓ deletes the proved local and remote branch at their landed tips 1669ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1840ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2453ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2353ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1839ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1437ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 1081ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 664ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 321ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 825ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 353ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1653ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 330ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 405ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 614ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1068ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 497ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2626ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 744ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 531ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 997ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 313ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 64652ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1548ms
   ✓ preserves the requested event for selected-workflow verification 688ms
   ✓ requires selected other-workflow success at the exact pushed head 2250ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1171ms
     ✓ saves the failed job count without the capstone job 305ms
     ✓ a CI selection keeps the failed job names, capstone left out 510ms
     ✓ saves no failed job count when no job failed 326ms
     ✓ filters branch and PR discovery by configured workflow and exact head 596ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1808ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2346ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 305ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 306ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1930ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1354ms
     ✓ checks the named repository base and fails closed on missing evidence 450ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 386ms
     ✓ rejects MCP green runs from another workflow at the same head 308ms
     ✓ rejects MCP capstone jobs belonging to another run 372ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 464ms
     ✓ --fetch refreshes origin/<branch> before gating 480ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 474ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1101ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 406ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 594ms
     ✓ a failed re-trigger push names the cause in the log 552ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1066ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1693ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 619ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 419ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 576ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 532ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 721ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 884ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 431ms
     ✓ CLI: verdict JSON, body scan, exit codes 505ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 329ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1270ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 849ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 926ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 988ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 667ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 440ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1294ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 389ms
       ✓ without --repo no call gains a --repo flag 343ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2025ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 444ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 378ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 336ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 330ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 327ms
     ✓ debug: a failure test run is a failed run 372ms
     ✓ debug: a timed_out test run is a failed run 375ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 448ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 343ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 593ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 337ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 330ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2033ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 494ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 381ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 450ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 394ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 390ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 403ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 429ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 514ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 432ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests) 467421ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 469ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1673ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 330ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 643ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 312ms
     ✓ writes no limits for a workflow with no ask point 378ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 459ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 440ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 754ms
       ✓ a new run in the same chat gets its own session row 465ms
       ✓ names the host with no session field when the host sets no chat-id variable 707ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 947ms
       ✓ workflows start writes a session row with platform unknown when no host is found 684ms
       ✓ a run resumed in another host gets a second session row naming that host 1254ms
     ✓ opens the next run after a finished one, and after another workflow's run 850ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 601ms
     ✓ design / plan / build / debug book in the current worktree 487ms
     ✓ refuses when the lock is live, writing no row 332ms
     ✓ --lock-held checks the lock is ours 615ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 661ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 1189ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 500ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 540ms
     ✓ an OPEN decision of an earlier run never resurfaces 518ms
     ✓ an OPEN decision mid-build prints its header fields 508ms
     ✓ openDecision carries the Gate header 393ms
     ✓ openDecision carries the Source changed header 545ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 858ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 913ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 489ms
     ✓ openDecision gate is null without the header 460ms
     ✓ openDecision gate ignores a Gate line below the header 694ms
     ✓ reads Test attempt from a tests pause 620ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 4480ms
     ✓ workflows fail before the lock keeps the waiting next label 330ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 638ms
     ✓ merged ship failure preserves label order while replacing stale next labels 373ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1025ms
     ✓ writes no row when status.jsonl does not exist 509ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 459ms
     ✓ aborts a rebase only when one is in progress 1189ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1137ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 805ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1038ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1445ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1097ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1275ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 787ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2192ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 574ms
     ✓ --max-exceeded says a handover is due without any sentinel 487ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 530ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 421ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 522ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 311ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 305ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 426ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 429ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 435ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 448ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 398ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 310ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 431ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 358ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1780ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1823ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1033ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 957ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 954ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1011ms
     ✓ skips an error file in the log folder that is a directory 969ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1029ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 956ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 925ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 322ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 452ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 371ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 471ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 364ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 340ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 347ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 438ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 929ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 414ms
     ✓ bkit workflows fail treats an empty --next-step as absent 362ms
     ✓ a debug run in SOAK mode always needs a handover 703ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1451ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1687ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8707ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1006ms
       ✓ counts subagents of an earlier chat the run's session rows name 918ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1914ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 977ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2374ms
       ✓ records no context block, and still closes, outside a Claude Code session 1473ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1014ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1156ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 1182ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 930ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1583ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 989ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 771ms
     ✓ records ending held and publish false on the workflow-done row 872ms
     ✓ defaults the close row to ending done 824ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 916ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 850ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 865ms
     ✓ always writes the telemetry, whatever the runtime 926ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 695ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 755ms
     ✓ an unwritable stats path is logged and never fails the close 816ms
     ✓ appends the completeness row before the workflow-done row 1007ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 843ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 800ms
     ✓ writes one completeness row per close 1536ms
     ✓ leaves out the previous run's rows that share a second with this run's start 739ms
     ✓ still closes when the completeness check throws 817ms
     ✓ still closes when the completeness row write throws 832ms
     ✓ ship: run.pr, size of the squash commit, and coverage 979ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1725ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1103ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 960ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 3114ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 1174ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 3017ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1367ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 1319ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 1457ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1451ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1437ms
     ✓ --record-step writes the close step's row before workflow-done 1126ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1068ms
     ✓ --number without --outbox is a usage error 1082ms
     ✓ --flush is ship only 334ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1414ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1305ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1371ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1924ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 998ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 578ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 495ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3857ms
     ✓ --flush with nothing to record commits and pushes nothing 1665ms
     ✓ --flush carries the named worktree's logs into the dev commit 3194ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3308ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3937ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3517ms
     ✓ closePr titles the PR by the record it carries 3678ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17226ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6290ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6574ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4068ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3369ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3297ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4344ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3642ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5273ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15500ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3467ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3333ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 5357ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3909ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3474ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3949ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3973ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 4064ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3619ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3743ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3946ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 6093ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5983ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 6363ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 4036ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3849ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5484ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3953ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4019ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1159ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 894ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1298ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1222ms
       ✓ --ref, no push → route stop, no message 641ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 935ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3218ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3727ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2889ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3394ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2833ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2682ms
     ✓ --push on dev never carries a row whose references name another feature 2747ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2306ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 5453ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 3088ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1266ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7153ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3859ms
     ✓ preserves unlanded file deletions and ledger additions on close 6873ms
     ✓ preserves dirty work and uncertain branch evidence during close 4486ms
     ✓ preserves a local feature ref changed after its cleanup proof 6282ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3097ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2243ms
     ✓ a close that landed releases the lock 2947ms
     ✓ removes the worktree before it releases the lock 3263ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 5164ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15370ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5382ms
       ✓ closePr refuses when the PR base is unknown 2547ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2276ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 322ms
     ✓ names the branch, not the remote-tracking ref, in each URL 400ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 741ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 368ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 425ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1261ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 398ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 960ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 440ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 430ms
     ✓ a second run's record does not let this FID's close commit 503ms
     ✓ record is present after workflows close and before the push 1379ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2646ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2380ms
       ✓ a run closed by workflow-failed keeps no parked copy 1857ms
       ✓ a run closed by workflow-done keeps no parked copy 1990ms
       ✓ a FAILED run gets no row 2214ms
       ✓ a DONE run gets no row 2027ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2026ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 491ms
     ✓ --plan is appended when the file exists and skipped when it does not 306ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 524ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 850ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 654ms
     ✓ puts each --line after the summary, in flag order 749ms
     ✓ --summary prints the file and keeps a copy in --outbox 655ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 623ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 306ms
     ✓ a resumed start with another session keeps the run's first link 508ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 325ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1823ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 799ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1340ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 459ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1531ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 467ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 494ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 475ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 553ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 868ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 58584ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 429ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 320ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 383ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 405ms
     ✓ recommends Decide when the last round changed no source 386ms
     ✓ recommends Try again when the last round made progress 493ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 383ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 315ms
     ✓ Try again is offered for every base verdict 996ms
   ✓ decision provenance on new pauses (6)
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 338ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 758ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 583ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 5122ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2987ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3610ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2511ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 4766ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 2680ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 870ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2950ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1124ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 974ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 520ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 522ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 748ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 512ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 1127ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 402ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 589ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 372ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 673ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 690ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 586ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 672ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 515ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 143924ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 443ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 339ms
     ✓ re-asks for missing and empty reviewer reports without writing status 374ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3583ms
     ✓ requires nonempty unfenced reviewer sections 511ms
     ✓ repairs one review in place and completes the original attempt once 301ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 411ms
     ✓ requires local evidence for the Build producer named by its clamp log 1162ms
     ✓ finishes validated CI evidence rounds without local clamp records 481ms
     ✓ finishes a CI round only with its own failed job count 825ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 368ms
     ✓ done prints progressLine 300ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 605ms
     ✓ done --group writes group on the row 474ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 831ms
     ✓ build-group-start records parentSha and group 314ms
     ✓ carries extra fields, parsed as JSON when they are JSON 465ms
     ✓ reports a failed commit with exit 8 without writing the row 811ms
     ✓ a failed commit leaves no row staged in the index 415ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 579ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 423ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 617ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 350ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 628ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 395ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 612ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 423ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 368ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 309ms
       ✓ keeps derived text out of comment bodies and commit descriptions 355ms
     ✓ a true | false header field is true when any agent sets it true 478ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 343ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 519ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 624ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 687ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 549ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 624ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 899ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 619ms
     ✓ --post needs --number; without --post there is no tracker key 452ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 426ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 339ms
     ✓ --attempt-of checks the row carries the derived counter 445ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 627ms
     ✓ writeStepRow refuses when a recorded path changed 780ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 409ms
     ✓ writeStepRow appends its commit sha to the record 780ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 770ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 443ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 902ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 686ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1001ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 386ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1115ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 696ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 639ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 339ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 952ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 552ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 572ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 507ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 452ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1034ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 577ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 402ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 378ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 461ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 419ms
     ✓ the refusal names the recorded baseline to restore 462ms
     ✓ refuses a later code step that changes a BLOCKED change again 423ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 395ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 743ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 399ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 450ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 386ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 362ms
     ✓ the same contradicted finish run again adds no second task or row 499ms
     ✓ exit 11 adds a takeover while the owning task is open 422ms
     ✓ a mixed refusal names both tests and words the problem for each kind 547ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 465ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 394ms
     ✓ preserves the baseline blob in a legacy additive change record 426ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 830ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 504ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 683ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 754ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 400ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 344ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 664ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 562ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 726ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 504ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 712ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 404ms
     ✓ does not count an artifact the run found committed when it started 444ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 473ms
     ✓ commits a bkit.workflows change that only rewords comments 523ms
     ✓ commits a package.json change outside bkit.workflows 541ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 717ms
   ✓ bkit steps finish (28)
     ✓ counts a verify gap line ending Fixable with a code span 380ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 360ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 346ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1027ms
     ✓ the gaps-remediate and holistic steps build the output too 2182ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 579ms
     ✓ an empty bkit:generate script counts as undeclared 562ms
     ✓ a step that is not a code step never runs bkit:generate 523ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1216ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1265ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1461ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 879ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1171ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1454ms
     ✓ --commit=none does not run bkit:generate 309ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 863ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1957ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1273ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1074ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1518ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4330ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 2102ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1933ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 871ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1197ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 816ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1644ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1971ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2629ms
     ✓ refuses steps done for build-plan-tests in the build workflow 459ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1300ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 3551ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 1051ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 649ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 989ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 884ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 2097ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1516ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2057ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1451ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1113ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1506ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1351ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 599ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 906ms
     ✓ steps finish excludes same-round attempts from priorIds on a reformat retry 315ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 427ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 639ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 523ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 499ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 440ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 59290ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 375ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 328ms
     ✓ path containing a space is staged and committed 301ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 408ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 316ms
     ✓ --mode=stage stages the sweep but creates no commit 427ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 954ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 625ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 461ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 608ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 619ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 397ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 502ms
     ✓ commits a deleted literal file and a filename beginning with two dots 627ms
     ✓ commits a new dangling symlink as one file 460ms
     ✓ refuses removed directories and staged directory replacements without changing the index 599ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 494ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 490ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 614ms
     ✓ --path records its commit on the run's record, like every other commit mode 729ms
     ✓ a recorded ledger commits only the rows the run appended 865ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 887ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1161ms
     ✓ commitBookkeeping refuses when a recorded path changed 624ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 996ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 1787ms
     ✓ under --mode=commit counts the squashed paths as something to commit 1131ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 769ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 443ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 899ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 457ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 434ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 461ms
     ✓ a source file in the range: exit 7, path listed 339ms
     ✓ another FID's plan file in the range: exit 7 310ms
     ✓ from not an ancestor of to: exit 7 522ms
     ✓ unknown commit exits 3; a missing flag exits 2 301ms
   ✓ bkit ledgers append (25)
     ✓ append refuses an unknown or issues ledger 338ms
     ✓ append refuses a writer not listed for the kind 525ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 7845ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 336ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 358ms
     ✓ triage ignores another feature's deferral rows 305ms
     ✓ triage refuses a plan with no task blocks 307ms
     ✓ triage refuses a plan whose task blocks do not parse 311ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 837ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 397ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 675ms
     ✓ lands a standalone corrected candidate and reports the spend 433ms
     ✓ the correction-events file has mode 0600 416ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 438ms
     ✓ issues the same operation for rows whose keys are reordered 467ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 671ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 320ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 434ms
     ✓ is invisible to the record listing and removes by fid 577ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 419ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 393ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 1108ms
     ✓ real ledger append refuses supplied attribution without changing bytes 945ms
     ✓ an agent revision of an owner decision key is refused before any write 440ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 478ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 383ms
       ✓ real appended decision revisions reach only their run summary after resume 1840ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (129 tests) 27151ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 1557ms
     ✓ keeps each context's own section banner and drops every other context's 3749ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 527ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 817ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 392ms
     ✓ finalise totals a rendered fetch per context (table vs raw) 322ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 785ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 661ms
     ✓ --base narrows the range to the commits after a group's start sha 537ms
     ✓ diff from a group start covers only the group's commits 518ms
     ✓ an empty range writes a one-line note and zero numbers 514ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 820ms
     ✓ --reset-log empties the step's clamp log before the record lands 1486ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 662ms
     ✓ whole: nothing omitted and no copy kept 656ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 446ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 540ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 389ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 601ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 1027ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 1319ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 438ms
     ✓ context diff without --base leaves out an unpushed local dev commit 827ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 9947ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 436ms
     ✓ progress resumes from saved run 561ms
     ✓ progress loop attempts and grants 1542ms
     ✓ workflow progress command wiring progress specialized completion producers 4625ms
     ✓ workflow progress command wiring progress gate only completions 636ms
     ✓ progress excludes noncompletions 1268ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 8685ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1342ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 306ms
   ✓ bkit status invocation (10)
     ✓ binds group and attempt and registers setup, remediation and ship steps 396ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1141ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 320ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 28919ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 342ms
     ✓ skips a call made outside the run's worktree 459ms
     ✓ writes nothing when no run is active in the cwd 330ms
     ✓ a call launched from a git hook writes no engine-call row 1084ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1451ms
     ✓ branches anchor-read with a plan --file journals into the active run 309ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 800ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 621ms
     ✓ completes missing subagent attribution before a real append 569ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 321ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 738ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2707ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 744ms
     ✓ resolves a pending ledger intent after its invocation is stale 700ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 445ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 363ms
     ✓ prepares afresh when nothing landed and a foreign row followed 383ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 391ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 9673ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 2029ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1916ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 498ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1775ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 33001ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1922ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 4817ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 4079ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 838ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 4924ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 659ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4446ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 3062ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 2877ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 952ms
     ✓ a resumed build run moves nothing 1694ms
     ✓ a third run moves run 2's files into build-run-2 798ms
     ✓ a name clash in build-run-n fails the start and moves nothing 644ms
     ✓ context brief --next returns group 1 after the move 1113ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 6673ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 365ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 781ms
     ✓ challenge gate without --base sizes only the branch's own lines 328ms
   ✓ bkit challenge merge — shared findings integration (17)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 361ms
 ✓ .bkit/core/engine/commands/lib.test.ts (85 tests) 6377ms
   ✓ repo facts on a real repository (6)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 303ms
     ✓ a host-made linked worktree holds the run 403ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 339ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 739ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 819ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1015ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (421 tests) 1029ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (114 tests) 3353ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 6103ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 340ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 311ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 594ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 831ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 388ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (57 tests) 1490ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 1017ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 319ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (135 tests) 807ms
   ✓ buildSummary (38)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 441ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1575ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 71ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 558ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 345ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 451ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 58ms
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

 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 25ms
 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 53ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 606455ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2952ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 347456ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1727ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1254ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1187ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1561ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1736ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3153ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1418ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1013ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 791ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1027ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1123ms
     ✓ design installs dependencies like build and debug 882ms
     ✓ plan installs dependencies like build and debug 1150ms
     ✓ design stops on a failed install (5) 1006ms
     ✓ plan stops on a failed install (5) 862ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 778ms
     ✓ tracks origin/feat/{fid} when only the remote has it 955ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 746ms
     ✓ reports a package manager that could not run (127) apart from a failed install 859ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1892ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5219ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4770ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 3267ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2955ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 4959ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4500ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2551ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1583ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1731ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1749ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1620ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2854ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2852ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2561ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2697ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2877ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2859ms
     ✓ build: a leftover in a path with a space is set aside 2808ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2260ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2493ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3139ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2458ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2545ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2651ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2621ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1970ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1993ms
     ✓ build: restoring a file over a fully saved directory succeeds 1990ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1698ms
     ✓ build: saves an ignored submodule commit alone 4037ms
     ✓ build: saves an ignored submodule commit beside a source edit 3707ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4291ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3074ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3568ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2095ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2280ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2415ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2151ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 5132ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 3833ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2668ms
     ✓ build: honors a stable excludes file with different case in the config 4058ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2766ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 5029ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 4232ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3683ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 3428ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 4088ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 5863ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3457ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 3563ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2651ms
     ✓ build: a submodule with a changed commit survives resume 4337ms
     ✓ build: a submodule with an inner edit survives resume 3478ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2668ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3511ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2950ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3150ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2446ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 485ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1990ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1821ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 4893ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1763ms
     ✓ commits leftovers when a copy entry points outside the checkout 1271ms
     ✓ never commits the entries setup copies in from the main checkout 1301ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1572ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1142ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 996ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 834ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 956ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1193ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 915ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1118ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1254ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1320ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 567ms
     ✓ leaves a clean worktree's history alone 1442ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1579ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1954ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2088ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1906ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2138ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1580ms
     ✓ does not mark a resumed worktree it did not create 829ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 756ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 645ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 437ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1870ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1226ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 718ms

 Test Files  32 passed (32)
   Affected  32 of 278 test files (related to 3 files)
      Tests  3213 passed (3213)
   Start at  15:16:29
   Duration  607.21s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798175787113-2603-21566c970e1b-y7bhfF/reports/vitest-3452.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

(node:28373) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 565ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (135 tests) 1077ms
   ✓ buildSummary (38)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 554ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1517ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1224ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 615ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 539ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests) 317178ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 490ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1493ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 464ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 484ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 470ms
       ✓ workflows start writes a session row with platform unknown when no host is found 448ms
       ✓ a run resumed in another host gets a second session row naming that host 681ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 327ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 342ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1597ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 416ms
     ✓ merged ship failure preserves label order while replacing stale next labels 333ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 484ms
     ✓ writes no row when status.jsonl does not exist 301ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 360ms
     ✓ aborts a rebase only when one is in progress 695ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 532ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 529ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 513ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 498ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 382ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 408ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 364ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 769ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 891ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 854ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 676ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 661ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 552ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 670ms
     ✓ skips an error file in the log folder that is a directory 588ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 474ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 517ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 506ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 486ms
     ✓ a debug run in SOAK mode always needs a handover 337ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 674ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1052ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5482ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1050ms
       ✓ counts subagents of an earlier chat the run's session rows name 568ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1184ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 541ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1231ms
       ✓ records no context block, and still closes, outside a Claude Code session 471ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 479ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 502ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 433ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 538ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1054ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 547ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 423ms
     ✓ records ending held and publish false on the workflow-done row 418ms
     ✓ defaults the close row to ending done 454ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 554ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 531ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 636ms
     ✓ always writes the telemetry, whatever the runtime 488ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 385ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 473ms
     ✓ an unwritable stats path is logged and never fails the close 539ms
     ✓ appends the completeness row before the workflow-done row 559ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 439ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 451ms
     ✓ writes one completeness row per close 840ms
     ✓ leaves out the previous run's rows that share a second with this run's start 488ms
     ✓ still closes when the completeness check throws 618ms
     ✓ still closes when the completeness row write throws 692ms
     ✓ ship: run.pr, size of the squash commit, and coverage 647ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 847ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 575ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 560ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1555ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 948ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1771ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 720ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 699ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 743ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 618ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 530ms
     ✓ --record-step writes the close step's row before workflow-done 432ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 489ms
     ✓ --number without --outbox is a usage error 497ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 563ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 695ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 727ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 781ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 546ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1441ms
     ✓ --flush with nothing to record commits and pushes nothing 916ms
     ✓ --flush carries the named worktree's logs into the dev commit 1679ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1901ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2670ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2341ms
     ✓ closePr titles the PR by the record it carries 2067ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14378ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4310ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3569ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2255ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2166ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2018ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2203ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2325ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3306ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13306ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1414ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1434ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2214ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1623ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1514ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1896ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1913ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1813ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2105ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2473ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2296ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2907ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3288ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4111ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2210ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1876ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2531ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1873ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1796ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 497ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 357ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 488ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 470ms
       ✓ --ref, no push → route stop, no message 300ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 445ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1386ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1543ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1302ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1426ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1353ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1532ms
     ✓ --push on dev never carries a row whose references name another feature 1110ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1033ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2301ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1828ms
     ✓ --push commits in the named worktree, not the checkout it runs from 993ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5726ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3785ms
     ✓ preserves unlanded file deletions and ledger additions on close 6117ms
     ✓ preserves dirty work and uncertain branch evidence during close 5913ms
     ✓ preserves a local feature ref changed after its cleanup proof 5464ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3182ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2151ms
     ✓ a close that landed releases the lock 2543ms
     ✓ removes the worktree before it releases the lock 2832ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3093ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15114ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5249ms
       ✓ closePr refuses when the PR base is unknown 2801ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2141ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 312ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 822ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 528ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 312ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1722ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 397ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1205ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 804ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 606ms
     ✓ a second run's record does not let this FID's close commit 624ms
     ✓ record is present after workflows close and before the push 1082ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2272ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2761ms
       ✓ a run closed by workflow-failed keeps no parked copy 2626ms
       ✓ a run closed by workflow-done keeps no parked copy 4285ms
       ✓ a FAILED run gets no row 5100ms
       ✓ a DONE run gets no row 3561ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2635ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 341ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 311ms
     ✓ a run with no issue holds the prompt alone 338ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 623ms
     ✓ --plan is appended when the file exists and skipped when it does not 396ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 659ms
     ✓ a missing prompt file exits 13 428ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 496ms
     ✓ a grill file that was never appended is appended once, after a blank line 428ms
     ✓ a workflow with no grill file writes exactly the sections 551ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1760ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1527ms
     ✓ puts each --line after the summary, in flag order 840ms
     ✓ --summary prints the file and keeps a copy in --outbox 786ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 899ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 387ms
     ✓ a resumed start with another session keeps the run's first link 546ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 349ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1721ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1135ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1381ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 660ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1679ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 494ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 356ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 491ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 488ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 520ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 598ms

 Test Files  5 passed (5)
      Tests  602 passed (602)
   Start at  15:26:37
   Duration  318.10s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798175787113-2603-21566c970e1b-y7bhfF/reports/vitest-28364.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/summary.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
