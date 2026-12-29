
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utilit … [bkit] line shortened, 33697 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 131648ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 582ms
     ✓ rejects missing explicit and ambiguous existing branch selections 483ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 712ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 743ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 534ms
     ✓ a refused --continue carries git's own reason 643ms
     ✓ --file records nothing for a refused rebase 522ms
     ✓ refuses a code conflict and aborts the rebase on the spot 525ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 759ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 467ms
     ✓ produces byte-identical output to merge=union 1167ms
     ✓ restores a trailing newline so the next append starts on its own line 692ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 634ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 927ms
     ✓ refuses a union that leaves a line which is not JSON 571ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 825ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 728ms
     ✓ refuses a lockfile whose regenerate command fails 671ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1026ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 931ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 915ms
     ✓ refuses and aborts when both sides changed the hand-written region 576ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 741ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 815ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 988ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 645ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 736ms
     ✓ refuses and aborts when a side deleted the install record 538ms
     ✓ refuses a conflicted doc the repo's script does not list 551ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 494ms
     ✓ removes a stale sentinel when the rebase succeeds 689ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 898ms
     ✓ resolves a conflict in each of two replayed commits across rounds 843ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 740ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1037ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 850ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 907ms
     ✓ refuses another feature's plan log and names the rule in the reason 568ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 561ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 780ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 748ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 569ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 791ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 593ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 838ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 557ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 731ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 689ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 841ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1074ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 389ms
       ✓ skips (12) with no anchor 399ms
       ✓ skips (12) when the base is unreachable in this clone 476ms
       ✓ skips (12) when nothing landed since the base 463ms
       ✓ runs (0) with the landed path count once dev moved 802ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 434ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 581ms
         ✓ compares with origin/dev when local dev is behind it 849ms
         ✓ names the ref it skipped on when local dev and origin/dev match 467ms
         ✓ errors (2) when --against is given as well 418ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 866ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 560ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 708ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1068ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1983ms
     ✓ runs exactly one git push 882ms
     ✓ --set-upstream records the upstream 742ms
     ✓ refuses with no branch checked out 571ms
     ✓ --mode=dev refuses a feature checkout 491ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1160ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1705ms
     ✓ --require-ci pushes as-is when dev has not moved 696ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1302ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1918ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 518ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 697ms
     ✓ --mode=abort pushes when the branch has no open PR 575ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 474ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 424ms
     ✓ --open-pr carries the MCP answer and skips gh 571ms
     ✓ --mode=abort on dev pushes plainly without probing 611ms
     ✓ rejects an unknown mode 423ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1726ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1049ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1073ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2429ms
     ✓ skip-ci HEAD on the replay is refused 815ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2335ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2446ms
     ✓ a level local dev is a plain push, recording nothing extra 854ms
     ✓ a record with no commits pushes nothing 614ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 439ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 872ms
     ✓ a rewritten branch is refused, never forced 720ms
     ✓ refuses dev and main with exit 21 and pushes nothing 401ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 999ms
     ✓ refuses a detached HEAD (exit 5) 424ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 858ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 906ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 931ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1012ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 447ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1051ms
     ✓ an up-to-date branch is a no-op 680ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1168ms
     ✓ a fetch that fails exits 10 526ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 596ms
     ✓ scan-diff still reports a new skip when its test … 574ms
     ✓ scan-diff reports a skip moved onto a different t… 590ms
     ✓ scan-diff does not cancel a skip moved between am… 640ms
     ✓ scan-diff does not spend an unchanged duplicate t… 622ms
     ✓ scan-diff recognizes a renamed test file 551ms
     ✓ scan-diff recognizes a suite moved into a differe… 592ms
     ✓ scan-diff does not let unrelated additions hide a… 561ms
     ✓ scan-diff attributes deletion to its old test ins… 673ms
     ✓ scan-diff consumes each moved assertion once and … 633ms
     ✓ scan-diff does not match identical assertions fro… 580ms
     ✓ scan-diff does not match the same leaf test name … 575ms
     ✓ scan-diff does not match a same-named test with d… 577ms
     ✓ scan-diff does not match a same-named test with c… 594ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 572ms
     ✓ --paths with no match exits 1 559ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 456ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 842ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 836ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 592ms
     ✓ --marker reads a diff over 1 MiB 695ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 747ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 746ms
     ✓ scan-diff finds an added skip 805ms
     ✓ scan-diff ignores a skip predating the base 683ms
     ✓ scan-diff reports a disabled test with its line 733ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 708ms
     ✓ scan-diff ignores a removed comment in a test file 745ms
     ✓ scan-diff ignores an assertion moved within the file 662ms
     ✓ scan-diff still reports a removed assertion 579ms
     ✓ scan-diff reports an assertion re-added only outside the test file 603ms
     ✓ scan-diff finds an added pytest mark skip 660ms
     ✓ scan-diff finds an added unittest skip 584ms
     ✓ scan-diff finds an added bare skip call 783ms
     ✓ scan-diff ignores a quoted skip in a documentation file 800ms
     ✓ scan-diff ignores a marker literal in a non-test source file 724ms
     ✓ scan-diff ignores an assertion whose expectation changed 781ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 676ms
     ✓ scan-diff reports a deleted test file 644ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 436ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1200ms
     ✓ a title that already carries the marker is left alone 872ms
     ✓ with no open PR: pushes the marker commit and edits no title 831ms
     ✓ a re-run is deduped: no second marker commit 1101ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1213ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 437ms
     ✓ --title-set skips gh entirely 813ms
     ✓ refuses dev and main (exit 21) 332ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 925ms
     ✓ --attempt names the merge round in a fix commit 834ms
     ✓ commits a rewritten and a deleted tracked file 815ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 698ms
     ✓ reports undeclared and runs nothing with no scripts 518ms
     ✓ reports undeclared and runs nothing with an empty script 599ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 739ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 831ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 565ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 780ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 766ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 831ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 877ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1680ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 353ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 522ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (333 tests) 156990ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3973ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 545ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 547ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 350ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 344ms
     ✓ re-asks for missing and empty reviewer reports without writing status 360ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3573ms
     ✓ requires nonempty unfenced reviewer sections 469ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 424ms
     ✓ requires local evidence for the Build producer named by its clamp log 1224ms
     ✓ finishes validated CI evidence rounds without local clamp records 390ms
     ✓ finishes a CI round only with its own failed job count 598ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 366ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 439ms
     ✓ reports a failed commit with exit 8 without writing the row 465ms
     ✓ a failed commit leaves no row staged in the index 302ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 467ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 386ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 567ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 564ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 309ms
     ✓ fails when the row does not list the artifact, or carries another attempt 312ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 378ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 537ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 472ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 641ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 522ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 501ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 392ms
       ✓ keeps derived text out of comment bodies and commit descriptions 529ms
     ✓ a true | false header field is true when any agent sets it true 357ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 386ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 475ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 523ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 677ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 571ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 552ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 978ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 531ms
     ✓ --post needs --number; without --post there is no tracker key 410ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 455ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 320ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 634ms
     ✓ writeStepRow refuses when a recorded path changed 722ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 341ms
     ✓ writeStepRow appends its commit sha to the record 647ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 621ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (54)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 5455ms
     ✓ steps finish refuses a third output from a successful graph refresh 812ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2437ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1844ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4905ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 326ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 727ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 635ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 782ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 397ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1002ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 758ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 613ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 302ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1271ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 2378ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 400ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 429ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 421ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 426ms
     ✓ the tests step's finish passes its own group's and taken-over tests 627ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 323ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 309ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 312ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 358ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 351ms
     ✓ the refusal names the recorded baseline to restore 313ms
     ✓ refuses a later code step that changes a BLOCKED change again 508ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 396ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 736ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 340ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 334ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 400ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 360ms
     ✓ the same contradicted finish run again adds no second task or row 460ms
     ✓ exit 11 adds a takeover while the owning task is open 423ms
     ✓ a mixed refusal names both tests and words the problem for each kind 446ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 466ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 374ms
     ✓ preserves the baseline blob in a legacy additive change record 320ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 644ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 474ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 766ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 634ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 358ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 391ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 473ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 685ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 714ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 444ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 669ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 426ms
     ✓ does not count an artifact the run found committed when it started 515ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 446ms
     ✓ commits a bkit.workflows change that only rewords comments 472ms
     ✓ commits a package.json change outside bkit.workflows 466ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 788ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 835ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1702ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 7068ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 8156ms
     ✓ steps finish bounds generation and records timeout without committing 1265ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1239ms
     ✓ the gaps-remediate and holistic steps build the output too 1660ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 488ms
     ✓ an empty bkit:generate script counts as undeclared 561ms
     ✓ a step that is not a code step never runs bkit:generate 556ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1564ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1602ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1635ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 326ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 693ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1213ms
     ✓ --commit=none does not run bkit:generate 370ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 780ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1217ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 933ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 952ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1371ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2068ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 835ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 811ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 636ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 838ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 721ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 727ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 747ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 652ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 651ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1249ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 483ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 320ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 461ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 465ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 995ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 859ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1110ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 774ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 573ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 770ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 525ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 459ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 399ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 178156ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1857ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3080ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1676ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3612ms
     ✓ continues only the explicitly recorded target through the public merge command 2563ms
     ✓ fetches the unseen feature head before classifying the base 1715ms
     ✓ fast forwards the feature before either base path is chosen 3755ms
     ✓ merges divergent feature tips without rebasing either side 2152ms
     ✓ continues the feature merge before starting a dev merge 3431ms
     ✓ publishes local code with a CI running head before bookkeeping 3986ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5220ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3371ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2241ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1669ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2805ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1552ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1810ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2884ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1826ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1625ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 991ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1106ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 579ms
     ✓ Path B once dev moved; --head checks a given commit 901ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 878ms
     ✓ --merge-docs merges dev when docs/ is behind 1089ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 946ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1372ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1435ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1205ms
     ✓ --merge-docs skips an empty bkit:generate script 1139ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 912ms
     ✓ --merge-docs never merges on dev itself 806ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1158ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1191ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1491ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1309ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 675ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1489ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1169ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1689ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1225ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1350ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1860ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1342ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1584ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1098ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 559ms
     ✓ exits 10 when the fetch fails 530ms
     ✓ refuses --merge-docs with --head, and an unknown --head 584ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1293ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1289ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1087ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1080ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1243ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1134ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 607ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 528ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3440ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1070ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1046ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1375ms
     ✓ a failed install stops ship (16) 1122ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1214ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1170ms
     ✓ exits 10 when the fetch fails 732ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 563ms
     ✓ preserves unlanded file type changes in the shared landed comparison 539ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1366ms
     ✓ names only the file whose branch version never reached dev 1512ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1390ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1454ms
     ✓ a path under a directory named : that dev never touched is not reported landed 559ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 381ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 614ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2472ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2422ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2303ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2343ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5040ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5880ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1024ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1108ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1058ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2062ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2137ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1517ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6875ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2073ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2054ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1772ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1555ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 922ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2920ms
     ✓ land removes the worktree when only the copied .env is untracked 2533ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2068ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2819ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3877ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2555ms
     ✓ landPr refuses a main-based PR without retrying 777ms
     ✓ landPr refuses when the PR base is unknown 696ms
     ✓ PR not open (closed): stops (17) at once, no retry 991ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 199193ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 504ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1472ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 330ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 624ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 312ms
     ✓ writes no limits for a workflow with no ask point 310ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 312ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 359ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 578ms
       ✓ a new run in the same chat gets its own session row 344ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 518ms
       ✓ workflows start writes a session row with platform unknown when no host is found 576ms
       ✓ a run resumed in another host gets a second session row naming that host 773ms
     ✓ opens the next run after a finished one, and after another workflow's run 366ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 357ms
     ✓ design / plan / build / debug book in the current worktree 388ms
     ✓ --lock-held checks the lock is ours 385ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 593ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 336ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1912ms
     ✓ --flush with nothing to record commits and pushes nothing 1023ms
     ✓ --flush carries the named worktree's logs into the dev commit 1804ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2057ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2455ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2401ms
     ✓ closePr titles the PR by the record it carries 2389ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15087ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3764ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3557ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2258ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2020ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2061ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2132ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2321ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3313ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13915ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2274ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2251ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1485ms
     ✓ --push commits in the named worktree, not the checkout it runs from 763ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4027ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 617ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1014ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 356ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2120ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2026ms
       ✓ a run closed by workflow-failed keeps no parked copy 1845ms
       ✓ a run closed by workflow-done keeps no parked copy 1980ms
       ✓ a FAILED run gets no row 1770ms
       ✓ a DONE run gets no row 1805ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1609ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 465ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1158ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 553ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1055ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 452ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1333ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 396ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 519ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 387ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 539ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 575ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 117748ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2008ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 635ms
     ✓ writes no row when status.jsonl does not exist 380ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 357ms
     ✓ aborts a rebase only when one is in progress 726ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 618ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 504ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 606ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 753ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 548ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 667ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 448ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1083ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 359ms
     ✓ --max-exceeded says a handover is due without any sentinel 302ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 350ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1212ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1200ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 615ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 574ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 574ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 590ms
     ✓ skips an error file in the log folder that is a directory 585ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 614ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 596ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 596ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 544ms
     ✓ a debug run in SOAK mode always needs a handover 395ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 785ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 895ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4640ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 601ms
       ✓ counts subagents of an earlier chat the run's session rows name 574ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1099ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 553ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1503ms
       ✓ records no context block, and still closes, outside a Claude Code session 746ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 688ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 986ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 682ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 646ms
     ✓ records ending held and publish false on the workflow-done row 625ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 532ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 537ms
     ✓ an unwritable stats path is logged and never fails the close 524ms
     ✓ appends the completeness row before the workflow-done row 557ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 536ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 664ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 923ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 557ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 539ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1135ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 485ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 554ms
     ✓ --number without --outbox is a usage error 534ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2301ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4809ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2802ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1959ms
     ✓ a close that landed releases the lock 2742ms
     ✓ removes the worktree before it releases the lock 2729ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 870ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 478ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 462ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 704ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1081ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 444ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1690ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 665ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 609ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3070ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1213ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 955ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 410ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 307ms
     ✓ PASS is 0 failures with or without reports 377ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 384ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 304ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 918ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 321ms
     ✓ numbers runs within the workflow's active run and per step 897ms
     ✓ tests run --file records the tested snapshot on its test-run row 378ms
     ✓ a FAIL test-run row records each failing case as file and name 360ms
     ✓ a PASS test-run row records no failed tests 966ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 387ms
     ✓ preserves the formal result when local evidence capture is unavailable 1185ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1004ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 802ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1237ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 936ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 578ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 602ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 668ms
     ✓ a deleted file that no file mentions passes and the log says so 487ms
     ✓ a failed importer search runs the whole check 620ms
     ✓ --changed-since=feature-base starts at the feature's start commit 761ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 559ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 438ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 436ms
     ✓ a failing required push gate leaves the failed marker 393ms
     ✓ uncommitted code blocks the receipt until it is committed 727ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 447ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 427ms
     ✓ a planned test absent from a loaded report is a missing gap 357ms
     ✓ a file that fails to load is a red of kind red-not-loaded 510ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 315ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 340ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 517ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 680ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 323ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 327ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1329ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 507ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 506ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 718ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 672ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 707ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 740ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 481ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 823ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 510ms
     ✓ green: lists each gap kind, with the runner output 536ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 921ms
       ✓ green keeps an excepted existing test that fails as not-green 387ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 397ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 568ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 554ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 425ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 345ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1405ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 408ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 413ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 413ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 438ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 423ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 377ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 402ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 318ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 522ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 308ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (275 tests) 67173ms
   ✓ bkit decisions skip (9)
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 397ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 507ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 438ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 460ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 362ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 463ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 363ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 445ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 415ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 417ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1054ms
     ✓ a CI selection keeps the failed job names, capstone left out 549ms
     ✓ filters branch and PR discovery by configured workflow and exact head 605ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1345ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1262ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1121ms
     ✓ checks the named repository base and fails closed on missing evidence 475ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 350ms
     ✓ rejects MCP green runs from another workflow at the same head 305ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 441ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 621ms
     ✓ a failed re-trigger push names the cause in the log 439ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 879ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1521ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 682ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 438ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 579ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 685ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 313ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 834ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 933ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 864ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 597ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 305ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 348ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2045ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 445ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 344ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 537ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 371ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 356ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1978ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 456ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 346ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 382ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 425ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 422ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 442ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 475ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 49660ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 557ms
     ✓ names each net-new and worsened finding in the log and the JSON 395ms
     ✓ fails on a net score rise with no net count change 349ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 482ms
     ✓ treats a net score at or below 0.001 as float noise 339ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 415ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 411ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 390ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 378ms
     ✓ exits 4 on a dropped net field instead of silently passing 412ms
     ✓ exits 4 on no summary instead of silently passing 432ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5210ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1227ms
     ✓ a genuinely new finding fails the gate 1043ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 918ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 938ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 411ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 333ms
     ✓ is a usage error when the commit cannot be read 316ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 401ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 566ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 550ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 334ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 307ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1361ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1515ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1248ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1262ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1230ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 657ms
     ✓ runs the full gate for replayed debug code 886ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1476ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1470ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1115ms
     ✓ a push that fails without a server answer is returned once, never retried 902ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1392ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 908ms
     ✓ lands from a clone whose fetch refspec omits dev 1174ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1195ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 35112ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2151ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2177ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 306ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2099ms
     ✓ does not fall back through a malformed later success receipt 1129ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 768ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 822ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 901ms
     ✓ a gate that has not finished leaves no failed receipt 592ms
     ✓ the restore step leaves another worktree's .failed file alone 547ms
     ✓ a pending attempt whose process is gone is not treated as running 2123ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1866ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 593ms
     ✓ does not record a committed tree 571ms
     ✓ records no proof for a failed gate or lighter gate 825ms
     ✓ requires integration proof when integration is declared 935ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1750ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 36259ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 501ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 625ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 499ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2079ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 688ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1111ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2521ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1938ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1952ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5759ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 5305ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1382ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4659ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2897ms
   ✓ only tests pause early on stuck or worse progress 1997ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 731ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3797ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2827ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1069ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1472ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1015ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2398ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1237ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1212ms
> [bkit] TRUNCATED HERE — 117 lines omitted. Dropped content was NOT read.
     ✓ creates the PR with the github marker first and the plan in the bkit block 405ms
     ✓ refuses a PR from dev, main, or the base itself 318ms
     ✓ retries a failed create once, and exits 5 when it fails twice 305ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1292ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 424ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 301ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 672ms
     ✓ counts files committed since --base 562ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 825ms
     ✓ runs nothing and exits 0 when no file changed 453ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 408ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 374ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 305ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 875ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 468ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2715ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 304ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 411ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 533ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 363ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 303ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 600ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2612ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 564ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 341ms
     ✓ invalidates missing corrupt and unsupported progress cache 1165ms
     ✓ contains cache read and write failures as standalone degradation 443ms
     ✓ skips issue-less runs and tracker none 338ms
     ✓ records an engine-action row and skips the same key + body on a re-run 433ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 851ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 647ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 499ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 491ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 848ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 500ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2111ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 437ms
     ✓ counts commits behind origin/dev and the divergence age 389ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 571ms
   ✓ bkit repo info — the per-run session folder (4)
     ✓ prints a fresh, existing sessionDir under the outbox's sessions/ on every call 326ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 14235ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4379ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 4300ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 669ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 412ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1342ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 391ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 15260ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 463ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 929ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 883ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 308ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1215ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 10910ms
   ✓ workflow shell fences (4)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 510ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1469ms
     ✓ a refused dev push is logged, never fails the close 1767ms
     ✓ an unreachable remote is logged, never fails the close 558ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 8347ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 422ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1653ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 361ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3709ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5792ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 670ms
     ✓ follows summary cursors even when the first page is shorter than the limit 393ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 347ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 357ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 310ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 7948ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 568ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 981ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 337ms
     ✓ challenge gate without --base sizes only the branch's own lines 460ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2673ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1406ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 1903ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 444ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 351ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 499ms
> [bkit] TRUNCATED HERE — 252 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1888ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 347ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 586ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — the seeded area map and its index row > removes only bkit's row and keeps the consumer's rows in the index
> [bkit] TRUNCATED HERE — 782 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 386 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 115 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1423ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 607ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
> [bkit] TRUNCATED HERE — 112 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 133 lines omitted. Dropped content was NOT read.

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 561ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 506ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).
> [bkit] TRUNCATED HERE — 120 lines omitted. Dropped content was NOT read.
[bkit] write: .claude/agents/bkit-build-test-proof.md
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 108ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 64ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 103ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 104ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 41ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 276ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 76ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 86ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 95ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 108ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 81ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 82ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 86ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 73ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (32 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 77ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 76ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 50ms
(node:56199) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:56199) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:56199) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:56199) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 57ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 69ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 56ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 69ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 64ms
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

 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 27ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests) 52ms
 ✓ .bkit/core/engine/render/hosts.test.ts (153 tests) 192ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 40ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 37ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 29ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 30ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 33ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798463431854.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798463431857.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798463431860.md — skipping (expected exactly one of each)

 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 35ms
stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798463431870.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (38 tests) 28ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 21ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 29ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 78ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 25ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 24ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 28ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  209 passed (209)
      Tests  10847 passed | 3 skipped (10850)
   Start at  23:02:43
   Duration  471.03s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798462962227-28862-d291e3b3abce-J45o1v/reports/vitest-45075.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798462962227-28862-d291e3b3abce-J45o1v/reports/node-44481.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (160.69375ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (618.501917ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (257.35375ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (654.374625ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (580.591333ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (543.599584ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (678.066958ms)
    ✔ direct cancellation waits for SIGTERM cleanup (254.968125ms)
    ✔ shell cancellation waits for SIGTERM cleanup (372.0475ms)
    ✔ direct cancellation waits for SIGINT cleanup (238.153958ms)
    ✔ shell cancellation waits for SIGINT cleanup (335.575209ms)
    ✔ direct cancellation waits for SIGHUP cleanup (239.777334ms)
    ✔ shell cancellation waits for SIGHUP cleanup (341.838625ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (486.30025ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1363.722208ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1136.147959ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1026.487083ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (163.274417ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (923.535416ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (148.355ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (226.700667ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (128.384125ms)
  ✔ live-process (9844.64175ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4015.982541ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9939.861917ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (505.121792ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1174.907875ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3812.405417ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (686.457459ms)
    ✔ preserves arguments, output and nonzero exit status (129.657833ms)
    ✔ runs an entire shell chain and retains its failure (71.959541ms)
    ✔ reports a missing command as 127 (82.412667ms)
    ✔ requires a command (78.064792ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1297.183458ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (323.98975ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (155.669458ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1465.129291ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1304.522291ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (69.000917ms)
    ✔ --hold-s and --grace-s need whole numbers (274.664875ms)
    ✔ holds a real macOS assertion only while the command runs (215.566042ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3100.188792ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4613.928625ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3799.160583ms)
  ✔ worker-pool (19678.069292ms)
  ✔ ships a command-scoped sleep prevention wrapper (124.904334ms)
✔ bkit-test-awake (19681.573625ms)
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
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2882.94425ms)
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
✔ scripts/ci/bkit-check-capstone.test.mjs (625.114375ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (279.255584ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (681.888875ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (631.2775ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (546.954458ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (673.206917ms)
    ✔ direct cancellation waits for SIGTERM cleanup (247.230792ms)
    ✔ shell cancellation waits for SIGTERM cleanup (324.805042ms)
    ✔ direct cancellation waits for SIGINT cleanup (219.463ms)
    ✔ shell cancellation waits for SIGINT cleanup (345.827458ms)
    ✔ direct cancellation waits for SIGHUP cleanup (229.212917ms)
    ✔ shell cancellation waits for SIGHUP cleanup (392.872291ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (489.614167ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1269.2285ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1058.360916ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1107.371333ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (149.148209ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (923.112916ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (159.239958ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (215.930334ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (123.896667ms)
  ✔ live-process (9791.007667ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3928.010167ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9916.323167ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (518.196666ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1184.776375ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3773.807083ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (680.727ms)
    ✔ preserves arguments, output and nonzero exit status (132.113291ms)
    ✔ runs an entire shell chain and retains its failure (83.91175ms)
    ✔ reports a missing command as 127 (88.467084ms)
    ✔ requires a command (73.418792ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1304.410625ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (307.189209ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (154.917916ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1455.329375ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1338.452375ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (67.237209ms)
    ✔ --hold-s and --grace-s need whole numbers (275.440542ms)
    ✔ holds a real macOS assertion only while the command runs (224.513166ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3147.1315ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4527.458333ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3819.522542ms)
  ✔ worker-pool (19662.511625ms)
  ✔ ships a command-scoped sleep prevention wrapper (103.215708ms)
✔ bkit-test-awake (19673.698792ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (2.224041ms)
✔ gives the bats limit in whole seconds, 30 under CI (3.680542ms)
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
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2926.834125ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (258.502042ms)
✔ changed gate executes selected checks and propagates failures (2717.474667ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (595.974875ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (226.849875ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (170.443208ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (637.488917ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (299.122375ms)
✔ format skips a changed symlink instead of failing on it (1471.76775ms)
✔ format still fails a changed regular file prettier would rewrite (1423.406209ms)
✔ passes the limit args to the node --test stage (1795.374292ms)
✔ a changed workflow or prompt file runs the text ceiling test (129019.227541ms)
✔ a changed or deleted rules master runs the text ceiling test (102.620416ms)
✔ a deleted tracked prompt file runs the text ceiling test (72.238292ms)
✔ a missing ceiling test file fails the named stage when a text path changed (58.652ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (67.861042ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (73.417166ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (41.245459ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1427.879209ms)
✔ prose stage passes on a clean changed covered .md file (1228.520291ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (908.5455ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1081.817958ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4048.322875ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1996.134208ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1411.816209ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (6.652042ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.793708ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.912125ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.958875ms)
  ✔ modelFamily gives one name per model across hosts (0.41ms)
  ✔ versionAt is null before the first recorded version (0.193041ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (19.811917ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (120.055417ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.524166ms)
  ✔ a stored chat row without the split across runs is read again (4.928916ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.832541ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (6.026958ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (6.52225ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (7.926459ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (12.250417ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (4.197666ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.335292ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (29.895333ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (29.156125ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (34.129959ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (11.041208ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.442584ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.653167ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.828375ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.386958ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.366666ms)
  ✔ derives held from a workflow-done row ending held (0.089417ms)
  ✔ keeps a normal done run as done (0.091709ms)
  ✔ counts held runs in the workflow report (3.606ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (26.218917ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (81.553708ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.622709ms)
  ✔ the plan shape report reads a group plan (2.49025ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.887083ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (81.267375ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.141041ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (789.027459ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.141667ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.710583ms)
  ✔ plan marker and fence regexes are the TS parser's (0.477667ms)
  ✔ buildFacts keys verify rounds by group (0.759958ms)
  ✔ buildFacts still reads an old subPlan run (0.64125ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.268958ms)
  ✔ planShape reads groups (2.219042ms)
  ✔ planShape still reads an old sub-plan run (1.170333ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.569958ms)
  ✔ validateTotals accepts every row the scans wrote (0.746ms)
  ✔ validateTotals refuses each kind of mismatched total (9.469834ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.202458ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.91625ms)
  ✔ a schema-2 chat row reads with context names (0.262417ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.719834ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.18525ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.250666ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.180834ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.367458ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.7775ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.732375ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.733125ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.223125ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.373917ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.149125ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.1685ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.56ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.07725ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.302875ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.336334ms)
  ✔ run usage splits one chat by turn time (0.902584ms)
  ✔ agent instance records context at turn 10 (0.29075ms)
  ✔ plan reads count full and partial (0.766875ms)
  ✔ run row records owner waits and stops (2.369541ms)
  ✔ MARK_ROWS is the engine's (0.536ms)
  ✔ report shows per-run tokens and owner waits (2.042958ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (18.393542ms)
  ✔ writableRows skips a chat or run row missing a summary (1.606375ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.929542ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.673458ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (37.084833ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (58.244375ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (139.2085ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (157.443375ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (29.957667ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (2.2045ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.612209ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (2.351625ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.679583ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (2.351291ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.32625ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.956ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.650708ms)
✔ bkit-harvest (2115.767958ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1475.792458ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (179.456958ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (905.247708ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (402.57275ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (422.449208ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (382.8925ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (610.778875ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (531.477458ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (417.6705ms)
ℹ tests 215
ℹ suites 6
ℹ pass 215
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 152030.823792

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798462962227-28862-d291e3b3abce-J45o1v/reports/bats-OCxtjF tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..52
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 375 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 154 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 187 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 160 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 168 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 168 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 121 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 173 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 171 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 168 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 193 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 174 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 212 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 170 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 662 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 372 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 147 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 153 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 151 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 175 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 153 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 154 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 149 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 243 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 14 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 14 ms
ok 27 stub: the response selector is cleared before running its body # in 14 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 19 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 31 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 21 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 17 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 22 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 13 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 34 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 53 ms
ok 36 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 489 ms
ok 37 worktree refresh preserves staged defaults and writes only graph documents # in 590 ms
ok 38 refresh builds the register from the staged files, not HEAD or unstaged edits # in 303 ms
ok 39 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 304 ms
ok 40 refresh drops a file deleted in the index from the build # in 250 ms
ok 41 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 365 ms
ok 42 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 199 ms
ok 43 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 268 ms
ok 44 a run replaces the text between the markers and leaves the text outside them unchanged # in 146 ms
ok 45 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 104 ms
ok 46 an absent doc is built from the starter # in 77 ms
ok 47 a doc with one marker stops the run and is not written # in 74 ms
ok 48 a doc with the markers out of order stops the run and is not written # in 76 ms
ok 49 a hand-written doc without markers stops the run and is not written # in 76 ms
ok 50 a marker named inside a sentence is not taken for a marker line # in 74 ms
ok 51 the sweep prints the summary line the lane greps for # in 367 ms
ok 52 the lane's grep pattern rejects output without the summary line # in 13 ms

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
[graphify watch] Incremental: none of the 578 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10057 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 299 community nodes, 1932 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10057 nodes, 27540 edges, 299 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27541 links total)
Loading existing graph...
Graph: 10057 nodes, 27540 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 299 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 59132212e.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bk … [bkit] line shortened, 1465 bytes dropped

0/81 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 5 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2100 of 5145 lines (174 KB of 513 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
