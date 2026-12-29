
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utilit … [bkit] line shortened, 33697 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1155-ask-owner-change build-holistic-gate is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:static-unit-integration 1211-unattended-runs-wait build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait (pid 36621, since 12:04:51), last run took 17m7s; vitest .bkit/core/engine/render — /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history (pid 96239, since 12:16:51), last run took 0m2s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 179589ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 491ms
     ✓ rejects missing explicit and ambiguous existing branch selections 426ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 713ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 780ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 556ms
     ✓ a refused --continue carries git's own reason 681ms
     ✓ --file records nothing for a refused rebase 554ms
     ✓ refuses a code conflict and aborts the rebase on the spot 656ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1011ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 704ms
     ✓ produces byte-identical output to merge=union 1726ms
     ✓ restores a trailing newline so the next append starts on its own line 1042ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 945ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1506ms
     ✓ refuses a union that leaves a line which is not JSON 925ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1141ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1299ms
     ✓ refuses a lockfile whose regenerate command fails 955ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1587ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1484ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1479ms
     ✓ refuses and aborts when both sides changed the hand-written region 899ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1086ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1231ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1639ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 712ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 914ms
     ✓ refuses and aborts when a side deleted the install record 619ms
     ✓ refuses a conflicted doc the repo's script does not list 509ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 611ms
     ✓ removes a stale sentinel when the rebase succeeds 789ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 986ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1019ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 984ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1537ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1467ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1368ms
     ✓ refuses another feature's plan log and names the rule in the reason 852ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 878ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1203ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1326ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 797ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1184ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 952ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1256ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 889ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1156ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1328ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1486ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1691ms
   ✓ branches anchor-stamp (19)
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 330ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 720ms
       ✓ skips (12) with no anchor 677ms
       ✓ skips (12) when the base is unreachable in this clone 673ms
       ✓ skips (12) when nothing landed since the base 709ms
       ✓ runs (0) with the landed path count once dev moved 1224ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 661ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 864ms
         ✓ compares with origin/dev when local dev is behind it 1180ms
         ✓ names the ref it skipped on when local dev and origin/dev match 737ms
         ✓ errors (2) when --against is given as well 603ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1419ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 887ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1061ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1734ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 2975ms
     ✓ runs exactly one git push 1367ms
     ✓ --set-upstream records the upstream 938ms
     ✓ refuses with no branch checked out 753ms
     ✓ --mode=dev refuses a feature checkout 748ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1773ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2608ms
     ✓ --require-ci pushes as-is when dev has not moved 1363ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1959ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2668ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 606ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 814ms
     ✓ --mode=abort pushes when the branch has no open PR 775ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 636ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 565ms
     ✓ --open-pr carries the MCP answer and skips gh 760ms
     ✓ --mode=abort on dev pushes plainly without probing 763ms
     ✓ rejects an unknown mode 646ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2389ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1245ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1486ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3027ms
     ✓ skip-ci HEAD on the replay is refused 1005ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2749ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3252ms
     ✓ a level local dev is a plain push, recording nothing extra 1694ms
     ✓ a record with no commits pushes nothing 1109ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 887ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1407ms
     ✓ a rewritten branch is refused, never forced 1157ms
     ✓ refuses dev and main with exit 21 and pushes nothing 695ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1766ms
     ✓ refuses a detached HEAD (exit 5) 827ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1536ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1516ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1478ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1843ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 723ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1740ms
     ✓ an up-to-date branch is a no-op 1111ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1686ms
     ✓ a fetch that fails exits 10 741ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 909ms
     ✓ scan-diff still reports a new skip when its test … 1016ms
     ✓ scan-diff reports a skip moved onto a different t… 879ms
     ✓ scan-diff does not cancel a skip moved between am… 1048ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1038ms
     ✓ scan-diff recognizes a renamed test file 978ms
     ✓ scan-diff recognizes a suite moved into a differe… 1002ms
     ✓ scan-diff does not let unrelated additions hide a… 1024ms
     ✓ scan-diff attributes deletion to its old test ins… 891ms
     ✓ scan-diff consumes each moved assertion once and … 737ms
     ✓ scan-diff does not match identical assertions fro… 833ms
     ✓ scan-diff does not match the same leaf test name … 901ms
     ✓ scan-diff does not match a same-named test with d… 732ms
     ✓ scan-diff does not match a same-named test with c… 695ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 690ms
     ✓ --paths with no match exits 1 637ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 473ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1042ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 871ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 608ms
     ✓ --marker reads a diff over 1 MiB 674ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 722ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 706ms
     ✓ scan-diff finds an added skip 761ms
     ✓ scan-diff ignores a skip predating the base 691ms
     ✓ scan-diff reports a disabled test with its line 785ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 662ms
     ✓ scan-diff ignores a removed comment in a test file 654ms
     ✓ scan-diff ignores an assertion moved within the file 766ms
     ✓ scan-diff still reports a removed assertion 781ms
     ✓ scan-diff reports an assertion re-added only outside the test file 700ms
     ✓ scan-diff finds an added pytest mark skip 711ms
     ✓ scan-diff finds an added unittest skip 958ms
     ✓ scan-diff finds an added bare skip call 817ms
     ✓ scan-diff ignores a quoted skip in a documentation file 718ms
     ✓ scan-diff ignores a marker literal in a non-test source file 649ms
     ✓ scan-diff ignores an assertion whose expectation changed 652ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 639ms
     ✓ scan-diff reports a deleted test file 621ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 540ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1492ms
     ✓ a title that already carries the marker is left alone 858ms
     ✓ with no open PR: pushes the marker commit and edits no title 928ms
     ✓ a re-run is deduped: no second marker commit 1185ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1199ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 554ms
     ✓ --title-set skips gh entirely 818ms
     ✓ refuses dev and main (exit 21) 409ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 946ms
     ✓ --attempt names the merge round in a fix commit 916ms
     ✓ commits a rewritten and a deleted tracked file 968ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 921ms
     ✓ reports undeclared and runs nothing with no scripts 635ms
     ✓ reports undeclared and runs nothing with an empty script 736ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 786ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 986ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 710ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 969ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 774ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 844ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 911ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1877ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 437ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 567ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (333 tests) 214600ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 4023ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 712ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 816ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 405ms
     ✓ requires content in an unfinished list section before recording the review 381ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 411ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 381ms
     ✓ accepts section suffixes and ignores commented completion sections 552ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 414ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 427ms
     ✓ repairs two unfinished siblings individually before recording the review 556ms
     ✓ re-asks for missing and empty reviewer reports without writing status 560ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 5367ms
     ✓ requires nonempty unfenced reviewer sections 853ms
     ✓ repairs one review in place and completes the original attempt once 548ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 448ms
     ✓ requires the recorded local test artifact when capture is derived 663ms
     ✓ requires local evidence for the Build producer named by its clamp log 1898ms
     ✓ finishes an empty changed test scope with no named artifact 534ms
     ✓ finishes validated CI evidence rounds without local clamp records 643ms
     ✓ finishes a CI round only with its own failed job count 942ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 461ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 599ms
     ✓ done --group writes group on the row 446ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 634ms
     ✓ carries extra fields, parsed as JSON when they are JSON 349ms
     ✓ reports a failed commit with exit 8 without writing the row 467ms
     ✓ a failed commit leaves no row staged in the index 338ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 547ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 446ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 581ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 325ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 608ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 430ms
     ✓ --ref reads the status file as committed on that ref, not from disk 438ms
     ✓ --ref exits 3 when the ref does not carry the status file 435ms
     ✓ fails on a placeholder left in the artifact 552ms
     ✓ fails when the row's verdict differs from the artifact's 553ms
     ✓ fails when the row does not list the artifact, or carries another attempt 450ms
     ✓ fails on a missing artifact 410ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 479ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 592ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 445ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 816ms
     ✓ preserves challenge findings in the event when a later round overwrites the report 478ms
     ✓ records each challenge finding's goal in the step row's snapshot 448ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 691ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 941ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 818ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 799ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 717ms
       ✓ keeps derived text out of comment bodies and commit descriptions 679ms
       ✓ rejects overlapping artifact roles after attempt expansion 373ms
       ✓ rejects filesystem aliases across authored and derived roles 413ms
       ✓ requires copied evidence without reading it as authored content 614ms
       ✓ refuses missing and empty required copied evidence before a row is written 443ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 497ms
       ✓ a missing --derived-artifact is skipped and not recorded 420ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 431ms
     ✓ a true | false header field is true when any agent sets it true 679ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 397ms
     ✓ finishes debug-failure-remediate without a Strategy header 507ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 784ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 819ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 456ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 871ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1139ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 954ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 993ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1692ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 890ms
     ✓ --post needs --number; without --post there is no tracker key 817ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 360ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 743ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 710ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 367ms
     ✓ --attempt-of checks the row carries the derived counter 432ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1143ms
     ✓ writeStepRow refuses when a recorded path changed 1451ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 719ms
     ✓ writeStepRow appends its commit sha to the record 1187ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1121ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (54)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 7820ms
     ✓ steps finish refuses a third output from a successful graph refresh 1276ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3132ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2175ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 6293ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 450ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 953ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 752ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1052ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 505ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1254ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1086ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 921ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 502ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1586ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 3425ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 798ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 718ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 877ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 767ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1237ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 677ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 647ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 628ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 705ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 710ms
     ✓ the refusal names the recorded baseline to restore 663ms
     ✓ refuses a later code step that changes a BLOCKED change again 844ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 785ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1510ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 721ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 734ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 752ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 749ms
     ✓ the same contradicted finish run again adds no second task or row 842ms
     ✓ exit 11 adds a takeover while the owning task is open 704ms
     ✓ a mixed refusal names both tests and words the problem for each kind 924ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 824ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 736ms
     ✓ preserves the baseline blob in a legacy additive change record 644ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1159ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 890ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1228ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1096ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 694ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 733ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 878ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 1037ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1409ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 787ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 962ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 510ms
     ✓ does not count an artifact the run found committed when it started 715ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 397ms
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 354ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 592ms
     ✓ commits a bkit.workflows change that only rewords comments 607ms
     ✓ commits a package.json change outside bkit.workflows 550ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 911ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 327ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 312ms
     ✓ counts numbered items under ## CRITICAL 312ms
   ✓ required sections in every agent's report (25)
     ✓ finishes a filled bkit-debug-failure-diagnose report 354ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 368ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 805ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1924ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 6851ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7981ms
     ✓ steps finish bounds generation and records timeout without committing 1316ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1515ms
     ✓ the gaps-remediate and holistic steps build the output too 2103ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 658ms
     ✓ an empty bkit:generate script counts as undeclared 575ms
     ✓ a step that is not a code step never runs bkit:generate 605ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1776ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1752ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1894ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 419ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 807ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1312ms
     ✓ --commit=none does not run bkit:generate 337ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 961ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1344ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1001ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1110ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1640ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2673ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 896ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 988ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 733ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 982ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 830ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 908ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 856ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 764ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 865ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1619ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 643ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 414ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 632ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 606ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1256ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1092ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1559ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 923ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 717ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1012ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 636ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 355ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 544ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 308ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 476ms
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 324ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 234443ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1784ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3542ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2400ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 5562ms
     ✓ continues only the explicitly recorded target through the public merge command 3704ms
     ✓ fetches the unseen feature head before classifying the base 2366ms
     ✓ fast forwards the feature before either base path is chosen 5341ms
     ✓ merges divergent feature tips without rebasing either side 2687ms
     ✓ continues the feature merge before starting a dev merge 3731ms
     ✓ publishes local code with a CI running head before bookkeeping 5770ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7421ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5316ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3726ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2806ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4399ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2486ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2954ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4221ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2747ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2657ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1758ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1858ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1197ms
     ✓ Path B once dev moved; --head checks a given commit 1369ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1392ms
     ✓ --merge-docs merges dev when docs/ is behind 1394ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1264ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1823ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1979ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1633ms
     ✓ --merge-docs skips an empty bkit:generate script 1373ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1216ms
     ✓ --merge-docs never merges on dev itself 1032ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1587ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1486ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1526ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1573ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1268ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2325ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2203ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3353ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2066ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2472ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3135ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2281ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2606ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1822ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 923ms
     ✓ exits 10 when the fetch fails 732ms
     ✓ refuses --merge-docs with --head, and an unknown --head 801ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2029ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2082ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1829ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1908ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1686ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1730ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 721ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 618ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3867ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1066ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 996ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1318ms
     ✓ a failed install stops ship (16) 1089ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1217ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1174ms
     ✓ exits 10 when the fetch fails 988ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 602ms
     ✓ preserves unlanded file type changes in the shared landed comparison 592ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1674ms
     ✓ names only the file whose branch version never reached dev 1384ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1256ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2588ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2226ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1919ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1053ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3579ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 384ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 318ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2059ms
     ✓ --flush with nothing to record commits and pushes nothing 1213ms
     ✓ --flush carries the named worktree's logs into the dev commit 2032ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2877ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4062ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3652ms
     ✓ closePr titles the PR by the record it carries 3413ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18627ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5560ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6127ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3818ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3374ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2739ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2631ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3157ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4126ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14624ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3790ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3945ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1948ms
     ✓ --push commits in the named worktree, not the checkout it runs from 962ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5161ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 321ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 693ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 380ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1119ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 361ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2264ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2116ms
       ✓ a run closed by workflow-failed keeps no parked copy 2027ms
       ✓ a run closed by workflow-done keeps no parked copy 2288ms
       ✓ a FAILED run gets no row 2065ms
       ✓ a DONE run gets no row 2203ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2163ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 542ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1355ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 566ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1122ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 523ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1313ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 410ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 313ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 548ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 488ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 491ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 588ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 53136ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 609ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 7947ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 126410ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2403ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 463ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 766ms
     ✓ writes no row when status.jsonl does not exist 413ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 362ms
     ✓ aborts a rebase only when one is in progress 805ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 797ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 728ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 951ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 955ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 602ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 892ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 661ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1408ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 478ms
     ✓ --max-exceeded says a handover is due without any sentinel 439ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 366ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 354ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 387ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 306ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 359ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 313ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 385ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 340ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1460ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1640ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 798ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 797ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 734ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 755ms
     ✓ skips an error file in the log folder that is a directory 714ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 714ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 776ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 750ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 353ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 382ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 303ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 312ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 719ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 307ms
     ✓ a debug run in SOAK mode always needs a handover 476ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1005ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1055ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5523ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 739ms
       ✓ counts subagents of an earlier chat the run's session rows name 688ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1319ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 741ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1343ms
       ✓ records no context block, and still closes, outside a Claude Code session 715ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 797ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1030ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 598ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 652ms
     ✓ records ending held and publish false on the workflow-done row 655ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 479ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 600ms
     ✓ an unwritable stats path is logged and never fails the close 570ms
     ✓ appends the completeness row before the workflow-done row 647ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 610ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 835ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1143ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 691ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 627ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1360ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 539ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 816ms
     ✓ --number without --outbox is a usage error 614ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2262ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4984ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2434ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1743ms
     ✓ a close that landed releases the lock 2287ms
     ✓ removes the worktree before it releases the lock 2346ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 309ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 411ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 386ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 388ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 398ms
> [bkit] TRUNCATED HERE — 82 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 636ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 339ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 372ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 710ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1001ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 431ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1598ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 566ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 720ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3409ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1312ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1033ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 429ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 387ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 393ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 320ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 909ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 312ms
     ✓ numbers runs within the workflow's active run and per step 824ms
     ✓ tests run --file records the tested snapshot on its test-run row 405ms
     ✓ a FAIL test-run row records each failing case as file and name 489ms
     ✓ a PASS test-run row records no failed tests 1002ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 334ms
     ✓ preserves the formal result when local evidence capture is unavailable 1059ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1337ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 780ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1260ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1031ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 562ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 600ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 577ms
     ✓ a deleted file that no file mentions passes and the log says so 385ms
     ✓ a failed importer search runs the whole check 675ms
     ✓ --changed-since=feature-base starts at the feature's start commit 942ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 565ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 437ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 546ms
     ✓ a failing required push gate leaves the failed marker 446ms
     ✓ uncommitted code blocks the receipt until it is committed 671ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 446ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 494ms
     ✓ a planned test absent from a loaded report is a missing gap 313ms
     ✓ a file that fails to load is a red of kind red-not-loaded 418ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 436ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 667ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 946ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1023ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 479ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 450ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 638ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 660ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 648ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 724ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 461ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 771ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 537ms
     ✓ green: lists each gap kind, with the runner output 512ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 928ms
       ✓ green keeps an excepted existing test that fails as not-green 371ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 384ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 514ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 501ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 367ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 349ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1289ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 375ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 319ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 386ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 387ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 419ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 354ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 388ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 302ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 419ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 889ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 641ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 513ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 487ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 986ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 568ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1750ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 990ms
     ✓ saves the failed job count without the capstone job 374ms
     ✓ a CI selection keeps the failed job names, capstone left out 574ms
     ✓ filters branch and PR discovery by configured workflow and exact head 550ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1282ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1215ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1124ms
     ✓ checks the named repository base and fails closed on missing evidence 456ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 313ms
     ✓ rejects MCP capstone jobs belonging to another run 504ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 448ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 562ms
     ✓ a failed re-trigger push names the cause in the log 373ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 790ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1443ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 594ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 416ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 527ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 549ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 307ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 739ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 810ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 767ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 561ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 347ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 301ms
     ✓ debug: a timed_out test run is a failed run 314ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 471ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 378ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 534ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 401ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 363ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2121ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 460ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 358ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 452ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 575ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 569ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 488ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1300ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1511ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1148ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1272ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1174ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 688ms
     ✓ runs the full gate for replayed debug code 933ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1329ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1165ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1169ms
     ✓ a push that fails without a server answer is returned once, never retried 1097ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1491ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1050ms
     ✓ lands from a clone whose fetch refspec omits dev 1503ms
     ✓ build throwing stops the landing and removes the throwaway checkout 353ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 43901ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 532ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 633ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 505ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2472ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 721ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1263ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 3646ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2234ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2553ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 7230ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 6291ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1751ms
   ✓ post-fix progress includes intermediate commits since the preceding step 6115ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3057ms
   ✓ only tests pause early on stuck or worse progress 2347ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 767ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 53712ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 665ms
     ✓ names each net-new and worsened finding in the log and the JSON 346ms
     ✓ fails on a net score rise with no net count change 390ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 338ms
     ✓ treats a net score at or below 0.001 as float noise 326ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 383ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 401ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 361ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 392ms
     ✓ exits 4 on a dropped net field instead of silently passing 348ms
     ✓ exits 4 on no summary instead of silently passing 346ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5379ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1738ms
     ✓ a genuinely new finding fails the gate 886ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1177ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 942ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 331ms
     ✓ exits 1 naming the files outside, whatever the commit message says 360ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 686ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 453ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 343ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1988ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 349ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 394ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 466ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 366ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 377ms
     ✓ path containing a space is staged and committed 373ms
     ✓ staging failure: exit 4 and no commit is created, no false success 326ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 638ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 372ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4682ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2871ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1121ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1573ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 976ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2546ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1268ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1351ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 429ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 338ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 621ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 431ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2676ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 393ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 479ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 474ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1959ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 473ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
1-minute load 18.01, limit 0.00, waited 1 s — not started
1-minute load 17.52, limit 0.00, waited 1 s — not started
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 849ms
     ✓ counts files committed since --base 526ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 627ms
     ✓ runs nothing and exits 0 when no file changed 415ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 449ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 724ms
     ✓ invalidates missing corrupt and unsupported progress cache 852ms
     ✓ contains cache read and write failures as standalone degradation 310ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 379ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 37434ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2280ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2313ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 301ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 323ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2346ms
     ✓ does not fall back through a malformed later success receipt 1078ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 612ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 783ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 814ms
     ✓ a gate that has not finished leaves no failed receipt 583ms
     ✓ the restore step leaves another worktree's .failed file alone 555ms
     ✓ a pending attempt whose process is gone is not treated as running 1962ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1869ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 493ms
     ✓ does not record a committed tree 515ms
     ✓ records no proof for a failed gate or lighter gate 1019ms
     ✓ requires integration proof when integration is declared 1115ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2079ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 379ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1350ms
     ✓ runGit names ENOBUFS when output passes the limit 852ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 980ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 402ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1085ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 19168ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 417ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 304ms
     ✓ retries a failed create once, and exits 5 when it fails twice 306ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1401ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 373ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 341ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 383ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 364ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 417ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 16013ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4591ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 5284ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 910ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 366ms
     ✓ counts commits behind origin/dev and the divergence age 562ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 748ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 315ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 610ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1806ms
     ✓ a refused dev push is logged, never fails the close 2105ms
     ✓ an unreachable remote is logged, never fails the close 712ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 16018ms
   ✓ status resume suppresses gate rerun during verification recovery 1326ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 555ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1617ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 404ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2826ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1412ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 9190ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 956 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 540ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2090ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 352ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4722ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (jira)
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 438 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 612ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1215ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 435ms
     ✓ challenge gate without --base sizes only the branch's own lines 603ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 128 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 594ms
     ✓ passes every rule on a clean head 324ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 328ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (27 tests) 1863ms
   ✓ plan review summary and unreviewed listing (13)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 441ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 329ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 301ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 1916ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 435ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 392ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 522ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 836ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 430ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
> [bkit] TRUNCATED HERE — 199 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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

 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 86ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5528ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 454ms
     ✓ follows summary cursors even when the first page is shorter than the limit 318ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 314ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 306ms
     ✓ follows summary cursors even when the first page is shorter than the limit 431ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 330ms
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
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 542ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 90ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 172ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 26ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 174ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 101ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 248ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1491ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 318ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 330ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 841ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 332ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 71ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 55ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 26ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 81ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 56ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 201ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 133ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 38ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 39ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 32ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 106ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 974ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 416ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 16ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 25ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 9ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 172ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 62ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 28ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 27ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1339ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1438ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 306ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 315ms
(node:5457) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:5457) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:5457) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5457) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 58ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 96ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 19ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1374ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 552ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 23ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 33ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 3554ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 3545ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 20ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 72ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 70ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 8836ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 5494ms
     ✓ every fence parses under zsh -n 3297ms
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:80433) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 24975ms
   ✓ unit slots and workers stay within the supplied budget 404ms
   ✓ CI without a lock uses the documented fallback and honours an override 510ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-check-capstone.test.mjs passes when run on its own 379ms
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19269ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2608ms
   ✓ bkit-check-capstone (10)
     ✓ passes its own copy-and-own test file (bkit's own copy) 322ms

 Test Files  209 passed (209)
      Tests  10828 passed | 3 skipped (10831)
   Start at  12:16:54
   Duration  535.55s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798424211068-78673-72e957551d66-3sRLmZ/reports/vitest-2284.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798424211068-78673-72e957551d66-3sRLmZ/reports/node-2007.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (157.593666ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (563.486625ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (142.695791ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (948.963916ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (754.99425ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (767.269166ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (694.985ms)
    ✔ direct cancellation waits for SIGTERM cleanup (213.033709ms)
    ✔ shell cancellation waits for SIGTERM cleanup (343.116166ms)
    ✔ direct cancellation waits for SIGINT cleanup (224.788917ms)
    ✔ shell cancellation waits for SIGINT cleanup (362.99325ms)
    ✔ direct cancellation waits for SIGHUP cleanup (212.419458ms)
    ✔ shell cancellation waits for SIGHUP cleanup (334.721667ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (457.118458ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1084.188083ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1061.490292ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1140.907084ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (164.044916ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (893.048375ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (110.369ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (210.586208ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (145.7605ms)
  ✔ live-process (10127.345292ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3987.338542ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10075.275333ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (501.766791ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (938.903375ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3727.764917ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (636.826959ms)
    ✔ preserves arguments, output and nonzero exit status (119.655208ms)
    ✔ runs an entire shell chain and retains its failure (77.034167ms)
    ✔ reports a missing command as 127 (92.921459ms)
    ✔ requires a command (75.429292ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1271.514125ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (298.257792ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (134.994208ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1430.332666ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1322.93275ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (68.240583ms)
    ✔ --hold-s and --grace-s need whole numbers (268.538125ms)
    ✔ holds a real macOS assertion only while the command runs (232.698ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3119.216791ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4573.958375ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3818.184834ms)
  ✔ worker-pool (19524.082375ms)
  ✔ ships a command-scoped sleep prevention wrapper (165.701042ms)
✔ bkit-test-awake (19528.095708ms)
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
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2662.391167ms)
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
✔ scripts/ci/bkit-check-capstone.test.mjs (556.9365ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (237.887166ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (916.144333ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (732.950625ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (748.8865ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (668.530583ms)
    ✔ direct cancellation waits for SIGTERM cleanup (210.848958ms)
    ✔ shell cancellation waits for SIGTERM cleanup (332.653916ms)
    ✔ direct cancellation waits for SIGINT cleanup (212.990708ms)
    ✔ shell cancellation waits for SIGINT cleanup (389.679917ms)
    ✔ direct cancellation waits for SIGHUP cleanup (218.241959ms)
    ✔ shell cancellation waits for SIGHUP cleanup (337.634584ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (486.129708ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1050.680083ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1016.369917ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1124.3495ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (187.144542ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (902.320375ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (114.727917ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (237.106209ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (146.407833ms)
  ✔ live-process (10036.388292ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3884.410458ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9918.973542ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (498.127833ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (916.354125ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3716.649292ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (655.839959ms)
    ✔ preserves arguments, output and nonzero exit status (122.544292ms)
    ✔ runs an entire shell chain and retains its failure (76.236125ms)
    ✔ reports a missing command as 127 (85.901166ms)
    ✔ requires a command (77.195625ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1278.057584ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (319.091375ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (136.693917ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1423.138125ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1307.977375ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (82.986917ms)
    ✔ --hold-s and --grace-s need whole numbers (269.571ms)
    ✔ holds a real macOS assertion only while the command runs (206.095958ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3108.964792ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4606.033125ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3809.432041ms)
  ✔ worker-pool (19356.206292ms)
  ✔ ships a command-scoped sleep prevention wrapper (86.718916ms)
✔ bkit-test-awake (19361.045542ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (2.75375ms)
✔ gives the bats limit in whole seconds, 30 under CI (0.4735ms)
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
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2777.991375ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (261.292458ms)
✔ changed gate executes selected checks and propagates failures (2597.689166ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (592.101375ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (244.660584ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (119.949417ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (425.013667ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (274.113291ms)
✔ format skips a changed symlink instead of failing on it (1489.946541ms)
✔ format still fails a changed regular file prettier would rewrite (1487.4775ms)
✔ passes the limit args to the node --test stage (1864.496916ms)
✔ a changed workflow or prompt file runs the text ceiling test (150139.097625ms)
✔ a changed or deleted rules master runs the text ceiling test (68.6865ms)
✔ a deleted tracked prompt file runs the text ceiling test (44.339791ms)
✔ a missing ceiling test file fails the named stage when a text path changed (41.117667ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (42.647791ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (47.173084ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (27.41925ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (932.718833ms)
✔ prose stage passes on a clean changed covered .md file (684.238833ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (549.210833ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (800.087833ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2902.684291ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1384.472292ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1189.077541ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (6.6215ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.0595ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.645042ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.904834ms)
  ✔ modelFamily gives one name per model across hosts (0.393375ms)
  ✔ versionAt is null before the first recorded version (0.183625ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (19.284958ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (136.572084ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.932041ms)
  ✔ a stored chat row without the split across runs is read again (4.238167ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.917542ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (9.614125ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (9.712209ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (5.625916ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (6.626667ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (4.14425ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.381166ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (25.803584ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (28.018041ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (14.889041ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (7.62875ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.233167ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.389417ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.636458ms)
  ✔ splitRuns keeps a close step written after the end row in its run (4.857917ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.530666ms)
  ✔ derives held from a workflow-done row ending held (0.173042ms)
  ✔ keeps a normal done run as done (0.136666ms)
  ✔ counts held runs in the workflow report (4.143917ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (23.41125ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (70.43925ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.9445ms)
  ✔ the plan shape report reads a group plan (2.464458ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (4.551667ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (82.440209ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.111791ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (672.168417ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.146125ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (2.142167ms)
  ✔ plan marker and fence regexes are the TS parser's (0.999417ms)
  ✔ buildFacts keys verify rounds by group (0.719625ms)
  ✔ buildFacts still reads an old subPlan run (0.530459ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.559083ms)
  ✔ planShape reads groups (1.76425ms)
  ✔ planShape still reads an old sub-plan run (1.570833ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.036125ms)
  ✔ validateTotals accepts every row the scans wrote (0.794375ms)
  ✔ validateTotals refuses each kind of mismatched total (10.641959ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.974333ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.837916ms)
  ✔ a schema-2 chat row reads with context names (0.239166ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (3.871917ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.3575ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.26725ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.189208ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.410333ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.6225ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.617083ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.663875ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.210708ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.3595ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.152ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.170416ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.526625ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.074708ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.329792ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.318875ms)
  ✔ run usage splits one chat by turn time (0.907834ms)
  ✔ agent instance records context at turn 10 (0.26ms)
  ✔ plan reads count full and partial (1.1595ms)
  ✔ run row records owner waits and stops (1.757625ms)
  ✔ MARK_ROWS is the engine's (0.432ms)
  ✔ report shows per-run tokens and owner waits (1.927208ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (25.683333ms)
  ✔ writableRows skips a chat or run row missing a summary (1.548375ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.588875ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.81775ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (40.246125ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (56.677583ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (148.331084ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (194.13525ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (29.820542ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.768583ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.488083ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.882917ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.979333ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (2.123208ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.302375ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (1.051458ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.527833ms)
✔ bkit-harvest (2023.199958ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1431.346667ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (170.765334ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (877.689958ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (396.472625ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (405.667708ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (344.980792ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (502.241959ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (432.158875ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (397.777583ms)
ℹ tests 215
ℹ suites 6
ℹ pass 215
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 168986.420792

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798424211068-78673-72e957551d66-3sRLmZ/reports/bats-JgDl5Z tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..52
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 381 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 164 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 160 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 153 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 151 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 147 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 108 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 149 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 145 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 145 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 149 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 143 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 152 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 150 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 631 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 359 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 144 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 143 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 146 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 174 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 144 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 146 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 151 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 225 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 14 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 15 ms
ok 27 stub: the response selector is cleared before running its body # in 14 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 20 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 21 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 17 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 14 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 21 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 13 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 34 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 57 ms
ok 36 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 541 ms
ok 37 worktree refresh preserves staged defaults and writes only graph documents # in 631 ms
ok 38 refresh builds the register from the staged files, not HEAD or unstaged edits # in 303 ms
ok 39 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 284 ms
ok 40 refresh drops a file deleted in the index from the build # in 198 ms
ok 41 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 272 ms
ok 42 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 153 ms
ok 43 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 214 ms
ok 44 a run replaces the text between the markers and leaves the text outside them unchanged # in 119 ms
ok 45 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 85 ms
ok 46 an absent doc is built from the starter # in 69 ms
ok 47 a doc with one marker stops the run and is not written # in 65 ms
ok 48 a doc with the markers out of order stops the run and is not written # in 65 ms
ok 49 a hand-written doc without markers stops the run and is not written # in 59 ms
ok 50 a marker named inside a sentence is not taken for a marker line # in 60 ms
ok 51 the sweep prints the summary line the lane greps for # in 312 ms
ok 52 the lane's grep pattern rejects output without the summary line # in 11 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/disk-prune.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/templates/slop-type-suppression.integration.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/c … [bkit] line shortened, 10059 bytes dropped
[bkit:gate:changed] lint: .bkit/core/engine/commands/workflow/step-table.test.ts (directly changed) — 1 error, 0 warnings: vitest(no-conditional-in-test)
  .bkit/core/engine/commands/workflow/step-table.test.ts:160:11 error [vitest(no-conditional-in-test)] Avoid having conditionals in tests.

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

==========================================================

[bkit-check] Wrote .bkit/advisories.md (15 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 578 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10048 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 284 community nodes, 1746 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10048 nodes, 27492 edges, 284 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27493 links total)
Loading existing graph...
Graph: 10048 nodes, 27492 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 284 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 005ff1984.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bk … [bkit] line shortened, 1465 bytes dropped

0/81 files need formatting

[bkit:gate:changed] failed: lint
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 5 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2117 of 5257 lines (179 KB of 522 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
