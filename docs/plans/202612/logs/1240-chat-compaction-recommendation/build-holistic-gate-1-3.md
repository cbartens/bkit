
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 89149ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20062ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2433ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2684ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1309ms
     ✓ node — with no report path the test file is left as it was 19912ms
     ✓ bats — with no report path the test file is left as it was 2397ms
     ✓ node — with no report path the test file is left as it was 2657ms
     ✓ vitest — with no report path the test file is left as it was 1426ms
     ✓ a run naming files of two kinds is refused as a usage error 654ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 877ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1012ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 592ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 515ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 920ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 817ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30874ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 141194ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1566ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3167ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2520ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3227ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5441ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2617ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1329ms
     ✓ uses tested on a local formal row with no source discriminator 3186ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 5899ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4644ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6455ms
     ✓ diagnostic comparison runs each unchanged failed file once 2155ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1667ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 897ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1399ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1929ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2926ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1631ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6156ms
     ✓ does not attribute a later report generation to the original suite 2516ms
     ✓ compares distinct classes in one file with one runner invocation 2912ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5778ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1579ms
     ✓ keeps gate generations separate across resume and reused log retries 3645ms
     ✓ recognizes passing reports and custom logs by captured provenance 2218ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 5608ms
     ✓ rejects source edits and unsafe generated output claims 9523ms
     ✓ invalidates passing observations when source or capture changes during comparison 5948ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2723ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 873ms
     ✓ a failing file absent at the base commit is the branch's 732ms
     ✓ an undeclared bkit:test:file reads unknown 500ms
     ✓ a failed base install reads unknown and removes the worktree 485ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 665ms
     ✓ copies the worktreeCopy entries into the base checkout 641ms
     ✓ a base file run that writes no report reads unknown 650ms
     ✓ a passing CI run at the exact base sha settles none without a local run 341ms
     ✓ a CI run that cannot settle the base falls back to the local run 3977ms
     ✓ a pull_request-event CI run at the base sha does not settle none 726ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 671ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 627ms
     ✓ the base test run does not inherit the hooks-off git config 783ms
     ✓ adopt follows the run's runtimeWorktrees 1471ms
     ✓ worktreeInstall off reads unknown 324ms
     ✓ preserves pinned plain base numbers and nested-report case order 3082ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 3243ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 7607ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 4326ms
     ✓ refuses to overwrite a symlink target at --out 3007ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1548ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3023ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 272483ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1140ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 445ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 509ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 489ms
       ✓ workflows start writes a session row with platform unknown when no host is found 552ms
       ✓ a run resumed in another host gets a second session row naming that host 856ms
     ✓ opens the next run after a finished one, and after another workflow's run 332ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 385ms
     ✓ design / plan / build / debug book in the current worktree 352ms
     ✓ --lock-held checks the lock is ours 363ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 317ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 547ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 532ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1203ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 396ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 359ms
     ✓ aborts a rebase only when one is in progress 556ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 397ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 441ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 943ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 315ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 311ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 869ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 876ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 465ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 456ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 446ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 449ms
     ✓ skips an error file in the log folder that is a directory 431ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 444ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 434ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 426ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 376ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 391ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 581ms
       ✓ counts subagents of an earlier chat the run's session rows name 598ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 649ms
       ✓ records no context block, and still closes, outside a Claude Code session 691ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 609ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 606ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 632ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 535ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 814ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 564ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 576ms
     ✓ records ending held and publish false on the workflow-done row 639ms
     ✓ defaults the close row to ending done 553ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 570ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 567ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 596ms
     ✓ always writes the telemetry, whatever the runtime 580ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 404ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 510ms
     ✓ an unwritable stats path is logged and never fails the close 509ms
     ✓ appends the completeness row before the workflow-done row 591ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 650ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 603ms
     ✓ writes one completeness row per close 985ms
     ✓ leaves out the previous run's rows that share a second with this run's start 554ms
     ✓ still closes when the completeness check throws 580ms
     ✓ still closes when the completeness row write throws 597ms
     ✓ ship: run.pr, size of the squash commit, and coverage 683ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 974ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 598ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 568ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 724ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 747ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 829ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 699ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 775ms
     ✓ --record-step writes the close step's row before workflow-done 521ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 575ms
     ✓ --number without --outbox is a usage error 542ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 685ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 702ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 713ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 813ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 607ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1518ms
     ✓ --flush with nothing to record commits and pushes nothing 827ms
     ✓ --flush carries the named worktree's logs into the dev commit 1496ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1978ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2261ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2022ms
     ✓ closePr titles the PR by the record it carries 1960ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14195ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3032ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3597ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2361ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2120ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2153ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2155ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2229ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3290ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13346ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2204ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2193ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3217ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2105ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2220ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2753ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2521ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2663ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2227ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2679ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2188ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3609ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3727ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3631ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2743ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2260ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3484ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2395ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2661ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 849ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 547ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 626ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 592ms
       ✓ --ref, no push → route stop, no message 349ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 517ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2030ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2183ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1802ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2417ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1812ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1922ms
     ✓ --push on dev never carries a row whose references name another feature 1880ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1386ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3363ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1565ms
     ✓ --push commits in the named worktree, not the checkout it runs from 824ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2365ms
     ✓ preserves unlanded file deletions and ledger additions on close 4240ms
     ✓ preserves dirty work and uncertain branch evidence during close 4297ms
     ✓ preserves a local feature ref changed after its cleanup proof 4211ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2169ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1900ms
     ✓ a close that landed releases the lock 2025ms
     ✓ removes the worktree before it releases the lock 2035ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2851ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14080ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4355ms
       ✓ closePr refuses when the PR base is unknown 2506ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1845ms
   ✓ bkit workflows links (2)
     ✓ names the branch, not the remote-tracking ref, in each URL 516ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 675ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 672ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 307ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 980ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 373ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 432ms
     ✓ a second run's record does not let this FID's close commit 449ms
     ✓ record is present after workflows close and before the push 1185ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1819ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1862ms
       ✓ a run closed by workflow-failed keeps no parked copy 2125ms
       ✓ a run closed by workflow-done keeps no parked copy 1803ms
       ✓ a FAILED run gets no row 1777ms
       ✓ a DONE run gets no row 2055ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1614ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 340ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 348ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 874ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 535ms
     ✓ puts each --line after the summary, in flag order 552ms
     ✓ --summary prints the file and keeps a copy in --outbox 492ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 510ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 409ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 276593ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1999ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 74431ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1040ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 800ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 722ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1041ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1122ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1741ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 874ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 601ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 378ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 649ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 611ms
     ✓ design installs dependencies like build and debug 661ms
     ✓ plan installs dependencies like build and debug 663ms
     ✓ design stops on a failed install (5) 654ms
     ✓ plan stops on a failed install (5) 669ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 716ms
     ✓ tracks origin/feat/{fid} when only the remote has it 865ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 697ms
     ✓ reports a package manager that could not run (127) apart from a failed install 914ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2036ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3384ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3162ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2408ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2408ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2205ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2787ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2280ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1447ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1526ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1456ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1338ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2338ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2364ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2367ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2374ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2317ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2538ms
     ✓ build: a leftover in a path with a space is set aside 2444ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2286ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1926ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2440ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2551ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2080ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2614ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2384ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2070ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1891ms
     ✓ build: restoring a file over a fully saved directory succeeds 1801ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1812ms
     ✓ build: saves an ignored submodule commit alone 2866ms
     ✓ build: saves an ignored submodule commit beside a source edit 3655ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3680ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3192ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2599ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1699ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1533ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1843ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1891ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2217ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2125ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2010ms
     ✓ build: honors a stable excludes file with different case in the config 1746ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1337ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2308ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1895ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2162ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1757ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1776ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3029ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1750ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1803ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1830ms
     ✓ build: a submodule with a changed commit survives resume 3137ms
     ✓ build: a submodule with an inner edit survives resume 2882ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1885ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2504ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2092ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1945ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2350ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 411ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1725ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1895ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1764ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2217ms
     ✓ commits leftovers when a copy entry points outside the checkout 2156ms
     ✓ never commits the entries setup copies in from the main checkout 1918ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2148ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1101ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1045ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1120ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1171ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1419ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1092ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1254ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1651ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1992ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 654ms
     ✓ leaves a clean worktree's history alone 1754ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2174ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2384ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2300ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2536ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2449ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2169ms
     ✓ does not mark a resumed worktree it did not create 861ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 733ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 508ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 423ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 326ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 326ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 702ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 973ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1525ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 791ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 282594ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 345ms
     ✓ rejects missing explicit and ambiguous existing branch selections 353ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 590ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 540ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 403ms
     ✓ a refused --continue carries git's own reason 478ms
     ✓ --file records nothing for a refused rebase 361ms
     ✓ refuses a code conflict and aborts the rebase on the spot 409ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 413ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 379ms
     ✓ produces byte-identical output to merge=union 1216ms
     ✓ restores a trailing newline so the next append starts on its own line 666ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 685ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 893ms
     ✓ refuses a union that leaves a line which is not JSON 579ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 597ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 550ms
     ✓ refuses a lockfile whose regenerate command fails 504ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 884ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 802ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 767ms
     ✓ refuses and aborts when both sides changed the hand-written region 502ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 640ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 637ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 877ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 457ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 557ms
     ✓ refuses and aborts when a side deleted the install record 488ms
     ✓ refuses a conflicted doc the repo's script does not list 382ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 396ms
     ✓ removes a stale sentinel when the rebase succeeds 562ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 731ms
     ✓ resolves a conflict in each of two replayed commits across rounds 618ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 643ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 912ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 667ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 706ms
     ✓ refuses another feature's plan log and names the rule in the reason 478ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 473ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 759ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 695ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 467ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 711ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 484ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 675ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 550ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 619ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 635ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 722ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 866ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 414ms
       ✓ skips (12) with no anchor 445ms
       ✓ skips (12) when the base is unreachable in this clone 447ms
       ✓ skips (12) when nothing landed since the base 429ms
       ✓ runs (0) with the landed path count once dev moved 817ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 431ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 496ms
         ✓ compares with origin/dev when local dev is behind it 741ms
         ✓ names the ref it skipped on when local dev and origin/dev match 414ms
         ✓ errors (2) when --against is given as well 371ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 807ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 500ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 608ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 742ms
     ✓ runs exactly one git push 820ms
     ✓ --set-upstream records the upstream 604ms
     ✓ refuses with no branch checked out 407ms
     ✓ --mode=dev refuses a feature checkout 391ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1059ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1748ms
     ✓ --require-ci pushes as-is when dev has not moved 699ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1252ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1828ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 469ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 491ms
     ✓ --mode=abort pushes when the branch has no open PR 592ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 479ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 433ms
     ✓ --open-pr carries the MCP answer and skips gh 620ms
     ✓ --mode=abort on dev pushes plainly without probing 628ms
     ✓ rejects an unknown mode 434ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1813ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 971ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1137ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2369ms
     ✓ skip-ci HEAD on the replay is refused 760ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1697ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 677ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1035ms
     ✓ a fetch that fails exits 10 436ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 521ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 517ms
     ✓ scan-diff attributes deletion to its old test ins… 547ms
     ✓ scan-diff consumes each moved assertion once and … 493ms
     ✓ scan-diff does not match identical assertions fro… 503ms
     ✓ scan-diff does not match the same leaf test name … 479ms
     ✓ scan-diff does not match a same-named test with d… 524ms
     ✓ scan-diff does not match a same-named test with c… 469ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 520ms
     ✓ --paths with no match exits 1 498ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 377ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 618ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 677ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 587ms
     ✓ scan-diff ignores a removed comment in a test file 606ms
     ✓ scan-diff ignores an assertion moved within the file 648ms
     ✓ scan-diff still reports a removed assertion 603ms
     ✓ scan-diff reports an assertion re-added only outside the test file 597ms
     ✓ scan-diff finds an added pytest mark skip 698ms
     ✓ scan-diff finds an added unittest skip 597ms
     ✓ scan-diff finds an added bare skip call 627ms
     ✓ scan-diff ignores a quoted skip in a documentation file 620ms
     ✓ scan-diff ignores a marker literal in a non-test source file 572ms
     ✓ scan-diff ignores an assertion whose expectation changed 595ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 582ms
     ✓ scan-diff reports a deleted test file 631ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 460ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2841ms
     ✓ publishes local code with a CI running head before bookkeeping 3475ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4420ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3248ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2097ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2768ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1657ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1802ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2436ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1783ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1537ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 994ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1087ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 581ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1429ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1607ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1185ms
     ✓ --merge-docs skips an empty bkit:generate script 1055ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 852ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1533ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1671ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1451ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1456ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1852ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1045ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 519ms
     ✓ exits 10 when the fetch fails 570ms
     ✓ refuses --merge-docs with --head, and an unknown --head 494ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1499ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1305ms
     ✓ sync writes --sentinel under a linked folder inside the repository 876ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 953ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1103ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1379ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1034ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1141ms
     ✓ a failed install stops ship (16) 937ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1021ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 947ms
     ✓ exits 10 when the fetch fails 951ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 531ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2374ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1725ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1799ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 901ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3031ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 482ms
     ✓ reports undeclared and runs nothing with an empty script 514ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 711ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 763ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 587ms
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 44373ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 313ms
     ✓ names each net-new and worsened finding in the log and the JSON 543ms
     ✓ fails on a net score rise with no net count change 362ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 339ms
     ✓ treats a net score at or below 0.001 as float noise 360ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 360ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 375ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 332ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 337ms
     ✓ exits 4 on a dropped net field instead of silently passing 342ms
     ✓ exits 4 on no summary instead of silently passing 369ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3956ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1179ms
     ✓ a genuinely new finding fails the gate 767ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 706ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 715ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 557ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 728ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 356ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 304ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 817ms
     ✓ a CI selection keeps the failed job names, capstone left out 453ms
     ✓ filters branch and PR discovery by configured workflow and exact head 500ms
     ✓ freezes explicit workflow run attempt and all failed job pages 442ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1236ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1114ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1153ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1243ms
     ✓ checks the named repository base and fails closed on missing evidence 426ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 307ms
     ✓ rejects MCP capstone jobs belonging to another run 432ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 353ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 532ms
     ✓ a failed re-trigger push names the cause in the log 339ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 678ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1182ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 537ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 346ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 518ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 730ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 588ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 693ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 854ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 816ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 549ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 450ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 337ms
     ✓ a refused capstone records FAIL with its reason 333ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1229ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 370ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 417ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 308ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 520ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 350ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 339ms
     ✓ --file and --step go together 474ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2042ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 489ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 396ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 443ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 485ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 473ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 427ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 706ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 563ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3059ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1478ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 955ms
   ✓ bkit tests run (14)
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 389ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 395ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 344ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 316ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 843ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 310ms
     ✓ numbers runs within the workflow's active run and per step 1026ms
     ✓ tests run --file records the tested snapshot on its test-run row 359ms
     ✓ a FAIL test-run row records each failing case as file and name 348ms
     ✓ a PASS test-run row records no failed tests 871ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 343ms
     ✓ preserves the formal result when local evidence capture is unavailable 1110ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1027ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 741ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1112ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 837ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 504ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 482ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 478ms
     ✓ a deleted file that no file mentions passes and the log says so 354ms
     ✓ a failed importer search runs the whole check 504ms
     ✓ --changed-since=feature-base starts at the feature's start commit 552ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 443ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 603ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 377ms
     ✓ a failing required push gate leaves the failed marker 309ms
     ✓ uncommitted code blocks the receipt until it is committed 567ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 371ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 402ms
     ✓ a planned test that passes is a vacuous gap, exit 1 470ms
     ✓ a file that fails to load is a red of kind red-not-loaded 360ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 385ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 547ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 791ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1140ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 388ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 372ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 561ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 563ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 585ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 446ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 349ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 838ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 423ms
     ✓ green: lists each gap kind, with the runner output 428ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 772ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 357ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 431ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 409ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 362ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 309ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 450ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 562ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1257ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1437ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1058ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1056ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1324ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 731ms
     ✓ runs the full gate for replayed debug code 851ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1293ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1298ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1063ms
     ✓ a push that fails without a server answer is returned once, never retried 894ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1369ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 982ms
     ✓ lands from a clone whose fetch refspec omits dev 1284ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 36528ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 689ms
     ✓ counts files committed since --base 457ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 683ms
     ✓ runs nothing and exits 0 when no file changed 450ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 459ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1005ms
     ✓ finishes validated CI evidence rounds without local clamp records 367ms
     ✓ finishes a CI round only with its own failed job count 543ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 564ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 340ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 457ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 326ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 341ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 335ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 588ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 545ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 818ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 526ms
     ✓ --post needs --number; without --post there is no tracker key 337ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 501ms
     ✓ a step that is not a code step never runs bkit:generate 466ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1100ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1268ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1008ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 649ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1014ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 912ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1011ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 802ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 666ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 907ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 711ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1094ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 720ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1057ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 631ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1281ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 363ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 449ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 379ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 774ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1146ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 706ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 582ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 806ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 482ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 14635ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3111ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2025ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 744ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 474ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 756ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 706ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4937ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1332ms
     ✓ runGit names ENOBUFS when output passes the limit 625ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 614ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 983ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 322ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 680ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 618ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 602ms
   ✓ bkit challenge merge with the real ledger commands (2)
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 422ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 354ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 400ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 501ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 421ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 445ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 340ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 335ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 343ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 397ms
     ✓ .husky/pre-push: a gate fails → no disk prune 390ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 399ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 368ms
     ✓ a stale register stops the push before any gate runs 338ms
     ✓ bkit check fails → the push stops before any gate runs 322ms
     ✓ the dependency audit runs before any gate, when its script is present 408ms
     ✓ no dependency-audit script → skipped, the gates still run 362ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 539ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 447ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 526ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 488ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 576ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 548ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 585ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 531ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 449ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 429ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 546ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 410ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1108ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1115ms
     ✓ base fetch fails → warns, gates run 1434ms
     ✓ dev push → no PR lookup 1064ms
     ✓ min push of a conflicting PR → blocked 1461ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3835ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3888ms
     ✓ malformed .mcp.json fails install instead of being overwritten 703ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3575ms
> [bkit] TRUNCATED HERE — 1072 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 114 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 751ms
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

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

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

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 809ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 648ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (38 tests) 364ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 170ms
(node:72785) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 149ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 48ms
(node:74692) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:74692) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 62ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 34ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (44 tests) 50ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (303 tests) 60882ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1870ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 644ms
     ✓ finishes a CI round only with its own failed job count 334ms
   ✓ bkit steps done (24)
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 426ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 435ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 333ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 301ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 309ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 384ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 311ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 356ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 645ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 347ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 314ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 524ms
     ✓ writeStepRow refuses when a recorded path changed 549ms
     ✓ writeStepRow appends its commit sha to the record 441ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 417ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 426ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 352ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 458ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 547ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 378ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 342ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 475ms
     ✓ the tests step's finish passes its own group's and taken-over tests 369ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 422ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 373ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 394ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 375ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 354ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 438ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 354ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 411ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 739ms
     ✓ the gaps-remediate and holistic steps build the output too 849ms
     ✓ a step that is not a code step never runs bkit:generate 303ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 590ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 604ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 586ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 525ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 549ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 702ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 599ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 758ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 486ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 445ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 588ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1033ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 395ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 386ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 328ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 474ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 380ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 471ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 393ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 527ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 315ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 621ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 542ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 436ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 601ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 404ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 315ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 418ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 188497ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 361ms
     ✓ rejects missing explicit and ambiguous existing branch selections 348ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 555ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 670ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 418ms
     ✓ a refused --continue carries git's own reason 512ms
     ✓ --file records nothing for a refused rebase 403ms
     ✓ refuses a code conflict and aborts the rebase on the spot 342ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 412ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 358ms
     ✓ produces byte-identical output to merge=union 845ms
     ✓ restores a trailing newline so the next append starts on its own line 471ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 539ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 741ms
     ✓ refuses a union that leaves a line which is not JSON 448ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 611ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 685ms
     ✓ refuses a lockfile whose regenerate command fails 539ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 895ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 763ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 790ms
     ✓ refuses and aborts when both sides changed the hand-written region 522ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 547ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 664ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 812ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 438ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 600ms
     ✓ refuses and aborts when a side deleted the install record 520ms
     ✓ refuses a conflicted doc the repo's script does not list 451ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 368ms
     ✓ removes a stale sentinel when the rebase succeeds 540ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 703ms
     ✓ resolves a conflict in each of two replayed commits across rounds 579ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 555ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 805ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 629ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 641ms
     ✓ refuses another feature's plan log and names the rule in the reason 395ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 414ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 647ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 617ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 393ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 602ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 477ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 590ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 395ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 574ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 573ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 660ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 851ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 323ms
       ✓ skips (12) with no anchor 345ms
       ✓ skips (12) when the base is unreachable in this clone 392ms
       ✓ skips (12) when nothing landed since the base 343ms
       ✓ runs (0) with the landed path count once dev moved 716ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 369ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 478ms
         ✓ compares with origin/dev when local dev is behind it 752ms
         ✓ names the ref it skipped on when local dev and origin/dev match 374ms
         ✓ errors (2) when --against is given as well 313ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 718ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 417ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 578ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 690ms
     ✓ runs exactly one git push 763ms
     ✓ --set-upstream records the upstream 545ms
     ✓ refuses with no branch checked out 407ms
     ✓ --mode=dev refuses a feature checkout 379ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1001ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1692ms
     ✓ --require-ci pushes as-is when dev has not moved 640ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1187ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1452ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 392ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 379ms
     ✓ --mode=abort pushes when the branch has no open PR 463ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 386ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 339ms
     ✓ --open-pr carries the MCP answer and skips gh 434ms
     ✓ --mode=abort on dev pushes plainly without probing 461ms
     ✓ rejects an unknown mode 348ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1614ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 725ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 719ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1423ms
     ✓ skip-ci HEAD on the replay is refused 408ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1057ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1417ms
     ✓ a level local dev is a plain push, recording nothing extra 508ms
     ✓ a record with no commits pushes nothing 384ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 621ms
     ✓ a rewritten branch is refused, never forced 369ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 596ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 535ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 522ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 511ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 599ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 672ms
     ✓ an up-to-date branch is a no-op 463ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 766ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 361ms
     ✓ scan-diff still reports a new skip when its test … 335ms
     ✓ scan-diff reports a skip moved onto a different t… 312ms
     ✓ scan-diff does not match the same leaf test name … 313ms
     ✓ scan-diff does not match a same-named test with d… 306ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 381ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 405ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 349ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 323ms
     ✓ scan-diff finds an added skip 320ms
     ✓ scan-diff reports a disabled test with its line 302ms
     ✓ scan-diff finds an added pytest mark skip 336ms
     ✓ scan-diff finds an added unittest skip 307ms
     ✓ scan-diff finds an added bare skip call 326ms
     ✓ scan-diff ignores a quoted skip in a documentation file 336ms
     ✓ scan-diff ignores a marker literal in a non-test source file 326ms
     ✓ scan-diff ignores an assertion whose expectation changed 344ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 358ms
     ✓ scan-diff reports a deleted test file 336ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 309ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 777ms
     ✓ a title that already carries the marker is left alone 540ms
     ✓ with no open PR: pushes the marker commit and edits no title 530ms
     ✓ a re-run is deduped: no second marker commit 591ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 677ms
     ✓ --title-set skips gh entirely 415ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 844ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1474ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 827ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1810ms
     ✓ continues only the explicitly recorded target through the public merge command 1214ms
     ✓ fetches the unseen feature head before classifying the base 830ms
     ✓ fast forwards the feature before either base path is chosen 1801ms
     ✓ merges divergent feature tips without rebasing either side 916ms
     ✓ continues the feature merge before starting a dev merge 1620ms
     ✓ publishes local code with a CI running head before bookkeeping 2042ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2833ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1732ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1039ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 915ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1783ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 934ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1121ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1825ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1042ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1024ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 609ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 712ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 386ms
     ✓ Path B once dev moved; --head checks a given commit 552ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 580ms
     ✓ --merge-docs merges dev when docs/ is behind 655ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 714ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 949ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 892ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 766ms
     ✓ --merge-docs skips an empty bkit:generate script 699ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 586ms
     ✓ --merge-docs never merges on dev itself 533ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 755ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 729ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 714ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 699ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 401ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 908ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 979ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1103ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 775ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 969ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1236ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 870ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1009ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 690ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 333ms
     ✓ exits 10 when the fetch fails 327ms
     ✓ refuses --merge-docs with --head, and an unknown --head 369ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 908ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 824ms
     ✓ sync writes --sentinel under a linked folder inside the repository 748ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 773ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 811ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 802ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 431ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 379ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2244ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 637ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 633ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 872ms
     ✓ a failed install stops ship (16) 712ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 744ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 786ms
     ✓ exits 10 when the fetch fails 533ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 387ms
     ✓ preserves unlanded file type changes in the shared landed comparison 382ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 814ms
     ✓ names only the file whose branch version never reached dev 825ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 843ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 928ms
     ✓ a path under a directory named : that dev never touched is not reported landed 407ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 356ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1680ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1786ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1847ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1593ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2848ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3349ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 542ms
     ✓ local: names unpushed dev as the cause when the branch carries it 598ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 709ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1235ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1336ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 999ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3998ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1217ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1040ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 989ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 704ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1728ms
     ✓ land removes the worktree when only the copied .env is untracked 1388ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1550ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1182ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1705ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1174ms
     ✓ landPr refuses a main-based PR without retrying 447ms
     ✓ landPr refuses when the PR base is unknown 488ms
     ✓ PR not open (closed): stops (17) at once, no retry 586ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 453ms
     ✓ --attempt names the merge round in a fix commit 441ms
     ✓ commits a rewritten and a deleted tracked file 460ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 412ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 348ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 409ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 396ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 372ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 387ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 378ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 836ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 193328ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1050ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 548ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 472ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 440ms
       ✓ workflows start writes a session row with platform unknown when no host is found 456ms
       ✓ a run resumed in another host gets a second session row naming that host 665ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 308ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 483ms
   ✓ bkit workflows start — resume facts (12)
     ✓ an OPEN decision of an earlier run never resurfaces 317ms
     ✓ openDecision carries the Source changed header 300ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 453ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1309ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 380ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 361ms
     ✓ aborts a rebase only when one is in progress 497ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 381ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 500ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 309ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1017ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 774ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 809ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 421ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 419ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 379ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 370ms
     ✓ skips an error file in the log folder that is a directory 364ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 383ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 404ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 379ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 341ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 590ms
       ✓ counts subagents of an earlier chat the run's session rows name 524ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 499ms
       ✓ records no context block, and still closes, outside a Claude Code session 543ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 487ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 580ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 514ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 545ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 797ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 501ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 523ms
     ✓ records ending held and publish false on the workflow-done row 520ms
     ✓ defaults the close row to ending done 530ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 517ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 537ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 514ms
     ✓ always writes the telemetry, whatever the runtime 530ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 409ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 507ms
     ✓ an unwritable stats path is logged and never fails the close 474ms
     ✓ appends the completeness row before the workflow-done row 643ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 558ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 637ms
     ✓ writes one completeness row per close 900ms
     ✓ leaves out the previous run's rows that share a second with this run's start 514ms
     ✓ still closes when the completeness check throws 560ms
     ✓ still closes when the completeness row write throws 538ms
     ✓ ship: run.pr, size of the squash commit, and coverage 472ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 771ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 455ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 420ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 541ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 548ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 626ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 606ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 659ms
     ✓ --record-step writes the close step's row before workflow-done 390ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 391ms
     ✓ --number without --outbox is a usage error 436ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 415ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 371ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 396ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 411ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 960ms
     ✓ --flush with nothing to record commits and pushes nothing 514ms
     ✓ --flush carries the named worktree's logs into the dev commit 893ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1052ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1346ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1305ms
     ✓ closePr titles the PR by the record it carries 1369ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12937ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2011ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2508ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1249ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1322ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1346ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1324ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1346ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1929ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12059ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1317ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1484ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2010ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1560ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1517ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1609ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1630ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1622ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1473ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1537ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1461ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2259ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2317ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2409ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1588ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1526ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2310ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1604ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1573ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 463ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 354ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 460ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 460ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 387ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1282ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1493ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1191ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1532ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1278ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1388ms
     ✓ --push on dev never carries a row whose references name another feature 1228ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1196ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2195ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1103ms
     ✓ --push commits in the named worktree, not the checkout it runs from 642ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1557ms
     ✓ preserves unlanded file deletions and ledger additions on close 3269ms
     ✓ preserves dirty work and uncertain branch evidence during close 2496ms
     ✓ preserves a local feature ref changed after its cleanup proof 2397ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1343ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1009ms
     ✓ a close that landed releases the lock 1320ms
     ✓ removes the worktree before it releases the lock 1273ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1725ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12609ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2643ms
       ✓ closePr refuses when the PR base is unknown 1211ms
     ✓ leaves a worktree no workflow created, and its branch, in place 956ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 328ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 326ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 496ms
     ✓ record is present after workflows close and before the push 506ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 965ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1014ms
       ✓ a run closed by workflow-failed keeps no parked copy 999ms
       ✓ a run closed by workflow-done keeps no parked copy 891ms
       ✓ a FAILED run gets no row 703ms
       ✓ a DONE run gets no row 691ms
     ✓ failed handover from dev removes the record and keeps recorded paths 603ms

 Test Files  19 passed (19)
      Tests  2105 passed (2105)
   Start at  02:30:58
   Duration  193.93s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797351820028-88043-529a534ef199-3qGghi/reports/vitest-69448.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797351820028-88043-529a534ef199-3qGghi/reports/bats-ibaZYp tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 545 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 226 ms
ok 3 refresh drops a file deleted in the index from the build # in 179 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 233 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 100 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 69 ms
ok 7 an absent doc is built from the starter # in 52 ms
ok 8 a doc with one marker stops the run and is not written # in 50 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 51 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 49 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 51 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1907 of 4028 lines (162 KB of 335 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
