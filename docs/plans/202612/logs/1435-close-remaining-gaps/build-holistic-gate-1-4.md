
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts DETAILS.md dist/commands/launch.js docs/capabilities.md docs/security.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts DETAILS.md dist/commands/launch.js docs/capabilities.md docs/security.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ✓ .bkit/core/engine/cli.test.ts (154 tests) 258ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 400ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 315ms
 ✓ .bkit/core/engine/commands/launch.test.ts (50 tests) 133ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 29ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (107 tests) 1404ms
 ✓ .bkit/core/engine/commands/launch.integration.test.ts (77 tests) 16525ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 557ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 813ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 454ms
   ✓ loadBkitEnv with real git judges the file behind every link (43)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 563ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 435ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 729ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 566ms
     ✓ loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 479ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder '' 399ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder 'app' 405ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 533ms
   ✓ loadBkitEnv with real git still loads the user's own file (18)
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 367ms

 Test Files  6 passed (6)
   Affected  6 of 290 test files (related to 6 files)
      Tests  412 passed (412)
   Start at  23:54:23
   Duration  16.99s (tests 92%, import 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798725261651-40742-be6446a72d86-XOuKmK/reports/vitest-46777.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts .bkit/core/engine/checks/after/index.test.ts .bkit/core/engine/checks/after/tools.test.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/install/install.integration.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/install/project-docs.test.ts .bkit/core/engine/install/template-copies.integration.test.ts .bkit/core/engine/install/template-notes.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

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

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 16445ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 402ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 2073ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 360ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 392ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 430ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 543ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 459ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 4214ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 402ms
     ✓ an edit guard fix gives FAIL when a line of its test went 924ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1470ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 673ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 1417ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 1191ms
     ✓ the summary takes the guard files from the answer's row and not from the question's words 350ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 439ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 25532ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 385ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 386ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 477ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 514ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 355ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 966ms
     ✓ counts files committed since --base 560ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 690ms
     ✓ runs nothing and exits 0 when no file changed 435ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 427ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 674ms
     ✓ runs the --fallback gate even when no file changed, as it did before 682ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 404ms
     ✓ exits 4 when the gate could not run 777ms
     ✓ changed-since exits 81 with the holder read from the status file 689ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 674ms
     ✓ exits 1 when the gate exits 75 and writes no status file 670ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 634ms
     ✓ tests changed prints the waiting-for-room note while it waits 614ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1661ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2736ms
     ✓ lists a file the subagent committed after the last step-done commit 733ms
     ✓ lists the same file when it is left uncommitted 633ms
     ✓ leaves out a file only the previous step's own commit touched 711ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 732ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1128ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 778ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1018ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1123ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (156 tests) 15138ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 518ms
     ✓ keeps each context's own section banner and drops every other context's 1253ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 440ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 327ms
     ✓ --base narrows the range to the commits after a group's start sha 353ms
     ✓ diff from a group start covers only the group's commits 394ms
     ✓ an empty range writes a one-line note and zero numbers 322ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 461ms
     ✓ --reset-log empties the step's clamp log before the record lands 666ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 301ms
     ✓ whole: nothing omitted and no copy kept 336ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 374ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 322ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 636ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 671ms
     ✓ context diff without --base leaves out an unpushed local dev commit 422ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 11536ms
   ✓ waiting question labels (5)
     ✓ writes bkit:question with --write across github, linear, and jira 566ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 641ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 309ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 381ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1235ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 398ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (238 tests) 140285ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 457ms
     ✓ rejects missing explicit and ambiguous existing branch selections 342ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 638ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 654ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 441ms
     ✓ a refused --continue carries git's own reason 551ms
     ✓ --file records nothing for a refused rebase 411ms
     ✓ refuses a code conflict and aborts the rebase on the spot 472ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 678ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 505ms
     ✓ produces byte-identical output to merge=union 1134ms
     ✓ restores a trailing newline so the next append starts on its own line 683ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 612ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 896ms
     ✓ refuses a union that leaves a line which is not JSON 526ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 699ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 676ms
     ✓ refuses a lockfile whose regenerate command fails 598ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 903ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1072ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 971ms
     ✓ refuses and aborts when both sides changed the hand-written region 582ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 643ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 787ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 975ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 565ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 679ms
     ✓ refuses and aborts when a side deleted the install record 590ms
     ✓ refuses a conflicted doc the repo's script does not list 542ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 498ms
     ✓ removes a stale sentinel when the rebase succeeds 632ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 876ms
     ✓ resolves a conflict in each of two replayed commits across rounds 750ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 717ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 985ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 759ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 755ms
     ✓ refuses another feature's plan log and names the rule in the reason 464ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 463ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 687ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 764ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 461ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 681ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 538ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 678ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 457ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 614ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 580ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 711ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 831ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 395ms
       ✓ skips (12) with no anchor 408ms
       ✓ skips (12) when the base is unreachable in this clone 462ms
       ✓ skips (12) when nothing landed since the base 463ms
       ✓ runs (0) with the landed path count once dev moved 885ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 447ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 601ms
         ✓ compares with origin/dev when local dev is behind it 940ms
         ✓ names the ref it skipped on when local dev and origin/dev match 498ms
         ✓ errors (2) when --against is given as well 420ms
   ✓ branches push (27)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 923ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 596ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 930ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1141ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 2341ms
     ✓ runs exactly one git push 963ms
     ✓ --set-upstream records the upstream 716ms
     ✓ refuses with no branch checked out 540ms
     ✓ --mode=dev refuses a feature checkout 496ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1213ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1851ms
     ✓ --require-ci pushes as-is when dev has not moved 777ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1428ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2040ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 525ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 730ms
     ✓ --mode=abort pushes when the branch has no open PR 692ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 598ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 496ms
     ✓ --open-pr carries the MCP answer and skips gh 599ms
     ✓ --mode=abort on dev pushes plainly without probing 712ms
     ✓ rejects an unknown mode 507ms
     ✓ the own-commit replay log names a manual step, not git pull --rebase 2126ms
     ✓ --mode=dev replay emits localDev with the routine debug wording 2365ms
     ✓ --mode=dev plain push emits localDev equal 1118ms
     ✓ --mode=dev with nothing to push still emits localDev 1905ms
     ✓ a feature-branch push emits localDev null and fetches no dev 1221ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2088ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 942ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1156ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2528ms
     ✓ skip-ci HEAD on the replay is refused 690ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1929ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2430ms
     ✓ a level local dev is a plain push, recording nothing extra 1014ms
     ✓ a record with no commits pushes nothing 852ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 531ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 896ms
     ✓ a rewritten branch is refused, never forced 762ms
     ✓ refuses dev and main with exit 21 and pushes nothing 480ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1083ms
     ✓ refuses a detached HEAD (exit 5) 453ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 958ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 886ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 932ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1107ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 458ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1088ms
     ✓ an up-to-date branch is a no-op 679ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1152ms
     ✓ a fetch that fails exits 10 518ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 622ms
     ✓ scan-diff still reports a new skip when its test … 663ms
     ✓ scan-diff reports a skip moved onto a different t… 576ms
     ✓ scan-diff does not cancel a skip moved between am… 590ms
     ✓ scan-diff does not spend an unchanged duplicate t… 587ms
     ✓ scan-diff recognizes a renamed test file 593ms
     ✓ scan-diff recognizes a suite moved into a differe… 596ms
     ✓ scan-diff does not let unrelated additions hide a… 590ms
     ✓ scan-diff attributes deletion to its old test ins… 618ms
     ✓ scan-diff consumes each moved assertion once and … 625ms
     ✓ scan-diff does not match identical assertions fro… 615ms
     ✓ scan-diff does not match the same leaf test name … 632ms
     ✓ scan-diff does not match a same-named test with d… 579ms
     ✓ scan-diff does not match a same-named test with c… 618ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 629ms
     ✓ --paths with no match exits 1 550ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 450ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 784ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 803ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 552ms
     ✓ --marker reads a diff over 1 MiB 641ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 789ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 672ms
     ✓ scan-diff finds an added skip 664ms
     ✓ scan-diff ignores a skip predating the base 577ms
     ✓ scan-diff reports a disabled test with its line 703ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 609ms
     ✓ scan-diff ignores a removed comment in a test file 617ms
     ✓ scan-diff ignores an assertion moved within the file 571ms
     ✓ scan-diff still reports a removed assertion 610ms
     ✓ scan-diff reports an assertion re-added only outside the test file 554ms
     ✓ scan-diff finds an added pytest mark skip 675ms
     ✓ scan-diff finds an added unittest skip 564ms
     ✓ scan-diff finds an added bare skip call 580ms
     ✓ scan-diff ignores a quoted skip in a documentation file 631ms
     ✓ scan-diff ignores a marker literal in a non-test source file 634ms
     ✓ scan-diff ignores an assertion whose expectation changed 630ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 597ms
     ✓ scan-diff reports a deleted test file 628ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 510ms
   ✓ branches force-build (9)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1303ms
     ✓ a title that already carries the marker is left alone 840ms
     ✓ with no open PR: pushes the marker commit and edits no title 893ms
     ✓ a re-run is deduped: no second marker commit 1099ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1249ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 502ms
     ✓ --title-set skips gh entirely 766ms
     ✓ emits localDev null on a feature branch 811ms
     ✓ refuses dev and main (exit 21) 407ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1035ms
     ✓ --attempt names the merge round in a fix commit 913ms
     ✓ commits a rewritten and a deleted tracked file 979ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 781ms
     ✓ reports undeclared and runs nothing with no scripts 618ms
     ✓ reports undeclared and runs nothing with an empty script 584ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 680ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 863ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 603ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 789ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 811ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 846ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 818ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1757ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 381ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 452ms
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

 ✓ .bkit/core/engine/commands/launch.integration.test.ts (77 tests) 23558ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule 593ms
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 1042ms
     ✓ the tracked .bkit submodule warning names .bkit in the untrack command 618ms
   ✓ loadBkitEnv with real git judges the file behind every link (43)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo 606ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder 546ms
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 995ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks 367ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout 358ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks its .bkit/.env as a link to a file git does not track 372ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to a folder outside the repo 344ms
     ✓ loadBkitEnv ignores a worktree's link to a file the main checkout tracks after a folder above the repo changed only its letter case 398ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's tracked link goes up from another link 381ms
     ✓ loadBkitEnv ignores a worktree's link to a tracked file after the main folder's name changed only in letter case 359ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit/.env as a link to an ignored file 367ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks .bkit as a link to an ignored folder 351ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout's HEAD file is empty 309ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 800ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree whose HEAD file is empty 386ms
     ✓ loadBkitEnv ignores a worktree's link into a submodule that keeps its own .git folder when git cannot list the main checkout 710ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder 339ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder '' 593ms
     ✓ loadBkitEnv ignores .bkit/.env in a submodule without its .git, started in the subfolder 'app' 617ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git 388ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 801ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git 359ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git 315ms
     ✓ loadBkitEnv ignores a .bkit/.env link to another worktree's link 372ms
   ✓ loadBkitEnv with real git still loads the user's own file (18)
     ✓ loads a .bkit/.env that is a link to the main checkout's file in a worktree 330ms
     ✓ ignores a .bkit/.env that is a link to a file in an unrelated repo 310ms
     ✓ ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo 362ms
     ✓ loads a .bkit/.env that is a relative link to the main checkout's file in a worktree 369ms
     ✓ loads an untracked .bkit/.env in a repo that is a submodule of another 592ms
     ✓ loads a worktree's link to the main checkout's untracked file after a letter-case rename 394ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 164162ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 3267ms
   ✓ steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd 303ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 558ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 579ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 548ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 514ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 329ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 331ms
     ✓ re-asks for missing and empty reviewer reports without writing status 333ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3268ms
     ✓ requires nonempty unfenced reviewer sections 553ms
     ✓ repairs one review in place and completes the original attempt once 323ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 425ms
     ✓ requires local evidence for the Build producer named by its clamp log 1202ms
     ✓ finishes validated CI evidence rounds without local clamp records 427ms
     ✓ finishes a CI round only with its own failed job count 575ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 310ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 430ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 382ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 384ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 323ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 402ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 318ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 497ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 400ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 537ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 448ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 444ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 323ms
       ✓ keeps derived text out of comment bodies and commit descriptions 388ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 343ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 408ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 521ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 704ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 560ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 602ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1034ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 629ms
     ✓ --post needs --number; without --post there is no tracker key 420ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 489ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 394ms
     ✓ --attempt-of checks the row carries the derived counter 314ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 731ms
     ✓ writeStepRow refuses when a recorded path changed 958ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 371ms
     ✓ writeStepRow appends its commit sha to the record 768ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 758ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 4983ms
     ✓ steps finish refuses a third output from a successful graph refresh 851ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2557ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1923ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5323ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 320ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 725ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 657ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 862ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1917ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1727ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1808ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1847ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1117ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 328ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 974ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 640ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 614ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 307ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 801ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 1966ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 369ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 368ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 410ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 385ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 719ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 686ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1410ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 735ms
       ✓ number/with-workflows 731ms
     ✓ steps finish bounds generation and records timeout without committing 1275ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1047ms
     ✓ the gaps-remediate and holistic steps build the output too 1876ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 586ms
     ✓ a step that is not a code step never runs bkit:generate 553ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1560ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1585ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1538ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 751ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 972ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 787ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 857ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 656ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 919ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 780ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 844ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 743ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 755ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 795ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1543ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 381ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 561ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 548ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1038ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1389ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 903ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 697ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 920ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 622ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 339ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 363ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 48309ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 575ms
     ✓ names each net-new and worsened finding in the log and the JSON 386ms
     ✓ fails on a net score rise with no net count change 358ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 382ms
     ✓ treats a net score at or below 0.001 as float noise 429ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 463ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 404ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 394ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 349ms
     ✓ exits 4 on a dropped net field instead of silently passing 368ms
     ✓ exits 4 on no summary instead of silently passing 383ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4697ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1120ms
     ✓ a genuinely new finding fails the gate 846ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 819ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 869ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 313ms
     ✓ exits 1 naming the files outside, whatever the commit message says 341ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 586ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 352ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 621ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 405ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 360ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 388ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 484ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 403ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 433ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 557ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 476ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 524ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 404ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 382ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 406ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 485ms
     ✓ .husky/pre-push: a gate fails → no disk prune 472ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 490ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 408ms
     ✓ a stale register stops the push before any gate runs 390ms
     ✓ bkit check fails → the push stops before any gate runs 375ms
     ✓ the dependency audit runs before any gate, when its script is present 882ms
     ✓ no dependency-audit script → skipped, the gates still run 417ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 642ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 508ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 644ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 542ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 785ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 624ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 759ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 601ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 471ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 471ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 612ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 664ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 975ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 401ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 388ms
     ✓ untrusted .envrc still prints the direnv allow line 383ms
     ✓ no .envrc → no direnv call 651ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1590ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1618ms
     ✓ base fetch fails → warns, gates run 1849ms
     ✓ dev push → no PR lookup 1383ms
     ✓ min push of a conflicting PR → blocked 1960ms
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
> [bkit] TRUNCATED HERE — 926 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 112 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 173 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 117 lines omitted. Dropped content was NOT read.
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-test] write version pin: .bkit/version (6.4.0)
[bkit-test] delete (empty after strip): AGENTS.md
[bkit-test] delete (empty after strip): .gitignore
[bkit-test] delete (empty after strip): .gitattributes
[bkit-test] delete: .bkit/.env.example
[bkit-test] delete: .bkit/version
[bkit-test] delete: .bkit/allowlist.json
[bkit-test] delete: .bkit/authoring.md
[bkit-test] delete: .bkit/cloud.md
[bkit-test] delete: .bkit/cli.md
[bkit-test] delete: .bkit/comparison.md
[bkit-test] delete: .bkit/install.md
[bkit-test] delete: .bkit/jsonl.md
[bkit-test] delete: .bkit/LICENSE.md
[bkit-test] delete: .bkit/pipeline.md
[bkit-test] delete: .bkit/providers.md
[bkit-test] delete (empty after strip): .bkit/prompts.md
[bkit-test] delete: .bkit/router.md
[bkit-test] delete: .bkit/templates.md
[bkit-test] delete: .bkit/trackers.md
[bkit-test] delete: .bkit/workflows.md
[bkit-test] delete: .bkit/README.md
[bkit-test] delete (empty after strip): .agents/context.md
[bkit-test] delete (empty after strip): .agents/docs.md
[bkit-test] delete (empty after strip): .agents/rules.md
[bkit-test] delete (empty after strip): .agents/skills.md
[bkit-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-test] delete: docs/templates/bkit-audit-accessibility.md
[bkit-test] delete: docs/templates/bkit-audit-adoption.md
[bkit-test] delete: docs/templates/bkit-audit-agents.md
[bkit-test] delete: docs/templates/bkit-audit-aio-seo.md
[bkit-test] delete: docs/templates/bkit-audit-analytics.md
[bkit-test] delete: docs/templates/bkit-audit-annotations.md
[bkit-test] delete: docs/templates/bkit-audit-app-performance.md
[bkit-test] delete: docs/templates/bkit-audit-app-store.md
[bkit-test] delete: docs/templates/bkit-audit-architecture.md
[bkit-test] delete: docs/templates/bkit-audit-ci-performance.md
[bkit-test] delete: docs/templates/bkit-audit-config.md
[bkit-test] delete: docs/templates/bkit-audit-cost.md
[bkit-test] delete: docs/templates/bkit-audit-coverage.md
[bkit-test] delete: docs/templates/bkit-audit-database.md
[bkit-test] delete: docs/templates/bkit-audit-dead-code.md
[bkit-test] delete: docs/templates/bkit-audit-deferrals.md
[bkit-test] delete: docs/templates/bkit-audit-dependencies.md
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
[bkit-test] delete: docs/templates/bkit-audit-issues.md
[bkit-test] delete: docs/templates/bkit-audit-llm.md
[bkit-test] delete: docs/templates/bkit-audit-logs.md
[bkit-test] delete: docs/templates/bkit-audit-models.md
[bkit-test] delete: docs/templates/bkit-audit-privacy.md
[bkit-test] delete: docs/templates/bkit-audit-prompts.md
[bkit-test] delete: docs/templates/bkit-audit-red-team.md
[bkit-test] delete: docs/templates/bkit-audit-reliability.md
[bkit-test] delete: docs/templates/bkit-audit-repo.md
[bkit-test] delete: docs/templates/bkit-audit-security.md
[bkit-test] delete: docs/templates/bkit-audit-slop.md
[bkit-test] delete: docs/templates/bkit-audit-testing.md
[bkit-test] delete: docs/templates/bkit-audit-usability.md
[bkit-test] delete: docs/templates/bkit-plan.md
[bkit-test] delete: docs/areas.md
[bkit-test] package.json: removed bkit install-state block
[bkit-test] delete: .bkit/templates/
[bkit-test] delete: .bkit/core (payload view link)
[bkit-test] delete: .bkit/shared (payload view link)
[bkit-test] prune empty dir: docs/templates
[bkit-test] prune empty dir: .bkit
[bkit-test] prune empty dir: .agents
[bkit-test] prune empty dir: docs

stdout | .bkit/core/engine/install/template-copies.integration.test.ts > the sample configs do not act as live configs in a consumer > ships the sample configs under non-discoverable names
[bkit-test] Running core payload pass
[bkit-test] core: .agents/context.md
[bkit-test] core: .agents/docs.md
[bkit-test] core: .agents/rules.md
[bkit-test] core: .agents/skills.md
[bkit-test] core: AGENTS.md
[bkit-test] core: docs/templates/bkit-audit-accessibility.md
[bkit-test] core: docs/templates/bkit-audit-adoption.md
[bkit-test] core: docs/templates/bkit-audit-agents.md
[bkit-test] core: docs/templates/bkit-audit-aio-seo.md
[bkit-test] core: docs/templates/bkit-audit-analytics.md
[bkit-test] core: docs/templates/bkit-audit-annotations.md
[bkit-test] core: docs/templates/bkit-audit-app-performance.md
[bkit-test] core: docs/templates/bkit-audit-app-store.md
[bkit-test] core: docs/templates/bkit-audit-architecture.md
[bkit-test] core: docs/templates/bkit-audit-ci-performance.md
[bkit-test] core: docs/templates/bkit-audit-config.md
[bkit-test] core: docs/templates/bkit-audit-cost.md
[bkit-test] core: docs/templates/bkit-audit-coverage.md
[bkit-test] core: docs/templates/bkit-audit-database.md
[bkit-test] core: docs/templates/bkit-audit-dead-code.md
[bkit-test] core: docs/templates/bkit-audit-deferrals.md
[bkit-test] core: docs/templates/bkit-audit-dependencies.md
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
[bkit-test] core: docs/templates/bkit-audit-issues.md
[bkit-test] core: docs/templates/bkit-audit-llm.md
[bkit-test] core: docs/templates/bkit-audit-logs.md
[bkit-test] core: docs/templates/bkit-audit-models.md
[bkit-test] core: docs/templates/bkit-audit-privacy.md
[bkit-test] core: docs/templates/bkit-audit-prompts.md
[bkit-test] core: docs/templates/bkit-audit-red-team.md
[bkit-test] core: docs/templates/bkit-audit-reliability.md
[bkit-test] core: docs/templates/bkit-audit-repo.md
[bkit-test] core: docs/templates/bkit-audit-security.md
[bkit-test] core: docs/templates/bkit-audit-slop.md
[bkit-test] core: docs/templates/bkit-audit-testing.md
[bkit-test] core: docs/templates/bkit-audit-usability.md
[bkit-test] core: docs/templates/bkit-plan.md
[bkit-test] core: .gitignore
[bkit-test] core: .gitattributes
[bkit-test] core: .bkit/.env.example
[bkit-test] Running bkit docs pass
[bkit-test] core: .bkit/authoring.md
[bkit-test] core: .bkit/cloud.md
[bkit-test] core: .bkit/cli.md
[bkit-test] core: .bkit/comparison.md
[bkit-test] core: .bkit/install.md
[bkit-test] core: .bkit/jsonl.md
[bkit-test] core: .bkit/LICENSE.md
[bkit-test] core: .bkit/pipeline.md
[bkit-test] core: .bkit/providers.md
[bkit-test] core: .bkit/prompts.md
[bkit-test] core: .bkit/router.md
[bkit-test] core: .bkit/templates.md
[bkit-test] core: .bkit/trackers.md
[bkit-test] core: .bkit/workflows.md
[bkit-test] core: .bkit/README.md
[bkit-test] Running template copies pass
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/plugin.json
[bkit-test] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-test] template added: .bkit/templates/.cursor/Dockerfile
[bkit-test] template added: .bkit/templates/.cursor/environment.json
[bkit-test] template added: .bkit/templates/.cursor/settings.json
[bkit-test] template added: .bkit/templates/.envrc
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-test] template added: .bkit/templates/.github/dependabot.yml
[bkit-test] template added: .bkit/templates/.github/renovate.json5
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-test] template added: .bkit/templates/.graphifyignore
[bkit-test] template added: .bkit/templates/.husky/post-merge
[bkit-test] template added: .bkit/templates/.husky/pre-commit
[bkit-test] template added: .bkit/templates/.husky/pre-push
[bkit-test] template added: .bkit/templates/.oxlintrc.json
[bkit-test] template added: .bkit/templates/.serena/project.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-test] template added: .bkit/templates/.vale.ini
[bkit-test] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-test] template added: .bkit/templates/context/bkit-expo.md
[bkit-test] template added: .bkit/templates/context/bkit-github.md
[bkit-test] template added: .bkit/templates/context/bkit-graphify.md
[bkit-test] template added: .bkit/templates/context/bkit-inngest.md
[bkit-test] template added: .bkit/templates/context/bkit-maestro.md
[bkit-test] template added: .bkit/templates/context/bkit-playwright.md
[bkit-test] template added: .bkit/templates/context/bkit-resend.md
[bkit-test] template added: .bkit/templates/context/bkit-sentry.md
[bkit-test] template added: .bkit/templates/context/bkit-serena.md
[bkit-test] template added: .bkit/templates/context/bkit-stripe.md
[bkit-test] template added: .bkit/templates/context/bkit-supabase.md
[bkit-test] template added: .bkit/templates/context/bkit-tavily.md
[bkit-test] template added: .bkit/templates/context/bkit-vercel.md
[bkit-test] template added: .bkit/templates/docs/architecture.md
[bkit-test] template added: .bkit/templates/docs/areas.md
[bkit-test] template added: .bkit/templates/docs/capabilities.md
[bkit-test] template added: .bkit/templates/docs/data-schema.md
[bkit-test] template added: .bkit/templates/docs/deployments.md
[bkit-test] template added: .bkit/templates/docs/design.md
[bkit-test] template added: .bkit/templates/docs/noise.md
[bkit-test] template added: .bkit/templates/docs/observability.md
[bkit-test] template added: .bkit/templates/docs/security.md
[bkit-test] template added: .bkit/templates/docs/setup.md
[bkit-test] template added: .bkit/templates/docs/technology.md
[bkit-test] template added: .bkit/templates/docs/testing.md
[bkit-test] template added: .bkit/templates/lintstagedrc.example.json
[bkit-test] template added: .bkit/templates/prettierignore.example
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-test] write version pin: .bkit/version (6.4.0)

stdout | .bkit/core/engine/install/template-copies.integration.test.ts > the sample configs do not act as live configs in a consumer > leaves a staged template copy unchanged under plain lint-staged
[bkit-test] Running core payload pass
[bkit-test] core: .agents/context.md
[bkit-test] core: .agents/docs.md
[bkit-test] core: .agents/rules.md
[bkit-test] core: .agents/skills.md
[bkit-test] core: AGENTS.md
[bkit-test] core: docs/templates/bkit-audit-accessibility.md
[bkit-test] core: docs/templates/bkit-audit-adoption.md
[bkit-test] core: docs/templates/bkit-audit-agents.md
[bkit-test] core: docs/templates/bkit-audit-aio-seo.md
[bkit-test] core: docs/templates/bkit-audit-analytics.md
[bkit-test] core: docs/templates/bkit-audit-annotations.md
[bkit-test] core: docs/templates/bkit-audit-app-performance.md
[bkit-test] core: docs/templates/bkit-audit-app-store.md
[bkit-test] core: docs/templates/bkit-audit-architecture.md
[bkit-test] core: docs/templates/bkit-audit-ci-performance.md
[bkit-test] core: docs/templates/bkit-audit-config.md
[bkit-test] core: docs/templates/bkit-audit-cost.md
[bkit-test] core: docs/templates/bkit-audit-coverage.md
[bkit-test] core: docs/templates/bkit-audit-database.md
[bkit-test] core: docs/templates/bkit-audit-dead-code.md
[bkit-test] core: docs/templates/bkit-audit-deferrals.md
[bkit-test] core: docs/templates/bkit-audit-dependencies.md
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
[bkit-test] core: docs/templates/bkit-audit-issues.md
[bkit-test] core: docs/templates/bkit-audit-llm.md
[bkit-test] core: docs/templates/bkit-audit-logs.md
[bkit-test] core: docs/templates/bkit-audit-models.md
[bkit-test] core: docs/templates/bkit-audit-privacy.md
[bkit-test] core: docs/templates/bkit-audit-prompts.md
[bkit-test] core: docs/templates/bkit-audit-red-team.md
[bkit-test] core: docs/templates/bkit-audit-reliability.md
[bkit-test] core: docs/templates/bkit-audit-repo.md
[bkit-test] core: docs/templates/bkit-audit-security.md
[bkit-test] core: docs/templates/bkit-audit-slop.md
[bkit-test] core: docs/templates/bkit-audit-testing.md
[bkit-test] core: docs/templates/bkit-audit-usability.md
[bkit-test] core: docs/templates/bkit-plan.md
[bkit-test] core: .gitignore
[bkit-test] core: .gitattributes
[bkit-test] core: .bkit/.env.example
[bkit-test] Running bkit docs pass
[bkit-test] core: .bkit/authoring.md
[bkit-test] core: .bkit/cloud.md
[bkit-test] core: .bkit/cli.md
[bkit-test] core: .bkit/comparison.md
[bkit-test] core: .bkit/install.md
[bkit-test] core: .bkit/jsonl.md
[bkit-test] core: .bkit/LICENSE.md
[bkit-test] core: .bkit/pipeline.md
[bkit-test] core: .bkit/providers.md
[bkit-test] core: .bkit/prompts.md
[bkit-test] core: .bkit/router.md
[bkit-test] core: .bkit/templates.md
[bkit-test] core: .bkit/trackers.md
[bkit-test] core: .bkit/workflows.md
[bkit-test] core: .bkit/README.md
[bkit-test] Running template copies pass
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/plugin.json
[bkit-test] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-test] template added: .bkit/templates/.cursor/Dockerfile
[bkit-test] template added: .bkit/templates/.cursor/environment.json
[bkit-test] template added: .bkit/templates/.cursor/settings.json
[bkit-test] template added: .bkit/templates/.envrc
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-test] template added: .bkit/templates/.github/dependabot.yml
[bkit-test] template added: .bkit/templates/.github/renovate.json5
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-test] template added: .bkit/templates/.graphifyignore
[bkit-test] template added: .bkit/templates/.husky/post-merge
[bkit-test] template added: .bkit/templates/.husky/pre-commit
[bkit-test] template added: .bkit/templates/.husky/pre-push
[bkit-test] template added: .bkit/templates/.oxlintrc.json
[bkit-test] template added: .bkit/templates/.serena/project.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-test] template added: .bkit/templates/.vale.ini
[bkit-test] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-test] template added: .bkit/templates/context/bkit-expo.md
[bkit-test] template added: .bkit/templates/context/bkit-github.md
[bkit-test] template added: .bkit/templates/context/bkit-graphify.md
[bkit-test] template added: .bkit/templates/context/bkit-inngest.md
[bkit-test] template added: .bkit/templates/context/bkit-maestro.md
[bkit-test] template added: .bkit/templates/context/bkit-playwright.md
[bkit-test] template added: .bkit/templates/context/bkit-resend.md
[bkit-test] template added: .bkit/templates/context/bkit-sentry.md
[bkit-test] template added: .bkit/templates/context/bkit-serena.md
[bkit-test] template added: .bkit/templates/context/bkit-stripe.md
[bkit-test] template added: .bkit/templates/context/bkit-supabase.md
[bkit-test] template added: .bkit/templates/context/bkit-tavily.md
[bkit-test] template added: .bkit/templates/context/bkit-vercel.md
[bkit-test] template added: .bkit/templates/docs/architecture.md
[bkit-test] template added: .bkit/templates/docs/areas.md
[bkit-test] template added: .bkit/templates/docs/capabilities.md
[bkit-test] template added: .bkit/templates/docs/data-schema.md
[bkit-test] template added: .bkit/templates/docs/deployments.md
[bkit-test] template added: .bkit/templates/docs/design.md
[bkit-test] template added: .bkit/templates/docs/noise.md
[bkit-test] template added: .bkit/templates/docs/observability.md
[bkit-test] template added: .bkit/templates/docs/security.md
[bkit-test] template added: .bkit/templates/docs/setup.md
[bkit-test] template added: .bkit/templates/docs/technology.md
[bkit-test] template added: .bkit/templates/docs/testing.md
[bkit-test] template added: .bkit/templates/lintstagedrc.example.json
[bkit-test] template added: .bkit/templates/prettierignore.example
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-test] write version pin: .bkit/version (6.4.0)

stdout | .bkit/core/engine/install/template-copies.integration.test.ts > #1079 — renamed form starters and canonical area starter notices > renamed form sources leave adopted chooser copies owner-controlled
[bkit-test] Running core payload pass
[bkit-test] core: .agents/context.md
[bkit-test] core: .agents/docs.md
[bkit-test] core: .agents/rules.md
[bkit-test] core: .agents/skills.md
[bkit-test] core: AGENTS.md
[bkit-test] core: docs/templates/bkit-audit-accessibility.md
[bkit-test] core: docs/templates/bkit-audit-adoption.md
[bkit-test] core: docs/templates/bkit-audit-agents.md
[bkit-test] core: docs/templates/bkit-audit-aio-seo.md
[bkit-test] core: docs/templates/bkit-audit-analytics.md
[bkit-test] core: docs/templates/bkit-audit-annotations.md
[bkit-test] core: docs/templates/bkit-audit-app-performance.md
[bkit-test] core: docs/templates/bkit-audit-app-store.md
[bkit-test] core: docs/templates/bkit-audit-architecture.md
[bkit-test] core: docs/templates/bkit-audit-ci-performance.md
[bkit-test] core: docs/templates/bkit-audit-config.md
[bkit-test] core: docs/templates/bkit-audit-cost.md
[bkit-test] core: docs/templates/bkit-audit-coverage.md
[bkit-test] core: docs/templates/bkit-audit-database.md
[bkit-test] core: docs/templates/bkit-audit-dead-code.md
[bkit-test] core: docs/templates/bkit-audit-deferrals.md
[bkit-test] core: docs/templates/bkit-audit-dependencies.md
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
[bkit-test] core: docs/templates/bkit-audit-issues.md
[bkit-test] core: docs/templates/bkit-audit-llm.md
[bkit-test] core: docs/templates/bkit-audit-logs.md
[bkit-test] core: docs/templates/bkit-audit-models.md
[bkit-test] core: docs/templates/bkit-audit-privacy.md
[bkit-test] core: docs/templates/bkit-audit-prompts.md
[bkit-test] core: docs/templates/bkit-audit-red-team.md
[bkit-test] core: docs/templates/bkit-audit-reliability.md
[bkit-test] core: docs/templates/bkit-audit-repo.md
[bkit-test] core: docs/templates/bkit-audit-security.md
[bkit-test] core: docs/templates/bkit-audit-slop.md
[bkit-test] core: docs/templates/bkit-audit-testing.md
[bkit-test] core: docs/templates/bkit-audit-usability.md
[bkit-test] core: docs/templates/bkit-plan.md
[bkit-test] core: .gitignore
[bkit-test] core: .gitattributes
[bkit-test] core: .bkit/.env.example
[bkit-test] Running bkit docs pass
[bkit-test] core: .bkit/authoring.md
[bkit-test] core: .bkit/cloud.md
[bkit-test] core: .bkit/cli.md
[bkit-test] core: .bkit/comparison.md
[bkit-test] core: .bkit/install.md
[bkit-test] core: .bkit/jsonl.md
[bkit-test] core: .bkit/LICENSE.md
[bkit-test] core: .bkit/pipeline.md
[bkit-test] core: .bkit/providers.md
[bkit-test] core: .bkit/prompts.md
[bkit-test] core: .bkit/router.md
[bkit-test] core: .bkit/templates.md
[bkit-test] core: .bkit/trackers.md
[bkit-test] core: .bkit/workflows.md
[bkit-test] core: .bkit/README.md
[bkit-test] Running template copies pass
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/mcp_config.json
[bkit-test] template added: .bkit/templates/.agents/plugins/bkit-serena/plugin.json
[bkit-test] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-test] template added: .bkit/templates/.cursor/Dockerfile
[bkit-test] template added: .bkit/templates/.cursor/environment.json
[bkit-test] template added: .bkit/templates/.cursor/settings.json
[bkit-test] template added: .bkit/templates/.envrc
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-test] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-test] template added: .bkit/templates/.github/dependabot.yml
[bkit-test] template added: .bkit/templates/.github/renovate.json5
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-test] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-test] template added: .bkit/templates/.graphifyignore
[bkit-test] template added: .bkit/templates/.husky/post-merge
[bkit-test] template added: .bkit/templates/.husky/pre-commit
[bkit-test] template added: .bkit/templates/.husky/pre-push
[bkit-test] template added: .bkit/templates/.oxlintrc.json
[bkit-test] template added: .bkit/templates/.serena/project.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-test] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-test] template added: .bkit/templates/.vale.ini
[bkit-test] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-test] template added: .bkit/templates/context/bkit-expo.md
[bkit-test] template added: .bkit/templates/context/bkit-github.md
[bkit-test] template added: .bkit/templates/context/bkit-graphify.md
[bkit-test] template added: .bkit/templates/context/bkit-inngest.md
[bkit-test] template added: .bkit/templates/context/bkit-maestro.md
[bkit-test] template added: .bkit/templates/context/bkit-playwright.md
[bkit-test] template added: .bkit/templates/context/bkit-resend.md
[bkit-test] template added: .bkit/templates/context/bkit-sentry.md
[bkit-test] template added: .bkit/templates/context/bkit-serena.md
[bkit-test] template added: .bkit/templates/context/bkit-stripe.md
[bkit-test] template added: .bkit/templates/context/bkit-supabase.md
[bkit-test] template added: .bkit/templates/context/bkit-tavily.md
[bkit-test] template added: .bkit/templates/context/bkit-vercel.md
[bkit-test] template added: .bkit/templates/docs/architecture.md
[bkit-test] template added: .bkit/templates/docs/areas.md
[bkit-test] template added: .bkit/templates/docs/capabilities.md
[bkit-test] template added: .bkit/templates/docs/data-schema.md
[bkit-test] template added: .bkit/templates/docs/deployments.md
[bkit-test] template added: .bkit/templates/docs/design.md
[bkit-test] template added: .bkit/templates/docs/noise.md
[bkit-test] template added: .bkit/templates/docs/observability.md
[bkit-test] template added: .bkit/templates/docs/security.md
[bkit-test] template added: .bkit/templates/docs/setup.md
[bkit-test] template added: .bkit/templates/docs/technology.md
[bkit-test] template added: .bkit/templates/docs/testing.md
[bkit-test] template added: .bkit/templates/lintstagedrc.example.json
[bkit-test] template added: .bkit/templates/prettierignore.example
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-test] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-test] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-test] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-test] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-test] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.cursor.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.locked.context.yml
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-test] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-test] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-test] template added: .bkit/templates/slop-scan.config.json
[bkit-test] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-test] payload link: .bkit/core
[bkit-test] payload link: .bkit/shared
[bkit-test] core: .bkit/allowlist.json
[bkit-test] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-test] core: added bkit.tracker, bkit.providers, bkit.workflows, bkit.testing, bkit.cloud, bkit.dependencies, bkit.advisories, bkit.prompts to package.json
[bkit-test] write version pin: .bkit/version (6.4.0)

 ✓ .bkit/core/engine/install/template-copies.integration.test.ts (20 tests) 2695ms
   ✓ install copies the template set into .bkit/templates/ (3)
     ✓ a second run writes no copy; a stale or stray copy is a write in dry-run and live alike 477ms
   ✓ uninstall (1)
     ✓ removes the consumer's .bkit/templates/ copies 313ms
   ✓ the sample configs do not act as live configs in a consumer (2)
     ✓ leaves a staged template copy unchanged under plain lint-staged 1000ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 35ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (23 tests) 46655ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1131ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2784ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2971ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 615ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 4028ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 572ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4100ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 2927ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 3273ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 1148ms
     ✓ a resumed build run moves nothing 2044ms
     ✓ a third run moves run 2's files into build-run-2 818ms
     ✓ a name clash in build-run-n fails the start and moves nothing 722ms
     ✓ context brief --next returns group 1 after the move 1320ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 2136ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 1099ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 1627ms
     ✓ plan counters read new old-run and old-package ask values 2862ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 3390ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 6805ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 113077ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 500ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1312ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1671ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2352ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1315ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1348ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1304ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1440ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1358ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1393ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1517ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 543ms
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 1433ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 1144ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 1244ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1086ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 503ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 537ms
     ✓ explicit `bkit help` prints the same usage and exits 0 543ms
     ✓ `bkit check --claude` (stray module flag) errors 532ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 544ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1249ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1247ms
     ✓ `bkit install --ci` is an unknown flag and writes nothing (#489) 524ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 1222ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 2355ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 3778ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 4117ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 3931ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 3961ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 2402ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 3492ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 2717ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 3848ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 3588ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 1357ms
     ✓ a --codex install tells the reader how to act on the private-key status 1202ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 1116ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 3719ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 3674ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 3694ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 3736ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 3138ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 3297ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 4369ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 3279ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 2442ms
     ✓ preserves the contents of a legacy managed document when reinstalling 2533ms
     ✓ registers an adopted starter without duplicating project rows 3493ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 3277ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 1672ms
     ✓ built package upgrade preserves customised maps and form copies 1964ms
     ✓ built package reinstall preserves host tracker and guide choices 1991ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (112 tests) 299855ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1397ms
     ✓ install --claude does not write Serena or graphify examples 1185ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1213ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1262ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1310ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1295ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2894ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3289ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3120ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4893ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4717ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4575ms
     ✓ malformed .mcp.json fails install instead of being overwritten 794ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4250ms
     ✓ an adopted copy of every template survives upgrade and check 4873ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 5019ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4927ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1807ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6833ms
   ✓ generated cloud setup docs through install, upgrade, check and uninstall (5)
     ✓ codex: gitignored at 0600, regenerated by upgrade, clean in check, removed 4546ms
     ✓ antigravity: gitignored at 0600, regenerated by upgrade, clean in check, removed 4518ms
     ✓ git ignores every keys file after install, and after an upgrade that adds the lines 3698ms
     ✓ a repo without the Antigravity host gets no Antigravity doc from install or upgrade 2458ms
     ✓ install and upgrade keep bkit.cloud.environments; a full uninstall removes it 2987ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2398ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3572ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5434ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3617ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3646ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 5968ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5780ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3990ms
     ✓ a dry-run hook and CI token migration writes nothing 1970ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5003ms
     ✓ a second check-name migration writes nothing 4664ms
     ✓ a dry-run check-name migration writes and moves nothing 2110ms
     ✓ a second Vale migration and a dry run write nothing 4956ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3717ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3427ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4055ms
   ✓ upgrade-render (12)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (7)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2983ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2690ms
       ✓ rejected override reported: upgrade names an override row whose model ID is not accepted, exit 0 2730ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2613ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2663ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2624ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2603ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2637ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3145ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3474ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3615ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2120ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 581ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 548ms
     ✓ passes -w when the consumer is a pnpm workspace root 552ms
     ✓ starts the package runner for the install and the re-exec 753ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 526ms
   ✓ bkit upgrade where it cannot run (7)
     ✓ without package.json it writes nothing, says what to run and exits 1 564ms
     ✓ without .git/HEAD it writes nothing, says what to run and exits 1 544ms
     ✓ without .bkit/version it writes nothing, says what to run and exits 1 553ms
     ✓ refuses before a self-bump 554ms
     ✓ refuses a dry run too 530ms
     ✓ upgrades an install whose version record is missing 1254ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4219ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4500ms
     ✓ migrates legacy ownership without changing project text or core ownership 5641ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4113ms
     ✓ previews project document migration without mutating the checkout 2384ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 4186ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2761ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2796ms
     ✓ install names the missing root lint-staged config under its own log prefix 2666ms
     ✓ check names the missing root lint-staged config under its own log prefix 2397ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2101ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2950ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2810ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2729ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2631ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4705ms
     ✓ upgrade names each retired entry it removed 2542ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2157ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4382ms
     ✓ upgrade over a contained settings file changes only the retired line 2251ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2102ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 4407ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 3787ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 4780ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 1168ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3597ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 6479ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2499ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2478ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2069ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2192ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 6515ms
     ✓ area migration runs with no tracker and with adoption declined 4345ms
     ✓ customised local guides forms and project rules survive upgrade 2183ms
     ✓ resolved migration repeats with identical repository bytes 3222ms

 Test Files  30 passed (30)
      Tests  3439 passed (3439)
   Start at  23:54:41
   Duration  300.50s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798725261651-40742-be6446a72d86-XOuKmK/reports/vitest-21202.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798725261651-40742-be6446a72d86-XOuKmK/reports/node-46352.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (147.912834ms)
✔ changed gate executes selected checks and propagates failures (2019.40275ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (512.674334ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (221.426333ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (143.993125ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (575.547042ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (363.603458ms)
✔ format skips a changed symlink instead of failing on it (1440.803916ms)
✔ format still fails a changed regular file prettier would rewrite (1361.886ms)
✔ passes the limit args to the node --test stage (1685.349ms)
✔ a changed workflow or prompt file runs the text ceiling test (145103.136ms)
✔ a changed or deleted rules master runs the text ceiling test (73.781125ms)
✔ a deleted tracked prompt file runs the text ceiling test (49.459625ms)
✔ a missing ceiling test file fails the named stage when a text path changed (38.181375ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (49.047125ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (49.225417ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (29.090875ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (981.939959ms)
✔ prose stage passes on a clean changed covered .md file (722.460834ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (499.366792ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (577.167458ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2446.303083ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1250.921458ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1076.611625ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (4.954ms)
✔ the gate ends with an error when git's list of tracked files is cut (382.298334ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (345.883917ms)
✔ the gate fails its named stage when git grep's list of tests is cut (458.211458ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (190.147625ms)
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 163042.1965

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798725261651-40742-be6446a72d86-XOuKmK/reports/bats-TLAPPL tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..16
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 505 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 457 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 247 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 261 ms
ok 5 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 263 ms
ok 6 refresh drops a file deleted in the index from the build # in 218 ms
ok 7 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 306 ms
ok 8 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 202 ms
ok 9 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 256 ms
ok 10 a run replaces the text between the markers and leaves the text outside them unchanged # in 155 ms
ok 11 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 132 ms
ok 12 an absent doc is built from the starter # in 94 ms
ok 13 a doc with one marker stops the run and is not written # in 105 ms
ok 14 a doc with the markers out of order stops the run and is not written # in 102 ms
ok 15 a hand-written doc without markers stops the run and is not written # in 104 ms
ok 16 a marker named inside a sentence is not taken for a marker line # in 116 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts DETAILS.md dist/commands/launch.js docs/capabilities.md docs/security.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/security.md
✔ 0 errors, 0 warnings and 0 suggestions in 3 files.
passed: true
skipped: null
files: 3

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bkit ci slop

[bkit-ci] base ac73f968d270ed16cdf55efafd33ec8954ee7452 (ac73f968d270ed16cdf55efafd33ec8954ee7452) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: ac73f968d270ed16cdf55efafd33ec8954ee7452
base: ac73f968d270ed16cdf55efafd33ec8954ee7452
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 589 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2027-01-01/
Graph has 10552 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 283 community nodes, 1664 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10552 nodes, 29109 edges, 283 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29110 links total)
Loading existing graph...
Graph: 10552 nodes, 29109 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2027-01-01/
Done - 283 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 203b4e148.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md docs/security.md

0/2 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1642 of 4380 lines (123 KB of 349 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
