
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 242148ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2278ms
     ✓ isolates two overlapping executed gates sharing requested output paths 5848ms
     ✓ keeps a queue-only contender from changing another gate's evidence 12621ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 10588ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 10423ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 5336ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2548ms
     ✓ uses tested on a local formal row with no source discriminator 6003ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 8040ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7047ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6776ms
     ✓ diagnostic comparison runs each unchanged failed file once 2323ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2126ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 911ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1793ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1626ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2950ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1571ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5970ms
     ✓ does not attribute a later report generation to the original suite 3948ms
     ✓ compares distinct classes in one file with one runner invocation 4642ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7784ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2071ms
     ✓ keeps gate generations separate across resume and reused log retries 3873ms
     ✓ recognizes passing reports and custom logs by captured provenance 2373ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 6081ms
     ✓ rejects source edits and unsafe generated output claims 14428ms
     ✓ invalidates passing observations when source or capture changes during comparison 9761ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 5568ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1778ms
     ✓ a failing file absent at the base commit is the branch's 1121ms
     ✓ no JUnit report reads unknown 540ms
     ✓ an undeclared bkit:test:file reads unknown 1204ms
     ✓ a failed base install reads unknown and removes the worktree 1145ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1392ms
     ✓ copies the worktreeCopy entries into the base checkout 1544ms
     ✓ no origin/dev ref reads unknown 650ms
     ✓ a base file run that writes no report reads unknown 1529ms
     ✓ a missing required flag is a usage error 364ms
     ✓ a passing CI run at the exact base sha settles none without a local run 979ms
     ✓ a CI run that cannot settle the base falls back to the local run 8992ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1419ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 2183ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1585ms
     ✓ the base test run does not inherit the hooks-off git config 2809ms
     ✓ adopt follows the run's runtimeWorktrees 3494ms
     ✓ worktreeInstall off reads unknown 793ms
     ✓ preserves pinned plain base numbers and nested-report case order 7743ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 5865ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 12355ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 8865ms
     ✓ refuses to overwrite a symlink target at --out 6256ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 3734ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 6493ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 103472ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20970ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3301ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2955ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1463ms
     ✓ node — with no report path the test file is left as it was 20414ms
     ✓ bats — with no report path the test file is left as it was 3245ms
     ✓ node — with no report path the test file is left as it was 4004ms
     ✓ vitest — with no report path the test file is left as it was 2342ms
     ✓ a run naming files of two kinds is refused as a usage error 836ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1044ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1600ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 2007ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 2061ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 2767ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1840ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 32617ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (264 tests) 411963ms
   ✓ bkit workflows start (21)
     ✓ warns when the previous run for this fid was holey 428ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1950ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 383ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 333ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 627ms
       ✓ a new run in the same chat gets its own session row 447ms
       ✓ names the host with no session field when the host sets no chat-id variable 504ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 702ms
       ✓ workflows start writes a session row with platform unknown when no host is found 1064ms
       ✓ a run resumed in another host gets a second session row naming that host 1587ms
     ✓ opens the next run after a finished one, and after another workflow's run 1435ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 1603ms
     ✓ design / plan / build / debug book in the current worktree 2874ms
     ✓ refuses when the lock is live, writing no row 853ms
     ✓ --lock-held checks the lock is ours 1265ms
     ✓ rejects an unknown workflow 1359ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 2492ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 2303ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 668ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 920ms
     ✓ an OPEN decision of an earlier run never resurfaces 646ms
     ✓ an OPEN decision mid-build prints its header fields 681ms
     ✓ openDecision carries the Gate header 976ms
     ✓ openDecision carries the Source changed header 793ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 850ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 2148ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 896ms
     ✓ openDecision gate is null without the header 774ms
     ✓ openDecision gate ignores a Gate line below the header 651ms
     ✓ reads Test attempt from a tests pause 537ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2828ms
     ✓ workflows fail before the lock keeps the waiting next label 311ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 571ms
     ✓ merged ship failure preserves label order while replacing stale next labels 609ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 812ms
     ✓ writes no row when status.jsonl does not exist 484ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 526ms
     ✓ aborts a rebase only when one is in progress 1287ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1051ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1182ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 829ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2544ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 735ms
     ✓ --max-exceeded says a handover is due without any sentinel 656ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 562ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 586ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 821ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 401ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 457ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 327ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 547ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 724ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 474ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 459ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 524ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 418ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 428ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 427ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1461ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1181ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 640ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 517ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 544ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 559ms
     ✓ skips an error file in the log folder that is a directory 506ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 495ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 555ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 624ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 424ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 492ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 403ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 329ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 314ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 375ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 597ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 456ms
     ✓ bkit workflows fail treats an empty --next-step as absent 354ms
     ✓ a debug run in SOAK mode always needs a handover 432ms
   ✓ bkit workflows close (30)
     ✓ context peaks (5)
       ✓ records each agent type's peak from the closing Claude Code session 1415ms
       ✓ counts subagents of an earlier chat the run's session rows name 787ms
       ✓ records no context block, and still closes, outside a Claude Code session 789ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 724ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 645ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1064ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 672ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 751ms
     ✓ records ending held and publish false on the workflow-done row 675ms
     ✓ defaults the close row to ending done 628ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 658ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 630ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 650ms
     ✓ always writes the telemetry, whatever the runtime 737ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 467ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 881ms
     ✓ an unwritable stats path is logged and never fails the close 784ms
     ✓ appends the completeness row before the workflow-done row 877ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 701ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 646ms
     ✓ writes one completeness row per close 1375ms
     ✓ leaves out the previous run's rows that share a second with this run's start 667ms
     ✓ still closes when the completeness check throws 607ms
     ✓ still closes when the completeness row write throws 656ms
     ✓ ship: run.pr, size of the squash commit, and coverage 709ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 993ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 634ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 622ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 745ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 730ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 792ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 725ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 798ms
     ✓ --record-step writes the close step's row before workflow-done 615ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 622ms
     ✓ --number without --outbox is a usage error 571ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 768ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 724ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 953ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1002ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1158ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 600ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 770ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3592ms
     ✓ --flush with nothing to record commits and pushes nothing 1168ms
     ✓ --flush carries the named worktree's logs into the dev commit 3199ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2694ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2922ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2643ms
     ✓ closePr titles the PR by the record it carries 2375ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16212ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5138ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6377ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4301ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3582ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4449ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 5019ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5720ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 8119ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 19719ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4945ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3266ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4639ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4380ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4354ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 5549ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 5601ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 5500ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 4326ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 4436ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3881ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4378ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5007ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 6204ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3434ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3279ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4616ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3799ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3283ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 690ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 594ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 913ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 799ms
       ✓ --ref, no push → route stop, no message 393ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 781ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2533ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3315ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2379ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3287ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 3215ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3243ms
     ✓ --push on dev never carries a row whose references name another feature 3091ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 3257ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 7217ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 3705ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1435ms
     ✓ rejects --push with --flush, and --flush outside ship 395ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3547ms
     ✓ preserves unlanded file deletions and ledger additions on close 5197ms
     ✓ preserves dirty work and uncertain branch evidence during close 4431ms
     ✓ preserves a local feature ref changed after its cleanup proof 4312ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1911ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1402ms
     ✓ a close that landed releases the lock 2299ms
     ✓ removes the worktree before it releases the lock 4745ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4644ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15157ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4202ms
       ✓ closePr refuses when the PR base is unknown 2451ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2243ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 302ms
     ✓ names the branch, not the remote-tracking ref, in each URL 312ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 805ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 418ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 403ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 349ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 841ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 353ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1019ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 440ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 512ms
     ✓ a second run's record does not let this FID's close commit 527ms
     ✓ record is present after workflows close and before the push 1031ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2044ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1930ms
       ✓ a run closed by workflow-failed keeps no parked copy 2011ms
       ✓ a run closed by workflow-done keeps no parked copy 1994ms
       ✓ a FAILED run gets no row 1846ms
       ✓ a DONE run gets no row 2120ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1604ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 395ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 384ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 691ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 605ms
     ✓ puts each --line after the summary, in flag order 636ms
     ✓ --summary prints the file and keeps a copy in --outbox 834ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 802ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 303ms
     ✓ a resumed start with another session keeps the run's first link 551ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 365ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 428622ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 3330ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 118148ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1687ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1550ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 846ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1112ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1592ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3016ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1113ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1068ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 694ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1529ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1273ms
     ✓ design installs dependencies like build and debug 989ms
     ✓ plan installs dependencies like build and debug 934ms
     ✓ design stops on a failed install (5) 843ms
     ✓ plan stops on a failed install (5) 810ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 994ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1505ms
     ✓ fails without minting when origin cannot be reached 510ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1153ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1478ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3404ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 6290ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 7981ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 5458ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 5898ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 6494ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 9184ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 6612ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 3081ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3660ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2135ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2192ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 4543ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 4738ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 4990ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 5556ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4916ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 5652ms
     ✓ build: a leftover in a path with a space is set aside 4095ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3317ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 3194ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3066ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2925ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3994ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3955ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3567ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2336ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2875ms
     ✓ build: restoring a file over a fully saved directory succeeds 2347ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2955ms
     ✓ build: saves an ignored submodule commit alone 4543ms
     ✓ build: saves an ignored submodule commit beside a source edit 3562ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4587ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4301ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 4353ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2432ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2623ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 3061ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2752ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 4344ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 5240ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 3941ms
     ✓ build: honors a stable excludes file with different case in the config 3406ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1922ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2771ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2266ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2174ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1996ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1838ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2694ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1550ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1718ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2098ms
     ✓ build: a submodule with a changed commit survives resume 6451ms
     ✓ build: a submodule with an inner edit survives resume 4261ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2855ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3426ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2951ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2226ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2151ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 472ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2032ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1830ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2142ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2904ms
     ✓ commits leftovers when a copy entry points outside the checkout 2512ms
     ✓ never commits the entries setup copies in from the main checkout 2234ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2178ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1170ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1212ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1163ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1161ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1223ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1320ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1376ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1633ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2215ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 658ms
     ✓ leaves a clean worktree's history alone 1765ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2015ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2558ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2841ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3115ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3405ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2440ms
     ✓ does not mark a resumed worktree it did not create 1166ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 920ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 600ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 467ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 371ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 342ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 553ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1201ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1824ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1043ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (288 tests) 95583ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 556ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4936ms
     ✓ requires nonempty unfenced reviewer sections 577ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 536ms
     ✓ requires local evidence for the Build producer named by its clamp log 1017ms
     ✓ finishes validated CI evidence rounds without local clamp records 413ms
     ✓ finishes a CI round only with its own failed job count 653ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 463ms
     ✓ done --group writes group on the row 360ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 617ms
     ✓ reports a failed commit with exit 8 without writing the row 560ms
     ✓ a failed commit leaves no row staged in the index 352ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 486ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 412ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 770ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 450ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 651ms
   ✓ bkit steps finish (31)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 309ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 301ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 484ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 404ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 442ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 841ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 499ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 520ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 389ms
     ✓ --attempt-of checks the row carries the derived counter 304ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 784ms
     ✓ writeStepRow refuses when a recorded path changed 944ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 435ms
     ✓ writeStepRow appends its commit sha to the record 908ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 853ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 327ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 569ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 430ms
     ✓ a step that is not a code step never runs bkit:generate 365ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 919ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1000ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 978ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 750ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 883ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1044ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 758ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 975ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 755ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 943ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 845ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1060ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1142ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1342ms
     ✓ refuses steps done for build-plan-tests in the build workflow 427ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 886ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 641ms
     ✓ refuses a code conflict and aborts the rebase on the spot 878ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1349ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 1738ms
     ✓ produces byte-identical output to merge=union 6434ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 2741ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 2655ms
     ✓ refuses a lockfile whose regenerate command fails 1296ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1754ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1636ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 971ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1237ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1769ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 2071ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1161ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 463ms
       ✓ runs (0) with the landed path count once dev moved 944ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 470ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 881ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1353ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1839ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 528ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 721ms
     ✓ --mode=abort pushes when the branch has no open PR 587ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 493ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 448ms
     ✓ --open-pr carries the MCP answer and skips gh 613ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1064ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1346ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4347ms
     ✓ skip-ci HEAD on the replay is refused 1669ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2696ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 701ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1066ms
     ✓ a fetch that fails exits 10 460ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 620ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 982ms
     ✓ scan-diff attributes deletion to its old test ins… 1009ms
     ✓ scan-diff consumes each moved assertion once and … 1545ms
     ✓ scan-diff does not match identical assertions fro… 1289ms
     ✓ scan-diff does not match the same leaf test name … 948ms
     ✓ scan-diff does not match a same-named test with d… 859ms
     ✓ scan-diff does not match a same-named test with c… 752ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 764ms
     ✓ --paths with no match exits 1 851ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 823ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1546ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1549ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1059ms
     ✓ scan-diff ignores a removed comment in a test file 1088ms
     ✓ scan-diff ignores an assertion moved within the file 1230ms
     ✓ scan-diff still reports a removed assertion 1450ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1255ms
     ✓ scan-diff finds an added pytest mark skip 1431ms
     ✓ scan-diff finds an added unittest skip 1533ms
     ✓ scan-diff finds an added bare skip call 1259ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1341ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1344ms
     ✓ scan-diff ignores an assertion whose expectation changed 1329ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1291ms
     ✓ scan-diff reports a deleted test file 1467ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 956ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6443ms
     ✓ publishes local code with a CI running head before bookkeeping 7620ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7999ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4057ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2581ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4839ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2610ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2295ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3652ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2220ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2274ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1930ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1599ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 931ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1563ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1891ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1513ms
     ✓ --merge-docs skips an empty bkit:generate script 1308ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1877ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2138ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3393ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2212ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3984ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4158ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1601ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 631ms
     ✓ exits 10 when the fetch fails 622ms
     ✓ refuses --merge-docs with --head, and an unknown --head 693ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1643ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1313ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1145ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1192ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1253ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1250ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 845ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 930ms
     ✓ a failed install stops ship (16) 757ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 892ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 978ms
     ✓ exits 10 when the fetch fails 1314ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 852ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2314ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1686ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1596ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 909ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3658ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 900ms
     ✓ reports undeclared and runs nothing with an empty script 831ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 948ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1026ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 688ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 860ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3700ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1166ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1086ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 402ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 378ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 331ms
     ✓ a log under the outbox is named main-checkout relative in the record 308ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1163ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 418ms
     ✓ numbers runs within the workflow's active run and per step 1130ms
     ✓ tests run --file records the tested snapshot on its test-run row 622ms
     ✓ a FAIL test-run row records each failing case as file and name 770ms
     ✓ a PASS test-run row records no failed tests 1313ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 466ms
     ✓ without --file no row is written and the output carries row null 328ms
     ✓ preserves the formal result when local evidence capture is unavailable 1362ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1737ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1264ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1647ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1010ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 616ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 631ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 861ms
     ✓ a deleted file that no file mentions passes and the log says so 463ms
     ✓ a failed importer search runs the whole check 658ms
     ✓ --changed-since=feature-base starts at the feature's start commit 694ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 467ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 425ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 453ms
     ✓ a failing required push gate leaves the failed marker 360ms
     ✓ uncommitted code blocks the receipt until it is committed 691ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 410ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 371ms
     ✓ a file that fails to load is a red of kind red-not-loaded 405ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 477ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 582ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 793ms
     ✓ per-test proof (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 401ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 305ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 322ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 506ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 372ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 658ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 439ms
     ✓ green: lists each gap kind, with the runner output 427ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 807ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 385ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 487ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 509ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 395ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 320ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 397ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 336ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 384ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 444ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 50940ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 682ms
     ✓ names each net-new and worsened finding in the log and the JSON 393ms
     ✓ fails on a net score rise with no net count change 390ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 400ms
     ✓ treats a net score at or below 0.001 as float noise 409ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 421ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 460ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 366ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 343ms
     ✓ exits 4 on a dropped net field instead of silently passing 322ms
     ✓ exits 4 on no summary instead of silently passing 335ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4333ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1238ms
     ✓ a genuinely new finding fails the gate 838ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 873ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 830ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 332ms
     ✓ exits 1 naming the files outside, whatever the commit message says 334ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 661ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 411ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 331ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 949ms
     ✓ a CI selection keeps the failed job names, capstone left out 441ms
     ✓ filters branch and PR discovery by configured workflow and exact head 483ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1325ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1690ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1227ms
     ✓ checks the named repository base and fails closed on missing evidence 438ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 307ms
     ✓ rejects MCP capstone jobs belonging to another run 539ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 423ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 734ms
     ✓ a failed re-trigger push names the cause in the log 563ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1212ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1687ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 707ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 485ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 663ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 604ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 327ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 879ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1051ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 953ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 613ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 428ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 413ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 589ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 515ms
     ✓ CI_DEV refuses the slug "../../etc" (exit 9) 310ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 581ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 556ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 310ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 617ms
     ✓ debug: a failure test run is a failed run 524ms
     ✓ debug: a timed_out test run is a failed run 531ms
     ✓ debug: a startup_failure test run is a failed run 499ms
     ✓ debug: a test run still in progress or cancelled is not returned 382ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 497ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 342ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 862ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 672ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1126ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 820ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 919ms
     ✓ --file and --step go together 583ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4340ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1105ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 728ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 812ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 833ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1044ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1171ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 944ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 469ms
     ✓ fails with a fetch error when there is no origin to rebase onto 683ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 339ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 419ms
     ✓ tells a caller inside the removed worktree where to cd 494ms
     ✓ fails with its own exit code when git cannot remove a marked path 360ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 1503ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1573ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1864ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1965ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2800ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2317ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1381ms
     ✓ runs the full gate for replayed debug code 1701ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2599ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1477ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1736ms
     ✓ a push that fails without a server answer is returned once, never retried 1553ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1737ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1041ms
     ✓ lands from a clone whose fetch refspec omits dev 1397ms
     ✓ build throwing stops the landing and removes the throwaway checkout 339ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 615ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 542ms
     ✓ staging failure: exit 4 and no commit is created, no false success 519ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 635ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 322ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 632ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 321ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 1040ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 327ms
     ✓ refuses a PR from dev, main, or the base itself 328ms
     ✓ retries a failed create once, and exits 5 when it fails twice 323ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1521ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ appends the auto-route marker on an exact bkit:auto label only 404ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 311ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 302ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (40 tests) 23565ms
   ✓ changedFiles (3)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1008ms
     ✓ counts files committed since --base 636ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1003ms
     ✓ runs nothing and exits 0 when no file changed 531ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 544ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3805ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2938ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1136ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 493ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1788ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 395ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 6138ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 306ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1365ms
     ✓ runGit names ENOBUFS when output passes the limit 936ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 899ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 307ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 996ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 23373ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 76 lines omitted. Dropped content was NOT read.
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 365ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 787ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 704ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 546ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 230ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 348ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 320ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 449ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 402ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 333ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 380ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 450ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 386ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 436ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 332ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 327ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 324ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 376ms
     ✓ .husky/pre-push: a gate fails → no disk prune 365ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 378ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 340ms
     ✓ a stale register stops the push before any gate runs 331ms
     ✓ bkit check fails → the push stops before any gate runs 309ms
     ✓ the dependency audit runs before any gate, when its script is present 396ms
     ✓ no dependency-audit script → skipped, the gates still run 340ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 486ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 409ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 498ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 430ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 543ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 496ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 535ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 482ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 351ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 353ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 461ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 474ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 732ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 333ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 353ms
     ✓ no .envrc → no direnv call 423ms
     ✓ direnv not on PATH → gates run, no warning 1037ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1332ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1332ms
     ✓ base fetch fails → warns, gates run 1716ms
     ✓ dev push → no PR lookup 1283ms
     ✓ min push of a conflicting PR → blocked 2600ms
> [bkit] TRUNCATED HERE — 985 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 169 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1841ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1496ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1174ms
(node:93846) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 444ms
 ✓ .bkit/core/engine/shared/chats.test.ts (26 tests) 480ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 295ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 247ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 117ms
(node:96926) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:96926) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 118ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 62ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 11ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 191677ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 485ms
     ✓ install --claude does not write Serena or graphify examples 921ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 615ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 675ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 677ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 588ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1815ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1969ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1952ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3395ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4068ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3775ms
     ✓ malformed .mcp.json fails install instead of being overwritten 639ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2956ms
     ✓ an adopted copy of every template survives upgrade and check 3196ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 3139ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 3181ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1152ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 4744ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2878ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2064ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2907ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 4258ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3518ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2627ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4366ms
     ✓ branded script migration is idempotent and dry-run writes nothing 4054ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2870ms
     ✓ a dry-run hook and CI token migration writes nothing 1391ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3562ms
     ✓ a second check-name migration writes nothing 2970ms
     ✓ a dry-run check-name migration writes and moves nothing 1268ms
     ✓ a second Vale migration and a dry run write nothing 2992ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2276ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2289ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2742ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1991ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1756ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1938ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1812ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1742ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1742ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1904ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2228ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2565ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2391ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1136ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 505ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2139ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2221ms
     ✓ migrates legacy ownership without changing project text or core ownership 3052ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2839ms
     ✓ previews project document migration without mutating the checkout 1531ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2619ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1936ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1893ms
     ✓ install names the missing root lint-staged config under its own log prefix 1683ms
     ✓ check names the missing root lint-staged config under its own log prefix 2149ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2569ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2721ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2329ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1889ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1777ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4323ms
     ✓ upgrade names each retired entry it removed 1912ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1938ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4082ms
     ✓ upgrade over a contained settings file changes only the retired line 2089ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1720ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3280ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 5268ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1988ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1920ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1763ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1808ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 6485ms
     ✓ area migration runs with no tracker and with adoption declined 3552ms
     ✓ customised local guides forms and project rules survive upgrade 1798ms
     ✓ resolved migration repeats with identical repository bytes 2550ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 249389ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 317ms
     ✓ rejects missing explicit and ambiguous existing branch selections 328ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 633ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 660ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 475ms
     ✓ a refused --continue carries git's own reason 648ms
     ✓ --file records nothing for a refused rebase 435ms
     ✓ refuses a code conflict and aborts the rebase on the spot 428ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 613ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 386ms
     ✓ produces byte-identical output to merge=union 876ms
     ✓ restores a trailing newline so the next append starts on its own line 560ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 566ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 816ms
     ✓ refuses a union that leaves a line which is not JSON 486ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 623ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 789ms
     ✓ refuses a lockfile whose regenerate command fails 496ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 817ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 854ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 860ms
     ✓ refuses and aborts when both sides changed the hand-written region 555ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 789ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 885ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1044ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 563ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 618ms
     ✓ refuses and aborts when a side deleted the install record 506ms
     ✓ refuses a conflicted doc the repo's script does not list 481ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 487ms
     ✓ removes a stale sentinel when the rebase succeeds 673ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 864ms
     ✓ resolves a conflict in each of two replayed commits across rounds 713ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 648ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 872ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 664ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 711ms
     ✓ refuses another feature's plan log and names the rule in the reason 407ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 435ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 628ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 590ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 404ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 641ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 459ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 633ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 400ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 567ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 578ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 692ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 844ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 351ms
       ✓ skips (12) with no anchor 363ms
       ✓ skips (12) when the base is unreachable in this clone 396ms
       ✓ skips (12) when nothing landed since the base 394ms
       ✓ runs (0) with the landed path count once dev moved 700ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 371ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 788ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 483ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 664ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 983ms
     ✓ runs exactly one git push 848ms
     ✓ --set-upstream records the upstream 590ms
     ✓ refuses with no branch checked out 457ms
     ✓ --mode=dev refuses a feature checkout 425ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1069ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1798ms
     ✓ --require-ci pushes as-is when dev has not moved 693ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1420ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2008ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 542ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 695ms
     ✓ --mode=abort pushes when the branch has no open PR 644ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 497ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 401ms
     ✓ --open-pr carries the MCP answer and skips gh 585ms
     ✓ --mode=abort on dev pushes plainly without probing 709ms
     ✓ rejects an unknown mode 418ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2400ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1316ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1222ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2331ms
     ✓ skip-ci HEAD on the replay is refused 704ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1821ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2275ms
     ✓ a level local dev is a plain push, recording nothing extra 918ms
     ✓ a record with no commits pushes nothing 614ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 451ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 848ms
     ✓ a rewritten branch is refused, never forced 597ms
     ✓ refuses dev and main with exit 21 and pushes nothing 406ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1048ms
     ✓ refuses a detached HEAD (exit 5) 415ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 920ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 840ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 830ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1079ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 432ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 958ms
     ✓ an up-to-date branch is a no-op 683ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1012ms
     ✓ a fetch that fails exits 10 422ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 506ms
     ✓ scan-diff still reports a new skip when its test … 498ms
     ✓ scan-diff reports a skip moved onto a different t… 438ms
     ✓ scan-diff does not cancel a skip moved between am… 461ms
     ✓ scan-diff does not spend an unchanged duplicate t… 492ms
     ✓ scan-diff recognizes a renamed test file 484ms
     ✓ scan-diff recognizes a suite moved into a differe… 503ms
     ✓ scan-diff does not let unrelated additions hide a… 467ms
     ✓ scan-diff attributes deletion to its old test ins… 466ms
     ✓ scan-diff consumes each moved assertion once and … 509ms
     ✓ scan-diff does not match identical assertions fro… 451ms
     ✓ scan-diff does not match the same leaf test name … 476ms
     ✓ scan-diff does not match a same-named test with d… 512ms
     ✓ scan-diff does not match a same-named test with c… 510ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 481ms
     ✓ --paths with no match exits 1 440ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 335ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 634ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 633ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 505ms
     ✓ --marker reads a diff over 1 MiB 649ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 657ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 616ms
     ✓ scan-diff finds an added skip 592ms
     ✓ scan-diff ignores a skip predating the base 520ms
     ✓ scan-diff reports a disabled test with its line 597ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 534ms
     ✓ scan-diff ignores a removed comment in a test file 556ms
     ✓ scan-diff ignores an assertion moved within the file 552ms
     ✓ scan-diff still reports a removed assertion 549ms
     ✓ scan-diff reports an assertion re-added only outside the test file 521ms
     ✓ scan-diff finds an added pytest mark skip 597ms
     ✓ scan-diff finds an added unittest skip 560ms
     ✓ scan-diff finds an added bare skip call 623ms
     ✓ scan-diff ignores a quoted skip in a documentation file 596ms
     ✓ scan-diff ignores a marker literal in a non-test source file 562ms
     ✓ scan-diff ignores an assertion whose expectation changed 560ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 532ms
     ✓ scan-diff reports a deleted test file 548ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 438ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1080ms
     ✓ a title that already carries the marker is left alone 736ms
     ✓ with no open PR: pushes the marker commit and edits no title 783ms
     ✓ a re-run is deduped: no second marker commit 1012ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1154ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 474ms
     ✓ --title-set skips gh entirely 718ms
     ✓ refuses dev and main (exit 21) 354ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1430ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2626ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1381ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2520ms
     ✓ continues only the explicitly recorded target through the public merge command 1674ms
     ✓ fetches the unseen feature head before classifying the base 1171ms
     ✓ fast forwards the feature before either base path is chosen 2316ms
     ✓ merges divergent feature tips without rebasing either side 1491ms
     ✓ continues the feature merge before starting a dev merge 2589ms
     ✓ publishes local code with a CI running head before bookkeeping 3348ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4250ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2807ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1900ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2876ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3724ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1807ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1648ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2443ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1770ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1930ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1211ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1009ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 539ms
     ✓ Path B once dev moved; --head checks a given commit 923ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1086ms
     ✓ --merge-docs merges dev when docs/ is behind 1206ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1134ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1598ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1578ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1214ms
     ✓ --merge-docs skips an empty bkit:generate script 1469ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1120ms
     ✓ --merge-docs never merges on dev itself 985ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1248ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1418ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1247ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1050ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 564ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1372ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1153ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1719ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1061ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1288ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1643ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1177ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1384ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 970ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 446ms
     ✓ exits 10 when the fetch fails 419ms
     ✓ refuses --merge-docs with --head, and an unknown --head 475ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1217ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1033ms
     ✓ sync writes --sentinel under a linked folder inside the repository 951ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 961ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1021ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 974ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 528ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 442ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2602ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 613ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 680ms
     ✓ a failed install stops ship (16) 669ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1561ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1535ms
     ✓ exits 10 when the fetch fails 1029ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 785ms
     ✓ preserves unlanded file type changes in the shared landed comparison 1063ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1855ms
     ✓ names only the file whose branch version never reached dev 1559ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 831ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 813ms
     ✓ a path under a directory named : that dev never touched is not reported landed 337ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 318ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2275ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1439ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1505ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1535ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2831ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3090ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 417ms
     ✓ local: names unpushed dev as the cause when the branch carries it 480ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 516ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1061ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1114ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 885ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3760ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1019ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1483ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1121ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 590ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1835ms
     ✓ land removes the worktree when only the copied .env is untracked 1711ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1424ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1520ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2154ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1464ms
     ✓ landPr refuses a main-based PR without retrying 503ms
     ✓ landPr refuses when the PR base is unknown 499ms
     ✓ PR not open (closed): stops (17) at once, no retry 597ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 538ms
     ✓ --attempt names the merge round in a fix commit 522ms
     ✓ commits a rewritten and a deleted tracked file 549ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 460ms
     ✓ reports undeclared and runs nothing with no scripts 345ms
     ✓ reports undeclared and runs nothing with an empty script 340ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 436ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 499ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 363ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 468ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 435ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 475ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 478ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (264 tests) 251456ms
   ✓ bkit workflows start (21)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1089ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 331ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 552ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 468ms
       ✓ workflows start writes a session row with platform unknown when no host is found 441ms
       ✓ a run resumed in another host gets a second session row naming that host 690ms
     ✓ --lock-held checks the lock is ours 330ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 430ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 440ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1359ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 404ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 437ms
     ✓ writes no row when status.jsonl does not exist 396ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 304ms
     ✓ aborts a rebase only when one is in progress 740ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 613ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 602ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 369ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1133ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 306ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 367ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 347ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 308ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 902ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 851ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 435ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 399ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 387ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 402ms
     ✓ skips an error file in the log folder that is a directory 391ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 397ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 398ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 423ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 351ms
   ✓ bkit workflows close (30)
     ✓ context peaks (5)
       ✓ records each agent type's peak from the closing Claude Code session 569ms
       ✓ counts subagents of an earlier chat the run's session rows name 564ms
       ✓ records no context block, and still closes, outside a Claude Code session 581ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 542ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 562ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 863ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 533ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 562ms
     ✓ records ending held and publish false on the workflow-done row 546ms
     ✓ defaults the close row to ending done 596ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 643ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 654ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 647ms
     ✓ always writes the telemetry, whatever the runtime 568ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 383ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 570ms
     ✓ an unwritable stats path is logged and never fails the close 521ms
     ✓ appends the completeness row before the workflow-done row 577ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 612ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 605ms
     ✓ writes one completeness row per close 1059ms
     ✓ leaves out the previous run's rows that share a second with this run's start 504ms
     ✓ still closes when the completeness check throws 655ms
     ✓ still closes when the completeness row write throws 728ms
     ✓ ship: run.pr, size of the squash commit, and coverage 728ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1085ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 707ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 564ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 803ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 724ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 776ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 830ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 723ms
     ✓ --record-step writes the close step's row before workflow-done 773ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 806ms
     ✓ --number without --outbox is a usage error 804ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 789ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 748ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 759ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 672ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 503ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1658ms
     ✓ --flush with nothing to record commits and pushes nothing 890ms
     ✓ --flush carries the named worktree's logs into the dev commit 1593ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2027ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2241ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2040ms
     ✓ closePr titles the PR by the record it carries 2039ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14196ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3185ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3361ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2196ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2138ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2046ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2020ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2303ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3118ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13150ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2085ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2212ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2792ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2146ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2094ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2316ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3831ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3355ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2463ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2309ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2308ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3991ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3733ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4079ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2709ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2901ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3720ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2150ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2126ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 650ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 472ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 634ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 595ms
       ✓ --ref, no push → route stop, no message 351ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 450ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1595ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1906ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1560ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1865ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1704ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1548ms
     ✓ --push on dev never carries a row whose references name another feature 1559ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1512ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2598ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1359ms
     ✓ --push commits in the named worktree, not the checkout it runs from 567ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1391ms
     ✓ preserves unlanded file deletions and ledger additions on close 6776ms
     ✓ preserves dirty work and uncertain branch evidence during close 4187ms
     ✓ preserves a local feature ref changed after its cleanup proof 3410ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1381ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1096ms
     ✓ a close that landed releases the lock 1413ms
     ✓ removes the worktree before it releases the lock 1350ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1729ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12368ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3277ms
       ✓ closePr refuses when the PR base is unknown 1359ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1170ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 443ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 476ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 678ms
     ✓ a second run's record does not let this FID's close commit 311ms
     ✓ record is present after workflows close and before the push 597ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1215ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1225ms
       ✓ a run closed by workflow-failed keeps no parked copy 1165ms
       ✓ a run closed by workflow-done keeps no parked copy 1110ms
       ✓ a FAILED run gets no row 1195ms
       ✓ a DONE run gets no row 1225ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1127ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 472ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 384ms
     ✓ puts each --line after the summary, in flag order 353ms
     ✓ --summary prints the file and keeps a copy in --outbox 322ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 304ms

 Test Files  21 passed (21)
      Tests  2179 passed (2179)
   Start at  14:12:03
   Duration  251.81s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797134517493-69124-911b05c1460b-UEhyfa/reports/vitest-80208.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797134517493-69124-911b05c1460b-UEhyfa/reports/bats-XOkNfd tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 520 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 281 ms
ok 3 refresh drops a file deleted in the index from the build # in 234 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 291 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 113 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 77 ms
ok 7 an absent doc is built from the starter # in 57 ms
ok 8 a doc with one marker stops the run and is not written # in 57 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 58 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 56 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 54 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1948 of 4045 lines (163 KB of 332 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
