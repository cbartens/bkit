
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/render/__snapshots__/bkit-build.none.txt .bkit/core/prompts/bkit-build-plan-convert.md .bkit/core/prompts/bkit-build-plan-gaps-remediate.md .bkit/core/prompts/bkit-build-plan-tests.md .bkit/core/prompts/bkit-build-plan-verify.md .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/prompts.md .bkit/templates/scripts/ci/bkit-gate-changed.mjs .bkit/trackers.md .bkit/version .bkit/workflows.md .claude/agents/bkit-build-plan-convert.md .claude/agents/bkit-build-plan-gaps-remediate-raised.md .claude/agents/bkit-build-plan-gaps-remediate.md .claude/agents/bkit-build-plan-tests.md .claude/agents/bkit-build-plan-verify.md .claude/commands/bkit-build.md .codex/agents/bkit-build-plan-convert.toml .codex/agents/bkit-build-plan-gaps-remediate-raised.toml .codex/agents/bkit-build-plan-gaps-remediate.toml .codex/agents/bkit-build-plan-tests.toml .codex/agents/bkit-build-plan-verify.toml .cursor/agents/bkit-build-plan-convert.md .cursor/agents/bkit-build-plan-gaps-remediate-raised.md .cursor/agents … [bkit] line shortened, 711 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1316-build-takeover-gaps build-holistic-gate is waiting for tests (up to 7200s), 1st in line: in use by 1435 plan-tests finish 3 — /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps (pid 87052, since 09:28:40), last run took 13m11s; bkit tests run bkit:gate:changed 1374-put-failed-run build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run (pid 64151, since 09:09:01), last run took 0m1s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 130560ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 367ms
     ✓ rejects missing explicit and ambiguous existing branch selections 385ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 703ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 653ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 445ms
     ✓ a refused --continue carries git's own reason 549ms
     ✓ --file records nothing for a refused rebase 431ms
     ✓ refuses a code conflict and aborts the rebase on the spot 469ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 687ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 449ms
     ✓ produces byte-identical output to merge=union 1022ms
     ✓ restores a trailing newline so the next append starts on its own line 560ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 592ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 934ms
     ✓ refuses a union that leaves a line which is not JSON 528ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 800ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 869ms
     ✓ refuses a lockfile whose regenerate command fails 639ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1016ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 959ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 889ms
     ✓ refuses and aborts when both sides changed the hand-written region 556ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 679ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 805ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1037ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 681ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 748ms
     ✓ refuses and aborts when a side deleted the install record 585ms
     ✓ refuses a conflicted doc the repo's script does not list 570ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 488ms
     ✓ removes a stale sentinel when the rebase succeeds 630ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 924ms
     ✓ resolves a conflict in each of two replayed commits across rounds 730ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 724ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1045ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 844ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 895ms
     ✓ refuses another feature's plan log and names the rule in the reason 544ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 566ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 758ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 782ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 450ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 690ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 586ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 730ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 466ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 683ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 598ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 793ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 987ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 482ms
       ✓ skips (12) with no anchor 446ms
       ✓ skips (12) when the base is unreachable in this clone 480ms
       ✓ skips (12) when nothing landed since the base 471ms
       ✓ runs (0) with the landed path count once dev moved 862ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 492ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 682ms
         ✓ compares with origin/dev when local dev is behind it 870ms
         ✓ names the ref it skipped on when local dev and origin/dev match 494ms
         ✓ errors (2) when --against is given as well 413ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 871ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 481ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 778ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1014ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1900ms
     ✓ runs exactly one git push 801ms
     ✓ --set-upstream records the upstream 644ms
     ✓ refuses with no branch checked out 426ms
     ✓ --mode=dev refuses a feature checkout 400ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1109ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1729ms
     ✓ --require-ci pushes as-is when dev has not moved 757ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1396ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1858ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 529ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 738ms
     ✓ --mode=abort pushes when the branch has no open PR 663ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 496ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 458ms
     ✓ --open-pr carries the MCP answer and skips gh 599ms
     ✓ --mode=abort on dev pushes plainly without probing 632ms
     ✓ rejects an unknown mode 436ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1790ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1016ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1125ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2297ms
     ✓ skip-ci HEAD on the replay is refused 712ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1731ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2369ms
     ✓ a level local dev is a plain push, recording nothing extra 989ms
     ✓ a record with no commits pushes nothing 708ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 508ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 964ms
     ✓ a rewritten branch is refused, never forced 827ms
     ✓ refuses dev and main with exit 21 and pushes nothing 533ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1253ms
     ✓ refuses a detached HEAD (exit 5) 517ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1008ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 942ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 964ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1175ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 490ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1144ms
     ✓ an up-to-date branch is a no-op 813ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1213ms
     ✓ a fetch that fails exits 10 493ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 642ms
     ✓ scan-diff still reports a new skip when its test … 612ms
     ✓ scan-diff reports a skip moved onto a different t… 585ms
     ✓ scan-diff does not cancel a skip moved between am… 589ms
     ✓ scan-diff does not spend an unchanged duplicate t… 643ms
     ✓ scan-diff recognizes a renamed test file 628ms
     ✓ scan-diff recognizes a suite moved into a differe… 636ms
     ✓ scan-diff does not let unrelated additions hide a… 607ms
     ✓ scan-diff attributes deletion to its old test ins… 651ms
     ✓ scan-diff consumes each moved assertion once and … 648ms
     ✓ scan-diff does not match identical assertions fro… 614ms
     ✓ scan-diff does not match the same leaf test name … 657ms
     ✓ scan-diff does not match a same-named test with d… 700ms
     ✓ scan-diff does not match a same-named test with c… 654ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 607ms
     ✓ --paths with no match exits 1 564ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 656ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 905ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 802ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 597ms
     ✓ --marker reads a diff over 1 MiB 784ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 717ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 649ms
     ✓ scan-diff finds an added skip 699ms
     ✓ scan-diff ignores a skip predating the base 597ms
     ✓ scan-diff reports a disabled test with its line 695ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 657ms
     ✓ scan-diff ignores a removed comment in a test file 617ms
     ✓ scan-diff ignores an assertion moved within the file 606ms
     ✓ scan-diff still reports a removed assertion 582ms
     ✓ scan-diff reports an assertion re-added only outside the test file 576ms
     ✓ scan-diff finds an added pytest mark skip 686ms
     ✓ scan-diff finds an added unittest skip 582ms
     ✓ scan-diff finds an added bare skip call 609ms
     ✓ scan-diff ignores a quoted skip in a documentation file 596ms
     ✓ scan-diff ignores a marker literal in a non-test source file 555ms
     ✓ scan-diff ignores an assertion whose expectation changed 539ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 544ms
     ✓ scan-diff reports a deleted test file 604ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 471ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1235ms
     ✓ a title that already carries the marker is left alone 882ms
     ✓ with no open PR: pushes the marker commit and edits no title 830ms
     ✓ a re-run is deduped: no second marker commit 1107ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1204ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 503ms
     ✓ --title-set skips gh entirely 770ms
     ✓ refuses dev and main (exit 21) 392ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 990ms
     ✓ --attempt names the merge round in a fix commit 920ms
     ✓ commits a rewritten and a deleted tracked file 929ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 814ms
     ✓ reports undeclared and runs nothing with no scripts 615ms
     ✓ reports undeclared and runs nothing with an empty script 669ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 722ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 854ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 578ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 864ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 754ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 827ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 783ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1671ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 373ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 445ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 168289ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3337ms
   ✓ steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd 334ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 539ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 645ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 470ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 450ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 384ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 346ms
     ✓ re-asks for missing and empty reviewer reports without writing status 391ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3447ms
     ✓ requires nonempty unfenced reviewer sections 488ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 421ms
     ✓ requires local evidence for the Build producer named by its clamp log 1219ms
     ✓ finishes validated CI evidence rounds without local clamp records 443ms
     ✓ finishes a CI round only with its own failed job count 611ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 383ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 476ms
     ✓ reports a failed commit with exit 8 without writing the row 466ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 469ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 369ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 536ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 300ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 612ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 325ms
     ✓ --ref exits 3 when the ref does not carry the status file 338ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 346ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 476ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 463ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 547ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 484ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 480ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 317ms
       ✓ keeps derived text out of comment bodies and commit descriptions 402ms
     ✓ a true | false header field is true when any agent sets it true 346ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 397ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 455ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 588ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 770ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 579ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 591ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 992ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 571ms
     ✓ --post needs --number; without --post there is no tracker key 383ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 471ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 616ms
     ✓ writeStepRow refuses when a recorded path changed 674ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 327ms
     ✓ writeStepRow appends its commit sha to the record 555ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 624ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 4769ms
     ✓ steps finish refuses a third output from a successful graph refresh 869ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2433ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1829ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5096ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 328ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 712ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 572ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 737ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1679ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1546ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1574ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1840ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1303ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 363ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1146ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 880ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 770ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 375ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1003ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 2211ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 395ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 400ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 456ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 449ms
     ✓ the tests step's finish passes its own group's and taken-over tests 756ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 340ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 361ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 337ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 406ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 455ms
     ✓ the refusal names the recorded baseline to restore 377ms
     ✓ refuses a later code step that changes a BLOCKED change again 459ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 449ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 804ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 380ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 348ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 428ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 418ms
     ✓ the same contradicted finish run again adds no second task or row 503ms
     ✓ exit 11 adds a takeover while the owning task is open 433ms
     ✓ a mixed refusal names both tests and words the problem for each kind 451ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 474ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 392ms
     ✓ preserves the baseline blob in a legacy additive change record 345ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 749ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 577ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 773ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 715ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 341ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 379ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 532ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 626ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 764ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 777ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 732ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 384ms
     ✓ does not count an artifact the run found committed when it started 509ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 394ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 575ms
     ✓ commits a bkit.workflows change that only rewords comments 480ms
     ✓ commits a package.json change outside bkit.workflows 499ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 744ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 309ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 663ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1436ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 746ms
       ✓ null/with-workflows 753ms
       ✓ array/no-workflows 701ms
       ✓ array/with-workflows 738ms
       ✓ string/no-workflows 726ms
       ✓ string/with-workflows 769ms
       ✓ deleted/no-workflows 751ms
       ✓ deleted/with-workflows 759ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 778ms
       ✓ deleted/with-workflows 776ms
       ✓ null/no-workflows 748ms
       ✓ null/with-workflows 733ms
       ✓ array/no-workflows 770ms
       ✓ array/with-workflows 789ms
       ✓ string/no-workflows 825ms
       ✓ string/with-workflows 716ms
       ✓ number/no-workflows 744ms
       ✓ number/with-workflows 733ms
     ✓ steps finish bounds generation and records timeout without committing 1323ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1247ms
     ✓ the gaps-remediate and holistic steps build the output too 1787ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 572ms
     ✓ an empty bkit:generate script counts as undeclared 567ms
     ✓ a step that is not a code step never runs bkit:generate 581ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1569ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1557ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1547ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 507ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 810ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1553ms
     ✓ --commit=none does not run bkit:generate 348ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 968ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1416ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1169ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 993ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1587ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2358ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 978ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 765ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 643ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 893ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 745ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 825ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 744ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 698ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 733ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1444ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 600ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 432ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 530ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 512ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1166ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 949ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1336ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 843ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 632ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 897ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 614ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 321ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 342ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 577ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 488ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 302ms
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 352ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 181628ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1531ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2724ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1470ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3387ms
     ✓ continues only the explicitly recorded target through the public merge command 2415ms
     ✓ fetches the unseen feature head before classifying the base 1741ms
     ✓ fast forwards the feature before either base path is chosen 3623ms
     ✓ merges divergent feature tips without rebasing either side 2296ms
     ✓ continues the feature merge before starting a dev merge 3300ms
     ✓ publishes local code with a CI running head before bookkeeping 3929ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4882ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3082ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2344ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1821ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2931ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1475ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1790ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2498ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1587ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1507ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1074ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1228ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 589ms
     ✓ Path B once dev moved; --head checks a given commit 878ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 894ms
     ✓ --merge-docs merges dev when docs/ is behind 1100ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1044ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1469ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1493ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1189ms
     ✓ --merge-docs skips an empty bkit:generate script 1120ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 978ms
     ✓ --merge-docs never merges on dev itself 835ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1060ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1106ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1050ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1108ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 612ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1467ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1340ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1961ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1449ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1717ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2004ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1474ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1721ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1262ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 592ms
     ✓ exits 10 when the fetch fails 551ms
     ✓ refuses --merge-docs with --head, and an unknown --head 574ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1368ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1220ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1177ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1176ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1257ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1227ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 690ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 624ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3614ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1150ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 991ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1139ms
     ✓ a failed install stops ship (16) 1020ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1092ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1038ms
     ✓ exits 10 when the fetch fails 768ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 532ms
     ✓ preserves unlanded file type changes in the shared landed comparison 523ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1244ms
     ✓ names only the file whose branch version never reached dev 1198ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1066ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1371ms
     ✓ a path under a directory named : that dev never touched is not reported landed 612ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 369ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 567ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2529ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2523ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2546ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2684ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5017ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5811ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 955ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1121ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1147ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2853ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2738ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1947ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7977ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2301ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2344ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1971ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1770ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1037ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3408ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 585ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 439ms
     ✓ fail --post drops bkit:question when adding bkit:failed 442ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1765ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 707ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 951ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 3574ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1664ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 578ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2835ms
     ✓ waiting locates the feature build from main for ship and debug 1164ms
     ✓ waiting exits 0 for a completed or failed run 427ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 806ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 672ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 748ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 549ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1669ms
     ✓ --flush with nothing to record commits and pushes nothing 841ms
     ✓ --flush carries the named worktree's logs into the dev commit 1574ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2093ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2486ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2241ms
     ✓ closePr titles the PR by the record it carries 2213ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14562ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3743ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3787ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2482ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2256ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2240ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2264ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2462ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3687ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13754ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2365ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2248ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1731ms
     ✓ --push commits in the named worktree, not the checkout it runs from 948ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4882ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 305ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 647ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 332ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1189ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 403ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2350ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2316ms
       ✓ a run closed by workflow-failed keeps no parked copy 2375ms
       ✓ a run closed by workflow-done keeps no parked copy 2349ms
       ✓ a FAILED run gets no row 2344ms
       ✓ a DONE run gets no row 2332ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2016ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 540ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1314ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 570ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1187ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 566ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1817ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 584ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 385ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 602ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 563ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 640ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 749ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 335ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 912ms
     ✓ a CI selection keeps the failed job names, capstone left out 492ms
     ✓ filters branch and PR discovery by configured workflow and exact head 553ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1244ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1217ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1102ms
     ✓ checks the named repository base and fails closed on missing evidence 470ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 340ms
     ✓ rejects MCP green runs from another workflow at the same head 302ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 537ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 682ms
     ✓ a failed re-trigger push names the cause in the log 450ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 968ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1618ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 683ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 468ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 610ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 592ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 335ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 810ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 912ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 807ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 593ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 399ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1616ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 314ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 300ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 303ms
     ✓ debug: a timed_out test run is a failed run 310ms
     ✓ debug: a startup_failure test run is a failed run 342ms
     ✓ debug: a test run still in progress or cancelled is not returned 322ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 342ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 643ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 469ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 750ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 477ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 508ms
     ✓ --file and --step go together 328ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2547ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 671ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 518ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 505ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 520ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 588ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 646ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 638ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 319ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 452ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 395ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 434ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 377ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 408ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 315ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 416ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 395ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 303ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 505ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 378ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 1518ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 2282ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 684ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3387ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1256ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1069ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 447ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 390ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 424ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 337ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 937ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 323ms
     ✓ numbers runs within the workflow's active run and per step 948ms
     ✓ tests run --file records the tested snapshot on its test-run row 415ms
     ✓ a FAIL test-run row records each failing case as file and name 395ms
     ✓ a PASS test-run row records no failed tests 962ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 388ms
     ✓ preserves the formal result when local evidence capture is unavailable 1163ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1027ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 869ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1243ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 862ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 610ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 600ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 632ms
     ✓ a deleted file that no file mentions passes and the log says so 457ms
     ✓ a failed importer search runs the whole check 660ms
     ✓ --changed-since=feature-base starts at the feature's start commit 747ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 571ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 458ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 438ms
     ✓ a failing required push gate leaves the failed marker 390ms
     ✓ uncommitted code blocks the receipt until it is committed 814ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 496ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 465ms
     ✓ a planned test absent from a loaded report is a missing gap 301ms
     ✓ a file that fails to load is a red of kind red-not-loaded 422ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 451ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 675ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 337ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 372ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1209ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 631ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 536ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 895ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 766ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 777ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 795ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 518ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 957ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 600ms
     ✓ green: lists each gap kind, with the runner output 570ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 975ms
       ✓ green keeps an excepted existing test that fails as not-green 361ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 391ms
       ✓ green clears an exception-only task from a human commit 327ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 576ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 534ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 413ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 355ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1429ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 395ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 344ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 371ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 440ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 400ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 313ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 451ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 512ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (137 tests) 6569ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 414ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 360ms
     ✓ staging failure: exit 4 and no commit is created, no false success 307ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 395ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 421ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 51616ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 693ms
     ✓ names each net-new and worsened finding in the log and the JSON 520ms
     ✓ fails on a net score rise with no net count change 429ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 460ms
     ✓ treats a net score at or below 0.001 as float noise 428ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 521ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 520ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 470ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 465ms
     ✓ exits 4 on a dropped net field instead of silently passing 415ms
     ✓ exits 4 on no summary instead of silently passing 444ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4739ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1178ms
     ✓ a genuinely new finding fails the gate 858ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 850ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 855ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 359ms
     ✓ exits 1 naming the files outside, whatever the commit message says 363ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 610ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 390ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 344ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (131 tests) 29343ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4595ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 4691ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 703ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 564ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 4958ms
     ✓ counters progress raises on repeats during closing or unknown after round one 3015ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1754ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1975ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 997ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 460ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 870ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 382ms
     ✓ challenge gate without --base sizes only the branch's own lines 649ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 2326ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 425ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 620ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 437ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2324ms
     ✓ sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket 357ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 322ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 373ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 494ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 304ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 552ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2205ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 502ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 406ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1404ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 390ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 18192ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 324ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1797ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 371ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 498ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 31235ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3647ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2434ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 931ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1311ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 924ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2472ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1273ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1220ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2419ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1413ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 16427ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 909ms
     ✓ counts files committed since --base 548ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 863ms
     ✓ runs nothing and exits 0 when no file changed 524ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 539ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1076ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 126405ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2344ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 770ms
     ✓ writes no row when status.jsonl does not exist 385ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 389ms
     ✓ aborts a rebase only when one is in progress 847ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 745ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 668ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 789ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 896ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 605ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 807ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 558ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1447ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 475ms
     ✓ --max-exceeded says a handover is due without any sentinel 368ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 315ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 317ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 358ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 315ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 306ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1380ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1457ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 747ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 771ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 663ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 680ms
     ✓ skips an error file in the log folder that is a directory 725ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 681ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 722ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 727ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 334ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 701ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 304ms
     ✓ a debug run in SOAK mode always needs a handover 433ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 839ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1018ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5932ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 896ms
       ✓ counts subagents of an earlier chat the run's session rows name 734ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1541ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 925ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1551ms
       ✓ records no context block, and still closes, outside a Claude Code session 751ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 960ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1233ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 817ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 790ms
     ✓ records ending held and publish false on the workflow-done row 703ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 583ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 586ms
     ✓ an unwritable stats path is logged and never fails the close 492ms
     ✓ appends the completeness row before the workflow-done row 608ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 613ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 602ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 903ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 582ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 572ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1329ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 606ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 657ms
     ✓ --number without --outbox is a usage error 628ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2663ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4189ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2588ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1905ms
     ✓ a close that landed releases the lock 2484ms
     ✓ removes the worktree before it releases the lock 2661ms
> [bkit] TRUNCATED HERE — 133 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 748ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 436ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 385ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 768ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1176ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 546ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1730ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 612ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 47747ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 512ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 695ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 569ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2586ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 783ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1219ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2597ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2304ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2410ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 7221ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 6299ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1893ms
   ✓ post-fix progress includes intermediate commits since the preceding step 6188ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3318ms
   ✓ only tests pause early on stuck or worse progress 2731ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 920ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 368ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1354ms
     ✓ runGit names ENOBUFS when output passes the limit 858ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 859ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 317ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1010ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 155ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2467ms
> [bkit] TRUNCATED HERE — 92 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 339ms
     ✓ worktree lower preserves staged defaults and refuses increases 1002ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 692ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 587ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 569ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 980ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 616ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2211ms
> [bkit] TRUNCATED HERE — 108 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1453ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1611ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1187ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1180ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1163ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 648ms
     ✓ runs the full gate for replayed debug code 913ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1348ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1029ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1106ms
     ✓ a push that fails without a server answer is returned once, never retried 1084ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1388ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 876ms
     ✓ lands from a clone whose fetch refspec omits dev 1188ms
     ✓ build throwing stops the landing and removes the throwaway checkout 313ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 2469ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 52074ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 618ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 591ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 422ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1307ms
     ✓ a refused dev push is logged, never fails the close 1729ms
     ✓ an unreachable remote is logged, never fails the close 496ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 368ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 1775ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 372ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 312ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 540ms
> [bkit] TRUNCATED HERE — 155 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 346ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 316ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 3403ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (450 tests) 1202ms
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
> [bkit] TRUNCATED HERE — 846 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 390ms
     ✓ counts commits behind origin/dev and the divergence age 416ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 571ms
   ✓ bkit repo info — the per-run session folder (4)
     ✓ prints a fresh, existing sessionDir under the outbox's sessions/ on every call 309ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 129ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 275ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 421ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 232ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 881ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes the cloud guide and keys file at 0600, and its own sweeps leave them there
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > a dry run writes no secrets
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] [dry-run] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] [dry-run] antigravity: .agents/plugins/bkit/plugin.json
[test] [dry-run] antigravity: GEMINI.md
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks.json
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] [dry-run] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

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
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate-raised.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose-raised.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 115ms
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 876ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 81ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 71ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 51ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 26ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 17089ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 446ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 2215ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 430ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 439ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 493ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 665ms
     ✓ an earlier manager answer whose reason alone names a guard file does not fail the next summary 398ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 472ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 4285ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 502ms
     ✓ an edit guard fix gives FAIL when a line of its test went 1075ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1512ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 611ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 1292ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 1160ms
     ✓ the summary takes the guard files from the answer's row and not from the question's words 323ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 392ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1507ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 543ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (6 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (53 tests) 4689ms
   ✓ bkit runtime detect — the table (20)
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 341ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2390ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 865ms
     ✓ validates adapted legacy and fallback context through the same receipt path 336ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1574ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 330ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (6 tests) 1478ms
   ✓ blobText (2)
     ✓ blobText returns null when git output is cut and git still exits 0 1303ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 299ms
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

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > holds the domains list and nothing else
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 33ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 7683ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 435ms
     ✓ commits only a literal filename containing pathspec characters 1528ms
     ✓ all-months bookkeeping requires an explicit caller allowance 359ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1580ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 302ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3475ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 228ms
1-minute load 13.07, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 51ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 190ms
1-minute load 13.07, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2608ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 437ms
     ✓ with a step name returns the commit of the row before that step's latest row 390ms
     ✓ falls back to the run start commit, and null with no run 357ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 444ms
     ✓ skips a build-takeover row written inside the step it measures 333ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 392ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 32ms
1-minute load 13.07, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 847ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 339ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 12ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 17ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1288ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 541ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 32ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1422ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 80ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 24ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 79ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1101ms
   ✓ featureBase and defaultRange (3)
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 483ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 327ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 97ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 9419ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 5234ms
     ✓ every fence parses under zsh -n 4115ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 5ms
[feat/test eca10c1] gate
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 33531ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2246ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2175ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 332ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 331ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 323ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 310ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2442ms
     ✓ does not fall back through a malformed later success receipt 1242ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 727ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 839ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 859ms
     ✓ a gate that has not finished leaves no failed receipt 589ms
     ✓ the restore step leaves another worktree's .failed file alone 508ms
     ✓ a pending attempt whose process is gone is not treated as running 2038ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1896ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1118ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 1221ms
       ✓ runs at normal speed and says so when the lock script is too old 1312ms
       ✓ changes nothing when the variable is '' 1270ms
       ✓ changes nothing when the variable is '0' 1290ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1182ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1296ms
     ✓ requires proof even when the pushed increment changes no files 657ms
     ✓ ignores malformed receipts 776ms
     ✓ does not record a tracked tree 399ms
     ✓ does not record a untracked tree 400ms
     ✓ does not record a mutated tree 494ms
     ✓ does not record a committed tree 498ms
     ✓ records no proof for a failed gate or lighter gate 710ms
     ✓ requires integration proof when integration is declared 686ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1257ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 665ms
     ✓ invalidates proof when the gate definition changes 548ms
     ✓ passes opts.env only to the gate child process without mutating process.env 601ms

 Test Files  211 passed (211)
      Tests  11414 passed | 3 skipped (11417)
   Start at  09:29:36
   Duration  523.99s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798673333057-96531-48e951ace011-k7Lg33/reports/vitest-36261.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798673333057-96531-48e951ace011-k7Lg33/reports/node-36078.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (119.062167ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (120.868417ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (204.624125ms)
✔ changed gate executes selected checks and propagates failures (2869.504ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (623.510875ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (157.223125ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (117.444417ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (431.110458ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (231.484625ms)
✔ format skips a changed symlink instead of failing on it (1094.5355ms)
✔ format still fails a changed regular file prettier would rewrite (1186.507ms)
✔ passes the limit args to the node --test stage (1564.182375ms)
✔ a changed workflow or prompt file runs the text ceiling test (137186.427667ms)
✔ a changed or deleted rules master runs the text ceiling test (66.562583ms)
✔ a deleted tracked prompt file runs the text ceiling test (46.332708ms)
✔ a missing ceiling test file fails the named stage when a text path changed (38.96075ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (47.595792ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (49.049708ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (29.779083ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1120.98125ms)
✔ prose stage passes on a clean changed covered .md file (1078.844125ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (758.347209ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (834.290041ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3553.995ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1808.186334ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1567.913708ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.111ms)
✔ every failing stage writes a JUnit case (2558.331959ms)
✔ the template gate writes a JUnit case for a failing stage without a report (962.553625ms)
✔ both gates stay green with a folder named like a report in the report folder (455.033625ms)
✔ the gate ends with an error when git's list of tracked files is cut (433.313709ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (430.952125ms)
✔ the gate fails its named stage when git grep's list of tests is cut (596.075834ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (238.033334ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1240.627958ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (153.30975ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (719.092292ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (355.946042ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (353.691333ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (301.818583ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (419.024375ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (378.118334ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (373.560041ms)
ℹ tests 43
ℹ suites 0
ℹ pass 43
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 162600.336709

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798673333057-96531-48e951ace011-k7Lg33/reports/bats-w8efcc tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..44
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 395 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 168 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 173 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 178 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 168 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 170 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 135 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 179 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 175 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 180 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 182 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 175 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 206 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 205 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 764 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 515 ms
ok 17 says nothing about the network list # in 179 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 22 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 24 ms
ok 20 stub: the response selector is cleared before running its body # in 23 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 29 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 34 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 25 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 21 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 30 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 19 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 50 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 81 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 468 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 756 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 395 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 409 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 408 ms
ok 34 refresh drops a file deleted in the index from the build # in 316 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 433 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 260 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 327 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 205 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 142 ms
ok 40 an absent doc is built from the starter # in 105 ms
ok 41 a doc with one marker stops the run and is not written # in 113 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 109 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 99 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 102 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/skills/bkit-build/SKILL.md .bkit/cli.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/prompts/bkit-build-plan-convert.md .bkit/core/prompts/bkit-build-plan-gaps-remediate.md .bkit/core/prompts/bkit-build-plan-tests.md .bkit/core/prompts/bkit-build-plan-verify.md .bkit/core/workflows/bkit-build.md .bkit/instructions.md .bkit/prompts.md .bkit/templates/scripts/ci/bkit-gate-changed.mjs .bkit/trackers.md .bkit/workflows.md .claude/agents/bkit-build-plan-convert.md .claude/agents/bkit-build-plan-gaps-remediate-raised.md .claude/agents/bkit-build-plan-gaps-remediate.md .claude/agents/bkit-build-plan-tests.md .claude/agents/bkit-build-plan-verify.md .claude/commands/bkit-build.md .cursor/agents/bkit-build-plan-convert.md .cursor/agents/bkit-build-plan-gaps-remediate-raised.md .cursor/agents/bkit-build-plan-gaps-remediate.md .cursor/agents/bkit-build-plan-tests.md .cursor/agents/bkit-build-plan-verify.md .cursor/commands/bkit-build.md .opencode/agents/bkit-build-plan-convert.md .opencode/agents/bkit-build-plan-gaps-remediate-raised.md .opencode/agents/bkit-build-plan-gaps-remediate.md .opencode/agents/bkit-build-plan-tests.md . … [bkit] line shortened, 368 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/workflows/bkit-build.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/technology.md
✔ 0 errors, 0 warnings and 0 suggestions in 12 files.
passed: true
skipped: null
files: 12

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bkit ci slop

[bkit-ci] base cbde27b05bb235ffe3a353cdac971dfd338262c2 (cbde27b05bb235ffe3a353cdac971dfd338262c2) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: cbde27b05bb235ffe3a353cdac971dfd338262c2
base: cbde27b05bb235ffe3a353cdac971dfd338262c2
added: 3
resolved: 3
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
[bkit] What's new in v6.4.0: [6.4.0] — 2026-12-29
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

13 finding(s) — 0 blocker, 13 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/13 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 2/13 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 3/13 [advisory] opencode-setup ---
Detect: opencode host installed (provider: anthropic). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "anthropic":

  1. Direct provider "anthropic". Create an API key at https://console.anthropic.com/settings/keys, or skip step 2 and connect your account with `opencode auth login`. OpenCode uses a connected account before the key.
  2. Set BKIT_ANTHROPIC_API_KEY in your environment / .bkit/.env:
     BKIT_ANTHROPIC_API_KEY=<your-api-key>
  3. Built-in provider (no npm/baseURL). Models are referenced as anthropic/<id>.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: every provider (openrouter, ollama, opencode-zen, opencode-go, anthropic, openai, google) installs ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 4/13 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 5/13 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 6/13 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 7/13 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).

--- 8/13 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 9/13 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 10/13 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 11/13 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 12/13 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: An agent on this machine that can control a browser where you are signed in can do the dashboard setup. Ask it to follow the `bkit-cloud.md` named below for your host, never to open the `.env.bkit-cloud` beside it, and to stop where the keys go: paste the keys yourself. Both files are gitignored.

Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line under `# Needed` in `.cursor/.env.bkit-cloud` as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The network setting is in `.cursor/bkit-cloud.md`. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the lines under `# Needed` in `.claude/.env.bkit-cloud`. The setup script and the network access to choose are in `.claude/bkit-cloud.md`. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the lines under `# Needed` in `.codex/.env.bkit-cloud`. The install script, the `NODE_USE_ENV_PROXY` variable and the network access to choose are in `.codex/bkit-cloud.md`.

5. **Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the lines under `# Needed` in `.agents/plugins/bkit/.env.bkit-cloud`. The setup script is in `.agents/plugins/bkit/bkit-cloud.md`.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 13/13 [advisory] test-integration-env-not-asserted ---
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

[bkit-check] Wrote .bkit/advisories.md (13 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 586 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-31/
Graph has 10450 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 287 community nodes, 1991 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10450 nodes, 28779 edges, 287 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (28780 links total)
Loading existing graph...
Graph: 10450 nodes, 28779 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-31/
Done - 287 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 9204c5914.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/trackers.md .bkit/core/.bkit/workflows.md .bkit/instructions.md docs/capabilities.md docs/technology.md

0/12 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2077 of 5624 lines (172 KB of 482 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
