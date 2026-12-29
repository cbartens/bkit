
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/authoring.md .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-ship.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .claude/commands/bkit-ship.md .cursor/commands/bkit-build.md .cursor/commands/bkit-ship.md .opencode/commands/bkit-build.md .opencode/commands/bkit-ship.md DETAILS.md dist/checks/before/repo.js dist/commands/workflow/counters.js dist/commands/workflow/status.js dist/commands/workflow/summary.js dist/install/modules/core.js dist/shared/settings.js docs/capabilities.md docs/data-schema.md docs/observability.md docs/testing.md package.json scripts/gate/bki … [bkit] line shortened, 19 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (up to 1200s), 3rd in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 2410, since 22:21:50), last run took 0m3s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 1 min so far) (up to 1200s), 3rd in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 2410, since 22:21:50), last run took 0m3s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 2 min so far) (up to 1200s), 3rd in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 2410, since 22:21:50), last run took 0m3s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 3 min so far) (up to 1200s), 3rd in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 2410, since 22:21:50), last run took 0m3s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 4 min so far) (up to 1200s), 3rd in line: in use by bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 2410, since 22:21:50), last run took 0m3s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 5 min so far) (up to 1200s), 1st in line: in use by bkit tests changed bkit:gate:changed — a consumer checkout (pid 93060, since 22:47:25), last run took 0m51s; bkit tests run bkit:gate:changed 1300-manager-s-answer build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 34257, since 22:05:20), last run took 0m1s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests | 1 failed) 81ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 3ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 1ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 1ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 2ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 2ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 2ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 2ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 3ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 1ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 1ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 0ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 1ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 1ms
     ✓ never force-pushes, with or without lease 1ms
     ✓ the Integrate push is a plain push of the locally merged branch 1ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 1ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 1ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 1ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 1ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 1ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 1ms
     ✓ every ship audit row is written through a command, into {STATUS} 2ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 1ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 1ms
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 1ms
     ✓ bkit-ship.md 1ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 1ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 1ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 1ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 1ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 1ms
   ✓ bkit-ship.md — dev writes live in commands (1)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 1ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 1ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 1ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 1ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 1ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 0ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 0ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 1ms
     ✓ flushes through bkit workflows handover --flush, once 0ms
     ✓ runs no git push, commit or second write of its own 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 1ms
     ✓ does not route any step back into the Failure Path 0ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 1ms
     ✓ gitignores routing sentinels in the rendered file and the template source 1ms
     ✓ wires bkit ledgers into exactly 1 bash region 1ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 2ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 1ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 1ms
     ✓ Step 10 MCP merge asserts base dev 0ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 1ms
     ✓ a ship on dev or main prints the engine refusal and stops 0ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 2ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 1ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 0ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 1ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 1ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 0ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 1ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 0ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 0ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 0ms
   ✓ ship conflict sentinel coverage (4)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 0ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 1ms
     ✓ bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 0ms
     ✓ bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line 0ms
   ❯ ship merge limit follows the Decision order when ask is false (2)
     ✓ a used-up merge limit with ask false stops with a handover 1ms
     × recommended merge Stop records its deciding step without confirming assumed items 10ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 72074ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 341ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1237ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 344ms
     ✓ the adopted linked worktree holds the log directory 407ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 373ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1406ms
     ✓ says so when the adopted worktree has no hooks directory 758ms
     ✓ does not report a ~ hooks directory that exists 551ms
     ✓ names no package install for a missing hooks directory outside the checkout 538ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 534ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 641ms
     ✓ may debug in place on dev 326ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 619ms
     ✓ debug in place on dev from a linked worktree records its own checkout 663ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 582ms
     ✓ a new run of the same FID rewrites startSha 812ms
     ✓ a resume of the same FID reuses the record 797ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1047ms
       ✓ drops a commit id that is not on the branch 1197ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 988ms
       ✓ writes an empty commit list when the run has no run-commits row 1033ms
       ✓ ignores a row from before the open run started 1244ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1604ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1783ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1494ms
       ✓ ignores the row on origin/dev when the run there is closed 1272ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1046ms
         ✓ wins over the row on origin/dev, which is then not needed 1314ms
         ✓ wins over the row in the checkout's own log while the run is open 992ms
         ✓ still drops a commit id that is not on the branch 1125ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1305ms
         ✓ is ignored when it was parked for another workflow 1400ms
         ✓ is removed once the record is rebuilt 1212ms
         ✓ is removed when the live record already stands for the open run 789ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 412ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 456ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 524ms
     ✓ a stale record without a lock is replaced 570ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 427ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1700ms
     ✓ names inherited commits and ship recovery in the refusal 371ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 453ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 444ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 651ms
       ✓ preserves staged-only mode during landed cleanup 592ms
       ✓ preserves staged-only type during landed cleanup 520ms
       ✓ preserves staged-only deletion during landed cleanup 517ms
       ✓ removes landed staged content when both index and working contents are on dev 525ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 658ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1142ms
         ✓ still refuses appended friction rows as uncommitted 599ms
         ✓ still refuses friction rows alone as uncommitted 480ms
         ✓ still refuses another dirty path as uncommitted 617ms
         ✓ still refuses an edited committed row as uncommitted 597ms
         ✓ still refuses a removed committed row as uncommitted 665ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 634ms
       ✓ deletes the proved local and remote branch at their landed tips 738ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1122ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1220ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1198ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1067ms
       ✓ still refuses as not-landed when a branch file differs from local dev 968ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 469ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 430ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 329ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 876ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 368ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1671ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 334ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 319ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 492ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 758ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1242ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 436ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1715ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 767ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 567ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1238ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 359ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 584ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 386ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 187375ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 335ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 306ms
     ✓ accepts section suffixes and ignores commented completion sections 737ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 319ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 380ms
     ✓ repairs two unfinished siblings individually before recording the review 445ms
     ✓ re-asks for missing and empty reviewer reports without writing status 633ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4690ms
     ✓ requires nonempty unfenced reviewer sections 746ms
     ✓ repairs one review in place and completes the original attempt once 497ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 352ms
     ✓ requires the recorded local test artifact when capture is derived 556ms
     ✓ requires local evidence for the Build producer named by its clamp log 1344ms
     ✓ finishes an empty changed test scope with no named artifact 370ms
     ✓ finishes validated CI evidence rounds without local clamp records 470ms
     ✓ finishes a CI round only with its own failed job count 685ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 400ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 487ms
     ✓ done --group writes group on the row 451ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 721ms
     ✓ carries extra fields, parsed as JSON when they are JSON 466ms
     ✓ reports a failed commit with exit 8 without writing the row 705ms
     ✓ a failed commit leaves no row staged in the index 596ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 890ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 645ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 852ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 427ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1015ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 380ms
     ✓ --ref reads the status file as committed on that ref, not from disk 431ms
     ✓ --ref exits 3 when the ref does not carry the status file 459ms
     ✓ fails on a placeholder left in the artifact 360ms
     ✓ fails when the row's verdict differs from the artifact's 411ms
     ✓ fails when the row does not list the artifact, or carries another attempt 337ms
     ✓ fails on a missing artifact 398ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 375ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 486ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 354ms
     ✓ records each challenge finding's goal in the step row's snapshot 343ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 531ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 842ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 682ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 573ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 435ms
       ✓ keeps derived text out of comment bodies and commit descriptions 599ms
       ✓ rejects overlapping artifact roles after attempt expansion 354ms
       ✓ rejects filesystem aliases across authored and derived roles 445ms
       ✓ requires copied evidence without reading it as authored content 365ms
       ✓ refuses missing and empty required copied evidence before a row is written 441ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 438ms
       ✓ a missing --derived-artifact is skipped and not recorded 395ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 430ms
     ✓ a true | false header field is true when any agent sets it true 552ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 361ms
     ✓ finishes debug-failure-remediate without a Strategy header 352ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 454ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 670ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 331ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 717ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1044ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 817ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 876ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1461ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 910ms
     ✓ --post needs --number; without --post there is no tracker key 500ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 377ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 739ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 517ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 384ms
     ✓ --attempt-of checks the row carries the derived counter 617ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1475ms
     ✓ writeStepRow refuses when a recorded path changed 1332ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 568ms
     ✓ writeStepRow appends its commit sha to the record 1201ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1160ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 608ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1389ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 954ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1443ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 673ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 2213ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1672ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 924ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 413ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1066ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 483ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 471ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 794ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 775ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1017ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 447ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 477ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 457ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 540ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 553ms
     ✓ the refusal names the recorded baseline to restore 483ms
     ✓ refuses a later code step that changes a BLOCKED change again 612ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 651ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1298ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 546ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 701ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 650ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 642ms
     ✓ the same contradicted finish run again adds no second task or row 811ms
     ✓ exit 11 adds a takeover while the owning task is open 608ms
     ✓ a mixed refusal names both tests and words the problem for each kind 726ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 710ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 462ms
     ✓ preserves the baseline blob in a legacy additive change record 435ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1000ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 770ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1073ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1140ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 557ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 564ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 946ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 964ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1238ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 653ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 1116ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 545ms
     ✓ does not count an artifact the run found committed when it started 771ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 356ms
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 436ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 797ms
     ✓ commits a bkit.workflows change that only rewords comments 757ms
     ✓ commits a package.json change outside bkit.workflows 731ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1146ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 345ms
     ✓ reads None under ## CRITICAL as zero items 338ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 369ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 326ms
     ✓ does not count a fenced line under ## CRITICAL as an item 379ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 400ms
     ✓ counts numbered items under ## CRITICAL 383ms
     ✓ counts plus items under ## CRITICAL 450ms
     ✓ counts a verify gap line ending Fixable with a trailing period 369ms
     ✓ counts a verify gap line ending Fixable with a code span 341ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 322ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 323ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 385ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-build-plan-verify report 373ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 405ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1892ms
     ✓ the gaps-remediate and holistic steps build the output too 3444ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 833ms
     ✓ an empty bkit:generate script counts as undeclared 843ms
     ✓ a step that is not a code step never runs bkit:generate 890ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2664ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 2515ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 2566ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1932ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1394ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1898ms
     ✓ --commit=none does not run bkit:generate 417ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 2294ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1814ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 2059ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1857ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2622ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 5803ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1811ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2329ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1881ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1865ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1315ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1652ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1326ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1230ms
     ✓ refuses steps done for build-plan-tests in the build workflow 373ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 897ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2145ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 731ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 491ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 688ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 596ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1897ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 2404ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1973ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1277ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1022ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1320ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 832ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 407ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 612ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 404ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 619ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 376ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 345ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 381ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 264865ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 500ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 15410ms
     ✓ every prompt and workflow has the three header blocks 400ms
     ✓ sync has nothing left to rewrite 10273ms
     ✓ every clause reaches the cut-off of one surface it applies to 1359ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 12854ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 13422ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 36658ms
   ✓ fully retired clauses (6)
     ✓ output-cap's sentence stays inline in the abort handover prompt 711ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every row's bullet is byte-identical across its carriers 589ms
     ✓ every label's rows list exactly the prompts that carry it 442ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 1298ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 41830ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 29917ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 39900ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 58817ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 68928ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1240ms
     ✓ runs code.ts through its declared gate in the built checkout 1395ms
     ✓ runs code.ts through its declared gate in the built checkout 1505ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2055ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2227ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1681ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1796ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1631ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1021ms
     ✓ runs the full gate for replayed debug code 1378ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1930ms
     ✓ installs local dependencies against the built target tree 1518ms
     ✓ runs the configured frozen install even without root dependencies 923ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 1067ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 990ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1012ms
     ✓ never pushes local dev commits missing from origin/dev 1409ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2997ms
     ✓ dev moved before every push: exhausted, nothing landed 4386ms
     ✓ any other refusal is returned, not retried 1418ms
     ✓ pushToDev replays a commit range onto origin/dev 1839ms
     ✓ a replay retries on the new dev when dev moved 2963ms
     ✓ pushToDev log line names what it lands 1517ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1489ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1792ms
     ✓ a push that fails without a server answer is returned once, never retried 1636ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1855ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1155ms
     ✓ lands from a clone whose fetch refspec omits dev 1852ms
     ✓ build throwing stops the landing and removes the throwaway checkout 635ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 2111ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 4967ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 3160ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 3001ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 1627ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 3198ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 118019ms
   ✓ closed workflow runs do not supply a slop base to the full gate 997ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 820ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3467ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1573ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 401ms
     ✓ expires a persisted helper when the Darwin boot session changes 330ms
     ✓ expires conservatively for unreadable Darwin identity null 390ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1635ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 399ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 333ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 424ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 387ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 347ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 353ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 305ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 313ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 323ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 612ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 455ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 439ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 328ms
     ✓ PASS is 0 failures with or without reports 529ms
     ✓ clears a previous attempt's reports before the gate runs 381ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 360ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 469ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1293ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 307ms
     ✓ numbers runs within the workflow's active run and per step 956ms
     ✓ tests run --file records the tested snapshot on its test-run row 346ms
     ✓ a FAIL test-run row records each failing case as file and name 383ms
     ✓ a PASS test-run row records no failed tests 1039ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 352ms
     ✓ preserves the formal result when local evidence capture is unavailable 1057ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1584ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1229ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1960ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1259ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1015ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 365ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1083ms
     ✓ changed-since refuses a sha that names no commit 325ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 927ms
     ✓ a deleted file that no file mentions passes and the log says so 680ms
     ✓ a failed importer search runs the whole check 904ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1008ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 724ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 703ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 581ms
     ✓ a failing required push gate leaves the failed marker 666ms
     ✓ uncommitted code blocks the receipt until it is committed 1057ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 687ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 377ms
     ✓ a planned test absent from a loaded report is a missing gap 315ms
     ✓ a file that fails to load is a red of kind red-not-loaded 520ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 340ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 430ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 543ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 314ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 702ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 335ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 356ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1354ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 619ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 628ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 773ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1029ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1262ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1295ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 850ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1563ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 829ms
     ✓ green: lists each gap kind, with the runner output 864ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1685ms
       ✓ green accepts an honoured exception for a never-written test file 469ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 406ms
       ✓ green keeps an excepted existing test that fails as not-green 592ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 636ms
       ✓ green clears an exception-only task from a human commit 506ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1008ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 926ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 683ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 301ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 535ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 663ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 726ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 645ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 889ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 383ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 353ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 525ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 423ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 407ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 394ms
     ✓ refuses a code conflict and aborts the rebase on the spot 422ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 651ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 399ms
     ✓ produces byte-identical output to merge=union 838ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 529ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 706ms
     ✓ refuses a lockfile whose regenerate command fails 450ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 653ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 614ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 380ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 391ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 407ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 601ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 360ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 878ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1176ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 305ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 533ms
     ✓ --mode=abort pushes when the branch has no open PR 393ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 316ms
     ✓ --open-pr carries the MCP answer and skips gh 383ms
     ✓ --mode=abort on dev pushes plainly without probing 397ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 638ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 682ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1875ms
     ✓ skip-ci HEAD on the replay is refused 487ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1143ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 861ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1141ms
     ✓ a fetch that fails exits 10 498ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 732ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 751ms
     ✓ scan-diff attributes deletion to its old test ins… 741ms
     ✓ scan-diff consumes each moved assertion once and … 875ms
     ✓ scan-diff does not match identical assertions fro… 940ms
     ✓ scan-diff does not match the same leaf test name … 1185ms
     ✓ scan-diff does not match a same-named test with d… 725ms
     ✓ scan-diff does not match a same-named test with c… 854ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 913ms
     ✓ --paths with no match exits 1 1108ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 706ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1410ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1243ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 774ms
     ✓ scan-diff ignores a removed comment in a test file 895ms
     ✓ scan-diff ignores an assertion moved within the file 894ms
     ✓ scan-diff still reports a removed assertion 1010ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1070ms
     ✓ scan-diff finds an added pytest mark skip 1152ms
     ✓ scan-diff finds an added unittest skip 902ms
     ✓ scan-diff finds an added bare skip call 879ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1174ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1053ms
     ✓ scan-diff ignores an assertion whose expectation changed 820ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1096ms
     ✓ scan-diff reports a deleted test file 954ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 629ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 5309ms
     ✓ publishes local code with a CI running head before bookkeeping 5079ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7045ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4190ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3268ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4242ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2352ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2682ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4356ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2495ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2437ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1841ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1665ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 955ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2955ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2888ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2949ms
     ✓ --merge-docs skips an empty bkit:generate script 1354ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1520ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1843ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2956ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1962ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2586ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3258ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1656ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 592ms
     ✓ exits 10 when the fetch fails 620ms
     ✓ refuses --merge-docs with --head, and an unknown --head 672ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1813ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1860ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1426ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1979ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2507ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1802ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1121ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1294ms
     ✓ a failed install stops ship (16) 1065ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1051ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 998ms
     ✓ exits 10 when the fetch fails 805ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 601ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3493ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2736ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2440ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1847ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 6198ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 594ms
     ✓ reports undeclared and runs nothing with an empty script 873ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1011ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1190ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 841ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 350ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1408ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 347ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 367ms
     ✓ aborts a rebase only when one is in progress 504ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 483ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 537ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 510ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 503ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 348ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 452ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 339ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 862ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 309ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1287ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1006ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 432ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 408ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 395ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 406ms
     ✓ skips an error file in the log folder that is a directory 420ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 427ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 440ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 424ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 411ms
     ✓ a debug run in SOAK mode always needs a handover 323ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 774ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 787ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3290ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 378ms
       ✓ counts subagents of an earlier chat the run's session rows name 356ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 731ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 380ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 985ms
       ✓ records no context block, and still closes, outside a Claude Code session 401ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 379ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 568ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 385ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 381ms
     ✓ records ending held and publish false on the workflow-done row 372ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 319ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 348ms
     ✓ an unwritable stats path is logged and never fails the close 327ms
     ✓ appends the completeness row before the workflow-done row 372ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 360ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 403ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 598ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 351ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 345ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 774ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 407ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 566ms
     ✓ --number without --outbox is a usage error 553ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 671ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 325ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 455ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1828ms
     ✓ --flush with nothing to record commits and pushes nothing 1067ms
     ✓ --flush carries the named worktree's logs into the dev commit 1928ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2275ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3138ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3203ms
     ✓ closePr titles the PR by the record it carries 3570ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17324ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5432ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5248ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3723ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3409ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3719ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3292ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3456ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5233ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16155ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3103ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3076ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2140ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1016ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4698ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3073ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4394ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3149ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2676ms
     ✓ a close that landed releases the lock 3571ms
     ✓ removes the worktree before it releases the lock 3576ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 431ms
     ✓ names the branch, not the remote-tracking ref, in each URL 375ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1013ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 468ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 445ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 395ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1886ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 729ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3326ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3973ms
       ✓ a run closed by workflow-failed keeps no parked copy 3873ms
       ✓ a run closed by workflow-done keeps no parked copy 3895ms
       ✓ a FAILED run gets no row 3583ms
       ✓ a DONE run gets no row 3495ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3436ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 430ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 725ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1001ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 325ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 494ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1839ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 552ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1014ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 411ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1229ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 370ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 451ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 414ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 615ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 732ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1473ms
     ✓ saves the failed job count without the capstone job 516ms
     ✓ a CI selection keeps the failed job names, capstone left out 1125ms
     ✓ counts the capstone job when it is the only failed job 728ms
     ✓ saves no failed job count when no job failed 498ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1151ms
     ✓ freezes explicit workflow run attempt and all failed job pages 498ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2514ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2038ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2036ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1810ms
     ✓ checks the named repository base and fails closed on missing evidence 821ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 514ms
     ✓ rejects MCP green runs from another workflow at the same head 693ms
     ✓ rejects MCP capstone jobs belonging to another run 1178ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 1021ms
     ✓ --fetch refreshes origin/<branch> before gating 699ms
     ✓ exit 12 failed steps (10)
       ✓ bkit.testing.ciGenerated adds steps to the floor 370ms
     ✓ tells an API error (20) from no run (10) 326ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 303ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 820ms
       ✓ a source change past the validated head refuses (17) and names the path 302ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 444ms
       ✓ a validated sha that is not an ancestor refuses (17) 349ms
   ✓ bkit runs wait (10)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 566ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 924ms
     ✓ a failed re-trigger push names the cause in the log 539ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1272ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1775ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 604ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 461ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 866ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 765ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 395ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1105ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 694ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 716ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 449ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 347ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1319ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 404ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 314ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 480ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 337ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 322ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1698ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 417ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 316ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 357ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 433ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 425ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 520ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 527ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower rewrites both ceilings and keeps each reason 305ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 923ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 689ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 730ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 414ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 487ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1587ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 47999ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 643ms
     ✓ names each net-new and worsened finding in the log and the JSON 459ms
     ✓ fails on a net score rise with no net count change 405ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 452ms
     ✓ treats a net score at or below 0.001 as float noise 316ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 331ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 305ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 360ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 323ms
     ✓ exits 4 on a dropped net field instead of silently passing 360ms
     ✓ exits 4 on no summary instead of silently passing 370ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4029ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1114ms
     ✓ a genuinely new finding fails the gate 1007ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 921ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 913ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 312ms
     ✓ fails when vale sync cannot restore the required styles 330ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 370ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 360ms
     ✓ exits 1 naming the files outside, whatever the commit message says 384ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 721ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 417ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 340ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 32456ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 2614ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1969ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 333ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 312ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 302ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2325ms
     ✓ does not fall back through a malformed later success receipt 1429ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 914ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 994ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 963ms
     ✓ a gate that has not finished leaves no failed receipt 630ms
     ✓ the restore step leaves another worktree's .failed file alone 569ms
     ✓ a pending attempt whose process is gone is not treated as running 2039ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1843ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 677ms
     ✓ does not record a committed tree 616ms
     ✓ records no proof for a failed gate or lighter gate 860ms
     ✓ requires integration proof when integration is declared 1027ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2025ms
> [bkit] TRUNCATED HERE — 69 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1054ms
     ✓ counts files committed since --base 696ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 855ms
     ✓ runs nothing and exits 0 when no file changed 472ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 439ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4567ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2558ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 933ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1259ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 769ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2289ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1074ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1018ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 9796ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 359ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1127ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 380ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 18878ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 399ms
     ✓ counts commits behind origin/dev and the divergence age 315ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 480ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 474ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 423ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1532ms
     ✓ a refused dev push is logged, never fails the close 1308ms
     ✓ an unreachable remote is logged, never fails the close 408ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 6053ms
   ✓ bkit tasks currency (6)
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 331ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1337ms
     ✓ runGit names ENOBUFS when output passes the limit 665ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 635ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1132ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ preserves records and reports an unread remainder when no continuation is available 506ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 322ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2421ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 4347ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1348ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 304ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 353ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1921ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 2191ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 336ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 413ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 1585ms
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
> [bkit] TRUNCATED HERE — 477 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1421ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 160ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 95ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 200ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (26 tests) 137ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 156ms
> [bkit] TRUNCATED HERE — 110 lines omitted. Dropped content was NOT read.
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 142 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship merge limit follows the Decision order when ask is false > recommended merge Stop records its deciding step without confirming assumed items
AssertionError: expected '---\ndescription: "Ship Feature — Aut…' to contain 'Recommended: none — only you can acce…'

- Expected
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
+ - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
+ - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
+ - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
+   - **If** a step, tool or command still fails, or a gate cannot pass → **Failure Path**.
+ - **Sandbox recovery:** **If** the host reports a sandbox or permission denial:
+   - Retry the same operation once through the host's approval mechanism only when permitted.
+   - **If** approval is pending → pause the operation.
+   - **If** approval is denied or unavailable → **Failure Path**.
+   - Verify the retry's exit status and required outputs.
+   - **If** the retry succeeds:
+     - Continue from the interrupted sub-step.
+     - Do not enter **Failure Path** for the recovered denial.
+ - **Read-only helper recovery:** **If** an agent-authored, read-only helper has a logic error:
+   - Confirm the failed and corrected operations only read existing inputs and print to stdout.
+   - **If** either operation writes, has other side effects **or** uncertain effects → its explicit failure route or **Failure Path**.
+   - Correct the helper and retry once with the same inputs and intended read.
+   - Keep the retry limit across helper rewrites and tool switches.
+   - Verify the retry's exit status and required output for correctness and completeness.
+   - **If** the retry fails **or** its output is unverified → **Failure Path**.
+   - Resume the interrupted sub-step after verification, without **Failure Path**.
+ - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
+ - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
+ - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+ - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
+ - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
+ - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
+ - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
+ - **Failure boundary:** Enter Failure Path when the applicable recovery budget is exhausted, a required check still fails, required information or authorization is unavailable, or recovery cannot proceed safely. Recovery never weakens or skips tests or gates, or grants approval. A recovered command error alone does not fail the workflow.
+ - **Recovery precedence:** A specific recovery route supplies its own limit and eligibility before the generic two-correction route. Optional model telemetry unavailability is diagnostic, while missing author or run authority or required substantive evidence blocks the affected action. A permission escalation follows its existing authorization policy, never the generic correction allowance.
+
+ **Contract:** The terms between this agent and whoever runs it.
+
+ - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
+ - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+ - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
+ - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
+ - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+ - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
+ - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+ - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
+
+ <!-- bkit:tracker github start -->
+
+ - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
+ - **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+ - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`. NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
+
+ <!-- bkit:tracker github end -->
+ <!-- bkit:tracker linear start -->
+
+ - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
+ - **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+ - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`). NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof.
+
+ <!-- bkit:tracker linear end -->
+ <!-- bkit:tracker jira start -->
+
+ - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
+ - **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+ - **Comments:** The engine appends routine reports to its own progress comment per session, and posts attention and terminal reports as new comments. Comment, fallback and friction failures are nonfatal: log best-effort friction and continue. **If** `tracker.done` = false and `commentFile` exists → post one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`). NEVER edit prior tracker content or rebuild the body. A missing file or failed fallback counts as attempted, never blocking. Every comment gate needs an attempt or skip. **If** `SESSION_DIR` is not held → re-run Step 1's `repo info`, hold `sessionDir` as `SESSION_DIR`, and keep `--session-dir` on the call because `bkit issues comment` requires workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
+
+ <!-- bkit:tracker jira end -->
+ <!-- bkit:tracker true start -->
+
+ - **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
+ - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
+
+ <!-- bkit:tracker true end -->
+
+ - **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+
+ **Rules:** Copied word for word from `.agents/rules.md`.
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
+ ---
+
+ ## 🤖 Failure Path
+
+ **Single-write contract:** Every step before the flush creates no git object. Never route back to the **Failure Path**: log the error and continue to the flush.
+
+ 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md` (ship: `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md`). `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, only the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{WORKTREE_PATH}` is not held, `--stderr-file` also for a non-shell failure; drop `--token` when `{LOCK_TOKEN}` is empty, `--pr` when `{PR_NUMBER}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Abort any in-progress rebase or merge, record the failure, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held), clear sentinels — **state only, no `add` / `commit` / `push`**; a MERGED PR moves the issue to `bkit:merged` plus `bkit:failed`, else the prior phase label persists:
+    ```bash
+    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded --pr={PR_NUMBER} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md" --stderr-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+    ```
+    Drop `--next-step` when `NEXT_STEP` is not held.
+    Route:
+    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
+      - **If** the manager declines → re-run with `--escalate-declined`.
+    - **If** exit 8 **and** `handoff` = owner:
+      - Ask `question` verbatim. Use the available host question tool when permitted, or ask intact in plain text.
+      - Record the wait (`"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate`) → end turn → wait for the answer.
+      - After the owner replies, record the answer (`"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`).
+      - **If** the owner allows → run `grantCommand`, then **STOP** and hand control back to the manager.
+      - **If** the owner stops → re-run with `--escalate-declined`.
+    - **If** exit 3 → **STOP** and report the missing episode.
+    - **If** exit 17 → **STOP** and report the missing or invalid escalate setting.
+    - **If** exit 0 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
+    - **Else** → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+ 2. <!-- bkit:tracker true start -->
+    **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
+    <!-- bkit:tracker true end -->
+ 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
+ 4. Write the run's diff to the file the agent reads (a failure leaves it out):
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
+    ```
+    **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
+    Context: You are a subagent in the Ship Debug phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
+ 5. **If** `SUMMARY_VERDICT` = FAIL → read `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md` now, because the flush removes the worktree.
+    Flush the run's book to `dev` as one commit and one push. **Skip if** `FID` **or** `YYYYMM` is empty. Drop `--worktree` when `WORKTREE_PATH` is not set:
+    ```bash
+    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --flush --worktree="{WORKTREE_PATH}"
+    ```
+    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
+    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
+    **If** the push failed → do not claim success on the tracker.
+ 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end --> **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
+
+ ---
+
+ ## 🤖 Step 1 — Start Workflow
+
+ 1. Resolve repo and branch:
+    ```bash
+    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info --fetch
+    ```
+    Hold `bkit` as `BKIT`, `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as initial `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `sessionDir` as `SESSION_DIR`, `bkitAdvisory` as `BKIT_ADVISORY`.
+    **If** `BKIT_ADVISORY` != null → emit advisory `[bkit-ship] {BKIT_ADVISORY}`.
+    <!-- bkit:tracker true start -->
+    Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+    <!-- bkit:tracker true end -->
+ 2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issue and the `FID` it names:
+    ```bash
+    "{BKIT}" fids parse --prompt-file="{SESSION_DIR}/prompt.md"
+    ```
+    <!-- bkit:tracker true start -->
+    **If** exit 8 → ask the owner in this session using the available host question tool when permitted, or intact in plain text, with no tests or edits: `**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?`, then one option per `ambiguous` issue (`Use {issue} — the run works on {issue}`) and `Stop — nothing changes; the run can be started again`, lettered in that order, then `Recommended: none — only you know which issue you meant` and `Default if unanswered: the run waits for you; the run stops when nobody can be asked`, then `Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.` Write no status row; end turn → wait for the answer; no status file yet. On a pick, write the issue reference with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"`; on `Stop` → **STOP**; never the **Failure Path**.
+    <!-- bkit:tracker true end -->
+    Hold `fidNamed` as `FID_NAMED`. Hold `issue` as `ISSUE_ID`, `ref` as `REF`.
+    <!-- bkit:tracker false start -->
+    Log `Tracker not wired — proceeding without issue ID.`
+    <!-- bkit:tracker false end -->
+    <!-- bkit:tracker true start -->
+    **If** `ISSUE_ID` empty → recover `ISSUE_ID` from the branch, `{FID}` = `FID_NAMED`, else the `BRANCH` suffix; `FID_NAMED` null and `BRANCH` != `feat/{FID}` → as exit 0 with `issueId` null:
+    ```bash
+    "{BKIT}" fids parse --branch="feat/{FID}"
+    ```
+    Route:
+    - **If** exit 0 and `issueId` non-null → hold `issueId` as `ISSUE_ID`.
+    - **Issue-less:** **If** exit 0 and `issueId` null → set `ISSUE_ID=""` → emit the no-issue warning once `FID` is held; NEVER create a tracker issue.
+    - **If** exit 3 → **Action needed — Branch name:** rename `BRANCH` to `feat/{lowercase-slug}`, or name an issue. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" re-run this block; never the **Failure Path**.
+    - **Else** → **Failure Path**.
+    <!-- bkit:tracker true end -->
+ 3. <!-- bkit:tracker true start -->
+    **Skip if** `ISSUE_ID` empty (`STATE`, `LABELS` empty; input artifact built from session prompt alone). Read the issue into `{SESSION_DIR}`:
+    ```bash
+    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --session-dir="{SESSION_DIR}"
+    ```
+    Hold `state` as `STATE`, `labels` as `LABELS`, `title` as `TITLE`, `url` as `URL`. **If** exit 80 → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json`.
+    <!-- bkit:tracker true end -->
+    <!-- bkit:tracker false start -->
+    No tracker wired → `STATE`, `LABELS`, `DESCRIPTION`, `COMMENTS` all empty; input artifact built from session prompt alone.
+    <!-- bkit:tracker false end -->
+ 4. Resolve `FID` — never borrow another feature's `FID` from a leftover lock or the newest bucket.
+    <!-- bkit:tracker true start -->
+    **If** `ISSUE_ID` empty → drop `--title-file`.
+    <!-- bkit:tracker true end -->
+    ```bash
+    "{BKIT}" fids resolve --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}" --title-file="{SESSION_DIR}/issue-facts.json"<!-- bkit:tracker true end --> --workflow=ship
+    ```
+    Route:
+    - **If** exit 0 → hold `fid` as `FID`; one `FID` for all artifacts.
+    - **If** exit 4 → **Failure Path** listing `fids` (name the `FID` in the session prompt to pick one).
+    - **If** exit 9 → **Action needed — Issue reference:** name the issue as `#N`, its key or its URL. Then say "continue". Write no status row; end turn → wait for the answer; no status file yet. On "continue" write the named reference with the file-write tool to `{SESSION_DIR}/owner-answer.md`, re-run `fids parse --prompt-file="{SESSION_DIR}/owner-answer.md"` and this block on it; never the **Failure Path**.
+    - **Else** → **Failure Path**.
+ 5. Detect the runtime:
+    ```bash
+    "{BKIT}" runtime detect --fid="{FID}"
+    ```
+    Hold `runtimeWorktrees` as `RUNTIME_WORKTREES`.
+ 6. Acquire concurrency lock:
+    ```bash
+    "{BKIT}" locks acquire --kind=workflow --workflow=ship --fid="{FID}"
+    ```
+    Route: hold `token` as `LOCK_TOKEN`, `month` as `YYYYMM`. Follow `route`: `go` → next sub-step; `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row, because the other run is healthy and keeps its lock; no `route` → **Failure Path**.
+ 7. Resolve `SHIP_BRANCH`, then create or resume the worktree, or adopt it in place (no rebase — Path A). This runs straight after the lock, so every later failure has a book to keep its record in. `--branch` = the branch the session prompt names, dropped when it names none:
+    <!-- bkit:tracker true start -->
+    **If** `ISSUE_ID` empty → drop `--issue`.
+    <!-- bkit:tracker true end -->
+    ```bash
+    "{BKIT}" worktrees setup --workflow=ship --fid="{FID}" --month="{YYYYMM}" --detect --branch="{PROMPT_BRANCH}"<!-- bkit:tracker true start --> --issue="{ISSUE_ID}"<!-- bkit:tracker true end -->
+    ```
+    Route:
+    - **If** exit 0 → hold `worktreePath` as `WORKTREE_PATH` and `branch` as `SHIP_BRANCH`.
+      - **If** `branchWarning` non-null → emit it → continue.
+    - **If** exit 7 (a ship of `dev` or `main`) → print the engine's refusal as the final message → release the lock → **STOP**; never the **Failure Path**.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
+      ```bash
+      "{BKIT}" locks release --kind=workflow --workflow=ship --fid="{FID}" --month="{YYYYMM}" --token="{LOCK_TOKEN}" >/dev/null
+      ```
+    - **Else** → **Failure Path**.
+ 8. Enter the worktree and find where the run books:
+    ```bash
+    cd "{WORKTREE_PATH}" || exit 1
+    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
+    ```
+    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
+    Open the run and record the runtime:
+    ```bash
+    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
+    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
+    "{BKIT}" runtime row --workflow=ship --file="{STATUS}" >/dev/null || exit 1
+    "{BKIT}" runtime assert --workflow=ship --file="{STATUS}" >/dev/null
+    ```
+    Hold `run` as `RUN`.
+    Update `BRANCH` = `SHIP_BRANCH`, and carry `SHIP_BRANCH` to every later step.
+ 9. <!-- bkit:tracker true start -->
+    **Skip if** `ISSUE_ID` empty. Compute the label transition and board move. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per current `LABELS` entry:
+    ```bash
+    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
+    ```
+    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`. Null → hold `--label` snapshot as `LABELS`.
+    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
+    <!-- bkit:tracker true end -->
+ 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
+     ```bash
+     mkdir -p "{OUTBOX}" || exit 1
+     "{BKIT}" repo preflight --owner-repo="{OWNER_REPO}"
+     ```
+ 11. <!-- bkit:tracker true start -->
+     **Skip if** `ISSUE_ID` empty. Post the step comment:
+     ```bash
+     "{BKIT}" issues comment --post --file="{STATUS}" --issue="{ISSUE_ID}" --workflow=ship --workflow-heading --step-number=1 --step-title="Start Workflow" --owner-repo="{OWNER_REPO}" --tree="{BRANCH}"
+     ```
+     <!-- bkit:tracker true end -->
+
+ ### 🔒 Gate 1 — Start Workflow
+
+ ```bash
+ "{BKIT}" steps gate --workflow=ship --step=ship-start-workflow --progress-number=1 --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}<!-- bkit:tracker true start --> --issue="{ISSUE_ID}"<!-- bkit:tracker true end --> --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=BRANCH={BRANCH} --placeholder=RUNTIME_WORKTREES={RUNTIME_WORKTREES}
+ ```
+
+ - [ ] Mechanical checks passed (`steps gate`)
+ - [ ] Issue comment attempted when applicable
+ - [ ] Issue resolved
+ - [ ] Worktree ready and run opened
+ - [ ] Outbox created
+
+ <!-- bkit:tracker true start -->
+
+ - [ ] Issue update attempted
+
+ <!-- bkit:tracker true end -->
+
+ ---
+
+ ## 🤖 Step 2 — Verify PR (Worktree Setup + Regression Guard)
+
+ 1. Write the input file — session prompt, issue text, plan (when present):
+    <!-- bkit:tracker true start -->
+    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
+    <!-- bkit:tracker true end -->
+    ```bash
+    "{BKIT}" workflows input --workflow=ship --fid={FID} --run={RUN} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md"<!-- bkit:tracker true start --> --description-file="{SESSION_DIR}/issue-description.md" --comments-file="{SESSION_DIR}/issue-comments.json"<!-- bkit:tracker true end --> --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
+    ```
+ 2. Find the branch's PR — open first, then merged:
+    Reconcile and publish before probing or opening a PR, including on resume:
+
+    ```bash
+    "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
+    ```
+
+    Route — first match wins:
+    - **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 2 → Step 4 sub-step 2.
+    - **If** exit 0 → hold `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD` → publish the resulting local head before sweep/docs bookkeeping.
+      ```bash
+      BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain --set-upstream --ahead-of=origin/dev >/dev/null
+      ```
+      Route:
+      **If** exit 81 → end turn, re-run this block. **If** another non-zero exit → **Failure Path**.
+    - **Else** → **Failure Path**.
+
+    ```bash
+    "{BKIT}" prs probe --head="{SHIP_BRANCH}" --base=dev --state=all --ship-entry --owner-repo="{OWNER_REPO}"
+    ```
+
+    Hold `number` as `PR_NUMBER`, `baseRefName` as `PR_BASE`, and hold `state`.
+    **If** exit 80 **or** `runtimeGithubCli` = false → read open PRs first, then merged PRs through MCP, independently reread the selected PR, and write `{ ownerRepo, headRefName, baseRefName: "dev", pr }` to `{OUTBOX}/ship-entry-facts.json`. `pr` is the complete `PrInfo` shape (`number`, `url`, `state`, `baseRefName`, `headRefName`, `headRefOid`, `title`, `mergeCommit`, `mergeable`), or null when neither exists. Record the single transport transition under **gh MCP fallback**, then use the engine's result:
+
+    ```bash
+    "{BKIT}" prs probe --head="{SHIP_BRANCH}" --base=dev --state=all --ship-entry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-entry-facts.json"
+    ```
+
+    Missing or mismatched facts → **Failure Path** before opening or merging anything. A merged PR with extra feature work returns exit 1: open a new PR, preserving that work.
+    Route — first match wins:
+    - **If** exit 0 **and** `PR_BASE` != dev → **Failure Path**.
+    - **If** exit 0 → sub-step 3.
+    - **If** exit 1 → open a PR and set `SHIP_OPENED_PR` = true. Write the title `feat({FID}): {summary}` to `{SESSION_DIR}/pr-title.txt` with the file-write tool:
+
+      ```bash
+      BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain --set-upstream --ahead-of=origin/dev >/dev/null || exit $?
+      OPEN_EXIT=0
+      "{BKIT}" prs open --fid="{FID}" --title-file="{SESSION_DIR}/pr-title.txt" --issue="{ISSUE_ID}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --file="{STATUS}" --workflow=ship --note="⚠️ PR opened by /bkit-ship — no PR existed for this branch." || OPEN_EXIT=$?
+      case "$OPEN_EXIT" in 0 | 80) "{BKIT}" status meta --file="{STATUS}" --workflow=ship --opened-pr >/dev/null || exit 1 ;; esac
+      exit "$OPEN_EXIT"
+      ```
+
+      Route:
+      - **If** exit 81 → end turn, re-run this block.
+      - **If** exit 0 → continue with the next instruction.
+      - **If** exit 80 → `create_pull_request` with the printed `title`, `base` and `head`, and the content of the printed `bodyFile` as `body`.
+      - **Else** → **Failure Path**.
+
+      Re-run the `bkit prs probe` above.
+      Hold `number` as `PR_NUMBER`, `baseRefName` as `PR_BASE`, and hold `state`.
+      Assert `PR_NUMBER` non-empty and `PR_BASE` = dev. **If** the assertion fails → **Failure Path**.
+
+    - **Else** → **Failure Path**.
+
+ 3. Route:
+    - **If** `state` = MERGED → record the resume marker → Step 11:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=ship-merged-on-entry >/dev/null
+      ```
+    - **Else** → next sub-step.
+ 4. Read the PR's head SHA:
+    ```bash
+    "{BKIT}" prs probe --number="{PR_NUMBER}"
+    ```
+    Hold `headRefOid` as `ENTRY_HEAD`.
+    Assert `ENTRY_HEAD` non-empty.
+ 5. **If** `SHIP_OPENED_PR` = true → wait for CI on the new PR first, then assert its check rollup green:
+    ```bash
+    "{BKIT}" runs wait --pr="{PR_NUMBER}" --until=present --budget-s=120 || exit $?
+    WAIT_EXIT=0
+    "{BKIT}" runs wait --pr="{PR_NUMBER}" --until=completed || WAIT_EXIT=$?
+    [ "$WAIT_EXIT" -le 1 ] || exit "$WAIT_EXIT"
+    "{BKIT}" prs checks --number="{PR_NUMBER}"
+    ```
+    Hold `failed` as `CHECKS_FAILED`. `failed` counts only checks that concluded red; `cancelled` counts checks that finished without a verdict. Route:
+    - **If** exit 81 → end turn, re-run this block.
+    - **If** exit 0 → next sub-step.
+    - **If** exit 1 **and** `CHECKS_FAILED` > 0 (a check concluded red: the CI run is red) → hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
+    - **If** exit 80 → read the check runs for the PR head with `pull_request_read` (`get_check_runs`), or `actions_list` runs for the head SHA:
+      - **If** any check concluded failure, timed out, startup failure or error (a commit status of `error`), and is not cancelled, action required or stale → hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
+      - **If** there is no check, **or** any check is pending → **Failure Path**.
+      - **If** any check is cancelled, action required or stale → **Failure Path**.
+      - **Else** → next sub-step, only when every check passed (success, neutral or skipped).
+    - **Else** (the rollup is unreadable) → **Failure Path**.
+ 6. Finish (bookkeeping to `$BOOK_ROOT`, no branch commit):
+    ```bash
+    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
+    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
+    ```
+ 7. Run **List and Defer Assumed Items** → Step 3.
+
+ ### 🔒 Gate 2 — Verify PR
+
+ ```bash
+ "{BKIT}" steps gate --file="{STATUS}" --workflow=ship --step=ship-worktree-setup --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md"
+ ```
+
+ - [ ] Mechanical checks passed (`steps gate`, `steps finish`)
+ - [ ] PR found or opened
+ - [ ] Entry head read, PR CI checked
+
+ ---
+
+ ## 🤖 List and Defer Assumed Items
+
+ 1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
+    ```bash
+    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
+    ```
+    **If** `decisions pending` exits non-zero → **Failure Path**.
+    Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+    **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+ 2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+ 3. Write a `needs-decision` deferral for every listed item:
+    ```bash
+    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
+    ```
+    **If** `decisions pending` exits non-zero → **Failure Path**.
+    Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+    Return to Step 2.
+
+ ### 🔒 Gate — List and Defer Assumed Items
+
+ - [ ] Assumed items listed (`decisions pending`)
+ - [ ] Every item reported, nobody asked
+ - [ ] Each item deferred (`decisions pending --defer`)
+
+ ---
+
+ ## 🤖 Step 3 — Base Check
+
+ 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
+    ```bash
+    "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
+    ```
+    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
+    ```bash
+    BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain --set-upstream --ahead-of=origin/dev >/dev/null
+    ```
+    Route:
+    **If** exit 81 → end turn, re-run this block. **If** another non-zero exit → **Failure Path**.
+    Compute the merge-aware feature coverage state:
+    ```bash
+    "{BKIT}" branches sync --feature-state --month="{YYYYMM}" --fid="{FID}"
+    ```
+    Hold `featureCodeState` as `FEATURE_CODE_STATE`. Non-zero exit → **Failure Path**. Bookkeeping commits and proven automatic base-only merges retain coverage. New feature commits, imported feature merges and semantic conflict resolutions invalidate coverage. Unproven merge results remain in the state. Record this exact state with each successful sweep/docs completion below; read those rows from `{STATUS}` on resume.
+ 2. Route:
+    - **If** `BASE_PATH` = A → Step 5 (skip integration — dev has not moved; no `bkit:generate`, because CI fails on a stale generated file and Step 10 regenerates when that is the only failure).
+    - **If** `BASE_PATH` = B → Step 4 (integration required; its merge runs `bkit:generate`).
+    - **Else** → **Failure Path**.
+
+ ### 🔒 Gate 3 — Base Check
+
+ ```bash
+ "{BKIT}" steps gate --workflow=ship --step=ship-regression-guard --file="{STATUS}" --progress-number=3 --placeholder=BASE_PATH={BASE_PATH}
+ ```
+
+ - [ ] Ancestor verdict determined
+
+ ---
+
+ ## 🧠 Step 4 — Integrate (Path B only)
+
+ **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
+
+ 1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits uncommitted work, auto-resolves ledgers, lockfiles, generated registers, embedding-doc generated blocks and `.bkit/version`, runs any declared `bkit:generate`, and leaves other conflicts for sub-step 2. No commit carries a skip token, so sub-step 3 starts CI at the merged head:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
+    ```
+    Hold `outcome` as `MERGE_OUTCOME`, `pending` as `PENDING`, `target` as `MERGE_TARGET`, and `head` as `CODE_HEAD` and `ENTRY_HEAD`. Set `RECONCILE_NEXT` empty for this dev integration.
+    Route:
+    - **If** exit 0 **and** `MERGE_OUTCOME` = merged → sub-step 3.
+    - **If** exit 0 **and** `MERGE_OUTCOME` = current → Step 5. `dev` has not moved since Step 3.
+    - **If** exit 24 → the merge is still in progress with the `PENDING` paths conflicted → sub-step 2.
+    - **Else** → **Failure Path**. The block aborted the merge and wrote the sentinel.
+ 2. Resolve the conflicts the block left:
+    1. **Subagent:** Invoke `@bkit-ship-conflict-resolve` using `Agent` tool:
+       Context: You are a subagent in the Ship phase. A merge of the engine-recorded target `{MERGE_TARGET}` is in progress with conflicts outside the ledgers, the lockfile, the generated register, the embedding docs and the install record: `{PENDING}`. Continue only this target. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `{STATUS}`.
+       Update: Conflicted source files.
+       Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-conflict-resolve.md`.
+    2. Finish (bookkeeping to `$BOOK_ROOT`):
+       ```bash
+       "{BKIT}" steps finish --workflow=ship --step=ship-conflict-resolve --file="{STATUS}" --agent=bkit-ship-conflict-resolve --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-conflict-resolve.md" --commit=none --number=4 --post --title="Integrate (Path B)"
+       ```
+    3. **If** `verdict` = PASS → sub-step 3. The subagent's re-run of the block committed the merge.
+       **Else** → **Failure Path** (non-mechanical conflict → handover).
+ 3. Push the merged branch. The merge adds commits on top of the pushed head, so the push is plain, NEVER forced:
+
+    ```bash
+    BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
+    ```
+
+    Route:
+    - **If** exit 81 → end turn, re-run this block.
+    - **If** exit 0 → continue with the next instruction.
+    - **Else** → **Failure Path**.
+
+    **If** `RECONCILE_NEXT` is held → return there and reconcile again. **Else** → refresh `ENTRY_HEAD` and `CODE_HEAD` with `git rev-parse HEAD` → Step 5, which recomputes coverage after the integration and any conflict resolution.
+
+ ### 🔒 Gate 4 — Integrate
+
+ - [ ] Path classified
+ - [ ] `origin/dev` merged locally (`branches sync --merge`), never rebased
+ - [ ] Subagent invoked (`@bkit-ship-conflict-resolve`, no inline work)
+ - [ ] Mechanical checks passed (`steps finish`)
+ - [ ] Merged branch pushed plain
+
+ ---
+
+ ## 🤖 Step 5 — Deferred Sweep
+
+ Recompute coverage immediately before deciding whether to reuse the sweep:
+
+ ```bash
+ "{BKIT}" branches sync --feature-state --month="{YYYYMM}" --fid="{FID}"
+ ```
+
+ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failure Path**.
+
+ 1. Read the latest successful `ship-feature-coverage` row for `step=ship-deferred-sweep` from `{STATUS}`. **If** its recorded feature-code state matches `FEATURE_CODE_STATE` and its artifact still exists → reuse it and skip to Step 6. **If** the state changed, differs or is missing → invoke the sweep again below. Never reuse a completion from a different feature state.
+ 2. Check for the plan:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" fids plans --fid="{FID}" --month="{YYYYMM}"
+    ```
+    Hold `source` as `PLAN_SOURCE`.
+    Warn when no plan exists:
+    ```bash
+    if [ "{PLAN_SOURCE}" = none ]; then
+      echo "[bkit-ship] WARNING no plan at docs/plans/{YYYYMM}/{FID}-plan.md — sweeping best-effort against ship-input-{RUN}.md"
+    fi
+    ```
+    Write the run's diff to the file the agent reads:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
+    ```
+    Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
+    ```bash
+    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
+    ```
+    **Subagent:** Invoke `@bkit-ship-deferred-sweep` using `Agent` tool:
+    Context: You are a subagent in the Ship phase. Pre-merge completeness gate. FID: `{FID}`. Diff base: `origin/dev` — run `bkit branches scan-diff --disabled-tests --base=origin/dev`. Its ledger appends run under invocation `{INVOCATION}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Read: `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/{FID}-design.md` (if present), `{STATUS}`, `docs/deferrals.jsonl` (whole rows for `reason`, `references` and `description`), glob `docs/plans/{YYYYMM}/logs/{FID}/*-plan-verify*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/*-challenge*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/*-summary.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md`.
+ 3. Finish (bookkeeping to `$BOOK_ROOT`):
+    ```bash
+    "{BKIT}" steps finish --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md" --commit=none --number=5 --post --title="Deferred Sweep"
+    ```
+ 4. Route:
+    - **If** `verdict` = PASS → record the covered feature-code state → Step 6:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=ship-feature-coverage --field=step=ship-deferred-sweep --field="featureCodeState={FEATURE_CODE_STATE}" >/dev/null || exit 1
+      ```
+    - **If** `verdict` = FAIL → write the `.deferred-blocked` sentinel below under `BOOK_ROOT`, then **Failure Path**.
+      ```bash
+      touch "{BOOK_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/.deferred-blocked"
+      ```
+    - **Else** → **Failure Path**.
+
+ ### 🔒 Gate 5 — Deferred Sweep
+
+ - [ ] Reconciled feature-code state compared with recorded sweep coverage
+ - [ ] Subagent invoked (`@bkit-ship-deferred-sweep`, no inline work)
+ - [ ] Mechanical checks passed (`steps finish`)
+
+ ---
+
+ ## 🧠 Step 6 — Update Docs & Summary
+
+ Refresh coverage again before deciding whether to reuse the docs artifact:
+
+ ```bash
+ "{BKIT}" branches sync --feature-state --month="{YYYYMM}" --fid="{FID}"
+ ```
+
+ Hold the current `featureCodeState` as `FEATURE_CODE_STATE`; non-zero exit → **Failure Path**.
+
+ Read the latest successful `ship-feature-coverage` row for `step=ship-update-docs` from `{STATUS}`. **If** its recorded feature-code state matches `FEATURE_CODE_STATE` and the docs artifact exists → reuse it and skip sub-steps 1-3. **If** the state changed, differs or is missing → run the docs agent again. Always refresh the summary in sub-step 4.
+
+ 1. Write the FID's whole deferral lines, with `reason`, `references` and `description`, to the `Pending Items` artifact:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context ledger-scan --terms="{FID}" --source=docs/deferrals.jsonl --artifact="{OUTBOX}/ship-pending-items.md" --fid={FID} --step=ship-update-docs --reset-log >/dev/null || exit 1
+    ```
+ 2. **Subagent:** Invoke `@bkit-ship-update-docs` using `Agent` tool:
+    Context: You are a subagent in the Ship phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/*.md` (excluding `*-summary.md` / `*-handover.md`), `{OUTBOX}/ship-pending-items.md`.
+    Update: Doc files.
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-update-docs.md`.
+    Documentation maintenance findings stay in the ship summary next to the edits; a missing document is reported and the ship continues.
+ 3. Wait for the subagent to complete. Then append the `SHIPPED` row to the worktree ledger, re-render the mechanical `roadmap-status` board from it, and finish the step (bookkeeping to `$BOOK_ROOT`). The block exits 1 when the row did not land:
+    ```bash
+    "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=ship --fid="{FID}" --step=ship-update-docs --strict >/dev/null || exit 1
+    "{BKIT}" steps finish --workflow=ship --step=ship-update-docs --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-update-docs.md" --commit=none || exit 1
+    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=ship-feature-coverage --field=step=ship-update-docs --field="featureCodeState={FEATURE_CODE_STATE}" >/dev/null || exit 1
+    ```
+ 4. Write `ship-summary.md` from this run's status rows and the PR's size:
+    ```bash
+    "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}
+    ```
+    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
+    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
+ 5. Finish (bookkeeping to `$BOOK_ROOT`):
+    ```bash
+    "{BKIT}" steps finish --workflow=ship --step=ship-summary --file="{STATUS}" --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --commit=none --number=6 --post --title="Update Docs & Summary" --link-ref=dev --comment-body
+    ```
+ 6. Route:
+    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 7.
+    - **Else** → **Failure Path**.
+
+ ### 🔒 Gate 6 — Update Docs & Summary
+
+ - [ ] Subagent invoked (`@bkit-ship-update-docs`, no inline work)
+ - [ ] `workflows summary` printed a verdict
+ - [ ] Ledger row appended and roadmap board re-rendered
+ - [ ] Mechanical checks passed (`steps finish`)
+ - [ ] Failing summary displayed
+
+ ---
+
+ ## 🤖 Step 7 — Prune Skills
+
+ 1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+    ```bash
+    "{BKIT}" skills prune
+    ```
+    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
+ 2. Finish (bookkeeping to `$BOOK_ROOT`):
+    ```bash
+    "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+    ```
+
+ ### 🔒 Gate 7 — Prune Skills
+
+ - [ ] Feature-specific skills pruned, warnings narrated
+ - [ ] Logs retained
+ - [ ] Mechanical checks passed (`steps finish`)
+
+ ---
+
+ ## 🤖 Step 8 — Commit + Push Bookkeeping
+
+ 1. Record the step on the code head, then commit the bookkeeping (`--scope=pr`: docs, logs, ledgers, skill removals):
+    ```bash
+    "{BKIT}" steps finish --workflow=ship --step=ship-bookkeeping-push --file="{STATUS}" --commit=none --number=8 --post --title="Commit + Push Bookkeeping" --tree="{SHIP_BRANCH}" || exit 1
+    "{BKIT}" ledgers commit --month="{YYYYMM}" --fid="{FID}" --scope=pr --mode=commit --message="docs({FID}): ship bookkeeping bkit [skip ci]"
+    ```
+    Hold `parentSha` as `CODE_HEAD`.
+ 2. **If** the printed `outcome` = committed → push, and NEVER force:
+    ```bash
+    BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
+    ```
+    Route:
+    - **If** exit 81 → end turn, re-run this block.
+    - **If** exit 0 → continue with the next instruction.
+    - **Else** → **Failure Path**.
+
+ ### 🔒 Gate 8 — Commit + Push Bookkeeping
+
+ - [ ] Mechanical checks passed (`steps finish`)
+ - [ ] Bookkeeping committed (`ledgers commit`)
+ - [ ] Branch pushed
+
+ ---
+
+ ## 🤖 Step 9 — Re-validate
+
+ **If** `RECONCILE_REQUIRED` = true → clear it → Step 3 before validation. A previous `DONE` row alone never proves coverage of imported feature code.
+
+ 1. Resolve the head CI must pass at. The block re-validates when the code moved **or** `REVALIDATE_REASON` = `gate-refusal`: it probes for a run at it first, dispatches only when none, and waits for it to complete. Drop `--reason` when `REVALIDATE_REASON` is empty:
+
+    ```bash
+    "{BKIT}" runs revalidate --pr="{PR_NUMBER}" --require-reconciled --entry-head="{ENTRY_HEAD}" --code-head="{CODE_HEAD}" --branch="{SHIP_BRANCH}" --month="{YYYYMM}" --fid="{FID}" --file="{STATUS}" --reason="{REVALIDATE_REASON}" --repo="{OWNER_REPO}"
+    ```
+
+    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
+    Route:
+    - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → Step 3.
+      - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+    - **If** exit 0 → continue with the next instruction.
+    - **If** exit 81 → end turn, re-run this block.
+    - **Else** → **Failure Path**.
+
+    Hold `validatedHead` as `VALIDATED_HEAD`.
+
+ ### 🔒 Gate 9 — Re-validate
+
+ ```bash
+ "{BKIT}" steps gate --workflow=ship --step=ship-bookkeeping-push --file="{STATUS}" --progress-number=9 --placeholder=VALIDATED_HEAD={VALIDATED_HEAD}
+ ```
+
+ - [ ] Validated head resolved
+ - [ ] CI re-validated (`runs revalidate`)
+
+ ---
+
+ ## 🤖 Step 10 — Merge Gate + Merge PR
+
+ 1. Assert the gate at the PR's current head with CI checked at `VALIDATED_HEAD`. This gate is the ONLY merge precondition. It writes the pre-merge snapshot first, refuses titles with a skip token (18), and records refusals in `{STATUS}`:
+    ```bash
+    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fetch --fresh-base --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
+    ```
+    **If** exit 80 **or** `runtimeGithubCli` = false → read the PR, Actions and `dev`-vs-`VALIDATED_HEAD` comparison via MCP. The engine must establish `base.ref` = `dev`; a mismatch takes **Failure Path**. Write `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", pr, ci: { workflowRuns, jobs }, base: { ref: "dev", sha, comparedHead, status } }` to `{OUTBOX}/ship-gate-facts.json` with full Actions payloads, every jobs page, fresh `base.sha`, run `id` / `path` (or `workflow_id`) / `head_sha` / `head_branch` matching `VALIDATED_HEAD` and `headRefName`, and job `run_id` / `head_sha`. Reread the PR and base, record the fallback transition, and fail on missing or mismatched evidence before re-running:
+    ```bash
+    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
+    ```
+    Route:
+    - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+    - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → Step 3.
+      - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+    - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → Step 3.
+      - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+    - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
+      - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
+    - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
+    - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+        ```bash
+        "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+        ```
+        Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+        - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
+          ```bash
+          BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
+          ```
+
+          Route:
+          - **If** exit 81 → end turn, re-run this block.
+          - **If** exit 0 → continue with the next instruction.
+          - **Else** → **Failure Path**.
+
+          Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
+
+        - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+      - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
+    - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+ 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:
+    <!-- bkit:tracker true start -->
+    **Skip if** `ISSUE_ID` empty. Re-read the issue:
+    ```bash
+    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+    ```
+    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
+    <!-- bkit:tracker true end -->
+    ```bash
+    "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+    ```
+    Route:
+    - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+    - **If** exit 80 **or** `runtimeGithubCli` = false:
+      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
+      - **If** the gate refuses → take sub-step 1's route.
+      - Only exit 0 authorizes `merge_pull_request` (`sha` = `GATE_HEAD`, skip-token-free subject, empty body).
+      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
+      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
+        ```bash
+        "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+        ```
+      - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+    - **Else** → **Failure Path**.
+ 3. Finish (bookkeeping to `$BOOK_ROOT`):
+    ```bash
+    "{BKIT}" steps finish --workflow=ship --step=ship-merge-pr --file="{STATUS}" --verdict={MERGE_VERDICT} --failures={MERGE_FAILURES} --attempt=next --commit=none --number=10 --post --title="Merge Gate + Merge PR"
+    ```
+    Hold `attempt` as `MERGE_ATTEMPT`.
+ 4. Route:
+    - **If** `state` = MERGED → Step 11.
+    - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
+      - **If** exit 0 → Step 9.
+      - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
+    - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
+      ```bash
+      "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
+      ```
+      Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
+      - **If** exit 0 → Step 3.
+      - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+    - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+
+ ### 🔒 Gate 10 — Merge Gate + Merge PR
+
+ - [ ] Merge gate asserted (`runs gate`)
+ - [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+ - [ ] Used-up merge step sent to the **Merge Question**
+ - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
+ - [ ] PR merge attempted (`prs merge`)
+ - [ ] Mechanical checks passed (`steps finish`)
+
+ ---
+
+ ## 🤖 Merge Question
+
+ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+
+ 1. Route — first match wins:
+    - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
+    ```bash
+    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
+    ```
+ 2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
+    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
+    - The merge options:
+      ```text
+      A) Stop — the run ends here with a handover; the next run resumes here
+      B) Try again — one more set of merge attempts runs
+      ```
+    - Then `Recommended: A) Stop — step {n}: {reason}`, then `Default if unanswered: the run waits for you`.
+    - End with `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
+
+    Record the wait → end turn → wait for the answer:
+
+    ```bash
+    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
+    ```
+
+    Record each reply before anything else:
+
+    ```bash
+    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
+    ```
+
+    A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+    - **If** the answer is `Try again` → grant one more full merge allowance, clear `LIMIT_NEXT` and `NEXT_STEP`, and go to the step `LIMIT_NEXT` named:
+      ```bash
+      "{BKIT}" counters grant --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --point=ship.merge --file="{STATUS}" --workflow=ship >/dev/null || exit 1
+      ```
+    - **If** the answer is `Stop` → step 3.
+    - **Else** → answer the reply and ask Q1 again, then record the wait and end the turn:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
+      ```
+
+ 3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
+    ```
+    **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
+    Context: Ship phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote the question and answer, ending with `Stopped by {the owner|the recommendation}; run stays IN_PROGRESS. /bkit-ship {FID} resumes at Step 10.` **If** `NEXT_STEP` is held → add `Next step: {NEXT_STEP}` last.
+    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
+    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+    Push the record, never to a branch with an open PR:
+    ```bash
+    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+    ```
+    Route:
+    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
+    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+ 4. Release the lock. NEVER run `workflows fail`:
+    ```bash
+    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
+    ```
+    **If** `NEXT_STEP` is held → end the final message with `Next step: {NEXT_STEP}`.
+    **STOP**, no further downstream steps.
+
+ ### 🔒 Gate — Merge Question
+
+ - [ ] Asked only in a session with `ship.merge.ask` = true; with false, the recommended Stop recorded (`decisions record`)
+ - [ ] Wait and reply recorded (`status row`)
+ - [ ] Used-up limit given one more allowance only on `Try again` (`counters grant`)
+
+ ---
+
+ ## 🤖 Step 11 — Update Local Dev
+
+ **Run only if** `state` = MERGED.
+
+ 1. Fast-forward local `dev` to `origin/dev`, then finish:
+    ```bash
+    "{BKIT}" branches sync-dev || exit 1
+    "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
+    ```
+
+ ### 🔒 Gate 11 — Update Local Dev
+
+ - [ ] Local `dev` synced (`branches sync-dev`)
+ - [ ] Mechanical checks passed (`steps finish`)
+
+ ---
+
+ ## 🤖 Step 12 — Close Workflow
+
+ 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
+    ```bash
+    "{BKIT}" runs gate --squash-of="{PR_NUMBER}" --repo="{OWNER_REPO}" --capstone-only --record="{STATUS}" --wait
+    ```
+    Route:
+    - **If** exit 0 → hold `head` as `SQUASH_SHA` → sub-step 2.
+    - **If** exit 81 → end turn, re-run this block.
+    - **If** exit 12 → the squash commit's CI is red. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
+    - **Else** → **Failure Path**.
+ 2. Close the run. The block keeps the summary in the outbox, lands `docs({FID}): ship DONE bkit [skip ci]` on `dev` (or opens a `ship-close/{FID}` PR), releases the lock, and returns to `REPO_ROOT`. Guarded cleanup removes only clean, landed worktrees and local or remote branches at their inspected tip, preserves dirty or unlanded work, and reports retained paths and refs without blocking close or lock release:
+    <!-- bkit:tracker true start -->
+    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
+    <!-- bkit:tracker true end -->
+    ```bash
+    "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+    cd "{REPO_ROOT}"; exit $rc
+    ```
+    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
+ 3. <!-- bkit:tracker true start -->
+    **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
+    ```bash
+    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
+    ```
+    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
+    <!-- bkit:tracker true end -->
+ 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
+ 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
+
+ ### 🔒 Gate 12 — Close Workflow
+
+ ```bash
+ "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
+ ```
+
+ **If** `CLOSE_VIA` = close-pr-open → drop `--ref`, and gate with `--file="{STATUS}"`.
+
+ - [ ] Squash-merge CI waited for and capstone green (`runs gate --wait`)
+ - [ ] Close landed (`workflows close`)
+ - [ ] Guarded cleanup and retained paths/refs reported, back in the repo root
+ - [ ] Mechanical checks passed (`steps gate`)
+ - [ ] Logs retained
+ - [ ] Final return displayed
+
+ <!-- bkit:tracker true start -->
+
+ - [ ] Issue update attempted
+ - [ ] Artifact link list and telemetry report posted
+
+ <!-- bkit:tracker true end -->
+

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1262:18
    1260|     expect(unattended).not.toMatch(/--confirm|--reject|TEST EXCEPTION|…
    1261|     const ship = readShip();
    1262|     expect(ship).toContain("Recommended: none — only you can accept it…
       |                  ^
    1263|     expect(ship).toContain("Default if unanswered: written as a needs-…
    1264|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 203 passed (204)
      Tests  1 failed | 10562 passed | 3 skipped (10566)
   Start at  22:48:24
   Duration  532.19s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798202599523-67533-d6897b0faded-QdnOcS/reports/vitest-31217.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798202599523-67533-d6897b0faded-QdnOcS/reports/node-31214.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (67.86325ms)
  ok   keeps high and critical, drops moderate
  ok   a custom blocking table changes what blocks
  ok   an advisory with no acceptance is missing
  ok   accepted, in-date advisories pass
  ok   an acceptance is valid through its expiry day, expired the day after
  ok   an acceptance past its severity's limit is too long
  ok   an acceptance for an advisory no longer reported is stale
  ok   a row with no reason, a bad date, or a repeat is invalid
  ok   a report with no advisories has nothing to block
  ok   classifies a report as ok
  ok   classifies an unreachable registry by its network code
  ok   a registry that answered badly is a failure, not unreachable
  ok   empty or non-JSON output is a failure

13 passed, 0 failed
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (64.992666ms)
✔ format skips a changed symlink instead of failing on it (646.452209ms)
✔ format still fails a changed regular file prettier would rewrite (795.969458ms)
✔ passes the limit args to the node --test stage (914.282375ms)
✔ a changed workflow or prompt file runs the text ceiling test (110838.533166ms)
✔ a changed or deleted rules master runs the text ceiling test (62.234958ms)
✔ a deleted tracked prompt file runs the text ceiling test (51.656292ms)
✔ a missing ceiling test file fails the named stage when a text path changed (49.540125ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (54.633083ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (45.628458ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (19.032625ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1331.064166ms)
✔ prose stage passes on a clean changed covered .md file (1260.788333ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (720.198334ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (898.716ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3213.307292ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1440.725541ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1339.21825ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.846541ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (646.46325ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (84.709833ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (414.562458ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (244.369875ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (215.929375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (175.556708ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (279.788208ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (226.8245ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (207.152416ms)
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 123810.993084

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798202599523-67533-d6897b0faded-QdnOcS/reports/bats-mEb7kc tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 19 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 22 ms
ok 3 stub: the response selector is cleared before running its body # in 17 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 26 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 26 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 21 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 17 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 27 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 15 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 39 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 64 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 504 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 278 ms
ok 14 refresh drops a file deleted in the index from the build # in 243 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 301 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 162 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 96 ms
ok 18 an absent doc is built from the starter # in 74 ms
ok 19 a doc with one marker stops the run and is not written # in 75 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 75 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 72 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 71 ms
ok 23 the sweep prints the summary line the lane greps for # in 346 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 15 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/authoring.md .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/core/workflows/bkit-build.md .bkit/core/workflows/bkit-ship.md .bkit/instructions.md .bkit/version .bkit/workflows.md .claude/commands/bkit-build.md .claude/commands/bkit-ship.md .cursor/commands/bkit-build.md .cursor/commands/bkit-ship.md .opencode/commands/bkit-build.md .opencode/commands/bkit-ship.md DETAILS.md dist/checks/before/repo.js dist/commands/workflow/counters.js dist/commands/workflow/status.js dist/commands/workflow/summary.js dist/install/modules/core.js dist/shared/settings.js docs/capabilities.md docs/data-schema.md docs/observability.md docs/testing.md package.json scripts/gate/bkit-text-ceiling.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-ship.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/observability.md --glob=docs/testing.md

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 12 files.
passed: true
skipped: null
files: 12

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2268 of 5534 lines (191 KB of 465 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
