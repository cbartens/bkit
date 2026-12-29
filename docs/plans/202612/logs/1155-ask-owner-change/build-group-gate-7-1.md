
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utilit … [bkit] line shortened, 33697 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 90253ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1101ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 690ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 384ms
     ✓ a refused --continue carries git's own reason 465ms
     ✓ --file records nothing for a refused rebase 338ms
     ✓ refuses a code conflict and aborts the rebase on the spot 334ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 561ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 316ms
     ✓ produces byte-identical output to merge=union 740ms
     ✓ restores a trailing newline so the next append starts on its own line 437ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 470ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 633ms
     ✓ refuses a union that leaves a line which is not JSON 384ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 551ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 710ms
     ✓ refuses a lockfile whose regenerate command fails 442ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 639ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 583ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 577ms
     ✓ refuses and aborts when both sides changed the hand-written region 366ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 418ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 482ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 642ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 410ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 450ms
     ✓ refuses and aborts when a side deleted the install record 328ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 308ms
     ✓ removes a stale sentinel when the rebase succeeds 400ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 535ms
     ✓ resolves a conflict in each of two replayed commits across rounds 460ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 447ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 622ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 480ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 509ms
     ✓ refuses another feature's plan log and names the rule in the reason 401ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 340ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 491ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 474ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 323ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 472ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 339ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 466ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 359ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 461ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 453ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 536ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 649ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) when nothing landed since the base 305ms
       ✓ runs (0) with the landed path count once dev moved 515ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 344ms
         ✓ compares with origin/dev when local dev is behind it 515ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 560ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 316ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 427ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 720ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1249ms
     ✓ runs exactly one git push 614ms
     ✓ --set-upstream records the upstream 365ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 693ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1212ms
     ✓ --require-ci pushes as-is when dev has not moved 468ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 861ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1332ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 367ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 552ms
     ✓ --mode=abort pushes when the branch has no open PR 446ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 357ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 301ms
     ✓ --open-pr carries the MCP answer and skips gh 429ms
     ✓ --mode=abort on dev pushes plainly without probing 450ms
     ✓ rejects an unknown mode 342ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1319ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 771ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 826ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1735ms
     ✓ skip-ci HEAD on the replay is refused 520ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1297ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1764ms
     ✓ a level local dev is a plain push, recording nothing extra 635ms
     ✓ a record with no commits pushes nothing 492ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 333ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 726ms
     ✓ a rewritten branch is refused, never forced 503ms
     ✓ refuses dev and main with exit 21 and pushes nothing 365ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 972ms
     ✓ refuses a detached HEAD (exit 5) 387ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 727ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 646ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 595ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 632ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 590ms
     ✓ an up-to-date branch is a no-op 365ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 579ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 323ms
     ✓ scan-diff still reports a new skip when its test … 327ms
     ✓ scan-diff reports a skip moved onto a different t… 309ms
     ✓ scan-diff does not cancel a skip moved between am… 320ms
     ✓ scan-diff does not spend an unchanged duplicate t… 350ms
     ✓ scan-diff recognizes a renamed test file 366ms
     ✓ scan-diff recognizes a suite moved into a differe… 399ms
     ✓ scan-diff does not let unrelated additions hide a… 396ms
     ✓ scan-diff attributes deletion to its old test ins… 446ms
     ✓ scan-diff consumes each moved assertion once and … 415ms
     ✓ scan-diff does not match identical assertions fro… 444ms
     ✓ scan-diff does not match the same leaf test name … 470ms
     ✓ scan-diff does not match a same-named test with d… 438ms
     ✓ scan-diff does not match a same-named test with c… 397ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 378ms
     ✓ --paths with no match exits 1 386ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 508ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 598ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 413ms
     ✓ --marker reads a diff over 1 MiB 487ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 614ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 534ms
     ✓ scan-diff finds an added skip 565ms
     ✓ scan-diff ignores a skip predating the base 514ms
     ✓ scan-diff reports a disabled test with its line 642ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 636ms
     ✓ scan-diff ignores a removed comment in a test file 662ms
     ✓ scan-diff ignores an assertion moved within the file 468ms
     ✓ scan-diff still reports a removed assertion 445ms
     ✓ scan-diff reports an assertion re-added only outside the test file 457ms
     ✓ scan-diff finds an added pytest mark skip 489ms
     ✓ scan-diff finds an added unittest skip 442ms
     ✓ scan-diff finds an added bare skip call 431ms
     ✓ scan-diff ignores a quoted skip in a documentation file 464ms
     ✓ scan-diff ignores a marker literal in a non-test source file 436ms
     ✓ scan-diff ignores an assertion whose expectation changed 492ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 479ms
     ✓ scan-diff reports a deleted test file 450ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 345ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 917ms
     ✓ a title that already carries the marker is left alone 578ms
     ✓ with no open PR: pushes the marker commit and edits no title 633ms
     ✓ a re-run is deduped: no second marker commit 773ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 921ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 340ms
     ✓ --title-set skips gh entirely 583ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 739ms
     ✓ --attempt names the merge round in a fix commit 731ms
     ✓ commits a rewritten and a deleted tracked file 740ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 574ms
     ✓ reports undeclared and runs nothing with no scripts 504ms
     ✓ reports undeclared and runs nothing with an empty script 425ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 680ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 653ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 430ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 584ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 542ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 572ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 587ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1159ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 331ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (333 tests) 111685ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3564ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 351ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 330ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2419ms
     ✓ requires nonempty unfenced reviewer sections 338ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 740ms
     ✓ finishes a CI round only with its own failed job count 362ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 780ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 538ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 448ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 335ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 371ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 314ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 345ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 353ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 392ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 307ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 347ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 564ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 340ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 355ms
     ✓ writeStepRow refuses when a recorded path changed 397ms
     ✓ writeStepRow appends its commit sha to the record 365ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 413ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (54)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 3048ms
     ✓ steps finish refuses a third output from a successful graph refresh 564ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1693ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1356ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 3773ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 560ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 451ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 594ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 709ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 523ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 449ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 597ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 1448ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 314ms
     ✓ the tests step's finish passes its own group's and taken-over tests 497ms
     ✓ refuses a later code step that changes a BLOCKED change again 307ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 354ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 713ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 332ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 316ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 343ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 301ms
     ✓ the same contradicted finish run again adds no second task or row 393ms
     ✓ a mixed refusal names both tests and words the problem for each kind 316ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 372ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 382ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 365ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 313ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 393ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 369ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 318ms
     ✓ commits a bkit.workflows change that only rewords comments 323ms
     ✓ commits a package.json change outside bkit.workflows 339ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 546ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 611ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1360ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 5064ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 5726ms
     ✓ steps finish bounds generation and records timeout without committing 1217ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 808ms
     ✓ the gaps-remediate and holistic steps build the output too 1431ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 697ms
     ✓ an empty bkit:generate script counts as undeclared 522ms
     ✓ a step that is not a code step never runs bkit:generate 491ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1233ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1201ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1163ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 444ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 554ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 748ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 577ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 970ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 905ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 759ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1030ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1582ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 631ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 626ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 503ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 701ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 595ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 611ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 577ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 536ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 519ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1025ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 399ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 387ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 373ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 822ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 764ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1007ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 712ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 518ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 673ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 444ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 364ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 322ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 127191ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1891ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2293ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1075ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2474ms
     ✓ continues only the explicitly recorded target through the public merge command 1716ms
     ✓ fetches the unseen feature head before classifying the base 1055ms
     ✓ fast forwards the feature before either base path is chosen 2331ms
     ✓ merges divergent feature tips without rebasing either side 1371ms
     ✓ continues the feature merge before starting a dev merge 2002ms
     ✓ publishes local code with a CI running head before bookkeeping 2422ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3203ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2164ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1436ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1045ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1693ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 924ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1067ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1511ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 975ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1003ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 738ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 728ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 380ms
     ✓ Path B once dev moved; --head checks a given commit 602ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 652ms
     ✓ --merge-docs merges dev when docs/ is behind 768ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 720ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 997ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1071ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 895ms
     ✓ --merge-docs skips an empty bkit:generate script 810ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 734ms
     ✓ --merge-docs never merges on dev itself 622ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 853ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 822ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 802ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 797ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 449ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1036ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 880ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1288ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 851ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1269ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1529ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 964ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 919ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 602ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 710ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 652ms
     ✓ sync writes --sentinel under a linked folder inside the repository 627ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 712ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 819ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 835ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 478ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 410ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2219ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 757ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 764ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 979ms
     ✓ a failed install stops ship (16) 821ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 971ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1054ms
     ✓ exits 10 when the fetch fails 685ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 417ms
     ✓ preserves unlanded file type changes in the shared landed comparison 430ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 874ms
     ✓ names only the file whose branch version never reached dev 917ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 873ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1142ms
     ✓ a path under a directory named : that dev never touched is not reported landed 428ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 459ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1759ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1835ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1898ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2035ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3918ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4541ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 932ms
     ✓ local: names unpushed dev as the cause when the branch carries it 840ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 883ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1652ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1739ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1321ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5734ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1835ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1801ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1534ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1347ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 782ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2446ms
     ✓ land removes the worktree when only the copied .env is untracked 2068ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1655ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1903ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2726ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1651ms
     ✓ landPr refuses a main-based PR without retrying 524ms
     ✓ landPr refuses when the PR base is unknown 513ms
     ✓ PR not open (closed): stops (17) at once, no retry 736ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 152419ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1800ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 478ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 455ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 499ms
       ✓ workflows start writes a session row with platform unknown when no host is found 432ms
       ✓ a run resumed in another host gets a second session row naming that host 733ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 377ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 364ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 484ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 487ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 524ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 542ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 394ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1138ms
     ✓ --flush with nothing to record commits and pushes nothing 607ms
     ✓ --flush carries the named worktree's logs into the dev commit 1110ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1501ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1672ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1603ms
     ✓ closePr titles the PR by the record it carries 1666ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13257ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2461ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2681ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1730ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1585ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1598ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1642ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1637ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2391ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12918ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1797ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1901ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2938ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1735ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1784ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2047ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1786ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1881ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1756ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1992ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1985ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2630ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2740ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3173ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1924ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1744ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2651ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1718ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1714ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 488ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 398ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 571ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 495ms
       ✓ --ref, no push → route stop, no message 340ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 671ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1475ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1635ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1331ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1539ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1340ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1393ms
     ✓ --push on dev never carries a row whose references name another feature 1345ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1247ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2532ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1222ms
     ✓ --push commits in the named worktree, not the checkout it runs from 555ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2895ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 434ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 760ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 662ms
     ✓ a second run's record does not let this FID's close commit 342ms
     ✓ record is present after workflows close and before the push 635ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1586ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1478ms
       ✓ a run closed by workflow-failed keeps no parked copy 1391ms
       ✓ a run closed by workflow-done keeps no parked copy 1499ms
       ✓ a FAILED run gets no row 1352ms
       ✓ a DONE run gets no row 1463ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1333ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 360ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 319ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 566ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 432ms
     ✓ puts each --line after the summary, in flag order 400ms
     ✓ --summary prints the file and keeps a copy in --outbox 527ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 766ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 337ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 680ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 841ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 314ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 314ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 374ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 54017ms
   ✓ closed workflow runs do not supply a slop base to the full gate 511ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 499ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2514ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 978ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 861ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 375ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 302ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 608ms
     ✓ numbers runs within the workflow's active run and per step 603ms
     ✓ a PASS test-run row records no failed tests 614ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 304ms
     ✓ preserves the formal result when local evidence capture is unavailable 711ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 701ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 568ms
     ✓ --since-pass-of skips failing runs and steps it does not name 884ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 738ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 501ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 417ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 424ms
     ✓ a failed importer search runs the whole check 432ms
     ✓ --changed-since=feature-base starts at the feature's start commit 472ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 418ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 503ms
     ✓ a file that fails to load is a red of kind red-not-loaded 409ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 306ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 480ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 604ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 621ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 326ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 307ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 478ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 489ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 456ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 380ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 475ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 310ms
     ✓ green: lists each gap kind, with the runner output 327ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 552ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 663ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 578ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 87280ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1492ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 407ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 569ms
     ✓ aborts a rebase only when one is in progress 545ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 494ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 455ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 487ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 575ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 398ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 510ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 354ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 892ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 301ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1004ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1015ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 478ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 457ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 516ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 487ms
     ✓ skips an error file in the log folder that is a directory 486ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 551ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 561ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 548ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 453ms
     ✓ a debug run in SOAK mode always needs a handover 343ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 641ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 745ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3818ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 468ms
       ✓ counts subagents of an earlier chat the run's session rows name 459ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 954ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 430ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1078ms
       ✓ records no context block, and still closes, outside a Claude Code session 457ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 440ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 672ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 404ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 408ms
     ✓ records ending held and publish false on the workflow-done row 388ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ always writes the telemetry, whatever the runtime 342ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 348ms
     ✓ an unwritable stats path is logged and never fails the close 316ms
     ✓ appends the completeness row before the workflow-done row 370ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 422ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 451ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 659ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 402ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 473ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1054ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 369ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 373ms
     ✓ --number without --outbox is a usage error 380ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1766ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2950ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1512ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1193ms
     ✓ a close that landed releases the lock 1510ms
     ✓ removes the worktree before it releases the lock 1755ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1036ms
     ✓ runs an audit template's project-section change through bkit:gate:min 958ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 653ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 711ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 711ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 420ms
     ✓ runs the full gate for replayed debug code 494ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 692ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 578ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 857ms
     ✓ a push that fails without a server answer is returned once, never retried 743ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1190ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 934ms
     ✓ lands from a clone whose fetch refspec omits dev 1064ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 833ms
> [bkit] TRUNCATED HERE — 86 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3121ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 666ms
     ✓ a genuinely new finding fails the gate 536ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 539ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 560ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 418ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 460ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 549ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 320ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 632ms
     ✓ a CI selection keeps the failed job names, capstone left out 343ms
     ✓ filters branch and PR discovery by configured workflow and exact head 349ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 829ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1059ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 884ms
     ✓ checks the named repository base and fails closed on missing evidence 435ms
     ✓ rejects MCP capstone jobs belonging to another run 354ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 369ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 407ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 530ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 922ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 369ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 375ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 369ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 441ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 459ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 485ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 486ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 362ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 24664ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1498ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1419ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1391ms
     ✓ does not fall back through a malformed later success receipt 805ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 483ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 574ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 623ms
     ✓ a gate that has not finished leaves no failed receipt 401ms
     ✓ the restore step leaves another worktree's .failed file alone 327ms
     ✓ a pending attempt whose process is gone is not treated as running 1133ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1325ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 427ms
     ✓ does not record a committed tree 357ms
     ✓ records no proof for a failed gate or lighter gate 618ms
     ✓ requires integration proof when integration is declared 682ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1180ms
> [bkit] TRUNCATED HERE — 109 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 19680ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 362ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 394ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1363ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 386ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 672ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 1377ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1037ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1195ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 3570ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 2501ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 781ms
   ✓ post-fix progress includes intermediate commits since the preceding step 2329ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1367ms
   ✓ only tests pause early on stuck or worse progress 947ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 334ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2574ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1961ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 765ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 903ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 497ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1857ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 786ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 822ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 545ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 445ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 348ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 322ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 667ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 417ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1120ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 11118ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1619ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 348ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1513ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 344ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1386ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 2154ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 658ms
     ✓ counts files committed since --base 327ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 513ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 467ms
     ✓ runs the --fallback gate even when no file changed, as it did before 500ms
> [bkit] TRUNCATED HERE — 75 lines omitted. Dropped content was NOT read.
     ✓ invalidates missing corrupt and unsupported progress cache 504ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 8162ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2415ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2695ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 406ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 934ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 898ms
     ✓ a refused dev push is logged, never fails the close 877ms
     ✓ an unreachable remote is logged, never fails the close 314ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 5137ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1312ms
     ✓ runGit names ENOBUFS when output passes the limit 476ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 553ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1039ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 5016ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 877ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 432ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 756ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 306ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 6184ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 318ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 424ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 3327ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 3810ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2124ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1368ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2002ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (84 tests) 1459ms
> [bkit] TRUNCATED HERE — 980 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 481 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1420ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 605ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 227 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 341ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
[bkit] write: .claude/agents/bkit-build-test-proof.md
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
[bkit] write: .claude/agents/bkit-utility-update-tracker.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 66ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 55ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 69ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 58ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 61ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 84ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 67ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 55ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 51ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 50ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 64ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 55ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 53ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 52ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 52ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 47ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 40ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 46ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 50ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 45ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 39ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 21ms
(node:85488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:85488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:85488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:85488) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 53ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (33 tests) 33ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 42ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 27ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 20ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 28ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 22ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (39 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 19ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 17ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 15ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 14ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 12ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798469448384.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798469448386.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798469448387.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798469448393.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 13ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

 Test Files  209 passed (209)
      Tests  10853 passed | 3 skipped (10856)
   Start at  00:45:40
   Duration  309.27s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798469139970-50219-d276e5b797c7-akkj5B/reports/vitest-51384.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798469139970-50219-d276e5b797c7-akkj5B/reports/node-51276.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (101.581959ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (414.655416ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (99.904875ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (527.707666ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (441.042375ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (406.458792ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (550.225083ms)
    ✔ direct cancellation waits for SIGTERM cleanup (171.767125ms)
    ✔ shell cancellation waits for SIGTERM cleanup (227.616167ms)
    ✔ direct cancellation waits for SIGINT cleanup (172.030583ms)
    ✔ shell cancellation waits for SIGINT cleanup (223.660708ms)
    ✔ direct cancellation waits for SIGHUP cleanup (162.469167ms)
    ✔ shell cancellation waits for SIGHUP cleanup (220.348625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (293.6205ms)
    ✔ direct cancellation preserves a nested machine-lock owner (683.512458ms)
    ✔ shell cancellation preserves a nested machine-lock owner (775.853375ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (744.465083ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (114.119291ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (773.928834ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (57.914583ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (160.444958ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (60.801042ms)
  ✔ live-process (6769.500375ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3687.44875ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9793.105042ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (399.157375ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (775.975083ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3551.63525ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (535.529333ms)
    ✔ preserves arguments, output and nonzero exit status (90.384417ms)
    ✔ runs an entire shell chain and retains its failure (52.673959ms)
    ✔ reports a missing command as 127 (49.381209ms)
    ✔ requires a command (46.657334ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1237.39475ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (188.208791ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (96.504958ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1296.223709ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1218.235625ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (36.288333ms)
    ✔ --hold-s and --grace-s need whole numbers (151.765375ms)
    ✔ holds a real macOS assertion only while the command runs (114.396959ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (2998.68325ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4100.28325ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3670.84875ms)
  ✔ worker-pool (18315.214917ms)
  ✔ ships a command-scoped sleep prevention wrapper (25.740209ms)
✔ bkit-test-awake (18317.607334ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2403.361208ms)
  ok   every lane succeeded and the counted lane ran tests: passes
  ok   with a plan: scope, every lane and every count good passes
  ok   a failed lane fails, naming the lane and its result
  ok   a skipped or cancelled lane fails when the lane was expected to run
  ok   with a plan, a failed lane fails naming the run level
  ok   a lane whose result was never wired in fails
  ok   a failed scope job fails even when every lane succeeded
  ok   run_level=none with every lane skipped passes
  ok   run_level=none but a lane ran (success) fails
  ok   run_level=none but a lane ran (failure) fails
  ok   run_level=none ignores counts on skipped lanes
  ok   a lane that succeeded having run 0 tests fails
  ok   a zero written with leading zeros is still zero
  ok   a non-numeric count fails
  ok   an empty count fails by default
  ok   a positive count passes
  ok   each counted lane is checked on its own
  ok   a lane with no <LANE>_RAN variable is not count-checked
  ok   a count on a lane that did not succeed is not double-reported
  ok   a plan that is not JSON fails
  ok   an empty plan fails (a planner that emitted nothing)
  ok   a plan that is not an object, or has no run_level, fails
  ok   an unparseable plan never lets a skipped lane pass as 'nothing planned'
  ok   a <LANE>_CACHE_SKIP variable excuses no count
  ok   EMPTY_COUNT=warn turns an unreported count into a warning, not a failure
  ok   EMPTY_COUNT=warn still fails a zero or non-numeric count
  ok   an EMPTY_COUNT value other than warn is the strict default
  ok   no LANES fails: a gate that watches nothing proves nothing
  ok   a lane name that cannot be an env prefix fails
  ok   a hyphenated lane reads <LANE>_ variables with underscores
  ok   lane names tolerate spaces around the commas
  ok   exits 0 and prints a pass line when the lanes are good
  ok   exits 1 and prints ::error:: lines when a lane failed
  ok   exits 1 on a zero count, and prints ::warning:: for an unreported one
  ok   exits 1 on a plan that will not parse

35 passed, 0 failed
✔ scripts/ci/bkit-check-capstone.test.mjs (411.360458ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (111.301833ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (520.581958ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (419.558459ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (404.20575ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (566.057459ms)
    ✔ direct cancellation waits for SIGTERM cleanup (176.44875ms)
    ✔ shell cancellation waits for SIGTERM cleanup (228.690625ms)
    ✔ direct cancellation waits for SIGINT cleanup (152.390792ms)
    ✔ shell cancellation waits for SIGINT cleanup (222.987208ms)
    ✔ direct cancellation waits for SIGHUP cleanup (162.542917ms)
    ✔ shell cancellation waits for SIGHUP cleanup (219.584625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (295.656041ms)
    ✔ direct cancellation preserves a nested machine-lock owner (684.518ms)
    ✔ shell cancellation preserves a nested machine-lock owner (774.486291ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (763.964792ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (116.509833ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (771.787458ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (57.533625ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (160.832292ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (60.089625ms)
  ✔ live-process (6759.923125ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3701.5605ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9779.60625ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (357.313375ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (775.073542ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3556.373375ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (528.8885ms)
    ✔ preserves arguments, output and nonzero exit status (88.612333ms)
    ✔ runs an entire shell chain and retains its failure (50.463958ms)
    ✔ reports a missing command as 127 (50.140875ms)
    ✔ requires a command (44.880417ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1231.186709ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (192.176625ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (97.811041ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1295.221584ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1217.429667ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (36.220792ms)
    ✔ --hold-s and --grace-s need whole numbers (151.756625ms)
    ✔ holds a real macOS assertion only while the command runs (114.43925ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (2992.585417ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4133.475417ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3649.769333ms)
  ✔ worker-pool (18245.565ms)
  ✔ ships a command-scoped sleep prevention wrapper (50.476834ms)
✔ bkit-test-awake (18247.812292ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (1.659ms)
✔ gives the bats limit in whole seconds, 30 under CI (0.287209ms)
  ok   a cancelled push's changes stay in scope: base is the last green run, not event.before
  ok   no green run on the branch yet → event.before
  ok   a force-push rewrote the branch (last green head not an ancestor) → event.before
  ok   nothing at all → empty base (the planner's run-to-be-safe path)
  ok   the newest green run wins by run number, whatever order the API lists them in
  ok   no usable run → empty sha (the caller falls back to event.before)
  ok   a git failure while testing ancestry exits 0 with event.before
  ok   unparseable gh output exits 0 with event.before
  ok   a green ancestor run reports last-green-run as the source
  ok   a run list that could not be read is named in the source
  ok   local mode names origin/<branch> as the fallback
  ok   owner/repo comes out of https, ssh and scp-style remote URLs
  ok   --local, --branch and --head are read from argv
  ok   CI mode: an unreadable run list falls back to event.before and says so
  ok   local mode: last green run is an ancestor of --head → that run's head
  ok   local mode: ancestry is tested against --head, not HEAD
  ok   local mode: gh fails → origin/dev, the reason on stderr, env REPO / BEFORE_SHA unused

17 passed, 0 failed
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2393.2335ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (184.68125ms)
✔ changed gate executes selected checks and propagates failures (1795.408ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (338.477625ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (87.748667ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (62.986125ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (219.541291ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (122.879875ms)
✔ format skips a changed symlink instead of failing on it (791.148125ms)
✔ format still fails a changed regular file prettier would rewrite (990.528791ms)
✔ passes the limit args to the node --test stage (1253.0015ms)
✔ a changed workflow or prompt file runs the text ceiling test (72244.080416ms)
✔ a changed or deleted rules master runs the text ceiling test (63.086458ms)
✔ a deleted tracked prompt file runs the text ceiling test (40.977875ms)
✔ a missing ceiling test file fails the named stage when a text path changed (35.727709ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (40.452125ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (43.587875ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (24.298375ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (951.846167ms)
✔ prose stage passes on a clean changed covered .md file (697.551875ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (481.559209ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (568.533917ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2006.501625ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1011.600542ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (980.377375ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (4.639292ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.759792ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.191458ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.634291ms)
  ✔ modelFamily gives one name per model across hosts (0.282167ms)
  ✔ versionAt is null before the first recorded version (0.13525ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (15.502042ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (65.565791ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.045584ms)
  ✔ a stored chat row without the split across runs is read again (3.445833ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.530166ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (3.572667ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (4.221292ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (3.3175ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (4.681167ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (2.306208ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.229084ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (17.488167ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (16.092083ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (8.365167ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (5.843208ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.186416ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.308458ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.569708ms)
  ✔ splitRuns keeps a close step written after the end row in its run (3.083792ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.231916ms)
  ✔ derives held from a workflow-done row ending held (0.06675ms)
  ✔ keeps a normal done run as done (0.070042ms)
  ✔ counts held runs in the workflow report (2.396084ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (20.071417ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (71.349417ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (2.93125ms)
  ✔ the plan shape report reads a group plan (2.081583ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.387ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (53.753042ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.779542ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (439.937625ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.132625ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.597834ms)
  ✖ plan marker and fence regexes are the TS parser's (23.489167ms)
  ✔ buildFacts keys verify rounds by group (0.628875ms)
  ✔ buildFacts still reads an old subPlan run (0.39375ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (1.672417ms)
  ✔ planShape reads groups (1.05025ms)
  ✔ planShape still reads an old sub-plan run (1.680084ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.670458ms)
  ✔ validateTotals accepts every row the scans wrote (0.579291ms)
  ✔ validateTotals refuses each kind of mismatched total (6.1685ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.633292ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.549209ms)
  ✔ a schema-2 chat row reads with context names (0.144417ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.494958ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.134125ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.12525ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.105667ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.299458ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.702916ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.422833ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.552583ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.182792ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.329542ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.121292ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.121542ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.796416ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.125416ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.329792ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.284042ms)
  ✔ run usage splits one chat by turn time (0.754917ms)
  ✔ agent instance records context at turn 10 (0.173917ms)
  ✔ plan reads count full and partial (0.611333ms)
  ✔ run row records owner waits and stops (1.553375ms)
  ✔ MARK_ROWS is the engine's (0.317292ms)
  ✔ report shows per-run tokens and owner waits (1.270125ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (13.559541ms)
  ✔ writableRows skips a chat or run row missing a summary (0.994792ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.743333ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.526583ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (23.572791ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (35.600833ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (85.684833ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (112.399375ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (18.497291ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.403333ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.476792ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.573958ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (0.9655ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (1.241417ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.193916ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.516708ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.404625ms)
✖ bkit-harvest (1349.196459ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1056.504333ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (133.18675ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (566.927667ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (260.784375ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (244.148375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (201.90375ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (282.637375ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (227.974792ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (242.544ms)
ℹ tests 215
ℹ suites 6
ℹ pass 213
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 85441.08025

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ plan marker and fence regexes are the TS parser's (23.489167ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + '/^\\s*(`{3,}|~{3,})/'
  - '/^\\s*(`{3,}|~{3,})(.*)$/'
                        ^
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change/scripts/harvest/bkit-harvest.test.mjs:1883:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change/scripts/harvest/bkit-harvest.test.mjs:1876:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: '/^\\s*(`{3,}|~{3,})/',
    expected: '/^\\s*(`{3,}|~{3,})(.*)$/',
    operator: 'strictEqual',
    diff: 'simple'
  }

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798469139970-50219-d276e5b797c7-akkj5B/reports/bats-rIu58r tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..52
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 372 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 151 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 150 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 171 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 143 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 146 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 101 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 150 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 147 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 147 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 152 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 148 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 157 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 158 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 616 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 373 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 144 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 156 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 154 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 181 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 149 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 155 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 154 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 234 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 13 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 15 ms
ok 27 stub: the response selector is cleared before running its body # in 13 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 18 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 22 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 17 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 14 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 20 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 12 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 30 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 50 ms
ok 36 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 475 ms
ok 37 worktree refresh preserves staged defaults and writes only graph documents # in 415 ms
ok 38 refresh builds the register from the staged files, not HEAD or unstaged edits # in 236 ms
ok 39 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 238 ms
ok 40 refresh drops a file deleted in the index from the build # in 187 ms
ok 41 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 284 ms
ok 42 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 145 ms
ok 43 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 198 ms
ok 44 a run replaces the text between the markers and leaves the text outside them unchanged # in 106 ms
ok 45 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 74 ms
ok 46 an absent doc is built from the starter # in 54 ms
ok 47 a doc with one marker stops the run and is not written # in 55 ms
ok 48 a doc with the markers out of order stops the run and is not written # in 54 ms
ok 49 a hand-written doc without markers stops the run and is not written # in 53 ms
ok 50 a marker named inside a sentence is not taken for a marker line # in 53 ms
ok 51 the sweep prints the summary line the lane greps for # in 259 ms
ok 52 the lane's grep pattern rejects output without the summary line # in 10 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/disk-prune.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/templates/slop-type-suppression.integration.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/c … [bkit] line shortened, 10059 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugin … [bkit] line shortened, 29814 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/comparison.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-audit-flakes.md --glob=.bkit/core/docs/templates/bkit-audit-issues.md --glob=.bkit/core/docs/templates/bkit-audit-testing.md --glob=.bkit/core/docs/templates/bkit-plan.md --glob=.bkit/core/prompts/bkit-audit-generate.md --glob=.bkit/core/prompts/bkit-build-challenge-1.md --glob=.bkit/core/prompts/bkit-build-challenge-2.md --glob=.bkit/core/prompts/bkit-build-install-skills.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-current.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-build-test-proof.md --glob=.bkit/core/prompts/bkit-debug-abort-handover.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md --glob=.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md --glob=.bkit/core/prompts/bkit-design-generate.md --glob=.bkit/core/prompts/bk … [bkit] line shortened, 1790 bytes dropped

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 85 files.
passed: true
skipped: null
files: 85

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bkit ci slop

[bkit-ci] base cb922a9a53244e24faf1f70fe9dbd8484c9b39bb (cb922a9a53244e24faf1f70fe9dbd8484c9b39bb) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: cb922a9a53244e24faf1f70fe9dbd8484c9b39bb
base: cb922a9a53244e24faf1f70fe9dbd8484c9b39bb
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] instructions: tsx .bkit/core/engine/tools/instructions.ts

[bkit:gate:changed] mirror: bkit check
[bkit-check] Running in check (dry-run) mode
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] Running template copies pass
[bkit-check] 0 write(s) would occur.
[bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

15 finding(s) — 0 blocker, 15 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/15 [advisory] bkit-build-publish-remote ---
Detect: package.json `bkit.workflows.build.publish.remote` is not `true`, so a cloud or CI run still publishes.
Action: Delete `bkit.workflows.build.publish.remote` or set it to `true`; hold a local build with `bkit.workflows.build.publish.local` set to `false`.

--- 2/15 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 3/15 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 4/15 [advisory] opencode-setup ---
Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "openrouter":

  1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
     BKIT_OPENROUTER_API_KEY=<your-api-key>
  2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 5/15 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 6/15 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 7/15 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 8/15 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).

--- 9/15 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 10/15 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 11/15 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 12/15 [advisory] host-user-approvals-reviewer-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approvals_reviewer = "user" routes every approval to a person.
Action: Remove approvals_reviewer or set it to "auto_review" in /Users/christian/.codex/config.toml. bkit does not write this file.

--- 13/15 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 14/15 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 15/15 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

--- Setup tips ---
Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.

1. Summarise long sessions earlier (compaction-window)
   Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
   Why: Each request re-reads the whole session so far. Left at the default, most hosts let a session grow close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
   Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 400,000 tokens is a starting value, not yet checked on a real build.
   Ask your agent: "Update `model_auto_compact_token_limit` at the top of .codex/config.toml (above the first `[section]`) from 300000 to 400000 to match `bkit.providers.autoCompactWindow`."
   Agent steps: `.bkit/providers.md` § Context compaction. Codex: set `model_auto_compact_token_limit = 400000` in `.codex/config.toml`, above the first `[section]` header (currently 300000; differs from `bkit.providers.autoCompactWindow`: 400000).

==========================================================

[bkit-check] Wrote .bkit/advisories.md (15 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: re-extracting 8 of 578 scanned files that changed since the last build.
  AST cache: 0/8 files served from cache (0%); 8 to extract
[graphify watch] community set changed since labeling (299 saved labels, 294 communities now; renamed 59 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-29/
Graph has 10059 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 294 community nodes, 1993 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10059 nodes, 27548 edges, 294 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27549 links total)
Loading existing graph...
Graph: 10059 nodes, 27548 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-29/
Done - 294 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at d614900cc.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bk … [bkit] line shortened, 1465 bytes dropped

0/81 files need formatting

[bkit:gate:changed] failed: named
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 5 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1917 of 4678 lines (158 KB of 473 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
