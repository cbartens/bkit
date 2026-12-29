
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/docs.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-build/SKILL.md .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.agents/rules.md .bkit/core/.bkit/install.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/ … [bkit] line shortened, 4666 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (up to 1200s), 2nd in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; run — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1672-feature-receive-daily (pid 35997, since 20:51:25), last run took 1m28s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (still, 1 min so far) (up to 1200s), 1st in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; bkit tests run bkit:gate:changed 1349-feature-deliver-sms build-group-gate-9 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1349-feature-deliver-sms (pid 3917, since 21:21:26), last run took 30m21s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (still, 2 min so far) (up to 1200s), 1st in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; bkit tests run bkit:gate:changed 1349-feature-deliver-sms build-group-gate-9 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1349-feature-deliver-sms (pid 3917, since 21:21:26), last run took 30m21s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (still, 3 min so far) (up to 1200s), 1st in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; bkit tests run bkit:gate:changed 1349-feature-deliver-sms build-group-gate-9 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1349-feature-deliver-sms (pid 3917, since 21:21:26), last run took 30m21s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (still, 4 min so far) (up to 1200s), 1st in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; bkit tests run bkit:gate:changed 1349-feature-deliver-sms build-group-gate-9 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1349-feature-deliver-sms (pid 3917, since 21:21:26), last run took 30m21s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1127-build-agents-read build-group-gate-5 is waiting for tests (still, 5 min so far) (up to 1200s), 1st in line: in use by build-1276-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1276-feature-start-family (pid 90368, since 20:55:19), last run took 2m5s; bkit tests run bkit:gate:changed 1349-feature-deliver-sms build-group-gate-9 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1349-feature-deliver-sms (pid 3917, since 21:21:26), last run took 30m21s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 109734ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2487ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 499ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 794ms
     ✓ writes no row when status.jsonl does not exist 512ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 477ms
     ✓ aborts a rebase only when one is in progress 901ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 745ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 706ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 820ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 660ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 428ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 782ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 501ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1472ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 644ms
     ✓ --max-exceeded says a handover is due without any sentinel 427ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 333ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 356ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 342ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 319ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 314ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 319ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 338ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1424ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1477ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 794ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 828ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 765ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 816ms
     ✓ skips an error file in the log folder that is a directory 815ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 813ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 784ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 821ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 306ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 442ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 404ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 336ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 325ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 325ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 850ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 342ms
     ✓ bkit workflows fail treats an empty --next-step as absent 343ms
     ✓ a debug run in SOAK mode always needs a handover 560ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1074ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1265ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5773ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 652ms
       ✓ counts subagents of an earlier chat the run's session rows name 622ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1374ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 639ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1338ms
       ✓ records no context block, and still closes, outside a Claude Code session 500ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 455ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 467ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 405ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 483ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 969ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 761ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 838ms
     ✓ records ending held and publish false on the workflow-done row 983ms
     ✓ defaults the close row to ending done 963ms
     ✓ refuses an unknown ending 302ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 814ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 615ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 493ms
     ✓ always writes the telemetry, whatever the runtime 457ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 389ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 467ms
     ✓ an unwritable stats path is logged and never fails the close 443ms
     ✓ appends the completeness row before the workflow-done row 539ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 504ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 708ms
     ✓ writes one completeness row per close 1088ms
     ✓ leaves out the previous run's rows that share a second with this run's start 451ms
     ✓ still closes when the completeness check throws 471ms
     ✓ still closes when the completeness row write throws 455ms
     ✓ ship: run.pr, size of the squash commit, and coverage 535ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 863ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 465ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 456ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 966ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 499ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1227ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 708ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 614ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 622ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 546ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 545ms
     ✓ --record-step writes the close step's row before workflow-done 380ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 421ms
     ✓ --number without --outbox is a usage error 385ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1814ms
     ✓ preserves unlanded file deletions and ledger additions on close 3034ms
     ✓ preserves dirty work and uncertain branch evidence during close 2835ms
     ✓ preserves a local feature ref changed after its cleanup proof 2911ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1791ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1444ms
     ✓ a close that landed releases the lock 1880ms
     ✓ removes the worktree before it releases the lock 1828ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2202ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13311ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3828ms
       ✓ closePr refuses when the PR base is unknown 1941ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1589ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 114707ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 600ms
     ✓ rejects missing explicit and ambiguous existing branch selections 463ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 772ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 756ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 539ms
     ✓ a refused --continue carries git's own reason 669ms
     ✓ --file records nothing for a refused rebase 614ms
     ✓ refuses a code conflict and aborts the rebase on the spot 618ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 783ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 496ms
     ✓ produces byte-identical output to merge=union 1233ms
     ✓ restores a trailing newline so the next append starts on its own line 722ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 565ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 681ms
     ✓ refuses a union that leaves a line which is not JSON 512ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 791ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1027ms
     ✓ refuses a lockfile whose regenerate command fails 679ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1178ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 907ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1038ms
     ✓ refuses and aborts when both sides changed the hand-written region 600ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 666ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 765ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 860ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 576ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 684ms
     ✓ refuses and aborts when a side deleted the install record 624ms
     ✓ refuses a conflicted doc the repo's script does not list 521ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 533ms
     ✓ removes a stale sentinel when the rebase succeeds 774ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 970ms
     ✓ resolves a conflict in each of two replayed commits across rounds 862ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 782ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1067ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 960ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 974ms
     ✓ refuses another feature's plan log and names the rule in the reason 655ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 577ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 950ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 886ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 595ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 863ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 677ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 902ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 553ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 759ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 749ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 918ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1068ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 407ms
       ✓ skips (12) with no anchor 402ms
       ✓ skips (12) when the base is unreachable in this clone 446ms
       ✓ skips (12) when nothing landed since the base 468ms
       ✓ runs (0) with the landed path count once dev moved 794ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 460ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 614ms
         ✓ compares with origin/dev when local dev is behind it 883ms
         ✓ names the ref it skipped on when local dev and origin/dev match 454ms
         ✓ errors (2) when --against is given as well 403ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 790ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 400ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 527ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 816ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1962ms
     ✓ runs exactly one git push 997ms
     ✓ --set-upstream records the upstream 897ms
     ✓ refuses with no branch checked out 656ms
     ✓ --mode=dev refuses a feature checkout 604ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1371ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1424ms
     ✓ --require-ci pushes as-is when dev has not moved 618ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1098ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1974ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 410ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 598ms
     ✓ --mode=abort pushes when the branch has no open PR 498ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 413ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 360ms
     ✓ --open-pr carries the MCP answer and skips gh 553ms
     ✓ --mode=abort on dev pushes plainly without probing 480ms
     ✓ rejects an unknown mode 334ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1410ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 833ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1134ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2188ms
     ✓ skip-ci HEAD on the replay is refused 560ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1353ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1987ms
     ✓ a level local dev is a plain push, recording nothing extra 602ms
     ✓ a record with no commits pushes nothing 494ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 357ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 789ms
     ✓ a rewritten branch is refused, never forced 443ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 706ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 673ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 587ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 562ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 675ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 653ms
     ✓ an up-to-date branch is a no-op 428ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 808ms
     ✓ a fetch that fails exits 10 341ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 448ms
     ✓ scan-diff still reports a new skip when its test … 475ms
     ✓ scan-diff reports a skip moved onto a different t… 490ms
     ✓ scan-diff does not cancel a skip moved between am… 484ms
     ✓ scan-diff does not spend an unchanged duplicate t… 522ms
     ✓ scan-diff recognizes a renamed test file 504ms
     ✓ scan-diff recognizes a suite moved into a differe… 498ms
     ✓ scan-diff does not let unrelated additions hide a… 486ms
     ✓ scan-diff attributes deletion to its old test ins… 485ms
     ✓ scan-diff consumes each moved assertion once and … 491ms
     ✓ scan-diff does not match identical assertions fro… 501ms
     ✓ scan-diff does not match the same leaf test name … 482ms
     ✓ scan-diff does not match a same-named test with d… 468ms
     ✓ scan-diff does not match a same-named test with c… 476ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 450ms
     ✓ --paths with no match exits 1 389ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 305ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 561ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 566ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 402ms
     ✓ --marker reads a diff over 1 MiB 466ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 566ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 498ms
     ✓ scan-diff finds an added skip 485ms
     ✓ scan-diff ignores a skip predating the base 421ms
     ✓ scan-diff reports a disabled test with its line 481ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 446ms
     ✓ scan-diff ignores a removed comment in a test file 411ms
     ✓ scan-diff ignores an assertion moved within the file 412ms
     ✓ scan-diff still reports a removed assertion 485ms
     ✓ scan-diff reports an assertion re-added only outside the test file 512ms
     ✓ scan-diff finds an added pytest mark skip 552ms
     ✓ scan-diff finds an added unittest skip 476ms
     ✓ scan-diff finds an added bare skip call 444ms
     ✓ scan-diff ignores a quoted skip in a documentation file 469ms
     ✓ scan-diff ignores a marker literal in a non-test source file 458ms
     ✓ scan-diff ignores an assertion whose expectation changed 449ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 501ms
     ✓ scan-diff reports a deleted test file 447ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 338ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 947ms
     ✓ a title that already carries the marker is left alone 634ms
     ✓ with no open PR: pushes the marker commit and edits no title 670ms
     ✓ a re-run is deduped: no second marker commit 840ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1026ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 400ms
     ✓ --title-set skips gh entirely 622ms
     ✓ refuses dev and main (exit 21) 308ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 732ms
     ✓ --attempt names the merge round in a fix commit 691ms
     ✓ commits a rewritten and a deleted tracked file 751ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 639ms
     ✓ reports undeclared and runs nothing with no scripts 482ms
     ✓ reports undeclared and runs nothing with an empty script 431ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 566ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 662ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 468ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 652ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 596ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 638ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 641ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1311ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 365ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 157563ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1897ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3379ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1717ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3468ms
     ✓ continues only the explicitly recorded target through the public merge command 2760ms
     ✓ fetches the unseen feature head before classifying the base 1693ms
     ✓ fast forwards the feature before either base path is chosen 3564ms
     ✓ merges divergent feature tips without rebasing either side 2071ms
     ✓ continues the feature merge before starting a dev merge 3673ms
     ✓ publishes local code with a CI running head before bookkeeping 4236ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5700ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3565ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2257ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1717ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2861ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1227ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1311ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3113ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2298ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1508ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 841ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 911ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 513ms
     ✓ Path B once dev moved; --head checks a given commit 826ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1015ms
     ✓ --merge-docs merges dev when docs/ is behind 919ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 789ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1230ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1140ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 934ms
     ✓ --merge-docs skips an empty bkit:generate script 893ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 898ms
     ✓ --merge-docs never merges on dev itself 772ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1015ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 953ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 852ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 854ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 495ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1151ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 909ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1316ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 753ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 982ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1275ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 885ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 997ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 659ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 324ms
     ✓ exits 10 when the fetch fails 322ms
     ✓ refuses --merge-docs with --head, and an unknown --head 396ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 974ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 972ms
     ✓ sync writes --sentinel under a linked folder inside the repository 954ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 941ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 961ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 962ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 522ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 428ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2414ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 726ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 693ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 957ms
     ✓ a failed install stops ship (16) 751ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 744ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 724ms
     ✓ exits 10 when the fetch fails 530ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 430ms
     ✓ preserves unlanded file type changes in the shared landed comparison 454ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1011ms
     ✓ names only the file whose branch version never reached dev 928ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 881ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1098ms
     ✓ a path under a directory named : that dev never touched is not reported landed 422ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 374ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1893ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1982ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1939ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2034ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4128ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4827ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 794ms
     ✓ local: names unpushed dev as the cause when the branch carries it 879ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 977ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1865ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1874ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1460ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7255ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1968ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2070ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1783ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1653ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 880ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2913ms
     ✓ land removes the worktree when only the copied .env is untracked 2455ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2195ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2237ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3318ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2157ms
     ✓ landPr refuses a main-based PR without retrying 600ms
     ✓ landPr refuses when the PR base is unknown 588ms
     ✓ PR not open (closed): stops (17) at once, no retry 862ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 177856ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 446ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1416ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 323ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 616ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 360ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 647ms
       ✓ a new run in the same chat gets its own session row 410ms
       ✓ names the host with no session field when the host sets no chat-id variable 318ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 604ms
       ✓ workflows start writes a session row with platform unknown when no host is found 515ms
       ✓ a run resumed in another host gets a second session row naming that host 837ms
     ✓ opens the next run after a finished one, and after another workflow's run 369ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 404ms
     ✓ design / plan / build / debug book in the current worktree 367ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 382ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a resumed run prints its last DONE step; a closed decision is not open 360ms
     ✓ openDecision carries the Gate header 326ms
     ✓ openDecision carries the Source changed header 359ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 334ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 592ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 402ms
     ✓ reads Test attempt from a tests pause 315ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 700ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 851ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 827ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 811ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 556ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1793ms
     ✓ --flush with nothing to record commits and pushes nothing 1002ms
     ✓ --flush carries the named worktree's logs into the dev commit 1990ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2206ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2721ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2848ms
     ✓ closePr titles the PR by the record it carries 2587ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15219ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4430ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3042ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2324ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1771ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1845ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1725ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2218ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2643ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12668ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1876ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1854ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2496ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1619ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1646ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1896ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1826ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2066ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1689ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1835ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1715ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2824ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2875ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3071ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2041ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1861ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2876ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1968ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1942ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 536ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 395ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 564ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 566ms
       ✓ --ref, no push → route stop, no message 315ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 533ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1822ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2275ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1416ms
     ✓ --push commits in the named worktree, not the checkout it runs from 746ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4001ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 532ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 383ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 994ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 351ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1593ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1536ms
       ✓ a run closed by workflow-failed keeps no parked copy 1490ms
       ✓ a run closed by workflow-done keeps no parked copy 1560ms
       ✓ a FAILED run gets no row 1562ms
       ✓ a DONE run gets no row 1555ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1447ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 402ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 988ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 394ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 762ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 340ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1091ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 346ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 344ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 395ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 472ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 75374ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 572ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 314ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 315ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 533ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 803ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 333ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1101ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 410ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 754ms
     ✓ finishes a CI round only with its own failed job count 387ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 309ms
     ✓ reports a failed commit with exit 8 without writing the row 416ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 394ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 465ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 483ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 412ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 362ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 502ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 816ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 486ms
     ✓ --post needs --number; without --post there is no tracker key 321ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 410ms
     ✓ a step that is not a code step never runs bkit:generate 386ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 798ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 885ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 855ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 488ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 916ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1062ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 629ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 680ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 522ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 696ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 539ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 601ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 552ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 832ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 513ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1003ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 366ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 405ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 343ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 681ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 877ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 535ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 405ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 581ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 410ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 562ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2679ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1026ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 889ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 343ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 335ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 331ms
     ✓ a log under the outbox is named main-checkout relative in the record 336ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 746ms
     ✓ numbers runs within the workflow's active run and per step 740ms
     ✓ tests run --file records the tested snapshot on its test-run row 321ms
     ✓ a FAIL test-run row records each failing case as file and name 320ms
     ✓ a PASS test-run row records no failed tests 737ms
     ✓ preserves the formal result when local evidence capture is unavailable 930ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 905ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 717ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1006ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 691ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 452ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 513ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 490ms
     ✓ a deleted file that no file mentions passes and the log says so 389ms
     ✓ a failed importer search runs the whole check 459ms
     ✓ --changed-since=feature-base starts at the feature's start commit 497ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 462ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 444ms
   ✓ bkit tests red / green (61)
     ✓ a file that fails to load is a red of kind red-not-loaded 326ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 314ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 388ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 585ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 712ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 318ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 337ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 457ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 443ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 458ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 565ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 307ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 598ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 388ms
     ✓ green: lists each gap kind, with the runner output 383ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 713ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 420ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 407ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 364ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1143ms
   ✓ bkit tests run — status lock and compatibility publication (5)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 800ms
     ✓ a CI selection keeps the failed job names, capstone left out 406ms
     ✓ filters branch and PR discovery by configured workflow and exact head 443ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1006ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 894ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 771ms
     ✓ checks the named repository base and fails closed on missing evidence 330ms
     ✓ rejects MCP capstone jobs belonging to another run 317ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 344ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 405ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 573ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 942ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 407ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 384ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 397ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 515ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 519ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 546ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 523ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 349ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1379ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 361ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 482ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ derives handoff decisions from persisted poll observations and target identity 1326ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 304ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 311ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 320ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 316ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 915ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1063ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 721ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 716ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 822ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 476ms
     ✓ runs the full gate for replayed debug code 612ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 985ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 822ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 850ms
     ✓ a push that fails without a server answer is returned once, never retried 732ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1170ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 804ms
     ✓ lands from a clone whose fetch refspec omits dev 792ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 853ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43354ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 532ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 309ms
     ✓ passes when the change only resolves findings 311ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 303ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 1043ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 570ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 618ms
     ✓ exits 4 on a dropped net field instead of silently passing 425ms
   ✓ bkit ci slop — large reports (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4750ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1129ms
     ✓ a genuinely new finding fails the gate 1179ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 911ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 729ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 523ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 615ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 307ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 482ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ check run with --preserve-symlinks-main through a symlinked script path exits 1 above the ceiling 361ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 682ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 507ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 418ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 383ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 476ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1435ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4022ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2728ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1012ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1234ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 753ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2418ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1194ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1286ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1151ms
     ✓ counts files committed since --base 577ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1143ms
     ✓ runs nothing and exits 0 when no file changed 556ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 445ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 38945ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2407ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2402ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1975ms
     ✓ does not fall back through a malformed later success receipt 1237ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1057ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1047ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1212ms
     ✓ a gate that has not finished leaves no failed receipt 660ms
     ✓ the restore step leaves another worktree's .failed file alone 632ms
     ✓ a pending attempt whose process is gone is not treated as running 2446ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2408ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 563ms
     ✓ does not record a committed tree 522ms
     ✓ records no proof for a failed gate or lighter gate 1060ms
     ✓ requires integration proof when integration is declared 1149ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2124ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 392ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1237ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 346ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 8844ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 396ms
     ✓ counts commits behind origin/dev and the divergence age 310ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 495ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 349ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 499ms
     ✓ retries a failed create once, and exits 5 when it fails twice 322ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1818ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 309ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 301ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 308ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 7863ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 572ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 984ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 313ms
     ✓ challenge gate without --base sizes only the branch's own lines 389ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 413ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1382ms
     ✓ a refused dev push is logged, never fails the close 1364ms
     ✓ an unreachable remote is logged, never fails the close 470ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 318ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1339ms
     ✓ runGit names ENOBUFS when output passes the limit 780ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 805ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1081ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 479ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1845ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 367ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4315ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 6846ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 555ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 345ms
     ✓ follows summary cursors even when the first page is shorter than the limit 474ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 354ms
     ✓ reports an unread remainder at the page cap 452ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 342ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 335ms
     ✓ follows summary cursors even when the first page is shorter than the limit 557ms
     ✓ reports excluded intervals as unread even when pagination finishes 369ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 429ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 315ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2746ms
> [bkit] TRUNCATED HERE — 975 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 384 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 3205ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 461ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 376ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 543ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1885ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 364ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 520ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (135 tests) 758ms
> [bkit] TRUNCATED HERE — 95 lines omitted. Dropped content was NOT read.
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1304ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1098ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 172 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1437ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 308ms
     ✓ limits execSync and execFileSync the same way 608ms
     ✓ stops a child that ignores SIGTERM at the remaining time 306ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 791ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1697ms
   ✓ .bkit/templates/context/ (92)
     ✓ bkit-github.md: github self-skips with no credentials 416ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1496ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 460ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 616ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-qDsr1D/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-VlrNFZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-g0QogN/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3aiUdf/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vR6C1s/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Q38QBh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 509ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1227ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 811ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 302ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 484ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 408ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 232ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 123ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 379ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 259ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 349ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 297ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 689ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 476ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 347ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 449ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 436ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 140ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 337ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 196ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1917ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1506ms
     ✓ unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly 346ms
(node:79259) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:79259) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 135ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 221ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 162ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 298ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 191ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 118ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 340ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 133ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 142ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 174ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 140ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 287ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 274ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 185ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 78ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 129ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 258ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-McjSQl/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 189ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 168ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 118ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 113ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 83ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 93ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 171ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 179ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 100ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 110ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 64ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 172ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 133ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 52ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 120ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 167ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 144ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 33ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 104ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 92ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 90ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 95ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 74ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 76ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 49ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 280ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 98ms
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

 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 100ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 65ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 80ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 89ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 61ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 74ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 59ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 62ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798284752041.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798284752045.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798284752046.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798284752079.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 62ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 99ms
(node:82201) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:82201) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:82201) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:82201) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 122ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 78ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 56ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 31ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 28ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (150 tests) 160ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 26ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 20ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 29ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 28ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 74ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 28ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 20ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 17ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 18ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 17ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  206 passed (206)
      Tests  10610 passed | 3 skipped (10613)
   Start at  21:26:13
   Duration  382.46s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798284063951-85377-6813f076ed52-R1LlMw/reports/vitest-96246.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798284063951-85377-6813f076ed52-R1LlMw/reports/node-96241.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (114.072958ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (492.737ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (113.755042ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (532.784958ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (574.252167ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (561.731166ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (635.262167ms)
    ✔ direct cancellation waits for SIGTERM cleanup (204.413417ms)
    ✔ shell cancellation waits for SIGTERM cleanup (326.158583ms)
    ✔ direct cancellation waits for SIGINT cleanup (199.245708ms)
    ✔ shell cancellation waits for SIGINT cleanup (306.805416ms)
    ✔ direct cancellation waits for SIGHUP cleanup (207.4105ms)
    ✔ shell cancellation waits for SIGHUP cleanup (333.387208ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (469.466416ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1264.611334ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1186.296291ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1512.86425ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (188.849167ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (952.660334ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (198.816167ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (326.934166ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (196.008667ms)
  ✔ live-process (10180.997084ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3768.850584ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9920.252792ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (462.766875ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1077.066167ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3688.66825ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (975.466083ms)
    ✔ preserves arguments, output and nonzero exit status (187.907792ms)
    ✔ runs an entire shell chain and retains its failure (129.257709ms)
    ✔ reports a missing command as 127 (117.989166ms)
    ✔ requires a command (98.190209ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1453.066375ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (684.908458ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (378.309166ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1502.056708ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1320.576792ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (59.854083ms)
    ✔ --hold-s and --grace-s need whole numbers (264.631667ms)
    ✔ holds a real macOS assertion only while the command runs (184.827208ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3067.248166ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4490.136417ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3675.375333ms)
  ✔ worker-pool (19854.099959ms)
  ✔ ships a command-scoped sleep prevention wrapper (52.196042ms)
✔ bkit-test-awake (19857.418625ms)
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
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2575.180709ms)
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
✔ scripts/ci/bkit-check-capstone.test.mjs (507.183334ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (117.016042ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (560.904958ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (548.657542ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (548.365083ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (649.326291ms)
    ✔ direct cancellation waits for SIGTERM cleanup (199.00275ms)
    ✔ shell cancellation waits for SIGTERM cleanup (317.155167ms)
    ✔ direct cancellation waits for SIGINT cleanup (183.336917ms)
    ✔ shell cancellation waits for SIGINT cleanup (307.28825ms)
    ✔ direct cancellation waits for SIGHUP cleanup (196.09925ms)
    ✔ shell cancellation waits for SIGHUP cleanup (326.457584ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (462.7735ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1278.786417ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1139.1805ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1524.08225ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (199.792ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (946.285459ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (178.017709ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (290.740375ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (194.340583ms)
  ✔ live-process (10053.272541ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3751.844375ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9922.457334ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (441.953833ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1056.939959ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3682.854917ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1021.172708ms)
    ✔ preserves arguments, output and nonzero exit status (200.254875ms)
    ✔ runs an entire shell chain and retains its failure (102.6315ms)
    ✔ reports a missing command as 127 (149.837667ms)
    ✔ requires a command (95.7155ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1429.709958ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (717.80475ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (367.495083ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1489.385917ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1301.088917ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (67.837833ms)
    ✔ --hold-s and --grace-s need whole numbers (270.321125ms)
    ✔ holds a real macOS assertion only while the command runs (191.726958ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3082.215292ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4416.732667ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3699.202208ms)
  ✔ worker-pool (19912.674167ms)
  ✔ ships a command-scoped sleep prevention wrapper (38.374375ms)
✔ bkit-test-awake (19915.685459ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (2.070416ms)
✔ gives the bats limit in whole seconds, 30 under CI (0.406042ms)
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
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2728.680333ms)
✔ format skips a changed symlink instead of failing on it (1417.32ms)
✔ format still fails a changed regular file prettier would rewrite (1310.457209ms)
✔ passes the limit args to the node --test stage (1729.676083ms)
✔ a changed workflow or prompt file runs the text ceiling test (69244.967833ms)
✔ a changed or deleted rules master runs the text ceiling test (67.363459ms)
✔ a deleted tracked prompt file runs the text ceiling test (58.028166ms)
✔ a missing ceiling test file fails the named stage when a text path changed (43.888125ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (56.802667ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (48.284208ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (20.085416ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1314.956375ms)
✔ prose stage passes on a clean changed covered .md file (987.417708ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (729.577833ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (897.954792ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3746.644916ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1767.926416ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1520.113166ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (8.248292ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1497.558792ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (173.326792ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (729.992083ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (376.441084ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (366.649667ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (327.300458ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (520.885ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (464.379625ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (519.317667ms)
ℹ tests 118
ℹ suites 6
ℹ pass 118
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 85491.208583

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798284063951-85377-6813f076ed52-R1LlMw/reports/bats-RaMjCb tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 388 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 177 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 201 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 205 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 226 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 231 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 197 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 252 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 264 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 270 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 338 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 270 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 310 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 297 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 970 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 858 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 361 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 437 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 454 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 468 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 421 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 334 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 396 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 647 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 40 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 40 ms
ok 27 stub: the response selector is cleared before running its body # in 41 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 45 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 57 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 45 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 37 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 50 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 35 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 79 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 141 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 764 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 377 ms
ok 38 refresh drops a file deleted in the index from the build # in 288 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 367 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 159 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 113 ms
ok 42 an absent doc is built from the starter # in 88 ms
ok 43 a doc with one marker stops the run and is not written # in 89 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 85 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 102 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 112 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/commands/ci/push-gate.test.ts .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/guard.integration.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/manifest.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/install/modules/cursor.ts .bkit/core/engi … [bkit] line shortened, 156 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/docs.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/bkit-build/SKILL.md .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.agents/rules.md .bkit/core/.bkit/install.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/machine-lock.integra … [bkit] line shortened, 4609 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-install-skills.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/workflows/bkit-build.md --glob=CHANGELOG.md --glob=DETAILS.md --glob=docs/architecture.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 25 files.
passed: true
skipped: null
files: 25

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1948 of 4558 lines (162 KB of 393 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
