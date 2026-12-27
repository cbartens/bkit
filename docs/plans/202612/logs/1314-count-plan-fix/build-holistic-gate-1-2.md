
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts dist/commands/workflow/counters.js dist/commands/workflow/tasks.js

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1314-count-plan-fix build-holistic-gate is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores (pid 93368, since 12:32:52), last run took 0m2s; bkit tests run bkit:gate:changed 1197-task-groups-fail build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 94203, since 12:26:34), last run took 0m1s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts dist/commands/workflow/counters.js dist/commands/workflow/tasks.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix

 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 32353ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3530ms
     ✓ a foreign commit made mid-run never reaches the remote 3467ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3900ms
     ✓ push from a level local dev is a plain push 2222ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4308ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3142ms
     ✓ two records on dev: each push selects its own FID's commits 4210ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1696ms
     ✓ close commit tree excludes foreign files 2874ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3001ms
stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (334 tests) 396897ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 454ms
     ✓ rejects missing explicit and ambiguous existing branch selections 358ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 537ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 618ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 438ms
     ✓ a refused --continue carries git's own reason 526ms
     ✓ --file records nothing for a refused rebase 402ms
     ✓ refuses a code conflict and aborts the rebase on the spot 437ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 437ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 419ms
     ✓ produces byte-identical output to merge=union 958ms
     ✓ restores a trailing newline so the next append starts on its own line 549ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 582ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 816ms
     ✓ refuses a union that leaves a line which is not JSON 542ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 645ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 705ms
     ✓ refuses a lockfile whose regenerate command fails 624ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1210ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1141ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 952ms
     ✓ refuses and aborts when both sides changed the hand-written region 612ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 639ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 775ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 940ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 564ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 704ms
     ✓ refuses and aborts when a side deleted the install record 553ms
     ✓ refuses a conflicted doc the repo's script does not list 588ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 578ms
     ✓ removes a stale sentinel when the rebase succeeds 695ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 933ms
     ✓ resolves a conflict in each of two replayed commits across rounds 767ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 692ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1000ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 818ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 855ms
     ✓ refuses another feature's plan log and names the rule in the reason 547ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 625ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 893ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 722ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 520ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 802ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 580ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 791ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 523ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 769ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 686ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 929ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1045ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 517ms
       ✓ skips (12) with no anchor 495ms
       ✓ skips (12) when the base is unreachable in this clone 553ms
       ✓ skips (12) when nothing landed since the base 471ms
       ✓ runs (0) with the landed path count once dev moved 1030ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 557ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 696ms
         ✓ compares with origin/dev when local dev is behind it 1084ms
         ✓ names the ref it skipped on when local dev and origin/dev match 607ms
         ✓ errors (2) when --against is given as well 529ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1040ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 646ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 809ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 995ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 2063ms
     ✓ runs exactly one git push 962ms
     ✓ --set-upstream records the upstream 780ms
     ✓ refuses with no branch checked out 571ms
     ✓ --mode=dev refuses a feature checkout 691ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1491ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2231ms
     ✓ --require-ci pushes as-is when dev has not moved 878ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1644ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2323ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 613ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 569ms
     ✓ --mode=abort pushes when the branch has no open PR 724ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 550ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 527ms
     ✓ --open-pr carries the MCP answer and skips gh 784ms
     ✓ --mode=abort on dev pushes plainly without probing 674ms
     ✓ rejects an unknown mode 579ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2510ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1356ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1616ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2847ms
     ✓ skip-ci HEAD on the replay is refused 1026ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2796ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3118ms
     ✓ a level local dev is a plain push, recording nothing extra 1457ms
     ✓ a record with no commits pushes nothing 930ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 648ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1281ms
     ✓ a rewritten branch is refused, never forced 996ms
     ✓ refuses dev and main with exit 21 and pushes nothing 677ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1616ms
     ✓ refuses a detached HEAD (exit 5) 683ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1318ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1372ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1347ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1708ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 652ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1377ms
     ✓ an up-to-date branch is a no-op 1018ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1666ms
     ✓ a fetch that fails exits 10 622ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 869ms
     ✓ scan-diff still reports a new skip when its test … 894ms
     ✓ scan-diff reports a skip moved onto a different t… 877ms
     ✓ scan-diff does not cancel a skip moved between am… 838ms
     ✓ scan-diff does not spend an unchanged duplicate t… 943ms
     ✓ scan-diff recognizes a renamed test file 977ms
     ✓ scan-diff recognizes a suite moved into a differe… 885ms
     ✓ scan-diff does not let unrelated additions hide a… 875ms
     ✓ scan-diff attributes deletion to its old test ins… 769ms
     ✓ scan-diff consumes each moved assertion once and … 770ms
     ✓ scan-diff does not match identical assertions fro… 882ms
     ✓ scan-diff does not match the same leaf test name … 962ms
     ✓ scan-diff does not match a same-named test with d… 931ms
     ✓ scan-diff does not match a same-named test with c… 931ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 808ms
     ✓ --paths with no match exits 1 918ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 749ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1136ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1297ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 794ms
     ✓ --marker reads a diff over 1 MiB 897ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1114ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 957ms
     ✓ scan-diff finds an added skip 924ms
     ✓ scan-diff ignores a skip predating the base 935ms
     ✓ scan-diff reports a disabled test with its line 939ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 846ms
     ✓ scan-diff ignores a removed comment in a test file 842ms
     ✓ scan-diff ignores an assertion moved within the file 902ms
     ✓ scan-diff still reports a removed assertion 951ms
     ✓ scan-diff reports an assertion re-added only outside the test file 941ms
     ✓ scan-diff finds an added pytest mark skip 973ms
     ✓ scan-diff finds an added unittest skip 927ms
     ✓ scan-diff finds an added bare skip call 1051ms
     ✓ scan-diff ignores a quoted skip in a documentation file 886ms
     ✓ scan-diff ignores a marker literal in a non-test source file 906ms
     ✓ scan-diff ignores an assertion whose expectation changed 825ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 811ms
     ✓ scan-diff reports a deleted test file 834ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 669ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1384ms
     ✓ a title that already carries the marker is left alone 1114ms
     ✓ with no open PR: pushes the marker commit and edits no title 1254ms
     ✓ a re-run is deduped: no second marker commit 1510ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1790ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 616ms
     ✓ --title-set skips gh entirely 978ms
     ✓ refuses dev and main (exit 21) 497ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2176ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3921ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2421ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4853ms
     ✓ continues only the explicitly recorded target through the public merge command 3155ms
     ✓ fetches the unseen feature head before classifying the base 2058ms
     ✓ fast forwards the feature before either base path is chosen 4319ms
     ✓ merges divergent feature tips without rebasing either side 2714ms
     ✓ continues the feature merge before starting a dev merge 4124ms
     ✓ publishes local code with a CI running head before bookkeeping 4772ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6418ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4362ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3155ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2646ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3906ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2208ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2575ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3652ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2221ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2186ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1518ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1416ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 980ms
     ✓ Path B once dev moved; --head checks a given commit 1421ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1228ms
     ✓ --merge-docs merges dev when docs/ is behind 1483ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1517ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2142ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2063ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2036ms
     ✓ --merge-docs skips an empty bkit:generate script 1513ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1311ms
     ✓ --merge-docs never merges on dev itself 1172ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1668ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1705ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1700ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1815ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1051ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2512ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2401ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2793ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1926ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2222ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2606ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2053ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2414ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1532ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 781ms
     ✓ exits 10 when the fetch fails 716ms
     ✓ refuses --merge-docs with --head, and an unknown --head 746ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1871ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1820ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1707ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1675ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1660ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1730ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1064ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 796ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4913ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1494ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1264ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1611ms
     ✓ a failed install stops ship (16) 1496ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1538ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1303ms
     ✓ exits 10 when the fetch fails 1028ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 750ms
     ✓ preserves unlanded file type changes in the shared landed comparison 816ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1740ms
     ✓ names only the file whose branch version never reached dev 1572ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1684ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1783ms
     ✓ a path under a directory named : that dev never touched is not reported landed 792ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 499ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 753ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3631ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3734ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3423ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3651ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5705ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6797ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1342ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1542ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1622ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3092ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3255ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2010ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8974ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2760ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2692ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2368ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1966ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1091ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3883ms
     ✓ land removes the worktree when only the copied .env is untracked 3317ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2832ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2836ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3924ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2783ms
     ✓ landPr refuses a main-based PR without retrying 774ms
     ✓ landPr refuses when the PR base is unknown 730ms
     ✓ PR not open (closed): stops (17) at once, no retry 1086ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1311ms
     ✓ --attempt names the merge round in a fix commit 1178ms
     ✓ commits a rewritten and a deleted tracked file 1120ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1020ms
     ✓ reports undeclared and runs nothing with no scripts 653ms
     ✓ reports undeclared and runs nothing with an empty script 704ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 861ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 988ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 682ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 974ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 913ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 919ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 953ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1980ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 469ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 502ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests) 409797ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 371ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1155ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 474ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 538ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 485ms
       ✓ workflows start writes a session row with platform unknown when no host is found 466ms
       ✓ a run resumed in another host gets a second session row naming that host 717ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 324ms
     ✓ design / plan / build / debug book in the current worktree 324ms
     ✓ --lock-held checks the lock is ours 329ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 319ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 466ms
   ✓ bkit workflows start — resume facts (12)
     ✓ an OPEN decision of an earlier run never resurfaces 310ms
     ✓ openDecision carries the Source changed header 313ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 351ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 710ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 411ms
     ✓ openDecision gate is null without the header 331ms
     ✓ reads Test attempt from a tests pause 317ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2213ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 432ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 650ms
     ✓ writes no row when status.jsonl does not exist 353ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 345ms
     ✓ aborts a rebase only when one is in progress 766ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 779ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 724ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 767ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 856ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 579ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 772ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 499ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1243ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 457ms
     ✓ --max-exceeded says a handover is due without any sentinel 367ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 325ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 370ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 381ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 355ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 305ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 330ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 316ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1533ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1516ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 770ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 834ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 721ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 881ms
     ✓ skips an error file in the log folder that is a directory 947ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 793ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 923ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 930ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 378ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 379ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 396ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 385ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 316ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 339ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 753ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 360ms
     ✓ a debug run in SOAK mode always needs a handover 548ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1129ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1243ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6794ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 834ms
       ✓ counts subagents of an earlier chat the run's session rows name 752ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1645ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 814ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1636ms
       ✓ records no context block, and still closes, outside a Claude Code session 811ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 679ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 674ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 669ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 795ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1065ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 990ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 884ms
     ✓ records ending held and publish false on the workflow-done row 846ms
     ✓ defaults the close row to ending done 868ms
     ✓ refuses an unknown ending 304ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 944ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 928ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 860ms
     ✓ always writes the telemetry, whatever the runtime 866ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 664ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 781ms
     ✓ an unwritable stats path is logged and never fails the close 777ms
     ✓ appends the completeness row before the workflow-done row 940ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 928ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 1037ms
     ✓ writes one completeness row per close 1509ms
     ✓ leaves out the previous run's rows that share a second with this run's start 909ms
     ✓ still closes when the completeness check throws 1051ms
     ✓ still closes when the completeness row write throws 1050ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1012ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1738ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 941ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 924ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2158ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 1022ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 2240ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1198ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 1271ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 1145ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1032ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1162ms
     ✓ --record-step writes the close step's row before workflow-done 947ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 801ms
     ✓ --number without --outbox is a usage error 856ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1007ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1011ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 979ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1204ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 768ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 536ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 361ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2343ms
     ✓ --flush with nothing to record commits and pushes nothing 1345ms
     ✓ --flush carries the named worktree's logs into the dev commit 2360ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3093ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3426ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3086ms
     ✓ closePr titles the PR by the record it carries 3140ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17437ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4798ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5240ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3556ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3222ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2817ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2923ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3017ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4494ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14325ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3383ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3349ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4955ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3102ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3302ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3482ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3402ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3577ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3461ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3708ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3136ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5132ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5090ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5680ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3993ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3594ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4792ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3366ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3297ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1041ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 775ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1012ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 904ms
       ✓ --ref, no push → route stop, no message 600ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 798ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2706ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3088ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2649ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3047ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2606ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2643ms
     ✓ --push on dev never carries a row whose references name another feature 2584ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2586ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4564ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2342ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1368ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6410ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3392ms
     ✓ preserves unlanded file deletions and ledger additions on close 6476ms
     ✓ preserves dirty work and uncertain branch evidence during close 6046ms
     ✓ preserves a local feature ref changed after its cleanup proof 5652ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3284ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2410ms
     ✓ a close that landed releases the lock 3240ms
     ✓ removes the worktree before it releases the lock 3258ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3825ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15205ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5383ms
       ✓ closePr refuses when the PR base is unknown 2660ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2275ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 349ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 389ms
     ✓ names the branch, not the remote-tracking ref, in each URL 332ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 811ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 395ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 302ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 309ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1346ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 419ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1144ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 487ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 398ms
     ✓ a second run's record does not let this FID's close commit 524ms
     ✓ record is present after workflows close and before the push 1061ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2174ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2090ms
       ✓ a run closed by workflow-failed keeps no parked copy 2059ms
       ✓ a run closed by workflow-done keeps no parked copy 2641ms
       ✓ a FAILED run gets no row 2320ms
       ✓ a DONE run gets no row 2307ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2079ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 318ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 596ms
     ✓ --plan is appended when the file exists and skipped when it does not 368ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 528ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 338ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1064ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 829ms
     ✓ puts each --line after the summary, in flag order 876ms
     ✓ --summary prints the file and keeps a copy in --outbox 805ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 764ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 398ms
     ✓ a resumed start with another session keeps the run's first link 667ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 399ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1409ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 594ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1301ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 605ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1673ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 437ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 310ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 508ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 408ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 484ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 699ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (319 tests) 140376ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 4122ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 557ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 552ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 384ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 383ms
     ✓ re-asks for missing and empty reviewer reports without writing status 361ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3159ms
     ✓ requires nonempty unfenced reviewer sections 462ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 415ms
     ✓ requires local evidence for the Build producer named by its clamp log 1078ms
     ✓ finishes validated CI evidence rounds without local clamp records 367ms
     ✓ finishes a CI round only with its own failed job count 609ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 347ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 432ms
     ✓ a failed commit leaves no row staged in the index 372ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 568ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 401ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 405ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 363ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 386ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 307ms
     ✓ --ref reads the status file as committed on that ref, not from disk 316ms
     ✓ fails when the row's verdict differs from the artifact's 303ms
     ✓ fails when the row does not list the artifact, or carries another attempt 331ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 308ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 379ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 559ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 662ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 608ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 592ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 379ms
       ✓ keeps derived text out of comment bodies and commit descriptions 597ms
     ✓ a true | false header field is true when any agent sets it true 329ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 351ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 481ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 631ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 810ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 717ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 726ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1272ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 712ms
     ✓ --post needs --number; without --post there is no tracker key 464ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 303ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 609ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 380ms
     ✓ --attempt-of checks the row carries the derived counter 319ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 875ms
     ✓ writeStepRow refuses when a recorded path changed 954ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 523ms
     ✓ writeStepRow appends its commit sha to the record 927ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 893ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 487ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1001ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 761ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1231ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 469ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1333ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 975ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 959ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 440ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1143ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 488ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 507ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 688ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 529ms
     ✓ the tests step's finish passes its own group's and taken-over tests 966ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 462ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 551ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 592ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 538ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 493ms
     ✓ the refusal names the recorded baseline to restore 494ms
     ✓ refuses a later code step that changes a BLOCKED change again 566ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 674ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1178ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 617ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 590ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 637ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 574ms
     ✓ the same contradicted finish run again adds no second task or row 710ms
     ✓ exit 11 adds a takeover while the owning task is open 536ms
     ✓ a mixed refusal names both tests and words the problem for each kind 580ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 542ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 454ms
     ✓ preserves the baseline blob in a legacy additive change record 476ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1029ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 681ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 908ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 802ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 430ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 436ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 547ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 674ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 864ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 527ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 806ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 462ms
     ✓ does not count an artifact the run found committed when it started 563ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 596ms
     ✓ commits a bkit.workflows change that only rewords comments 572ms
     ✓ commits a package.json change outside bkit.workflows 624ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 895ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 361ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 341ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 339ms
     ✓ counts numbered items under ## CRITICAL 326ms
     ✓ counts plus items under ## CRITICAL 340ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 405ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1228ms
     ✓ the gaps-remediate and holistic steps build the output too 2279ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 620ms
     ✓ an empty bkit:generate script counts as undeclared 618ms
     ✓ a step that is not a code step never runs bkit:generate 582ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1147ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1153ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1196ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1013ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1247ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1132ms
     ✓ --commit=none does not run bkit:generate 377ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 968ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1440ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1134ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1093ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1522ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2530ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1078ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1161ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 801ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1229ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1065ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 943ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 905ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1485ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 763ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1571ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 569ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 407ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 827ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 517ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1427ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1024ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1382ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1020ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 718ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1052ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 662ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 332ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 630ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 482ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 313ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 360ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 518655ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1919ms
     ✓ install --claude does not write Serena or graphify examples 2934ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 2155ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 2087ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1886ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1865ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 5339ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 5150ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 5129ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 10082ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 11148ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 15179ms
     ✓ malformed .mcp.json fails install instead of being overwritten 2842ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 14495ms
     ✓ an adopted copy of every template survives upgrade and check 21513ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 21121ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 13695ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 3585ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 13357ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 6952ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 6911ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 7985ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 16496ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 14097ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 15586ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 20849ms
     ✓ branded script migration is idempotent and dry-run writes nothing 14829ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 9817ms
     ✓ a dry-run hook and CI token migration writes nothing 5079ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 10505ms
     ✓ a second check-name migration writes nothing 8054ms
     ✓ a dry-run check-name migration writes and moves nothing 4092ms
     ✓ a second Vale migration and a dry run write nothing 9079ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4484ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 5734ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 6319ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 4005ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 4505ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 3739ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2751ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2669ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2621ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2673ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3265ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 5000ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3843ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2159ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 517ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 503ms
     ✓ passes -w when the consumer is a pnpm workspace root 540ms
     ✓ starts the package runner for the install and the re-exec 805ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 531ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3941ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4616ms
     ✓ migrates legacy ownership without changing project text or core ownership 5872ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4068ms
     ✓ previews project document migration without mutating the checkout 2683ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 6255ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 5840ms
     ✓ upgrade names the missing root lint-staged config with the copy command 5084ms
     ✓ install names the missing root lint-staged config under its own log prefix 3829ms
     ✓ check names the missing root lint-staged config under its own log prefix 3436ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2591ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 3605ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 4478ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 3394ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 3397ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 8205ms
     ✓ upgrade names each retired entry it removed 3092ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2823ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 5344ms
     ✓ upgrade over a contained settings file changes only the retired line 2885ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2285ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 3973ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 3545ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 5327ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 1339ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3658ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 7518ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 3187ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 3578ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 3242ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2956ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 9776ms
     ✓ area migration runs with no tracker and with adoption declined 8172ms
     ✓ customised local guides forms and project rules survive upgrade 4529ms
     ✓ resolved migration repeats with identical repository bytes 7557ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 566751ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1856ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 306124ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1518ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1128ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1022ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1463ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1538ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2684ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1196ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 876ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 632ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 904ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 917ms
     ✓ design installs dependencies like build and debug 1036ms
     ✓ plan installs dependencies like build and debug 962ms
     ✓ design stops on a failed install (5) 1089ms
     ✓ plan stops on a failed install (5) 993ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 975ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1198ms
     ✓ fails without minting when origin cannot be reached 358ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 957ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1098ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2752ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5074ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4521ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2872ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2908ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2873ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4017ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2834ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1891ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2100ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1873ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2038ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3000ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2725ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2475ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2733ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2586ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2879ms
     ✓ build: a leftover in a path with a space is set aside 3059ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2433ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2341ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2836ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3032ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2685ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2925ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2961ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2107ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2164ms
     ✓ build: restoring a file over a fully saved directory succeeds 1987ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1932ms
     ✓ build: saves an ignored submodule commit alone 3910ms
     ✓ build: saves an ignored submodule commit beside a source edit 3586ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4686ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3806ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3635ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1795ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2058ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2517ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2229ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3035ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2878ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2868ms
     ✓ build: honors a stable excludes file with different case in the config 2537ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2047ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 3084ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3259ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3330ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2876ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2432ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 4026ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2207ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2443ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1969ms
     ✓ build: a submodule with a changed commit survives resume 4201ms
     ✓ build: a submodule with an inner edit survives resume 3509ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2667ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2994ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2787ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2566ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3002ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 608ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2678ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2610ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2444ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3258ms
     ✓ commits leftovers when a copy entry points outside the checkout 2704ms
     ✓ never commits the entries setup copies in from the main checkout 2630ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2622ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1414ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1339ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1460ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1379ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1410ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1392ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1668ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2007ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2578ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 876ms
     ✓ leaves a clean worktree's history alone 2316ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2393ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2986ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2838ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2997ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3219ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2791ms
     ✓ does not mark a resumed worktree it did not create 1258ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1105ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 981ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 589ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 372ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 406ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 666ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1241ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1880ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1135ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 175307ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1707ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3400ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3269ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3879ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 7317ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3352ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1648ms
     ✓ uses tested on a local formal row with no source discriminator 4531ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 8815ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 6719ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9148ms
     ✓ diagnostic comparison runs each unchanged failed file once 2880ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2105ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1084ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1870ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1932ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3549ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1911ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 7385ms
     ✓ does not attribute a later report generation to the original suite 3518ms
     ✓ compares distinct classes in one file with one runner invocation 3056ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 6506ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1806ms
     ✓ keeps gate generations separate across resume and reused log retries 4328ms
     ✓ recognizes passing reports and custom logs by captured provenance 2775ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 6598ms
     ✓ rejects source edits and unsafe generated output claims 11094ms
     ✓ invalidates passing observations when source or capture changes during comparison 6225ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3818ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1124ms
     ✓ a failing file absent at the base commit is the branch's 676ms
     ✓ an undeclared bkit:test:file reads unknown 506ms
     ✓ a failed base install reads unknown and removes the worktree 601ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 890ms
     ✓ copies the worktreeCopy entries into the base checkout 765ms
     ✓ a base file run that writes no report reads unknown 760ms
     ✓ a passing CI run at the exact base sha settles none without a local run 443ms
     ✓ a CI run that cannot settle the base falls back to the local run 4719ms
     ✓ a pull_request-event CI run at the base sha does not settle none 835ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 909ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 874ms
     ✓ the base test run does not inherit the hooks-off git config 809ms
     ✓ adopt follows the run's runtimeWorktrees 1637ms
     ✓ worktreeInstall off reads unknown 385ms
     ✓ preserves pinned plain base numbers and nested-report case order 3874ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 3434ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 9495ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 5536ms
     ✓ refuses to overwrite a symlink target at --out 3991ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2130ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3894ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 112042ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 344ms
     ✓ design and plan in place on main are refused 311ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1586ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 408ms
     ✓ the adopted linked worktree holds the log directory 427ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 533ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2061ms
     ✓ says so when the adopted worktree has no hooks directory 1009ms
     ✓ does not report a ~ hooks directory that exists 754ms
     ✓ names no package install for a missing hooks directory outside the checkout 797ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 811ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1126ms
     ✓ may debug in place on dev 446ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 980ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1055ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 938ms
     ✓ a new run of the same FID rewrites startSha 1547ms
     ✓ a resume of the same FID reuses the record 1472ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1597ms
       ✓ drops a commit id that is not on the branch 1798ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1954ms
       ✓ writes an empty commit list when the run has no run-commits row 1682ms
       ✓ ignores a row from before the open run started 1925ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2323ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2180ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2145ms
       ✓ ignores the row on origin/dev when the run there is closed 2389ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2147ms
         ✓ wins over the row on origin/dev, which is then not needed 2304ms
         ✓ wins over the row in the checkout's own log while the run is open 1855ms
         ✓ still drops a commit id that is not on the branch 1993ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2049ms
         ✓ is ignored when it was parked for another workflow 2098ms
         ✓ is removed once the record is rebuilt 2045ms
         ✓ is removed when the live record already stands for the open run 1912ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1066ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1096ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1153ms
     ✓ a stale record without a lock is replaced 1306ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 985ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3292ms
     ✓ names inherited commits and ship recovery in the refusal 724ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1153ms
     ✓ ship names a missing feat branch 369ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 903ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 310ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 442ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 457ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 463ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 498ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 353ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 351ms
     ✓ tells a caller inside the removed worktree where to cd 400ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 941ms
       ✓ preserves staged-only mode during landed cleanup 1003ms
       ✓ preserves staged-only type during landed cleanup 995ms
       ✓ preserves staged-only deletion during landed cleanup 940ms
       ✓ removes landed staged content when both index and working contents are on dev 1060ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1198ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2079ms
         ✓ still refuses appended friction rows as uncommitted 1251ms
         ✓ still refuses friction rows alone as uncommitted 996ms
         ✓ still refuses another dirty path as uncommitted 1365ms
         ✓ still refuses an edited committed row as uncommitted 1437ms
         ✓ still refuses a removed committed row as uncommitted 1340ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1354ms
       ✓ deletes the proved local and remote branch at their landed tips 1303ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1289ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1899ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1910ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1335ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1272ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 547ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 545ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 397ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 887ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1904ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 539ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 683ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 932ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1411ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 519ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1919ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 756ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 300ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 444ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1068ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 339ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 334ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 326ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 98034ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20698ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3096ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 3561ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 2185ms
     ✓ node — with no report path the test file is left as it was 20783ms
     ✓ bats — with no report path the test file is left as it was 3071ms
     ✓ node — with no report path the test file is left as it was 3683ms
     ✓ vitest — with no report path the test file is left as it was 2238ms
     ✓ a run naming files of two kinds is refused as a usage error 862ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1215ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1452ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 811ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 856ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1083ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1243ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31191ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 95272ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 5432ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 3907ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 4266ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1933ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 2038ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 1943ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 2596ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 1304ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1049ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1109ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 2387ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 2301ms
     ✓ the code step's refusal identifies the recorded red to restore 2134ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 4016ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 12866ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 17353ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 7770ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 20862ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 42835ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 506ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 433ms
     ✓ brand-new untracked ledger is staged and committed 392ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 399ms
     ✓ path containing a space is staged and committed 399ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 387ms
     ✓ staging failure: exit 4 and no commit is created, no false success 310ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 432ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 548ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 319ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 314ms
     ✓ --mode=stage stages the sweep but creates no commit 337ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1034ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 513ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 445ms
     ✓ --root defaults to the working directory 301ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 453ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 446ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 407ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 584ms
     ✓ commits a deleted literal file and a filename beginning with two dots 681ms
     ✓ commits a new dangling symlink as one file 474ms
     ✓ refuses removed directories and staged directory replacements without changing the index 395ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 583ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 417ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 496ms
     ✓ --path records its commit on the run's record, like every other commit mode 889ms
     ✓ a recorded ledger commits only the rows the run appended 944ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1213ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 966ms
     ✓ commitBookkeeping refuses when a recorded path changed 635ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 727ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 750ms
     ✓ under --mode=commit counts the squashed paths as something to commit 684ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 413ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 412ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 313ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 323ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 450ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 537ms
     ✓ a source file in the range: exit 7, path listed 422ms
     ✓ another FID's plan file in the range: exit 7 307ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3769ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 501ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 386ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 397ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 465ms
     ✓ real ledger append refuses supplied attribution without changing bytes 445ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 820ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 66597ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1505ms
   ✓ preserves the requested event for selected-workflow verification 696ms
   ✓ requires selected other-workflow success at the exact pushed head 2300ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1214ms
     ✓ saves the failed job count without the capstone job 304ms
     ✓ a CI selection keeps the failed job names, capstone left out 573ms
     ✓ saves no failed job count when no job failed 323ms
     ✓ filters branch and PR discovery by configured workflow and exact head 641ms
     ✓ freezes explicit workflow run attempt and all failed job pages 318ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1597ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1543ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1573ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1446ms
     ✓ checks the named repository base and fails closed on missing evidence 648ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 371ms
     ✓ rejects MCP green runs from another workflow at the same head 394ms
     ✓ rejects MCP capstone jobs belonging to another run 585ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 675ms
     ✓ --fetch refreshes origin/<branch> before gating 659ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 570ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1116ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 540ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 773ms
     ✓ a failed re-trigger push names the cause in the log 539ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1197ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1919ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 883ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 553ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 651ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 682ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 472ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 958ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1013ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 528ms
     ✓ CLI: verdict JSON, body scan, exit codes 532ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 340ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1348ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 865ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 863ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 778ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 562ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 409ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1280ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 360ms
       ✓ without --repo no call gains a --repo flag 358ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1619ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 307ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 444ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 417ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 614ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 421ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 403ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2133ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 426ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 393ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 324ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 389ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 423ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 405ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 389ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 404ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 429ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 184838ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 1377ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 2473ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 2491ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 3771ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1263ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1514ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1455ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1526ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1381ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1812ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 2153ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 2182ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 2454ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 2010ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 2053ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 2205ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 1378ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 1410ms
     ✓ explicit `bkit help` prints the same usage and exits 0 1371ms
     ✓ `bkit check --claude` (stray module flag) errors 549ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 661ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1521ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1411ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 932ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 2371ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 3534ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 4192ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 4278ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 4271ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 6012ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 4836ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 7204ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 4071ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 7460ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 9015ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 3281ms
     ✓ a --codex install tells the reader how to act on the private-key status 3540ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 3813ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 8761ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 7355ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 7778ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 7593ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 4868ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 5331ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 7618ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 5723ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 3227ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2327ms
     ✓ registers an adopted starter without duplicating project rows 3755ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 3776ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 1837ms
     ✓ built package upgrade preserves customised maps and form copies 2067ms
     ✓ built package reinstall preserves host tracker and guide choices 2202ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 90662ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1147ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 892ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4522ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1712ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 330ms
     ✓ expires a persisted helper when the Darwin boot session changes 368ms
     ✓ expires conservatively for unreadable Darwin identity null 331ms
     ✓ expires conservatively for unreadable Darwin identity "" 357ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 360ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1378ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 342ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 312ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 306ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 548ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 321ms
     ✓ PASS is 0 failures with or without reports 582ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 350ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 586ms
     ✓ a log under the outbox is named main-checkout relative in the record 569ms
     ✓ a log small enough is copied whole: not clamped, raw null 387ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 384ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1200ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 443ms
     ✓ numbers runs within the workflow's active run and per step 1234ms
     ✓ tests run --file records the tested snapshot on its test-run row 586ms
     ✓ a FAIL test-run row records each failing case as file and name 490ms
     ✓ a PASS test-run row records no failed tests 1156ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 525ms
     ✓ preserves the formal result when local evidence capture is unavailable 1526ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 721ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1706ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 656ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 453ms
     ✓ the nothing-to-run row records the tested snapshot 446ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 473ms
     ✓ an empty selection whose raw log cannot be written records no PASS 439ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1302ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1193ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1724ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1095ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 774ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 683ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 767ms
     ✓ a deleted file that no file mentions passes and the log says so 566ms
     ✓ a failed importer search runs the whole check 746ms
     ✓ --changed-since=feature-base starts at the feature's start commit 914ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 688ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1093ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 571ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 537ms
     ✓ a failing required push gate leaves the failed marker 520ms
     ✓ uncommitted code blocks the receipt until it is committed 986ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 600ms
     ✓ only the required push gate records a receipt 771ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 893ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 420ms
     ✓ a planned test that passes is a vacuous gap, exit 1 304ms
     ✓ a file that fails to load is a red of kind red-not-loaded 475ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 325ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 446ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 617ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 307ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 317ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 900ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 470ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 716ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 541ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1022ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 421ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 484ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 629ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 425ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 581ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 309ms
       ✓ a resumed tests red skips a taken-over entry 464ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 521ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 825ms
     ✓ green: a passed-accepted test is already landed, not a gap 406ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 415ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 453ms
     ✓ green: --group audits only that group's tasks 433ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 544ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 660ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 668ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 763ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 711ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 443ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 711ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 409ms
     ✓ green: lists each gap kind, with the runner output 417ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 838ms
       ✓ green keeps an excepted existing test that fails as not-green 376ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 352ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 466ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 410ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1154ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 331ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 302ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 359ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 937ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 342ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 306ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 310ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 373ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 594ms
[feat/test d9e7b25] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 28756ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 2330ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2198ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1805ms
     ✓ does not fall back through a malformed later success receipt 1122ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 827ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 889ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 907ms
     ✓ a gate that has not finished leaves no failed receipt 546ms
     ✓ the restore step leaves another worktree's .failed file alone 555ms
     ✓ a pending attempt whose process is gone is not treated as running 2227ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2316ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1331ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1182ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1319ms
     ✓ requires proof even when the pushed increment changes no files 673ms
     ✓ ignores malformed receipts 699ms
     ✓ does not record a tracked tree 350ms
     ✓ does not record a untracked tree 331ms
     ✓ does not record a mutated tree 402ms
     ✓ does not record a committed tree 406ms
     ✓ records no proof for a failed gate or lighter gate 701ms
     ✓ requires integration proof when integration is declared 816ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1505ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 684ms
     ✓ invalidates proof when the gate definition changes 629ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 356ms
     ✓ passes opts.env only to the gate child process without mutating process.env 701ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 21683ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7586ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3628ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2222ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 863ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 931ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 779ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1979ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 864ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 858ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1961ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 46774ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1390ms
     ✓ runs code.ts through its declared gate in the built checkout 1494ms
     ✓ runs code.ts through its declared gate in the built checkout 1335ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1260ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1404ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1106ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1089ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1012ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 552ms
     ✓ runs the full gate for replayed debug code 777ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1123ms
     ✓ installs local dependencies against the built target tree 1356ms
     ✓ runs the configured frozen install even without root dependencies 814ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 952ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1076ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1276ms
     ✓ never pushes local dev commits missing from origin/dev 1065ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2000ms
     ✓ dev moved before every push: exhausted, nothing landed 3038ms
     ✓ any other refusal is returned, not retried 1016ms
     ✓ pushToDev replays a commit range onto origin/dev 1138ms
     ✓ a replay retries on the new dev when dev moved 1910ms
     ✓ pushToDev log line names what it lands 952ms
     ✓ runs no git hooks in the throwaway checkout, and says so 895ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 956ms
     ✓ a push that fails without a server answer is returned once, never retried 755ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1159ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 813ms
     ✓ lands from a clone whose fetch refspec omits dev 872ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 975ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 2663ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 2137ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 2350ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 1122ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 2347ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 40973ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 537ms
     ✓ names each net-new and worsened finding in the log and the JSON 341ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 317ms
     ✓ treats a net score at or below 0.001 as float noise 313ms
     ✓ passes when the change only resolves findings 312ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 322ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 344ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 342ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 359ms
     ✓ exits 4 on a dropped net field instead of silently passing 345ms
     ✓ exits 4 on no summary instead of silently passing 444ms
     ✓ exits 4 on output that is not JSON instead of silently passing 445ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 601ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5904ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4390ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 978ms
     ✓ a genuinely new finding fails the gate 764ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 707ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 699ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 689ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1020ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 441ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 433ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 305ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 477ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 310ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 305ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 341ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 335ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 322ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 324ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 366ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 322ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 503ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 405ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 369ms
     ✓ --target=main refuses a change to an audit template's project section only 456ms
     ✓ --target=main accepts a plans-only range 316ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 466ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 400ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 339ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 384ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 385ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 300ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 335ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 316ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 372ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 316ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 390ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 317ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 313ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 546ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 549ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 18492ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 564ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 673ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 446ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 358ms
     ✓ completes missing subagent attribution before a real append 364ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 427ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2486ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 442ms
     ✓ resolves a pending ledger intent after its invocation is stale 473ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 316ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6433ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1063ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1328ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 950ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (117 tests) 11880ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 3128ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2896ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 490ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 350ms
   ✓ bkit counters progress (18)
     ✓ judges codeChanged on source only, from the rounds' parent commits 392ms
     ✓ judges codeChanged between the compared same-scope rounds 410ms
     ✓ trendLine for a fall without a code change says no source code changed 320ms
   ✓ bkit counters progress without strategy fields (3)
     ✓ loopProgress reports stuck when the latest round makes no source change after an earlier closing round 310ms
   ✓ bkit counters escalate and escalate grant (17)
     ✓ counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant 332ms
     ✓ counters escalate keeps --file relative without leaking checkout root across linked worktrees 408ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 25930ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 312ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 356ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 394ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 608ms
     ✓ counts files committed since --base 429ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 555ms
     ✓ runs nothing and exits 0 when no file changed 351ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 350ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 524ms
     ✓ runs the --fallback gate even when no file changed, as it did before 607ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 351ms
     ✓ exits 4 when the gate could not run 670ms
     ✓ changed-since exits 81 with the holder read from the status file 558ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 566ms
     ✓ exits 1 when the gate exits 75 and writes no status file 532ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 493ms
     ✓ tests changed prints the waiting-for-room note while it waits 483ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1529ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 3473ms
     ✓ lists a file the subagent committed after the last step-done commit 1038ms
     ✓ lists the same file when it is left uncommitted 822ms
     ✓ leaves out a file only the previous step's own commit touched 986ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 1075ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1582ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1092ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1639ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1406ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 22168ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 434ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 429ms
     ✓ github with origin O/r: "see o/r#9 and fix #677" reads as "9" 353ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1256ms
   ✓ bkit fids resolve (12)
     ✓ 2. the current feat/ branch, when it embeds the issue 388ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 338ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 362ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 387ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 383ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 353ms
     ✓ no link: the feature's own design doc or highest unpromoted draft 318ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 343ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 44921ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 343ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 397ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 389ms
     ✓ recommends Decide when the last round changed no source 350ms
     ✓ recommends Try again when the last round made progress 407ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 426ms
     ✓ Try again is offered for every base verdict 609ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 523ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 340ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3340ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1678ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2665ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2506ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 3160ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1835ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 1111ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 3386ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 1033ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 538ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 388ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 453ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 686ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 435ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 937ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 382ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 354ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 329ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 331ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 359ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 419ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 23446ms
   ✓ bkit prs open (42)
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 521ms
     ✓ refuses a PR from dev, main, or the base itself 479ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 391ms
     ✓ retries a failed create once, and exits 5 when it fails twice 398ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1786ms
     ✓ refuses merged entry when current feature evidence cannot be read 588ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 830ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 534ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 433ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 408ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 348ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 314ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 355ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 15363ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 2488ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 465ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 428ms
     ✓ currency emits no hunk outside the matched set 404ms
     ✓ currency exits 0 with no hunks when no task matches 354ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 641ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 435ms
     ✓ a conflicting takeover allocation preserves the plan and status 340ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 342ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 354ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 414ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 1896ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 1702ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 451ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 25222ms
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 317ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 419ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2281ms
   ✓ routine publication policy (10)
     ✓ postCommentOnce posts a flip-back A -> B -> A comment with a fresh section id and engine-action row 304ms
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 302ms
     ✓ rolls over after intervening comments external edits and deletion 319ms
   ✓ bounded nonfatal publication (10)
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 339ms
     ✓ reserves new comment opportunity within total delivery budget 706ms
   ✓ trackerTarget (3)
     ✓ an explicit --issue wins (# stripped); an issue-less FID gives no issue 383ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 371ms
     ✓ seals unavailable or unstable representation evidence 467ms
     ✓ selects newest created comment across complete pages 301ms
   ✓ github client (8)
     ✓ github fetch marks a closed issue terminal and an open one not 520ms
   ✓ postCommentOnce (13)
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 822ms
     ✓ keeps original body identity separate from time and changed output 343ms
     ✓ reuses matching invocation state without adopting foreign ownership 380ms
     ✓ invalidates missing corrupt and unsupported progress cache 993ms
     ✓ contains cache read and write failures as standalone degradation 394ms
     ✓ uses legacy receipts and contains receipt failures 394ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 525ms
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 498ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 373ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 351ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 21106ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 1321ms
     ✓ keeps each context's own section banner and drops every other context's 3235ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 389ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 339ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 596ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 534ms
     ✓ --base narrows the range to the commits after a group's start sha 445ms
     ✓ diff from a group start covers only the group's commits 563ms
     ✓ an empty range writes a one-line note and zero numbers 472ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 681ms
     ✓ --reset-log empties the step's clamp log before the record lands 1104ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 479ms
     ✓ whole: nothing omitted and no copy kept 515ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 409ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 499ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 351ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 478ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 848ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 771ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 402ms
     ✓ context diff without --base leaves out an unpushed local dev commit 473ms
   ✓ bkit context brief (25)
     ✓ the tests brief lists a taken-over test under its own section 324ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 15620ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 799ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 497ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 507ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 328ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1498ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 474ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 11255ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 449ms
     ✓ progress resumes from saved run 472ms
     ✓ progress loop attempts and grants 1299ms
     ✓ workflow progress command wiring progress specialized completion producers 5368ms
     ✓ workflow progress command wiring progress gate only completions 786ms
     ✓ progress excludes noncompletions 1520ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 10513ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 632ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 513ms
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 361ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 806ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 341ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 312ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 1451ms
     ✓ review check enforces active worktree containment and rejects drive-letter evidence-file paths 391ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 464ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 692ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 342ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 318ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 334ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 335ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 400ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 10375ms
   ✓ bkit challenge merge (55)
     ✓ a second finding at the line of an open earlier task gets its own task 331ms
     ✓ keeps each goal for different MEDIUM titles at one line 342ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 643ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1179ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 420ms
     ✓ challenge gate without --base sizes only the branch's own lines 556ms
   ✓ bkit challenge merge — shared findings integration (17)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 445ms
     ✓ challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check 322ms
     ✓ challenge merge settles a stale same-round rejected check when superseded by a fresh HEAD check 351ms
 ✓ .bkit/core/engine/commands/lib.test.ts (85 tests) 9740ms
   ✓ repo facts on a real repository (6)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 426ms
     ✓ a host-made linked worktree holds the run 541ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 441ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1357ms
     ✓ runGit names ENOBUFS when output passes the limit 1754ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 2106ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 476ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 640ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 10686ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 671ms
     ✓ commits only a literal filename containing pathspec characters 2263ms
     ✓ all-months bookkeeping requires an explicit caller allowance 590ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1991ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 393ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4774ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 41820ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 2747ms
     ✓ requires a provider only for installed OpenCode agents: true 2405ms
     ✓ exits 0 on a minimal consumer (no crash) 2112ms
     ✓ prints [bkit-doctor] log prefix 2705ms
     ✓ prints Payload roots line (WS5-T1) 2824ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 2876ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 3097ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 2640ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 2244ms
     ✓ writes zero files (purely read-only — write-set assertion) 1953ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 1995ms
     ✓ reports opencode as absent when .opencode/ does not exist 2041ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ no mcp-env advisories when .bkit/.env has all keys populated and no .envrc 350ms
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 2346ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 1962ms
     ✓ keeps singular provider: format when only one provider installed 1781ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 2438ms
     ✓ marks the active provider with (active) label in doctor output 2232ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (142 tests) 12197ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 372ms
     ✓ counts deleted lines into changed 412ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 715ms
     ✓ is null when first is not an ancestor of last, or either is missing 405ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 4764ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1621ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 1775ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 9905ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1666ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 328ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ finds status.jsonl from --fid and --month 301ms
   ✓ bkit status invocation (10)
     ✓ writes no absolute checkout path into the run's committed invocation event 300ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 372ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1458ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 334ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 86478ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1729ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 9587ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 9543ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 2138ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 15455ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 2134ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 17207ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 8567ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 3978ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 2557ms
     ✓ a resumed build run moves nothing 4390ms
     ✓ a third run moves run 2's files into build-run-2 2462ms
     ✓ a name clash in build-run-n fails the start and moves nothing 2463ms
     ✓ context brief --next returns group 1 after the move 4128ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 10409ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 391ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 407ms
     ✓ flags a .cursor/commands/ mirror edit 369ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 341ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 331ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 348ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 348ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 681ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 2554ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 2400ms
     ✓ without --phase grades, writes no rows and says so 2237ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 13379ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1917ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1775ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 2052ms
     ✓ never touches the main checkout and never pushes its local dev commits 2055ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 579ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1793ms
     ✓ a refused dev push is logged, never fails the close 1900ms
     ✓ an unreachable remote is logged, never fails the close 719ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 5028ms
   ✓ bkit disk prune — notes (5)
     ✓ bkit tips prints the notes first, as a list with what to ask 306ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3519ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 329ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1388ms
     ✓ validates adapted legacy and fallback context through the same receipt path 429ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 3463ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 446ms
   ✓ CLI sweep summary (2)
     ✓ checks each run of one workflow in a file on its own 330ms
   ✓ check — hole classes (28)
     ✓ charges calls below a step's finish line to that step 405ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 2046ms
   ✓ plan review summary and unreviewed listing (12)
     ✓ pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 369ms
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 501ms
     ✓ bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths 353ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (57 tests) 2911ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 6314ms
   ✓ publication ownership lock (4)
     ✓ reclaims only a proven dead matching process identity 786ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ with no status log, a lock of any age is reclaimed as orphaned 396ms
   ✓ bkit locks release (7)
     ✓ locks release removes the FID shared-checkout record 342ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 511ms
     ✓ liveReason reads status.jsonl from a registered linked worktree outside .worktrees 307ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 2569ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 366ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 391ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 921ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 3174ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 309ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 784ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 699ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 336ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2334ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 328ms
     ✓ bkit guard retries › appends one friction row per rule with the count of new retries 350ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 454ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 326ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 374ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (418 tests) 1902ms
(node:82666) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 1184ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1381ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 385ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 657ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 2269ms
   ✓ SETUP_TIPS — detection (85)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 328ms
     ✓ compaction-window stays silenceable via bkit.advisories.ignore 331ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1954ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1623ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 946ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ an out-of-goal row passes the ledger check and triage keeps it Exempt 317ms
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 626ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (131 tests) 1248ms
   ✓ buildSummary (38)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 710ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 522ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 832ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 398ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 537ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-iQ5YmU/nonexistent.md — skipping .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 790ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 314ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 239ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 570ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 491ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 144ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 176ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 171ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 143ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 27ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 200ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 146ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 41ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 38ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 41ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  76 passed (76)
   Affected  76 of 277 test files (related to 7 files)
      Tests  5940 passed (5940)
   Start at  12:42:19
   Duration  904.65s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798339297053-45213-d7058cf32f71-lp04lO/reports/vitest-19862.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix

 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 16666ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 2347ms
   ✓ containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout 337ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 468ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 400ms
     ✓ currency emits no hunk outside the matched set 615ms
     ✓ currency exits 0 with no hunks when no task matches 362ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 646ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 600ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 356ms
     ✓ a conflicting takeover allocation preserves the plan and status 315ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 374ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 451ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 1948ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 1810ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 480ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 301ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 182ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (117 tests) 19134ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 5959ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 6081ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 856ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 635ms
   ✓ bkit counters progress (18)
     ✓ judges codeChanged on source only, from the rounds' parent commits 429ms
     ✓ judges codeChanged between the compared same-scope rounds 377ms
     ✓ trendLine for a fall without a code change says no source code changed 311ms
   ✓ bkit counters progress without strategy fields (3)
     ✓ loopProgress reports stuck when the latest round makes no source change after an earlier closing round 324ms
   ✓ bkit counters escalate and escalate grant (17)
     ✓ counters escalate keeps --file relative without leaking checkout root across linked worktrees 502ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (226 tests) 59357ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 355ms
     ✓ decisions skip exits 1 when an item is not Accept 444ms
     ✓ decisions skip exits 1 when the loop question is not Decide 431ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 627ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 319ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 347ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 420ms
     ✓ pending --defer keeps the answer and marks it needs-decision 429ms
     ✓ --defer letters the options in the deferral row 383ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 453ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 625ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 612ms
     ✓ recommends Decide when the last round changed no source 547ms
     ✓ recommends Try again when the last round made progress 646ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 521ms
     ✓ Try again is offered for every base verdict 889ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 393ms
     ✓ headless apply and record carry the step 309ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 386ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 986ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 621ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 5749ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 3271ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3660ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2463ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2716ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1697ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 871ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2835ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 802ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 454ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (7)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 309ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 465ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 349ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 759ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 305ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 401ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (319 tests) 136443ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 5344ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 852ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 991ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 374ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 362ms
     ✓ accepts section suffixes and ignores commented completion sections 394ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 307ms
     ✓ repairs two unfinished siblings individually before recording the review 475ms
     ✓ re-asks for missing and empty reviewer reports without writing status 500ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4124ms
     ✓ requires nonempty unfenced reviewer sections 595ms
     ✓ repairs one review in place and completes the original attempt once 320ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 314ms
     ✓ requires the recorded local test artifact when capture is derived 536ms
     ✓ requires local evidence for the Build producer named by its clamp log 1382ms
     ✓ finishes an empty changed test scope with no named artifact 336ms
     ✓ finishes validated CI evidence rounds without local clamp records 596ms
     ✓ finishes a CI round only with its own failed job count 717ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 407ms
     ✓ done --group writes group on the row 332ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 589ms
     ✓ carries extra fields, parsed as JSON when they are JSON 331ms
     ✓ reports a failed commit with exit 8 without writing the row 584ms
     ✓ a failed commit leaves no row staged in the index 359ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 505ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 516ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 640ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 342ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 615ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 354ms
     ✓ --ref reads the status file as committed on that ref, not from disk 334ms
     ✓ --ref exits 3 when the ref does not carry the status file 399ms
     ✓ fails on a placeholder left in the artifact 376ms
     ✓ fails when the row's verdict differs from the artifact's 338ms
     ✓ fails when the row does not list the artifact, or carries another attempt 376ms
     ✓ fails on a missing artifact 354ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 358ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 517ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 315ms
     ✓ records each challenge finding's goal in the step row's snapshot 359ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 551ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 789ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 627ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 620ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 452ms
       ✓ keeps derived text out of comment bodies and commit descriptions 567ms
       ✓ requires copied evidence without reading it as authored content 307ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 315ms
     ✓ a true | false header field is true when any agent sets it true 421ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 376ms
     ✓ finishes debug-failure-remediate without a Strategy header 304ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 462ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 575ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 667ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 817ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 798ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 878ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1344ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 704ms
     ✓ --post needs --number; without --post there is no tracker key 495ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 472ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 423ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 310ms
     ✓ --attempt-of checks the row carries the derived counter 348ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 638ms
     ✓ writeStepRow refuses when a recorded path changed 813ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 415ms
     ✓ writeStepRow appends its commit sha to the record 674ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 849ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 470ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 916ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 596ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 897ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 436ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1050ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 837ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 733ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 306ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 866ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 343ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 354ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 487ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 490ms
     ✓ the tests step's finish passes its own group's and taken-over tests 723ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 356ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 364ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 379ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 373ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 369ms
     ✓ the refusal names the recorded baseline to restore 341ms
     ✓ refuses a later code step that changes a BLOCKED change again 533ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 526ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1061ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 451ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 418ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 553ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 495ms
     ✓ the same contradicted finish run again adds no second task or row 546ms
     ✓ exit 11 adds a takeover while the owning task is open 493ms
     ✓ a mixed refusal names both tests and words the problem for each kind 488ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 435ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 402ms
     ✓ preserves the baseline blob in a legacy additive change record 448ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 796ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 543ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 834ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 702ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 382ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 372ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 539ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 548ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 753ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 478ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 685ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 342ms
     ✓ does not count an artifact the run found committed when it started 420ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 449ms
     ✓ commits a bkit.workflows change that only rewords comments 422ms
     ✓ commits a package.json change outside bkit.workflows 448ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 710ms
   ✓ bkit steps finish (28)
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 412ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 334ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1425ms
     ✓ the gaps-remediate and holistic steps build the output too 1947ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 529ms
     ✓ an empty bkit:generate script counts as undeclared 589ms
     ✓ a step that is not a code step never runs bkit:generate 614ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1480ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1341ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1243ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 767ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1168ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1239ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 754ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1163ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 817ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 893ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1281ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2254ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 881ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1004ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 802ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1038ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 840ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 960ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 807ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1155ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 781ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1366ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 513ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 356ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 537ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 449ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1520ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 945ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1176ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 854ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 621ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 824ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 650ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 384ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 609ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 355ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 520ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 300ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 308ms

 Test Files  7 passed (7)
      Tests  897 passed (897)
   Start at  12:57:26
   Duration  138.30s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798339297053-45213-d7058cf32f71-lp04lO/reports/vitest-89776.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts dist/commands/workflow/counters.js dist/commands/workflow/tasks.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1314-count-plan-fix
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
