
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .bkit/README.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/co … [bkit] line shortened, 12305 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1000-build-one-engine build-group-gate-3 is waiting for tests (up to 1200s), 3rd in line: in use by bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 19946, since 17:50:59), last run took 40m30s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 48732, since 17:12:12), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1000-build-one-engine build-group-gate-3 is waiting for tests (still, 1 min so far) (up to 1200s), 2nd in line: in use by run — /Users/christian/Documents/GitHub/app-gether-life (pid 25614, since 17:54:22), last run took 0m10s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 48732, since 17:12:12), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1000-build-one-engine build-group-gate-3 is waiting for tests (still, 2 min so far) (up to 1200s), 1st in line: in use by run — /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit (pid 40305, since 17:55:19), last run took 60m1s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 48732, since 17:12:12), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1000-build-one-engine build-group-gate-3 is waiting for tests (still, 3 min so far) (up to 1200s), 1st in line: in use by run — /Users/christian/Documents/GitHub/bkit/.worktrees/1289-cursor-ignores-bkit (pid 40305, since 17:55:19), last run took 60m1s; bkit tests changed bkit:gate:changed — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 48732, since 17:12:12), last run took 0m2s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests | 11 failed) 285ms
   ✓ bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live 5ms
   ✓ 1. no bare *_ATTEMPT token and no counter arithmetic in workflow prose (22)
     ✓ .bkit/core/workflows/bkit-build.md: no bare *_ATTEMPT token in non-fenced prose 5ms
     ✓ .bkit/core/workflows/bkit-build.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 2ms
     ✓ .bkit/core/workflows/bkit-debug.md: no bare *_ATTEMPT token in non-fenced prose 2ms
     ✓ .bkit/core/workflows/bkit-debug.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 2ms
     ✓ .bkit/core/workflows/bkit-plan.md: no bare *_ATTEMPT token in non-fenced prose 2ms
     ✓ .bkit/core/workflows/bkit-plan.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 2ms
     ✓ .bkit/core/workflows/bkit-design.md: no bare *_ATTEMPT token in non-fenced prose 2ms
     ✓ .bkit/core/workflows/bkit-design.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ .bkit/core/workflows/bkit-ship.md: no bare *_ATTEMPT token in non-fenced prose 1ms
     ✓ .bkit/core/workflows/bkit-ship.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ negative control — the rules fire on known-bad lines and exempt only true placeholders (12)
       ✓ bare-token rule fires on: Init counters: `VERIFY_ATTEMPT` = 0 0ms
       ✓ bare-token rule fires on: Increment `TEST_ATTEMPT` + 1 0ms
       ✓ bare-token rule fires on: `GAPS_REMEDIATE_ATTEMPT` < 1 0ms
       ✓ bare-token rule fires on: `NORMAL_ATTEMPT` > 1 0ms
       ✓ bare-token rule fires on: `SOAK_ATTEMPT` reset to 0 0ms
       ✓ bare-token rule fires on: cost `${TEST_ATTEMPT}` in prose 0ms
       ✓ bare-token rule fires on: Hold `value` as `VERIFY_ATTEMPT` + 1 0ms
       ✓ bare-token rule fires on: **If** `TEST_ATTEMPT` is held **and** `TEST_ATTEMPT` = 2 0ms
       ✓ arithmetic rule fires on: Next attempt is `{TEST_ATTEMPT}` + 1 0ms
       ✓ arithmetic rule fires on: Increment {VERIFY_ATTEMPT} 0ms
       ✓ does NOT fire on a bare {VERIFY_ATTEMPT} placeholder or a MAX_TEST_ATTEMPT name 0ms
       ✓ does NOT fire on a hold target or a held check 0ms
   ❯ 2. ask points: none dead, none unknown (14)
     ✓ design.grill is read by --point= in a workflow fence 8ms
     ✓ build.plan is read by --point= in a workflow fence 6ms
     ✓ build.verify is read by --point= in a workflow fence 6ms
     × build.holistic is read by --point= in a workflow fence 14ms
     ✓ build.challenge is read by --point= in a workflow fence 8ms
     × build.tests is read by --point= in a workflow fence 7ms
     ✓ debug.fix is read by --point= in a workflow fence 7ms
     ✓ debug.soak is read by --point= in a workflow fence 6ms
     ✓ ship.merge is read by --point= in a workflow fence 9ms
     ✓ design.questions is read by --point= in a workflow fence 18ms
     ✓ plan.questions is read by --point= in a workflow fence 5ms
     ✓ every point a workflow passes by --point= exists 7ms
     ✓ resolves --point={VAR} assignments only when an executable fence passes --point={VAR} 1ms
     ✓ the cloud router reads both debug limits from bkit.workflows 6ms
   ✓ 3. commit cadence — every counted step commits in-block or is explicitly exempted (5)
     ✓ non-vacuity: the counted steps are enumerated from the corpus, and there are several 10ms
     ✓ real corpus: every counted step commits in-block or is exempted 13ms
     ✓ the exemption list is current: each entry is a counted step whose row block really does not commit 9ms
     ✓ RED-PROOF: removing debug-run-tests from the exemption list reds the audit (real corpus) 19ms
     ✓ RED-PROOF: a fake counted step with --commit=none and no exemption reds the audit 1ms
   ❯ 4. completeness — every block that routes on or writes a counter derives it in-block (13)
     × non-vacuity: counters are discovered from the corpus (route names and derive targets) 1ms
     ✓ real corpus: no block reads a counter it does not derive, or routes/writes a held placeholder 4ms
     ✓ MERGE_ATTEMPT counts ship-merge-pr rows plus ship-gate-refusal rows through `bkit counters route` 2ms
     ✓ real corpus: no counter is derived by raw jq over status.jsonl 3ms
     ✓ RED-PROOF: a counter derived by a raw jq length count reds the completeness rule 2ms
     × RED-PROOF (shape): echo "$TEST_ATTEMPT" reds the rule in a non-deriving block 5ms
     × RED-PROOF (shape): echo $TEST_ATTEMPT reds the rule in a non-deriving block 1ms
     × RED-PROOF (shape): echo "${TEST_ATTEMPT}" reds the rule in a non-deriving block 0ms
     × RED-PROOF (shape): "{BKIT}" steps finish --step=build-run-tests --attempt="${TEST_ATTEMPT}" reds the rule in a non-deriving block 1ms
     × RED-PROOF (shape): "{BKIT}" counters route --name=TEST_ATTEMPT --value=$TEST_ATTEMPT --point=build.tests reds the rule in a non-deriving block 1ms
     ✓ RED-PROOF: a held placeholder on a routing or row-writing flag reds the rule 0ms
     × RED-PROOF: deriving a DIFFERENT counter does not excuse a bare read 9ms
     ✓ does not flag a block deriving THEN reading its own counter, nor a $MAX_ reference 1ms
   ✓ 5. no $(( )) arithmetic on a counter — positions are the command's job (2)
     ✓ real corpus: no counter appears inside $(( )) 11ms
     ✓ RED-PROOF: the #58 off-by-one shape reds; arithmetic on a MAX_ threshold does not 2ms
   ✓ 6. mapping — each block derives the RIGHT counter, not merely a counter (4)
     ✓ real corpus: every deriving + row-writing block maps correctly 10ms
     ✓ the map is current: every entry is a deriving row block in the corpus 5ms
     ✓ RED-PROOF: a derive pointed at the wrong step reds the rule 0ms
     ✓ RED-PROOF: a deriving block whose row-step is absent from the map reds the rule 0ms
   ✓ 7. arithmetic-injection sink — no raw jq field reaches $(( )) (3)
     ✓ real corpus: no raw (non-length, non-tonumber-coerced) jq extraction feeds $(( )) 3ms
     ✓ RED-PROOF: fires on a raw jq -r field feeding $(( )) 1ms
     ✓ negative controls: a `| length` count and a `(tonumber? // 0)` coercion are not flagged 0ms
   ✓ 8. every bash block routing on $DEBUG_MODE reads it from bkit status route in-block (5)
     ✓ .bkit/core/workflows/bkit-build.md: every fence expanding $DEBUG_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-debug.md: every fence expanding $DEBUG_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-plan.md: every fence expanding $DEBUG_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-design.md: every fence expanding $DEBUG_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-ship.md: every fence expanding $DEBUG_MODE assigns it from status route 1ms
   ✓ 8. every bash block routing on $PUSH_MODE reads it from bkit status route in-block (5)
     ✓ .bkit/core/workflows/bkit-build.md: every fence expanding $PUSH_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-debug.md: every fence expanding $PUSH_MODE assigns it from status route 1ms
     ✓ .bkit/core/workflows/bkit-plan.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-design.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-ship.md: every fence expanding $PUSH_MODE assigns it from status route 1ms
   ❯ 9. holistic loop wiring (build Step 10) (2)
     × holistic rounds route and grant on build.holistic within the run 2ms
     ✓ holistic report and fix log names carry the run number 1ms
   ❯ 10. unattended loops and used-up limits take their recommendation (Decision order) (6)
     ✓ a headless tests-loop Stop reaches the handover 2ms
     × build exhausted limits take their recommendation without asking 2ms
     ✓ build and debug unattended loops and used-up limits take their recommendation 3ms
     ✓ build Decision Pause routes a decisions counts exit 6 to fix its problem and retry 2ms
     ✓ build, debug and ship ask the stopped question on a live-session resume with ask false 6ms
     ✓ the soak switch is recorded as a decision 2ms
   ✓ 11. debug per-run counters and Step 1 budget (2)
     ✓ debug fix and soak counters stay within the active run 5ms
     ✓ debug Step 1 holds budget and posts it on the first comment 1ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 188764ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 415ms
     ✓ adopts the main checkout even when called from a linked worktree 629ms
     ✓ design refuses to work in place on dev 381ms
     ✓ plan refuses to work in place on dev 368ms
     ✓ design and plan in place on main are refused 446ms
     ✓ still adopts a cloud session branch whose upstream is main 425ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2831ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 621ms
     ✓ the adopted linked worktree holds the log directory 682ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 871ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 3155ms
     ✓ says so when the adopted worktree has no hooks directory 1875ms
     ✓ does not report a ~ hooks directory that exists 1274ms
     ✓ names no package install for a missing hooks directory outside the checkout 1636ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1365ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1911ms
     ✓ may debug in place on dev 865ms
     ✓ adopts in place when the session is already on feat/{fid} 433ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1760ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1842ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1380ms
     ✓ a new run of the same FID rewrites startSha 2553ms
     ✓ a resume of the same FID reuses the record 2250ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 3121ms
       ✓ drops a commit id that is not on the branch 3590ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2760ms
       ✓ writes an empty commit list when the run has no run-commits row 3265ms
       ✓ ignores a row from before the open run started 3066ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3504ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3990ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3170ms
       ✓ ignores the row on origin/dev when the run there is closed 4615ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 3638ms
         ✓ wins over the row on origin/dev, which is then not needed 4795ms
         ✓ wins over the row in the checkout's own log while the run is open 3634ms
         ✓ still drops a commit id that is not on the branch 4098ms
         ✓ is ignored and removed when the checkout's log shows the run closed 3451ms
         ✓ is ignored when it was parked for another workflow 3789ms
         ✓ is removed once the record is rebuilt 3458ms
         ✓ is removed when the live record already stands for the open run 3212ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 2043ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 2214ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 2148ms
     ✓ a stale record without a lock is replaced 2103ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1486ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4775ms
     ✓ names inherited commits and ship recovery in the refusal 1254ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1525ms
     ✓ ship names a missing feat branch 479ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1514ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 542ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 441ms
     ✓ fails with a fetch error when there is no origin to rebase onto 704ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 393ms
       ✓ checks no disk when there are no cleanup step files 802ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 914ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 759ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 397ms
     ✓ never commits an entry only the main checkout's copy list names 496ms
   ✓ paths (2)
     ✓ resolves the same marker from inside the worktree 379ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 604ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 414ms
     ✓ tells a caller inside the removed worktree where to cd 484ms
     ✓ fails with its own exit code when git cannot remove a marked path 349ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1617ms
       ✓ preserves staged-only mode during landed cleanup 1712ms
       ✓ preserves staged-only type during landed cleanup 1594ms
       ✓ preserves staged-only deletion during landed cleanup 1851ms
       ✓ removes landed staged content when both index and working contents are on dev 1685ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 2388ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 3740ms
         ✓ still refuses appended friction rows as uncommitted 2087ms
         ✓ still refuses friction rows alone as uncommitted 1986ms
         ✓ still refuses another dirty path as uncommitted 2296ms
         ✓ still refuses an edited committed row as uncommitted 2429ms
         ✓ still refuses a removed committed row as uncommitted 2150ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1874ms
       ✓ deletes the proved local and remote branch at their landed tips 2269ms
       ✓ retains the remote branch when origin refuses its conditional deletion 2118ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 3348ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 3210ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 2009ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1658ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 1718ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 801ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 353ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 646ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1161ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 409ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2686ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 539ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 480ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 910ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1605ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 2621ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 488ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 803ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2859ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 1372ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 518ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 768ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1498ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 372ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 337ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 407ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 377585ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 947ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 34917ms
     ✓ every prompt and workflow has the three header blocks 1096ms
     ✓ sync has nothing left to rewrite 20827ms
     ✓ every clause reaches the cut-off of one surface it applies to 2200ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 46939ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 34884ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 34516ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 362ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 35500ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 39442ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 50969ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 74016ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 197663ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1681ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1500ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 7436ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2386ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 335ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 547ms
     ✓ expires a persisted helper when the Darwin boot session changes 475ms
     ✓ expires conservatively for unreadable Darwin identity null 462ms
     ✓ expires conservatively for unreadable Darwin identity "" 451ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 456ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1893ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 496ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 495ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 479ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 533ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 529ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 650ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 430ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 362ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 465ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 462ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 872ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 518ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 464ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 540ms
     ✓ PASS is 0 failures with or without reports 1046ms
     ✓ clears a previous attempt's reports before the gate runs 609ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 551ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 823ms
     ✓ a log under the outbox is named main-checkout relative in the record 1099ms
     ✓ a log small enough is copied whole: not clamped, raw null 825ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 793ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1961ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 716ms
     ✓ numbers runs within the workflow's active run and per step 1793ms
     ✓ tests run --file records the tested snapshot on its test-run row 761ms
     ✓ a FAIL test-run row records each failing case as file and name 935ms
     ✓ a PASS test-run row records no failed tests 1739ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 675ms
     ✓ without --file no row is written and the output carries row null 509ms
     ✓ preserves the formal result when local evidence capture is unavailable 2245ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 789ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1950ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 744ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 468ms
     ✓ the nothing-to-run row records the tested snapshot 648ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 729ms
     ✓ an empty selection whose raw log cannot be written records no PASS 761ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2819ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2934ms
     ✓ --since-pass-of skips failing runs and steps it does not name 3112ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2675ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1883ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 352ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1180ms
     ✓ changed-since refuses a sha that names no commit 488ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1365ms
     ✓ a deleted file that no file mentions passes and the log says so 890ms
     ✓ a failed importer search runs the whole check 1166ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1213ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1031ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1931ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 940ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 720ms
     ✓ a failing required push gate leaves the failed marker 674ms
     ✓ uncommitted code blocks the receipt until it is committed 1217ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1195ms
     ✓ only the required push gate records a receipt 932ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1303ms
   ✓ bkit tests plan-check (41)
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 389ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 393ms
     ✓ --ledger-rows (4)
       ✓ refuses a missing or unfilled Ledger rows line 352ms
       ✓ passes when the plan parses and every key has a decision or deferral row 314ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 655ms
     ✓ a planned test that passes is a vacuous gap, exit 1 505ms
     ✓ a planned test absent from a loaded report is a missing gap 489ms
     ✓ a file that fails to load is a red of kind red-not-loaded 908ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 667ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 820ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1681ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 755ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 2551ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 776ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 885ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 370ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 2449ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1516ms
       ✓ a later unproven result never replaces a proven red of the same lines 402ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 2137ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1668ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 3169ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1402ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1674ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1523ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 856ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1605ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 505ms
       ✓ a resumed tests red skips a taken-over entry 975ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1226ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 2952ms
     ✓ green: a passed-accepted test is already landed, not a gap 1545ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 1516ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 579ms
     ✓ green refuses a plan with no task markers 907ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 1819ms
     ✓ green: --group audits only that group's tasks 1304ms
     ✓ green: --group naming a group with no tasks is refused 731ms
     ✓ green: a code fence never closed is the reason, not missing task markers 440ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1741ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 4872ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 3634ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 3635ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1978ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1468ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1568ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1243ms
     ✓ green: lists each gap kind, with the runner output 1169ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 2656ms
       ✓ green accepts an honoured exception for a never-written test file 606ms
       ✓ green keeps a missing test file with no exception as not-green 640ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 771ms
       ✓ green keeps an excepted existing test that fails as not-green 981ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 816ms
       ✓ green clears an exception-only task from a human commit 878ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1406ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1201ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 1038ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 321ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 543ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 419ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 910ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 3127ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 581ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 1312ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 1417ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1272ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 1493ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 1613ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 3492ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 1061ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 1303ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 1114ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 998ms
     ✓ within one run, a change after the red is touched even when it is committed 786ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 733ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 1190ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 720ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 629ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 943ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 166085ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 3545ms
   ✓ preserves the requested event for selected-workflow verification 1485ms
   ✓ requires selected other-workflow success at the exact pushed head 4522ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2053ms
     ✓ saves the failed job count without the capstone job 474ms
     ✓ a CI selection keeps the failed job names, capstone left out 1083ms
     ✓ counts the capstone job when it is the only failed job 463ms
     ✓ saves no failed job count when no job failed 520ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1336ms
     ✓ freezes explicit workflow run attempt and all failed job pages 581ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 3790ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 3327ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 324ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 509ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 444ms
     ✓ validates normalized fallback evidence against the requested identity 531ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 3188ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2463ms
     ✓ checks the named repository base and fails closed on missing evidence 1080ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 797ms
     ✓ rejects MCP green runs from another workflow at the same head 582ms
     ✓ rejects MCP capstone jobs belonging to another run 999ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 1295ms
     ✓ --fetch refreshes origin/<branch> before gating 1344ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 340ms
     ✓ exit 12 failed steps (10)
       ✓ both floor steps failing is regenerable 334ms
       ✓ any failed step off the list makes the whole result unregenerable 349ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 355ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 311ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 339ms
       ✓ a timed-out step counts as failed 393ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 718ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 412ms
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ a required lane naming a different lane does not refuse 383ms
       ✓ refuses when any of several required lanes was skipped 393ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 334ms
     ✓ tells an API error (20) from no run (10) 672ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 352ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 405ms
       ✓ honoured with no status file (no crash), the row goes to stderr 352ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 586ms
       ✓ absent ciRequired means no refusal 314ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 624ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 601ms
       ✓ a run still in progress whose capstone already passed passes 356ms
       ✓ a failed capstone fails (12) even when every other job passed 359ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 419ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 488ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 948ms
       ✓ a source change past the validated head refuses (17) and names the path 312ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 496ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 337ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 466ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1258ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 1067ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1749ms
     ✓ a failed re-trigger push names the cause in the log 1004ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 2214ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3913ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1711ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 1316ms
     ✓ gh-error: every poll errored 416ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1439ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1958ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 888ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 2209ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 2010ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 2066ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1724ms
     ✓ re-trigger on dev only uses the record of its own FID 569ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 1210ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --snapshot without --repo leaves its run list unscoped 612ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 519ms
     ✓ a refused capstone records FAIL with its reason 433ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 400ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 425ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 855ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 1361ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 921ms
     ✓ CI_DEV refuses the slug "../../etc" (exit 9) 504ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 1253ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 825ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 937ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 1093ms
     ✓ debug: a failure test run is a failed run 1423ms
     ✓ debug: a timed_out test run is a failed run 1242ms
     ✓ debug: a startup_failure test run is a failed run 966ms
     ✓ debug: a test run still in progress or cancelled is not returned 755ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1008ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 1200ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1547ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 341ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 1560ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 2898ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 2204ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 1373ms
     ✓ --file and --step go together 759ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 6010ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1551ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 1113ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1034ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1099ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1105ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1207ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1294ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 422ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 1636ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 3252ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 2075ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 6662ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 2153ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 3348ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 6096ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 5464ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 7621ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 26665ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 21679ms
   ✓ post-fix progress includes intermediate commits since the preceding step 23369ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 13896ms
   ✓ only tests pause early on stuck or worse progress 9473ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 3644ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 655ms
     ✓ finishes validated CI evidence rounds without local clamp records 791ms
     ✓ finishes a CI round only with its own failed job count 1074ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 546ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ carries extra fields, parsed as JSON when they are JSON 735ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 317ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 320ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 342ms
     ✓ rejects ["--verdict=MAYBE"] 352ms
     ✓ rejects ["--strategy=STANDARD"] 310ms
     ✓ rejects ["--failures=-1"] 460ms
     ✓ rejects ["--field=verdict=PASS"] 436ms
     ✓ rejects ["--status=SKIPPED"] 339ms
     ✓ needs a message unless --commit=none 319ms
     ✓ reports a failed commit with exit 8 without writing the row 958ms
     ✓ a failed commit leaves no row staged in the index 767ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1475ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1169ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1179ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 661ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1227ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 406ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --ref reads the status file as committed on that ref, not from disk 630ms
     ✓ --ref exits 3 when the ref does not carry the status file 678ms
     ✓ fails on a placeholder left in the artifact 606ms
     ✓ fails when the row's verdict differs from the artifact's 726ms
     ✓ fails when the row does not list the artifact, or carries another attempt 653ms
     ✓ fails on a missing artifact 539ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 624ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ passes attempt 0, and gate --attempt=0 matches it 315ms
     ✓ passes a diagnose row with only attempt (no strategy) 325ms
     ✓ fails a run-tests row missing its scope, and an empty scope 781ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 684ms
     ✓ names every missing field at once 346ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 679ms
       ✓ a missing --derived-artifact is skipped and not recorded 680ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 761ms
     ✓ a true | false header field is true when any agent sets it true 1098ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 611ms
     ✓ finishes debug-failure-remediate without a Strategy header 533ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 957ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 1219ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 1350ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 2170ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1364ms
     ✓ --post needs --number; without --post there is no tracker key 1161ms
   ✓ bkit steps stub (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ checks the FID's shape for the wired tracker 454ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 670ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 399ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 1090ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 976ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 624ms
       ✓ gate --issue="" under none keeps today's check 306ms
     ✓ --attempt-of checks the row carries the derived counter 854ms
> [bkit] TRUNCATED HERE — 62 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 2946ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 1136ms
     ✓ reads None under ## CRITICAL as zero items 604ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 481ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ hands back a challenge task block it cannot read 358ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 851ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 318ms
     ✓ does not count a fenced line under ## CRITICAL as an item 959ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 1187ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ re-asks bkit-build-plan-tests for a header-only report 493ms
     ✓ re-asks bkit-build-plan-verify for a header-only report 338ms
     ✓ re-asks bkit-debug-failure-diagnose for a header-only report 1047ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 493ms
     ✓ re-asks bkit-debug-failure-reproduce for a header-only report 657ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 647ms
     ✓ re-asks bkit-design-organise for a header-only report 734ms
     ✓ re-asks bkit-design-spike for a header-only report 842ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ refuses None in a verify section whose prompt asks for content 527ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 523ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 514ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 488ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 404ms
     ✓ finishes a filled bkit-build-plan-verify report 784ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 1062ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 787ms
     ✓ finishes a filled bkit-build-plan-current report 750ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 2192ms
     ✓ a step that is not a code step never runs bkit:generate 2423ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 6473ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 4177ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 4294ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 3137ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 6422ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 4356ms
     ✓ --commit=none does not run bkit:generate 1352ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2315ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 2201ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 2677ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 2365ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 2226ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 2114ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 3151ms
     ✓ refuses steps done for build-plan-tests in the build workflow 973ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 2634ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 1156ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 1618ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 2051ms
   ✓ steps without strategy flags or row fields (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 2939ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 3652ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 2224ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 2528ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 3312ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1550ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 597ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 1177ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 846ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 740ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 686ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 553ms
     ✓ reads Test attempt from a tests pause 485ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 4224ms
     ✓ workflows fail before the lock keeps the waiting next label 395ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 606ms
     ✓ merged ship failure preserves label order while replacing stale next labels 527ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1250ms
     ✓ writes no row when status.jsonl does not exist 663ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 650ms
     ✓ aborts a rebase only when one is in progress 1367ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1419ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1371ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1594ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1684ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 970ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1280ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 1043ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2332ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 963ms
     ✓ --max-exceeded says a handover is due without any sentinel 702ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 583ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 632ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 660ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 350ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 320ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 309ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 324ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 532ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 527ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 564ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 612ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 523ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 523ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 716ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 563ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2789ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2686ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 2033ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1701ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1416ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1544ms
     ✓ skips an error file in the log folder that is a directory 1698ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1429ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1919ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1589ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 431ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 629ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 611ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 705ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 791ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 545ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 566ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 685ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1420ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 448ms
     ✓ bkit workflows fail treats an empty --next-step as absent 455ms
     ✓ a debug run in SOAK mode always needs a handover 1032ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 2348ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 2271ms
     ✓ workflows fail derives every closed-list cause and validates --cause 12792ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1501ms
       ✓ counts subagents of an earlier chat the run's session rows name 1264ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2452ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1274ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2399ms
       ✓ records no context block, and still closes, outside a Claude Code session 1312ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1979ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1986ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1104ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1323ms
     ✓ records ending held and publish false on the workflow-done row 1098ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1170ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1197ms
     ✓ an unwritable stats path is logged and never fails the close 941ms
     ✓ appends the completeness row before the workflow-done row 1284ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1444ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1475ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2430ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1412ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1196ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2391ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 820ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 954ms
     ✓ --number without --outbox is a usage error 1602ms
     ✓ --flush is ship only 510ms
   ✓ bkit workflows handover (62)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 403ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 420ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3315ms
     ✓ --flush with nothing to record commits and pushes nothing 2184ms
     ✓ --flush carries the named worktree's logs into the dev commit 3480ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3791ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4090ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4692ms
     ✓ closePr titles the PR by the record it carries 4384ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18883ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 7876ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6961ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4022ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3100ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 5182ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 6175ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 6176ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6298ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16989ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4507ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4112ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 3494ms
     ✓ rejects --push with --flush, and --flush outside ship 616ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 18521ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 7584ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 12525ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 8830ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 7147ms
     ✓ a close that landed releases the lock 9541ms
     ✓ removes the worktree before it releases the lock 12649ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 869ms
     ✓ names the branch, not the remote-tracking ref, in each URL 755ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 2358ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 1240ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 1368ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 865ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 4424ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 1245ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 6349ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 7235ms
       ✓ a run closed by workflow-failed keeps no parked copy 5740ms
       ✓ a run closed by workflow-done keeps no parked copy 7117ms
       ✓ a FAILED run gets no row 5128ms
       ✓ a DONE run gets no row 5315ms
     ✓ failed handover from dev removes the record and keeps recorded paths 4896ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 460ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 380ms
     ✓ a missing summary file exits 13 before anything is written 430ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 435ms
     ✓ a folder outside the outbox sessions folder is kept 412ms
     ✓ without --session-dir prints no sessionRemoved 671ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 3775ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1404ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 4236ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1959ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 5114ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 1988ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 1211ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 1794ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 1861ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 2178ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 2558ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 758ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 986ms
     ✓ refuses a code conflict and aborts the rebase on the spot 923ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1031ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 780ms
     ✓ produces byte-identical output to merge=union 2031ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1678ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1705ms
     ✓ refuses a lockfile whose regenerate command fails 1090ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1812ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1779ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1005ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1173ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1337ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1680ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 938ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 870ms
       ✓ runs (0) with the landed path count once dev moved 2129ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 803ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1282ms
         ✓ compares with origin/dev when local dev is behind it 1657ms
         ✓ names the ref it skipped on when local dev and origin/dev match 1269ms
         ✓ errors (2) when --against is given as well 756ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 2088ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2385ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3480ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 933ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1067ms
     ✓ --mode=abort pushes when the branch has no open PR 2364ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1509ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 788ms
     ✓ --open-pr carries the MCP answer and skips gh 1251ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1989ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2086ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4051ms
     ✓ skip-ci HEAD on the replay is refused 1675ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3848ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1298ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1706ms
     ✓ a fetch that fails exits 10 1358ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1277ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 943ms
     ✓ scan-diff attributes deletion to its old test ins… 1248ms
     ✓ scan-diff consumes each moved assertion once and … 1447ms
     ✓ scan-diff does not match identical assertions fro… 1426ms
     ✓ scan-diff does not match the same leaf test name … 1428ms
     ✓ scan-diff does not match a same-named test with d… 1190ms
     ✓ scan-diff does not match a same-named test with c… 1243ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1141ms
     ✓ --paths with no match exits 1 904ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 1065ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1652ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1401ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1224ms
     ✓ scan-diff ignores a removed comment in a test file 1228ms
     ✓ scan-diff ignores an assertion moved within the file 1350ms
     ✓ scan-diff still reports a removed assertion 1059ms
     ✓ scan-diff reports an assertion re-added only outside the test file 927ms
     ✓ scan-diff finds an added pytest mark skip 1306ms
     ✓ scan-diff finds an added unittest skip 1135ms
     ✓ scan-diff finds an added bare skip call 1086ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1142ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1161ms
     ✓ scan-diff ignores an assertion whose expectation changed 1280ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1236ms
     ✓ scan-diff reports a deleted test file 1375ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 1219ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 7163ms
     ✓ publishes local code with a CI running head before bookkeeping 6924ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 11268ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 9917ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 7674ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 9610ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 6353ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 11317ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 8394ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 5301ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 4737ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 3136ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 3389ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 2352ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 4057ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3415ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3002ms
     ✓ --merge-docs skips an empty bkit:generate script 3358ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 2484ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 4399ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 5996ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 3640ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3560ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4503ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 3626ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1592ms
     ✓ exits 10 when the fetch fails 1803ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1484ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 4181ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 3250ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2740ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2591ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2795ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 3232ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 2677ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 4238ms
     ✓ a failed install stops ship (16) 4020ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 3618ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 4471ms
     ✓ exits 10 when the fetch fails 2451ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 2577ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 8356ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 6094ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 5582ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 3484ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 11879ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1598ms
     ✓ reports undeclared and runs nothing with an empty script 1483ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 2544ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 2093ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 2150ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 138303ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1569ms
     ✓ names each net-new and worsened finding in the log and the JSON 2202ms
     ✓ fails on a net score rise with no net count change 1463ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 1247ms
     ✓ treats a net score at or below 0.001 as float noise 1293ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 1411ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 955ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 1241ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 1338ms
     ✓ exits 4 on a dropped net field instead of silently passing 1024ms
     ✓ exits 4 on no summary instead of silently passing 1467ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 12530ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2822ms
     ✓ a genuinely new finding fails the gate 1741ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 2823ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 2647ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 928ms
     ✓ explicit globs can select ignored prose and nested checkout files 482ms
     ✓ fails closed when the git index cannot be read 369ms
     ✓ fails closed when a selected prose source cannot be read 354ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 357ms
     ✓ fails (exit 1) when vale reports alerts 442ms
     ✓ exits 6 on a vale runtime error 505ms
     ✓ skips with exit 0 when no file matches 386ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 784ms
     ✓ falls back to vale sync when the main worktree has none 474ms
     ✓ fails when vale sync cannot restore the required styles 433ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 944ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 600ms
     ✓ is a usage error when the commit cannot be read 374ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 572ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 652ms
     ✓ exits 1 naming the files outside, whatever the commit message says 704ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1595ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 684ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 760ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 734ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 468ms
     ✓ decisions skip exits 1 when the Source changed header is missing 354ms
     ✓ decisions skip exits 1 when an item is not Accept 498ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ prints the attempt, progress, base and loop question lines in show 374ms
     ✓ base check all in adopt mode adds the merge sentence 389ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 479ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 403ms
     ✓ Try again is offered for every base verdict 1862ms
     ✓ base check prints how many failing tests are also red on base 539ms
     ✓ a missing or malformed base check is a usage error that names the problem 530ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 309ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ accepts goal: evidence only for a goal under Project Goals 498ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 396ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 575ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 530ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 393ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 513ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 405ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 909ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 448ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 97389ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 8016ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 6547ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 692ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 850ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 757ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 6749ms
     ✓ does not fall back through a malformed later success receipt 2732ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 2070ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1792ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 2376ms
     ✓ a gate that has not finished leaves no failed receipt 1415ms
     ✓ the restore step leaves another worktree's .failed file alone 1336ms
     ✓ a pending attempt whose process is gone is not treated as running 6109ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 4277ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1735ms
     ✓ does not record a committed tree 2518ms
     ✓ records no proof for a failed gate or lighter gate 6252ms
     ✓ requires integration proof when integration is declared 4780ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 7157ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 912ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 666ms
     ✓ staging failure: exit 4 and no commit is created, no false success 539ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 922ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 480ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 788ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 798ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 539ms
     ✓ --root defaults to the working directory 1394ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 1638ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 919ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 1376ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 1540ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 449ms
     ✓ append writes status OPEN on a friction row given none 317ms
     ✓ append writes status OPEN on a failure row given none 310ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 13073ms
   ✓ bkit ledgers compact (5)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 968ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 674ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 439ms
       ✓ real appended decision revisions reach only their run summary after resume 4013ms
(node:2380) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 3157ms
     ✓ runs an audit template's project-section change through bkit:gate:min 3799ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 3994ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2761ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2914ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1754ms
     ✓ runs the full gate for replayed debug code 2508ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 3140ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1748ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 3049ms
     ✓ a push that fails without a server answer is returned once, never retried 2719ms
     ✓ a failed fetch is returned before anything is built 315ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 5249ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 2264ms
     ✓ lands from a clone whose fetch refspec omits dev 5050ms
     ✓ build throwing stops the landing and removes the throwaway checkout 1086ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1429ms
     ✓ counts files committed since --base 1157ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1184ms
     ✓ runs nothing and exits 0 when no file changed 1091ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 1784ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 24907ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 19510ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 6330ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 6671ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 3661ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 4832ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 3212ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 4111ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
     ✓ refuses (exit 9) to mint from the workflow name when the prompt holds only a bare number 471ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 997ms
     ✓ 6. a FID that fails the format check exits 1 442ms
     ✓ a missing title or prompt file exits 7 371ms
   ✓ bkit fids plans (2)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 67414ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 1696ms
     ✓ --title-file: the title is the file's text, its trailing newline trimmed, and is never run 544ms
     ✓ --title-file: a missing file is a usage error before any gh call 309ms
     ✓ --title-file: a title of more than one line is a usage error before any gh call 329ms
     ✓ --file needs --workflow 414ms
     ✓ always writes the marker, even with no plan 661ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 650ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 552ms
     ✓ retries a failed create once, and exits 5 when it fails twice 1134ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 504ms
     ✓ prs open refuses --base=main 329ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 506ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 603ms
     ✓ exits 4 when gh errors and 80 when it needs auth 638ms
     ✓ refuses a bad --state or --number 530ms
   ✓ bkit prs scan-body (10)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 436ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 411ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 665ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 432ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 507ms
     ✓ runs no merge when the PR is already MERGED 474ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 1554ms
     ✓ prs merge refuses a PR whose base is main 400ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 672ms
     ✓ prs merge refuses when the PR base is unknown 559ms
     ✓ prs merge reads the base from the one pr view it already makes 602ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 471ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 548ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 1079ms
     ✓ never reads dev's required checks without --only-if-required 579ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 403ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 351ms
     ✓ is not green when a check failed, naming it (exit 1) 499ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 400ms
     ✓ is not green on an empty rollup (total 0) 414ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 1475ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 754ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 1091ms
     ✓ continues after friction and diagnostic writes fail without recursion 1698ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 992ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 5020ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ starts only new source after overflow or missing source 951ms
     ✓ keeps standalone fallback exact and unassociated calls conservative 487ms
     ✓ uses exact new comment after a failed eligibility read 692ms
   ✓ bounded nonfatal publication (10)
     ✓ recognizes append success within budget without unnecessary resend 394ms
     ✓ preserves a human correction after lost append recognition and a later report 552ms
     ✓ contains exhausted append and create failures without fabricated success 1038ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 1109ms
     ✓ keeps positive acknowledgment after receipt cache or postflight failure 442ms
     ✓ reserves new comment opportunity within total delivery budget 1507ms
     ✓ contains preparation state lock and reconciliation exceptions 438ms
     ✓ attempts independent attention after routine uncertainty 829ms
     ✓ seals an acknowledged segment after a postflight intervening comment 788ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ gh exit 1 (gh: Not Found (HTTP 404)) -> not-found 404ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 619ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 811ms
     ✓ gh exit 4 (To get started with GitHub CLI, please run:  gh auth login) -> auth 831ms
     ✓ fetches the issue and its comments as GitHub returns them 876ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 1790ms
     ✓ invalidates missing corrupt and unsupported progress cache 3227ms
     ✓ contains cache read and write failures as standalone degradation 1020ms
     ✓ uses legacy receipts and contains receipt failures 881ms
     ✓ skips issue-less runs and tracker none 728ms
     ✓ records an engine-action row and skips the same key + body on a re-run 1410ms
     ✓ a recent identical comment counts as done (the final close comment) 489ms
     ✓ a failed post reports done false with the reason and never leaks a token 603ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 838ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ keeps each context's own section header and drops every other context's 2023ms
     ✓ keeps each context's own section banner and drops every other context's 3160ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 369ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 489ms
     ✓ removes a stale failure file once every recipe succeeds 562ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 751ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 918ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3848ms
     ✓ a refused dev push is logged, never fails the close 4251ms
     ✓ an unreachable remote is logged, never fails the close 1601ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 667ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2718ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 765ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 1479ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 708ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 2213ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 665ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 571ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 810ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 606ms
     ✓ an unpinned repo reports nulls and asks no registry 1404ms
   ✓ bkit repo preflight (4)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 616ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 1062ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 666ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1609ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 759ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to an earlier round 473ms
     ✓ review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines 518ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 827ms
     ✓ review open rejects traversal fid and step and invalid or regex-meta workflow values 710ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 1232ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 1769ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 581ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 691ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 623ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 700ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 615ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 389ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 25999ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 1620ms
     ✓ subdirectory root checks HEAD ancestors relative to root 5263ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 884ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 10972ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 852ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1415ms
     ✓ runGit names ENOBUFS when output passes the limit 2138ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1544ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 818ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1292ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 416ms
 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (65 tests) 128913ms
   ✓ bkit-text-ceiling check (5)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ lower's refusal names the owner-only raise and holds no ready-to-paste raise line 436ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 2757ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 2230ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 2260ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 3237ms
     ✓ update leaves out an unstaged edit and names it as not counted 1811ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 734ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 1620ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1919ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 927ms
     ✓ the not-valid-JSON line names the --record path the script read 319ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 4389ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails and lower refuses when the rules file is missing, naming it 326ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 414ms
     ✓ lower counts a staged edit to the rules file 1091ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 2007ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 1415ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2622ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 723ms
     ✓ challenge gate without --base sizes only the branch's own lines 1102ms
     ✓ challenge gate exits 5 when --base names no commit 344ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 5581ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1034ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 725ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 784ms
> [bkit] TRUNCATED HERE — 74 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 514ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 569ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 407ms
> [bkit] TRUNCATED HERE — 985 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 425 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 10177ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 1394ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 4064ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 428ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 2021ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ a live holder prints route stop and a message naming the holder 1110ms
     ✓ a taken lock prints heldBy null 432ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 871ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 519ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 381ms
> [bkit] TRUNCATED HERE — 118 lines omitted. Dropped content was NOT read.
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 681ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 5075ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1733ms
     ✓ passes every rule on a clean head 918ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 1315ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ area migration dry run and completed rerun write nothing 493ms
     ✓ rejects symlink escape unreadable and concurrently changed migration inputs 352ms
     ✓ retains recoverable originals after a partial write failure 740ms
     ✓ rerun after interrupted migration with #components anchor and intro prose converges 385ms
     ✓ keeps non-semver tag citations when run from a linked worktree 929ms
> [bkit] TRUNCATED HERE — 132 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 62ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 64ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 274ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1305ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 1933ms
   ✓ renderAntigravityAgentsSkills (4)
     ✓ writes plugin prompts + workflow skills, and stamps the managed version 388ms
     ✓ never writes Codex's `.agents/skills/` 407ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 1064ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 150ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 2933ms
   ✓ bkit skills prune (10)
     ✓ uninstalls unlisted skills from the union of folders and lock keys, never bkit-* 406ms
     ✓ matches whole names only: a listed name inside a longer one does not keep it 449ms
     ✓ treats regex characters in a skill name literally 367ms
     ✓ prunes by folders alone when skills-lock.json is unreadable, and says so 496ms
     ✓ reports a skill the CLI failed to uninstall, carries on with the rest, and exits 0 386ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 1395ms
   ✓ runPreflight (12)
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 306ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 818ms
   ✓ bkit completeness check (6)
     ✓ infers each run's workflow when --workflow is absent 343ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-upgrade-test-yc1ApX/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 217ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 241ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 112ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 105ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 79ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 448ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 15293ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 787ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 513ms
     ✓ follows summary cursors even when the first page is shorter than the limit 580ms
     ✓ reports excluded intervals as unread even when pagination finishes 470ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 782ms
     ✓ reports an unread remainder at the page cap 670ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 868ms
     ✓ self-skips explicitly for an incompatible installed CLI without attempting logs 518ms
     ✓ rejects missing summaries instead of treating them as empty results 795ms
     ✓ reports a failed first page as unavailable 589ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 692ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 850ms
     ✓ follows summary cursors even when the first page is shorter than the limit 1773ms
     ✓ reports excluded intervals as unread even when pagination finishes 1404ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 879ms
     ✓ reports an unread remainder at the page cap 770ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 910ms
     ✓ rejects missing summaries instead of treating them as empty results 402ms
     ✓ reports a failed first page as unavailable 429ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 452ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 734ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 659ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 379ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 421ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 305ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 200ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 183ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 58ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 121ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 120ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 99ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 143ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798186716345.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798186716348.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-managed-1798186716354.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-slash-1798186716364.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 110ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 54ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 25ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-ZIHdeB/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-sMUSXD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 76ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-gIyRhn/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-DTKLQj/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 29ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-IsJTDG/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-harvest-unit-uvsFRP/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 2702ms
   ✓ Harvest dedup by per-kind composite identity (WS4-T2) (3)
     ✓ repeat harvest of same rows does not duplicate (idempotent) 546ms
     ✓ store keeps both same-key rows; the fold reads the later one (higher ts) 395ms
   ✓ Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) (3)
     ✓ handles entirely empty .jsonl file without throwing 625ms
     ✓ handles a file with only malformed lines without throwing 584ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 1119ms
   ✓ main (5)
     ✓ runs as a script 699ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 137ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 44ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 5386ms
   ✓ isBkitOwnRepo() (9)
     ✓ is true for a linked worktree's top level 755ms
     ✓ is true for a linked worktree when the package root is given through a symlinked path 1012ms
     ✓ is false for a folder inside the package root's checkout that is not its own repository 478ms
     ✓ is false for a subfolder of a linked worktree 1201ms
     ✓ is false for a nested repository with its own .git inside the checkout 686ms
     ✓ is false for a folder that is in no repository 302ms
     ✓ is false for a path that does not exist 379ms
     ✓ is false for a folder outside the checkout when GIT_DIR points at the package root's .git 328ms
(node:84280) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:84280) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:84280) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:84280) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 128ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 6108ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 540ms
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 376ms
     ✓ resolves config from the repo root when run from a subdirectory 358ms
     ✓ exits 6 when the PUT fails 400ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 584ms
   ✓ bkit setup protect-main — pre-flight (6)
     ✓ exits 4 when the CI workflow file is missing, before any write 427ms
     ✓ exits 5 when no CI job carries the capstone name — a check nobody reports wedges every PR 517ms
     ✓ asks a human to log in when gh is not authenticated 802ms
     ✓ is a missing-dependency error when gh is not installed 346ms
   ✓ bkit setup protect-main --print (4)
     ✓ returns the current rule and skips the pre-flight 379ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 407ms
     ✓ exits 6 when the api answer is not JSON 323ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 286ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 95ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 83ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 216ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 163ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 47ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 1175ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 7241ms
   ✓ repoConfigFile (3)
     ✓ names the main checkout's shared config from a linked worktree 430ms
     ✓ answers for the cwd, not an inherited GIT_DIR 1021ms
     ✓ is undefined outside a repo 911ms
   ✓ guardRepoConfig (6)
     ✓ passes when nothing changed 573ms
     ✓ passes when only another key changed, such as a branch's upstream 1176ms
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 1633ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 818ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 673ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 22ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 176ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 52ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 38ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 42ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 88ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 19ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 38ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 58ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 8871ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 8834ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 41ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 32ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1560ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 315ms
     ✓ limits execSync and execFileSync the same way 670ms
     ✓ stops a child that ignores SIGTERM at the remaining time 311ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 215ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 2797ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 414ms
     ✓ rejects string timestamps instead of reporting a successful read 329ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 71ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 279ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 105ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 393ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 3809ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 945ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 1439ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 1419ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 36ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 26ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 51640ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 35104ms
     ✓ every fence parses under zsh -n 16397ms

⎯⎯⎯⎯⎯⎯ Failed Tests 11 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 2. ask points: none dead, none unknown > build.holistic is read by --point= in a workflow fence
AssertionError: expected [ 'build.challenge', …(25) ] to include 'build.holistic'
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:279:23
    277|   for (const point of knownPoints) {
    278|     it(`${point} is read by --point= in a workflow fence`, () => {
    279|       expect(named()).toContain(point);
       |                       ^
    280|     });
    281|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 2. ask points: none dead, none unknown > build.tests is read by --point= in a workflow fence
AssertionError: expected [ 'build.challenge', …(25) ] to include 'build.tests'
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:279:23
    277|   for (const point of knownPoints) {
    278|     it(`${point} is read by --point= in a workflow fence`, () => {
    279|       expect(named()).toContain(point);
       |                       ^
    280|     });
    281|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > non-vacuity: counters are discovered from the corpus (route names and derive targets)
AssertionError: expected [ Array(5) ] to include 'VERIFY_ATTEMPT'
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:514:21
    512|   it("non-vacuity: counters are discovered from the corpus (route name…
    513|     for (const n of ["VERIFY_ATTEMPT", "TEST_ATTEMPT", "MERGE_ATTEMPT"…
    514|       expect(names).toContain(n);
       |                     ^
    515|     }
    516|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF (shape): echo "$TEST_ATTEMPT" reds the rule in a non-deriving block
 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF (shape): echo $TEST_ATTEMPT reds the rule in a non-deriving block
 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF (shape): echo "${TEST_ATTEMPT}" reds the rule in a non-deriving block
 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF (shape): "{BKIT}" steps finish --step=build-run-tests --attempt="${TEST_ATTEMPT}" reds the rule in a non-deriving block
 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF (shape): "{BKIT}" counters route --name=TEST_ATTEMPT --value=$TEST_ATTEMPT --point=build.tests reds the rule in a non-deriving block
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:569:59
    567|       const injected = ["```bash", line, "```"].join("\n");
    568|       const v = findIncompleteBlocks([{ path: "synthetic.md", content:…
    569|       expect(v.some((x) => x.counter === "TEST_ATTEMPT")).toBe(true);
       |                                                           ^
    570|     });
    571|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF: deriving a DIFFERENT counter does not excuse a bare read
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:593:57
    591|     ].join("\n");
    592|     const v = findIncompleteBlocks([{ path: "synthetic.md", content: i…
    593|     expect(v.some((x) => x.counter === "TEST_ATTEMPT")).toBe(true);
       |                                                         ^
    594|     expect(v.some((x) => x.counter === "VERIFY_ATTEMPT")).toBe(false);
    595|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 9. holistic loop wiring (build Step 10) > holistic rounds route and grant on build.holistic within the run
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:857:26
    855|       .split("\n")
    856|       .filter((l) => /counters route\b.*HOLISTIC_ATTEMPT/.test(l));
    857|     expect(lines.length).toBeGreaterThan(0);
       |                          ^
    858|     for (const l of lines) {
    859|       expect(l).toContain("--of=build-plan-gaps-remediate-holistic:nex…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 10. unattended loops and used-up limits take their recommendation (Decision order) > build exhausted limits take their recommendation without asking
AssertionError: used-up limits reach the Decision Pause: expected 0 to be greater than or equal to 3
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:933:73
    931|       matchesAll(l, /\bexit 1\b/, /\*\*Decision Pause\*\*/),
    932|     );
    933|     expect(exhausted.length, "used-up limits reach the Decision Pause"…
       |                                                                         ^
    934|     for (const l of exhausted) {
    935|       expect(l, "a used-up limit reaches the pause whether or not ask …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/11]⎯


 Test Files  1 failed | 204 passed (205)
      Tests  11 failed | 10580 passed | 3 skipped (10594)
   Start at  17:57:10
   Duration  1349.81s (tests 98%, import 1%, transform 1%, setup 1%)

    Isolate  205 workers spawned · ~342ms startup each (spawn + environment, per file)
             at least ~17.19s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798185245027-75436-7fb99f799e08-LhgmsY/reports/vitest-47544.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798185245027-75436-7fb99f799e08-LhgmsY/reports/node-47325.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (247.185458ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (231.941208ms)
✔ format skips a changed symlink instead of failing on it (6746.78ms)
✔ format still fails a changed regular file prettier would rewrite (3340.585875ms)
✔ passes the limit args to the node --test stage (4744.3305ms)
✔ a changed workflow or prompt file runs the text ceiling test (472083.161083ms)
✔ a changed or deleted rules master runs the text ceiling test (215.080666ms)
✔ a deleted tracked prompt file runs the text ceiling test (258.3865ms)
✔ a missing ceiling test file fails the named stage when a text path changed (140.9725ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (163.085584ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (131.631916ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (51.46425ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (3312.076291ms)
✔ prose stage passes on a clean changed covered .md file (4471.825375ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (4015.292791ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (3075.538375ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (14387.945084ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (6901.194792ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (7274.92875ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (21.573667ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2607.5985ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (285.292416ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1805.492291ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (790.670541ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (748.379416ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (553.759875ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (731.116875ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (660.2335ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (1031.787208ms)
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 531805.296167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-gate-exec-gen-1798185245027-75436-7fb99f799e08-LhgmsY/reports/bats-2sEN1U tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 968 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 710 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 553 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 584 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 622 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 647 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 473 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 551 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 578 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 1093 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 915 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 704 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 708 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 1035 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 2043 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1932 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 595 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 774 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 718 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 1041 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 532 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 770 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 561 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 799 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 45 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 81 ms
ok 27 stub: the response selector is cleared before running its body # in 62 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 99 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 113 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 125 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 100 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 89 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 60 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 125 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 228 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1207 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 1042 ms
ok 38 refresh drops a file deleted in the index from the build # in 723 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 1080 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 509 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 412 ms
ok 42 an absent doc is built from the starter # in 262 ms
ok 43 a doc with one marker stops the run and is not written # in 281 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 298 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 248 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 328 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.ts .bkit/core/engine/checks/before/files.integration.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/check.test.ts .bkit/core/engine/commands/install/check.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/uninstall.integration.test.ts .bkit/core/en … [bkit] line shortened, 2908 bytes dropped
[bkit:gate:changed] lint: .bkit/core/engine/commands/workflow/loops.test.ts (directly changed) — 6 errors, 0 warnings: vitest(no-conditional-expect), vitest(no-conditional-in-test)
  .bkit/core/engine/commands/workflow/loops.test.ts:430:9 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.
  .bkit/core/engine/commands/workflow/loops.test.ts:468:36 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.
  .bkit/core/engine/commands/workflow/loops.test.ts:495:9 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.
  .bkit/core/engine/commands/workflow/loops.test.ts:496:11 error [vitest(no-conditional-expect)] Unexpected conditional expect
  .bkit/core/engine/commands/workflow/loops.test.ts:514:50 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.
  .bkit/core/engine/commands/workflow/loops.test.ts:546:46 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/hooks/bkit-gateguard.cjs .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/hook-development/SKILL.md .agents/skills/hook-development/examples/load-context.sh .agents/skills/hook-development/examples/validate-bash.sh .agents/skills/hook-development/examples/validate-write.sh .agents/skills/hook-development/references/advanced.md .agents/skills/hook-development/references/migration.md .agents/skills/hook-development/references/patterns.md .agents/skills/hook-development/scripts/README.md .agents/skills/hook-development/scripts/hook-linter.sh .agents/skills/hook-development/scripts/test-hook.sh .agents/skills/hook-development/scripts/validate-hook-schema.sh .bkit/README.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs .bkit/core/.agents/rules.md .bkit/core/.bkit/README.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/install.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/.cod … [bkit] line shortened, 12236 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-audit-generate.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-scope-check.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/templates/context/bkit-serena.md --glob=.bkit/templates/tracker/bkit-tracker-guide.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 34 files.
passed: true
skipped: null
files: 34

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: unit, lint
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2407 of 5927 lines (199 KB of 521 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
