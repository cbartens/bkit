
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/rules.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/docs/templates/bkit-audit-issues.md .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/wor … [bkit] line shortened, 7380 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1238-plan-design-reviews build-holistic-gate is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed a consumer build-holistic-gate — a consumer (pid 75633, since 22:41:41), last run took 1m33s; bkit tests run bkit:gate:changed a consumer build-group-gate-3 — a consumer (pid 30562, since 22:54:58), last run took 1m3s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 387ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (58 tests) 18101ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 376ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 779ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 760ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 623ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 725ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 639ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 714ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 718ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 725ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 664ms
     ✓ lower refuses while a text file is still unmerged 577ms
     ✓ check and update on a record in a merge conflict name the lower command 570ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 692ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 724ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 748ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 678ms
     ✓ lower refuses a cherry-pick of a raise that already landed 711ms
     ✓ lower refuses a revert run while a rebase is paused 660ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 605ms
     ✓ lower refuses git am -3 of a raise patch that already landed 655ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 57645ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 723ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 950ms
     ✓ says so when the adopted worktree has no hooks directory 551ms
     ✓ does not report a ~ hooks directory that exists 324ms
     ✓ names no package install for a missing hooks directory outside the checkout 346ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 313ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 432ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 615ms
     ✓ debug in place on dev from a linked worktree records its own checkout 455ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 410ms
     ✓ a new run of the same FID rewrites startSha 798ms
     ✓ a resume of the same FID reuses the record 680ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 922ms
       ✓ drops a commit id that is not on the branch 1066ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 890ms
       ✓ writes an empty commit list when the run has no run-commits row 872ms
       ✓ ignores a row from before the open run started 989ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1118ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1059ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 964ms
       ✓ ignores the row on origin/dev when the run there is closed 1135ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 849ms
         ✓ wins over the row on origin/dev, which is then not needed 1077ms
         ✓ wins over the row in the checkout's own log while the run is open 901ms
         ✓ still drops a commit id that is not on the branch 978ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1000ms
         ✓ is ignored when it was parked for another workflow 959ms
         ✓ is removed once the record is rebuilt 923ms
         ✓ is removed when the live record already stands for the open run 833ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 539ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 564ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 525ms
     ✓ a stale record without a lock is replaced 642ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 548ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1757ms
     ✓ names inherited commits and ship recovery in the refusal 409ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 502ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 548ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ ship resumes without fetching or rebasing, and copies the configured list 367ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 304ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 485ms
       ✓ preserves staged-only mode during landed cleanup 493ms
       ✓ preserves staged-only type during landed cleanup 656ms
       ✓ preserves staged-only deletion during landed cleanup 665ms
       ✓ removes landed staged content when both index and working contents are on dev 857ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 747ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1103ms
         ✓ still refuses appended friction rows as uncommitted 942ms
         ✓ still refuses friction rows alone as uncommitted 678ms
         ✓ still refuses another dirty path as uncommitted 733ms
         ✓ still refuses an edited committed row as uncommitted 802ms
         ✓ still refuses a removed committed row as uncommitted 651ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 522ms
       ✓ deletes the proved local and remote branch at their landed tips 568ms
       ✓ retains the remote branch when origin refuses its conditional deletion 857ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 910ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1146ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 833ms
       ✓ still refuses as not-landed when a branch file differs from local dev 603ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 411ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1016ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 484ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 708ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 331ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1440ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 381ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 497ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (149 tests) 123903ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 10666ms
     ✓ every prompt and workflow has the three header blocks 300ms
     ✓ sync has nothing left to rewrite 7423ms
     ✓ every clause reaches the cut-off of one surface it applies to 1089ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 10975ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 11085ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 12607ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 13535ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 14504ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 18989ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 21962ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (311 tests) 81320ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1918ms
     ✓ requires nonempty unfenced reviewer sections 316ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 771ms
     ✓ finishes validated CI evidence rounds without local clamp records 317ms
     ✓ finishes a CI round only with its own failed job count 413ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 314ms
     ✓ reports a failed commit with exit 8 without writing the row 410ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 307ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 572ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 572ms
   ✓ bkit steps finish (33)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 494ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 331ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 418ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 362ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 379ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 604ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 322ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 307ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 470ms
     ✓ writeStepRow refuses when a recorded path changed 826ms
     ✓ writeStepRow appends its commit sha to the record 547ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 596ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 561ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 465ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 716ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 907ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 680ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 542ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 300ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 735ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 326ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 321ms
     ✓ the tests step's finish passes its own group's and taken-over tests 506ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 315ms
     ✓ refuses a later code step that changes a BLOCKED change again 471ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 376ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 628ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 338ms
     ✓ the same contradicted finish run again adds no second task or row 338ms
     ✓ a mixed refusal names both tests and words the problem for each kind 320ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 340ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 319ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 571ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 393ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 641ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 642ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 328ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 395ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 372ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 501ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 329ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 509ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 333ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 330ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 517ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 973ms
     ✓ the gaps-remediate and holistic steps build the output too 1173ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 373ms
     ✓ an empty bkit:generate script counts as undeclared 365ms
     ✓ a step that is not a code step never runs bkit:generate 385ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 846ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1136ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 768ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 498ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 796ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 887ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 576ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 869ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 623ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 625ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1039ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1845ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 761ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 834ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 822ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 854ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 575ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 588ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 547ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 772ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 604ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 933ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 353ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 315ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 383ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 309ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 820ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 641ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 825ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 583ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 506ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 748ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 401ms
   ✓ steps finish build-challenge shared findings (7)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 363ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (284 tests) 57143ms
   ✓ closed workflow runs do not supply a slop base to the full gate 756ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 519ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2454ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1015ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 787ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 622ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 309ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 318ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 678ms
     ✓ numbers runs within the workflow's active run and per step 718ms
     ✓ a FAIL test-run row records each failing case as file and name 302ms
     ✓ a PASS test-run row records no failed tests 686ms
     ✓ preserves the formal result when local evidence capture is unavailable 852ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 474ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1015ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 373ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1092ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 897ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1070ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 646ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 400ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 404ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 437ms
     ✓ a failed importer search runs the whole check 538ms
     ✓ --changed-since=feature-base starts at the feature's start commit 493ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 375ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 759ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 320ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 383ms
     ✓ uncommitted code blocks the receipt until it is committed 492ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 313ms
     ✓ only the required push gate records a receipt 400ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 430ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 308ms
     ✓ a file that fails to load is a red of kind red-not-loaded 312ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 303ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 441ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 688ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 324ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 512ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 382ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 802ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 362ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 326ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 430ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 351ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 410ms
       ✓ a resumed tests red skips a taken-over entry 365ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 441ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 671ms
     ✓ green: a passed-accepted test is already landed, not a gap 329ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 319ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 434ms
     ✓ green: --group audits only that group's tasks 333ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 429ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 477ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 463ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 512ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 605ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 345ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 572ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 417ms
     ✓ green: lists each gap kind, with the runner output 521ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 708ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 493ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 592ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1104ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 467ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 513ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 740ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 45387ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 989ms
   ✓ preserves the requested event for selected-workflow verification 441ms
   ✓ requires selected other-workflow success at the exact pushed head 1362ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 723ms
     ✓ a CI selection keeps the failed job names, capstone left out 361ms
     ✓ filters branch and PR discovery by configured workflow and exact head 402ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1040ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 978ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 885ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 898ms
     ✓ checks the named repository base and fails closed on missing evidence 339ms
     ✓ rejects MCP capstone jobs belonging to another run 439ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 418ms
     ✓ --fetch refreshes origin/<branch> before gating 424ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 377ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1082ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 509ms
     ✓ a failed re-trigger push names the cause in the log 323ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 838ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1247ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 399ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 374ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 380ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 561ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 689ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 321ms
     ✓ CLI: verdict JSON, body scan, exit codes 385ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 762ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 613ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 771ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 742ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 432ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1185ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1205ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 382ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 418ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 308ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1617ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 423ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 347ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 329ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 420ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 446ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 396ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 398ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 357ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 335ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 214700ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 301ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 420ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 436ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 301ms
     ✓ a refused --continue carries git's own reason 322ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 475ms
     ✓ produces byte-identical output to merge=union 565ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 434ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 355ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 539ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 504ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 453ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 426ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 337ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 459ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 331ms
     ✓ removes a stale sentinel when the rebase succeeds 329ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 420ms
     ✓ resolves a conflict in each of two replayed commits across rounds 385ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 350ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 528ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 416ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 464ms
     ✓ refuses another feature's plan log and names the rule in the reason 329ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 406ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 377ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 386ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 346ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 310ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 327ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 389ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 494ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 421ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 320ms
         ✓ compares with origin/dev when local dev is behind it 482ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 549ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 326ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 363ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 641ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1252ms
     ✓ runs exactly one git push 557ms
     ✓ --set-upstream records the upstream 313ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 660ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 989ms
     ✓ --require-ci pushes as-is when dev has not moved 481ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 913ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1096ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 514ms
     ✓ --mode=abort pushes when the branch has no open PR 459ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 308ms
     ✓ --open-pr carries the MCP answer and skips gh 360ms
     ✓ --mode=abort on dev pushes plainly without probing 351ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1029ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 559ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 605ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1656ms
     ✓ skip-ci HEAD on the replay is refused 412ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1048ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1478ms
     ✓ a level local dev is a plain push, recording nothing extra 556ms
     ✓ a record with no commits pushes nothing 430ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 435ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 739ms
     ✓ a fetch that fails exits 10 360ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 394ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 448ms
     ✓ scan-diff attributes deletion to its old test ins… 476ms
     ✓ scan-diff consumes each moved assertion once and … 354ms
     ✓ scan-diff does not match identical assertions fro… 324ms
     ✓ scan-diff does not match the same leaf test name … 333ms
     ✓ scan-diff does not match a same-named test with d… 348ms
     ✓ scan-diff does not match a same-named test with c… 345ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 409ms
     ✓ --paths with no match exits 1 474ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 303ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 753ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 606ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 417ms
     ✓ scan-diff ignores a removed comment in a test file 461ms
     ✓ scan-diff ignores an assertion moved within the file 465ms
     ✓ scan-diff still reports a removed assertion 384ms
     ✓ scan-diff reports an assertion re-added only outside the test file 334ms
     ✓ scan-diff finds an added pytest mark skip 359ms
     ✓ scan-diff finds an added unittest skip 335ms
     ✓ scan-diff finds an added bare skip call 328ms
     ✓ scan-diff ignores a quoted skip in a documentation file 356ms
     ✓ scan-diff ignores a marker literal in a non-test source file 389ms
     ✓ scan-diff ignores an assertion whose expectation changed 345ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 331ms
     ✓ scan-diff reports a deleted test file 400ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 396ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2324ms
     ✓ publishes local code with a CI running head before bookkeeping 2844ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3514ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2089ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1343ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1912ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 967ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1193ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2296ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1416ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1405ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 852ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1066ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 547ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1170ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1342ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1012ms
     ✓ --merge-docs skips an empty bkit:generate script 837ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 708ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 929ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1441ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 966ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1110ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1376ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 736ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 372ms
     ✓ exits 10 when the fetch fails 370ms
     ✓ refuses --merge-docs with --head, and an unknown --head 413ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1065ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1245ms
     ✓ sync writes --sentinel under a linked folder inside the repository 803ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 855ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 871ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 821ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 763ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 950ms
     ✓ a failed install stops ship (16) 1029ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1189ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 827ms
     ✓ exits 10 when the fetch fails 554ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 390ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1608ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1815ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1327ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 766ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2355ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 380ms
     ✓ reports undeclared and runs nothing with an empty script 402ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 435ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 642ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 464ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 895ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1226ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1047ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 948ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 829ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 444ms
     ✓ runs the full gate for replayed debug code 610ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 882ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 776ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 900ms
     ✓ a push that fails without a server answer is returned once, never retried 728ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1065ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 751ms
     ✓ lands from a clone whose fetch refspec omits dev 943ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1085ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
       ✓ workflows start writes a session row with platform unknown when no host is found 385ms
       ✓ a run resumed in another host gets a second session row naming that host 644ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1055ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 311ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 312ms
     ✓ aborts a rebase only when one is in progress 384ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 351ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 310ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 372ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 417ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 380ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 700ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 701ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 680ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 358ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 375ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 340ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 349ms
     ✓ skips an error file in the log folder that is a directory 338ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 389ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 351ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 373ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 350ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 473ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 485ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2899ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 374ms
       ✓ counts subagents of an earlier chat the run's session rows name 353ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 730ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 391ms
       ✓ records no context block, and still closes, outside a Claude Code session 447ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 542ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 365ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 441ms
     ✓ records ending held and publish false on the workflow-done row 355ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 373ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 561ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 330ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 309ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 732ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 306ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 372ms
     ✓ --number without --outbox is a usage error 378ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 503ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 542ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 384ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1123ms
     ✓ --flush with nothing to record commits and pushes nothing 658ms
     ✓ --flush carries the named worktree's logs into the dev commit 1164ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1639ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1841ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1459ms
     ✓ closePr titles the PR by the record it carries 1887ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13562ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2532ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2898ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1719ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1535ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1606ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1775ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1798ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2585ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13035ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1710ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2195ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1287ms
     ✓ --push commits in the named worktree, not the checkout it runs from 644ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3274ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1814ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4301ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1824ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1588ms
     ✓ a close that landed releases the lock 1865ms
     ✓ removes the worktree before it releases the lock 1735ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1704ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1475ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 430ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 751ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 861ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1580ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1762ms
       ✓ a run closed by workflow-failed keeps no parked copy 1851ms
       ✓ a run closed by workflow-done keeps no parked copy 1954ms
       ✓ a FAILED run gets no row 2513ms
       ✓ a DONE run gets no row 2405ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1728ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 423ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 933ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 411ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1082ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 428ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1187ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 505ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 434ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 383ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 422ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 570ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 39943ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 468ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 308ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 on a dropped net field instead of silently passing 305ms
   ✓ bkit ci slop — large reports (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3960ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1054ms
     ✓ a genuinely new finding fails the gate 796ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 937ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 903ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 459ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 455ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 440ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 329ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 802ms
     ✓ counts files committed since --base 436ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 608ms
     ✓ runs nothing and exits 0 when no file changed 341ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 347ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
[feat/test a661f0f] gate
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 11425ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3350ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2319ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 923ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1343ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1276ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2335ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1166ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1156ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 28091ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 1820ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2065ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1868ms
     ✓ does not fall back through a malformed later success receipt 982ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 621ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 717ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 758ms
     ✓ a gate that has not finished leaves no failed receipt 488ms
     ✓ the restore step leaves another worktree's .failed file alone 431ms
     ✓ a pending attempt whose process is gone is not treated as running 1702ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1600ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 540ms
     ✓ does not record a committed tree 440ms
     ✓ records no proof for a failed gate or lighter gate 783ms
     ✓ requires integration proof when integration is declared 979ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1726ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 534ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 931ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 470ms
     ✓ challenge gate without --base sizes only the branch's own lines 654ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ creates the PR with the github marker first and the plan in the bkit block 410ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 303ms
     ✓ retries a failed create once, and exits 5 when it fails twice 577ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1421ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ updates when a dev ruleset requires status checks 323ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 407ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 360ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 339ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 398ms
     ✓ 6. a FID that fails the format check exits 1 326ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ a Parent design link can point to an unpromoted draft in logs 341ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 355ms
     ✓ invalidates missing corrupt and unsupported progress cache 1302ms
     ✓ contains cache read and write failures as standalone degradation 458ms
     ✓ uses legacy receipts and contains receipt failures 350ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 659ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 446ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1582ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 429ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (25 tests) 9731ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 414ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 945ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 302ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 461ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (135 tests) 9526ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 728ms
     ✓ counts commits behind origin/dev and the divergence age 627ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 704ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 368ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info — whether this repo's bkit is behind the newest release (4)
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 384ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 321ms
     ✓ an unpinned repo reports nulls and asks no registry 346ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 10977ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 575ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2272ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 641ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4819ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 6164ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 420ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 350ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 320ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 429ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1377ms
     ✓ runGit names ENOBUFS when output passes the limit 1208ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1103ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 353ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1082ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 95 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 771ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2534ms
     ✓ a refused dev push is logged, never fails the close 2034ms
     ✓ an unreachable remote is logged, never fails the close 834ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 158ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 144ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 2143ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 491ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 328ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 580ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 31ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 40ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 240ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1085ms
   ✓ raw Vitest lock decisions (10)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 541ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 350ms
     ✓ follows summary cursors even when the first page is shorter than the limit 406ms
     ✓ reports excluded intervals as unread even when pagination finishes 388ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 400ms
     ✓ reports an unread remainder at the page cap 350ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 664ms
     ✓ rejects missing summaries instead of treating them as empty results 409ms
     ✓ reports a failed first page as unavailable 479ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 364ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 360ms
     ✓ follows summary cursors even when the first page is shorter than the limit 662ms
     ✓ reports excluded intervals as unread even when pagination finishes 445ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 822ms
     ✓ reports an unread remainder at the page cap 422ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 323ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (27 tests) 2076ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 333ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 442ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 690ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 328ms
> [bkit] TRUNCATED HERE — 978 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 399 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > shipped Google role defaults render Neon while an explicit Carbon override affects only its role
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
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1361ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 426ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 150ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 1011ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 63ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 194ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 748ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 341ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 332ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 682ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 243ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 334ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (130 tests) 304ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 132ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 157ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 91ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 213ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 288ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 154ms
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

 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 194ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-nHugHD/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 121ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 90ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 99ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 64ms
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23935) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (28 tests) 27508ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 602ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 21864ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2809ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 437ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 64ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 67ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 85ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 60ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 73ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 48ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 192ms
(node:46311) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 601ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 294ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 28ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 723ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 458ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 271ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 105ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 98ms
(node:47125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:47125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:47125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47125) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 55ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 28ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 85ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1661ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (53 tests) 84ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 77ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1437ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 307ms
     ✓ limits execSync and execFileSync the same way 610ms
     ✓ stops a child that ignores SIGTERM at the remaining time 306ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 66ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 71ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 60ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (20 tests) 58ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 142ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 69ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 47ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 37ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 145ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2945ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2936ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 38ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 29ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 30ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 26ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797512559512.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797512559515.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797512559516.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797512559524.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 24ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 62ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xR6G2O/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 19ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-BrytMR/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 19ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-mzyLlx/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-k5rXgj/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-gxXfck/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-TMPS0L/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 421ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 144ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 13ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 13ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 63ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 18ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 30ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 14620ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 8010ms
     ✓ every fence parses under zsh -n 6554ms

 Test Files  203 passed (203)
      Tests  10334 passed | 3 skipped (10337)
   Start at  22:56:34
   Duration  379.67s (tests 97%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797512144744-36672-18ea6793a43f-kZatmX/reports/vitest-41788.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797512144744-36672-18ea6793a43f-kZatmX/reports/node-41784.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (88.084458ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (86.252709ms)
✔ format skips a changed symlink instead of failing on it (745.473792ms)
✔ format still fails a changed regular file prettier would rewrite (846.711041ms)
✔ passes the limit args to the node --test stage (958.346ms)
✔ a changed workflow or prompt file runs the text ceiling test (137776.836916ms)
✔ a deleted tracked prompt file runs the text ceiling test (136.496292ms)
✔ a missing ceiling test file fails the named stage when a text path changed (97.099791ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (185.799333ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (122.495291ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (50.84525ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2035.562083ms)
✔ prose stage passes on a clean changed covered .md file (1845.965792ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1765.177208ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1760.868042ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (8116.971625ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3507.997834ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3146.774792ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (12.242416ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (747.703083ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (98.673083ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (471.168916ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (246.868041ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (228.340667ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (193.008958ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (301.206333ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (228.389833ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (215.895042ms)
ℹ tests 28
ℹ suites 0
ℹ pass 28
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 163277.781167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797512144744-36672-18ea6793a43f-kZatmX/reports/bats-bms53f tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..24
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 29 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 27 ms
ok 3 stub: the response selector is cleared before running its body # in 23 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 36 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 39 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 26 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 23 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 32 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 18 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 44 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 69 ms
ok 12 refresh builds the register from the staged files, not HEAD or unstaged edits # in 487 ms
ok 13 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 220 ms
ok 14 refresh drops a file deleted in the index from the build # in 216 ms
ok 15 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 263 ms
ok 16 a run replaces the text between the markers and leaves the text outside them unchanged # in 122 ms
ok 17 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 82 ms
ok 18 an absent doc is built from the starter # in 60 ms
ok 19 a doc with one marker stops the run and is not written # in 59 ms
ok 20 a doc with the markers out of order stops the run and is not written # in 62 ms
ok 21 a hand-written doc without markers stops the run and is not written # in 59 ms
ok 22 a marker named inside a sentence is not taken for a marker line # in 65 ms
ok 23 the sweep prints the summary line the lane greps for # in 414 ms
ok 24 the lane's grep pattern rejects output without the summary line # in 16 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/before/repo.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/analysis.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/lib.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/stats.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/status.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engin … [bkit] line shortened, 264 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-utility-update-tracker.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/authoring.md .bkit/cli.md .bkit/core/.agents/rules.md .bkit/core/.bkit/authoring.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/docs/templates/bkit-audit-issues.md .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/c … [bkit] line shortened, 7343 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-audit-issues.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-design-generate.md --glob=.bkit/core/prompts/bkit-design-review-1.md --glob=.bkit/core/prompts/bkit-design-review-2.md --glob=.bkit/core/prompts/bkit-design-update.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-review-1.md --glob=.bkit/core/prompts/bkit-plan-review-2.md --glob=.bkit/core/prompts/bkit-plan-scope-check.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/prompts/bkit-utility-update-tracker.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=.bkit/templates/tracker/bkit-tracker-guide.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/deployments.md --glob=docs/observability.md --glob=docs/testing.md

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 38 files.
passed: true
skipped: null
files: 38

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1238-plan-design-reviews
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1924 of 4209 lines (161 KB of 367 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
