
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-dec … [bkit] line shortened, 22179 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 33682ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1052ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 397ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 552ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 440ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 423ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 349ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 318ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4090ms
     ✓ the gaps-remediate and holistic steps build the output too 439ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 384ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 324ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 323ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 637ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 422ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 330ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 597ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 371ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 314ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 348ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 443ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 839ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 365ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (268 tests) 34415ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 825ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 610ms
   ✓ bkit tests run (14)
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 417ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 592ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 431ms
     ✓ clears a previous attempt's reports before the gate runs 369ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 424ms
     ✓ numbers runs within the workflow's active run and per step 422ms
     ✓ a PASS test-run row records no failed tests 422ms
     ✓ preserves the formal result when local evidence capture is unavailable 495ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 326ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 466ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 438ms
     ✓ --since-pass-of skips failing runs and steps it does not name 539ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 415ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 365ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 317ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 330ms
     ✓ a failed importer search runs the whole check 326ms
     ✓ --changed-since=feature-base starts at the feature's start commit 656ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 490ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 331ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 321ms
   ✓ bkit tests red / green (49)
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 452ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 312ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 568ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 610ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 488ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 853ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 419ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 586ms
     ✓ takeover (8)
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 354ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 560ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 427ms
     ✓ green: a passed-accepted test is already landed, not a gap 413ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 358ms
     ✓ tests a code step changed (7)
       ✓ green leaves a changed test the plan no longer names out of changed 362ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 329ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 384ms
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

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (45 tests) 11963ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 543ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 656ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 544ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 524ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 470ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 533ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 544ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 522ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 438ms
     ✓ lower refuses while a text file is still unmerged 384ms
     ✓ check and raise on a record in a merge conflict name the lower command 407ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 439ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 477ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 441ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 497ms
     ✓ lower refuses a cherry-pick of a raise that already landed 511ms
     ✓ lower refuses a revert run while a rebase is paused 481ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 476ms
     ✓ lower refuses git am -3 of a raise patch that already landed 484ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 24896ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 481ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 589ms
     ✓ says so when the adopted worktree has no hooks directory 353ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 342ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 335ms
     ✓ debug in place on dev from a linked worktree records its own checkout 345ms
     ✓ a new run of the same FID rewrites startSha 487ms
     ✓ a resume of the same FID reuses the record 425ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 511ms
       ✓ drops a commit id that is not on the branch 549ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 513ms
       ✓ writes an empty commit list when the run has no run-commits row 548ms
       ✓ ignores a row from before the open run started 560ms
       ✓ restores the commits from the row on origin/dev when the handover landed 833ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 704ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 633ms
       ✓ ignores the row on origin/dev when the run there is closed 673ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 559ms
         ✓ wins over the row on origin/dev, which is then not needed 663ms
         ✓ wins over the row in the checkout's own log while the run is open 543ms
         ✓ still drops a commit id that is not on the branch 559ms
         ✓ is ignored and removed when the checkout's log shows the run closed 515ms
         ✓ is ignored when it was parked for another workflow 553ms
         ✓ is removed once the record is rebuilt 563ms
         ✓ is removed when the live record already stands for the open run 458ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 312ms
     ✓ a stale record without a lock is replaced 349ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 892ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only type during landed cleanup 303ms
       ✓ deletes the proved local and remote branch at their landed tips 354ms
       ✓ retains the remote branch when origin refuses its conditional deletion 462ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 487ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 526ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (112 tests) 24928ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 8571ms
     ✓ sync has nothing left to rewrite 5765ms
     ✓ every clause reaches the cut-off of one surface it applies to 866ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 9154ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 38857ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 761ms
   ✓ preserves the requested event for selected-workflow verification 538ms
   ✓ requires selected other-workflow success at the exact pushed head 889ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 813ms
     ✓ a CI selection keeps the failed job names, capstone left out 449ms
     ✓ filters branch and PR discovery by configured workflow and exact head 326ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 554ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 737ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 410ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 510ms
     ✓ rejects MCP capstone jobs belonging to another run 414ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 361ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 347ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1043ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 341ms
     ✓ a failed re-trigger push names the cause in the log 579ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 559ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 686ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 360ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 349ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 308ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 398ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 451ms
     ✓ CLI: verdict JSON, body scan, exit codes 336ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 474ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 575ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 547ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 542ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 300ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1113ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 740ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 444ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 708ms
     ✓ debug: a failure test run is a failed run 494ms
     ✓ debug: a timed_out test run is a failed run 467ms
     ✓ debug: a startup_failure test run is a failed run 487ms
     ✓ debug: a test run still in progress or cancelled is not returned 777ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 465ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 444ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 896ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 328ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1173ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 310ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 307ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 313ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 302ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 319ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 13378ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 8075ms
     ✓ every fence parses under zsh -n 5206ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 10995ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 570ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 31226ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 658ms
     ✓ runs code.ts through its declared gate in the built checkout 648ms
     ✓ runs code.ts through its declared gate in the built checkout 684ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 646ms
     ✓ runs an audit template's project-section change through bkit:gate:min 739ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 3028ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 989ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 671ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 404ms
     ✓ runs the full gate for replayed debug code 747ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 893ms
     ✓ installs local dependencies against the built target tree 999ms
     ✓ runs the configured frozen install even without root dependencies 874ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 867ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 931ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 942ms
     ✓ never pushes local dev commits missing from origin/dev 1033ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1758ms
     ✓ dev moved before every push: exhausted, nothing landed 2630ms
     ✓ any other refusal is returned, not retried 1119ms
     ✓ pushToDev replays a commit range onto origin/dev 1053ms
     ✓ a replay retries on the new dev when dev moved 1755ms
     ✓ pushToDev log line names what it lands 844ms
     ✓ runs no git hooks in the throwaway checkout, and says so 817ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 891ms
     ✓ a push that fails without a server answer is returned once, never retried 763ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1226ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 999ms
     ✓ lands from a clone whose fetch refspec omits dev 1022ms
     ✓ build throwing stops the landing and removes the throwaway checkout 332ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 126580ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 841ms
     ✓ produces byte-identical output to merge=union 362ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 309ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 600ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 305ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 322ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 314ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 335ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 334ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 316ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 325ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 613ms
     ✓ runs exactly one git push 540ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 401ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 659ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 528ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 701ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 503ms
     ✓ --mode=abort pushes when the branch has no open PR 459ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 368ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 637ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 328ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 364ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1904ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 572ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1100ms
     ✓ a level local dev is a plain push, recording nothing extra 300ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 630ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 373ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 414ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 374ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 354ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 389ms
   ✓ branches scan-diff (41)
     ✓ scan-diff reports a disabled test with its line 329ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 700ms
     ✓ a title that already carries the marker is left alone 407ms
     ✓ with no open PR: pushes the marker commit and edits no title 555ms
     ✓ a re-run is deduped: no second marker commit 557ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 750ms
     ✓ --title-set skips gh entirely 338ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 574ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1021ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 551ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1157ms
     ✓ continues only the explicitly recorded target through the public merge command 776ms
     ✓ fetches the unseen feature head before classifying the base 510ms
     ✓ fast forwards the feature before either base path is chosen 1144ms
     ✓ merges divergent feature tips without rebasing either side 665ms
     ✓ continues the feature merge before starting a dev merge 1105ms
     ✓ publishes local code with a CI running head before bookkeeping 1200ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1632ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1220ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 773ms
   ✓ branches sync (28)
     ✓ Path B once dev moved; --head checks a given commit 317ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 311ms
     ✓ --merge-docs merges dev when docs/ is behind 367ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 365ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 553ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 565ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 464ms
     ✓ --merge-docs skips an empty bkit:generate script 419ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 387ms
     ✓ --merge-docs never merges on dev itself 323ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 480ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 516ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 504ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 485ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 630ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 665ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 812ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 680ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 656ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 845ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 598ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 728ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 478ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 417ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 441ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 546ms
     ✓ a failed install stops ship (16) 577ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 460ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 424ms
     ✓ exits 10 when the fetch fails 369ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 303ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 535ms
     ✓ names only the file whose branch version never reached dev 544ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 436ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 583ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1019ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1017ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 976ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1181ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2628ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3295ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 489ms
     ✓ local: names unpushed dev as the cause when the branch carries it 546ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 570ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4139ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1989ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1297ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5839ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1560ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1579ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1425ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 922ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2374ms
     ✓ land removes the worktree when only the copied .env is untracked 1650ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1405ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1551ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2477ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2042ms
     ✓ landPr refuses a main-based PR without retrying 779ms
     ✓ landPr refuses when the PR base is unknown 718ms
     ✓ PR not open (closed): stops (17) at once, no retry 1114ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 504ms
     ✓ --attempt names the merge round in a fix commit 379ms
     ✓ commits a rewritten and a deleted tracked file 350ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 371ms
     ✓ reports undeclared and runs nothing with an empty script 315ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 429ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 540ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 371ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 393ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 350ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 364ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 406ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (107 tests) 18068ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1331ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 447ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 1011ms
     ✓ seals unavailable or unstable representation evidence 309ms
     ✓ uses accepted final preflight eligibility without provider atomicity 316ms
     ✓ rejects marker preserving external edits 395ms
     ✓ preserves generated first line and extracts versioned h6 section markers 345ms
     ✓ returns owned comment identity and stable representation evidence 423ms
     ✓ selects newest created comment across complete pages 793ms
   ✓ github client (8)
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 328ms
     ✓ gh exit 1 (gh: Bad credentials (HTTP 401)) -> auth 332ms
     ✓ github fetch marks a closed issue terminal and an open one not 611ms
   ✓ postCommentOnce (11)
     ✓ reuses original section time without changing duplicate identity 431ms
     ✓ keeps original body identity separate from time and changed output 363ms
     ✓ reuses matching invocation state without adopting foreign ownership 303ms
     ✓ invalidates missing corrupt and unsupported progress cache 529ms
     ✓ contains cache read and write failures as standalone degradation 436ms
     ✓ uses legacy receipts and contains receipt failures 307ms
     ✓ a failed post reports done false with the reason and never leaks a token 322ms
   ✓ label writes (4)
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 355ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 439ms
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ a different marker hash posts 309ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 27028ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 588ms
     ✓ names each net-new and worsened finding in the log and the JSON 395ms
     ✓ fails on a net score rise with no net count change 392ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 387ms
     ✓ treats a net score at or below 0.001 as float noise 393ms
     ✓ passes when the change only resolves findings 400ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 393ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 422ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 403ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 596ms
     ✓ exits 4 on a dropped net field instead of silently passing 349ms
     ✓ exits 4 on no summary instead of silently passing 388ms
     ✓ exits 4 on output that is not JSON instead of silently passing 407ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 661ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 759ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 814ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 687ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 630ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1267ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 877ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 504ms
     ✓ fails (exit 1) when vale reports alerts 373ms
     ✓ exits 6 on a vale runtime error 367ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 329ms
     ✓ falls back to vale sync when the main worktree has none 751ms
     ✓ fails when vale sync cannot restore the required styles 355ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 341ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ exits 1 with found=false when there is none 340ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 409ms
     ✓ exits 4 when gh errors and 80 when it needs auth 304ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 362ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 465ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 889ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 338ms
     ✓ prs merge refuses when the PR base is unknown 328ms
     ✓ prs merge reads the base from the one pr view it already makes 540ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 426ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 327ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 20804ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1819ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2121ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1335ms
     ✓ does not fall back through a malformed later success receipt 663ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 419ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 564ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 625ms
     ✓ a gate that has not finished leaves no failed receipt 380ms
     ✓ the restore step leaves another worktree's .failed file alone 363ms
     ✓ a pending attempt whose process is gone is not treated as running 1289ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1286ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 345ms
     ✓ does not record a committed tree 380ms
     ✓ records no proof for a failed gate or lighter gate 626ms
     ✓ requires integration proof when integration is declared 757ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1342ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref as links 316ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 654ms
     ✓ --flush with nothing to record commits and pushes nothing 329ms
     ✓ --flush carries the named worktree's logs into the dev commit 642ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1030ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1515ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1243ms
     ✓ closePr titles the PR by the record it carries 1298ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11933ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1648ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1971ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 993ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1166ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1237ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1196ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1141ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1639ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11995ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 977ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 970ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2793ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1300ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1092ms
     ✓ a close that landed releases the lock 1700ms
     ✓ removes the worktree before it releases the lock 1735ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1929ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1238ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 407ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 611ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1358ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1357ms
       ✓ a run closed by workflow-failed keeps no parked copy 1431ms
       ✓ a run closed by workflow-done keeps no parked copy 1489ms
       ✓ a FAILED run gets no row 1585ms
       ✓ a DONE run gets no row 1521ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1367ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 316ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (45 tests) 19715ms
   ✓ bkit repo info (11)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ counts commits behind origin/dev and the divergence age 477ms
     ✓ origin/dev unknown -> behindDev null, never a false '0 behind' (fix) 337ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 635ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 388ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 516ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 510ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 669ms
     ✓ an unpinned repo reports nulls and asks no registry 785ms
   ✓ bkit repo preflight (4)
     ✓ reports the Actions permissions read is available, advisory false 512ms
     ✓ warns and carries on (exit 0, no MCP route) when the gh api read fails 624ms
     ✓ resolves owner/repo from the origin remote when --owner-repo is absent 664ms
     ✓ exits 3 when owner/repo cannot be resolved, or the flag is malformed 523ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 853ms
     ✓ counts files committed since --base 773ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 786ms
     ✓ runs nothing and exits 0 when no file changed 304ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 333ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 391ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 409ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 660ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 537ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 564ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 553ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 566ms
     ✓ --file into a missing directory is refused, not created 369ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 982ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 979ms
     ✓ a refused dev push is logged, never fails the close 1377ms
     ✓ an unreachable remote is logged, never fails the close 319ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2506ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 11550ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 660ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 666ms
     ✓ follows summary cursors even when the first page is shorter than the limit 599ms
     ✓ reports excluded intervals as unread even when pagination finishes 470ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 603ms
     ✓ reports an unread remainder at the page cap 534ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 555ms
     ✓ rejects missing summaries instead of treating them as empty results 494ms
     ✓ reports a failed first page as unavailable 317ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 660ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 467ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 566ms
     ✓ follows summary cursors even when the first page is shorter than the limit 479ms
     ✓ reports excluded intervals as unread even when pagination finishes 595ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 616ms
     ✓ reports an unread remainder at the page cap 580ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 601ms
     ✓ rejects missing summaries instead of treating them as empty results 627ms
     ✓ reports a failed first page as unavailable 386ms
     ✓ pins provisioning and refuses an unsupported installed CLI without replacing it 498ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 6750ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads bkit.testing.ciCapstone and bkit.testing.ciWorkflow from package.json 521ms
     ✓ resolves config from the repo root when run from a subdirectory 365ms
     ✓ exits 6 when the PUT fails 578ms
   ✓ bkit setup protect-main — dry run (2)
     ✓ checks everything and reports the payload without writing 388ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ returns the current rule and skips the pre-flight 394ms
     ✓ reports an unprotected main (GitHub's 404) as protected: false 554ms
     ✓ exits 6 on any other api failure instead of calling main unprotected 389ms
     ✓ exits 6 when the api answer is not JSON 576ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2580ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4375ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1337ms
     ✓ runGit names ENOBUFS when output passes the limit 736ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 730ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1427ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 307ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 829 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 341 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

 ✓ .bkit/core/engine/render/parts.test.ts (9 tests) 876ms
   ✓ shipped hook templates (5)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 848ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 1082ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 959ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (12 tests) 544ms
(node:98613) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 800ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 785ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 312ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (113 tests) 627ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 528ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (18 tests) 406ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 493ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (305 tests) 441ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 166ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 423ms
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

 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 151ms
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

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests) 449ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 386ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 221ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 129ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (58 tests) 110ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (66 tests) 388ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 373ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-m9BQwL/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 187ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

 ✓ .bkit/core/engine/install/write.test.ts (121 tests) 180ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests) 309ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 167ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 192ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 88ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (306 tests) 273ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 67ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (55 tests) 271ms
 ✓ .bkit/core/engine/render/trackers.test.ts (107 tests) 250ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 114ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 115ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 123ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 79ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (16 tests) 198ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 122ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (59 tests) 216ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (63 tests) 228ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 66ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 72ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 116ms
(node:3538) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:3538) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 106ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 184ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 76ms
 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 121ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (102 tests) 137ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 107ms
(node:4015) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:4015) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:4015) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:4015) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 120ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (22 tests) 131ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 138ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 101ms
 ✓ .bkit/core/engine/commands/launch.test.ts (45 tests) 52ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 50ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-ks9uGi/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 91ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 107ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 203ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 97ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 51ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 86ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 43ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 71ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 68ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 41ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (35 tests) 48ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 68ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (23 tests) 68ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 72ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 98ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (8 tests) 57ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 69ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 9ms
 ✓ .bkit/core/engine/render/models.test.ts (37 tests) 56ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (15 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 24ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 22ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 22ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 43ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 37ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 41ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 34ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (11 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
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

 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 31ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 35ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 16ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796114508885.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796114508888.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1796114508889.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1796114508896.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 22ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 24ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 27ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 26ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 20ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 6ms

 Test Files  184 passed (184)
      Tests  9039 passed | 3 skipped (9042)
   Start at  18:38:14
   Duration  215.74s (tests 97%, import 1%, setup 1%, transform 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-1.log.reports/vitest-54932.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-1.log.reports/node-54929.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (50.11675ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (48.311458ms)
✔ format skips a changed symlink instead of failing on it (702.916416ms)
✔ format still fails a changed regular file prettier would rewrite (917.511667ms)
✔ passes the limit args to the node --test stage (1102.054709ms)
✔ a changed workflow or prompt file runs the text ceiling test (26961.338458ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (0.179584ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (615.687541ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (742.931959ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (99.872ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (532.952125ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (277.63525ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (279.051708ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (253.718208ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (321.378834ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (262.837ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (257.735291ms)
ℹ tests 17
ℹ suites 0
ℹ pass 17
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 30390.692334

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-1.log.reports/bats-N71YMG tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 494 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 230 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 232 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 221 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 223 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 259 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 90 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 257 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 263 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 228 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 220 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 221 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 255 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 241 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 891 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 521 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 226 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 227 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 524 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 1205 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 722 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 587 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 507 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 895 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 34 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 46 ms
ok 27 stub: the response selector is cleared before running its body # in 35 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 43 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 51 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 39 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 33 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 45 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 31 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 71 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 123 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 896 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 642 ms
ok 38 refresh drops a file deleted in the index from the build # in 538 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 672 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 263 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 191 ms
ok 42 an absent doc is built from the starter # in 143 ms
ok 43 a doc with one marker stops the run and is not written # in 159 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 134 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 188 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 170 ms
ok 47 the sweep prints the summary line the lane greps for # in 980 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 27 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/untrusted-fence.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/checks/tips/detect.test.ts .bkit/core/engine/checks/tips/detect.ts .bkit/core/engine/cli.test.ts .bkit/core/engine/cli.ts .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/commands/install/doctor.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/launch.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/lib.test.ts .bkit/c … [bkit] line shortened, 2644 bytes dropped
Found 0 warnings and 0 errors.
Finished in 820ms on 90 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents … [bkit] line shortened, 22142 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck
.../generator/checkout                   |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
.../generator/checkout                   |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc --noEmit && pnpm bkit:typecheck:tests

.../generator/checkout                   |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
.../generator/checkout                   |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1678 of 3130 lines (130 KB of 305 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
