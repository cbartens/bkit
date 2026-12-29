
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 221313ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1929ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4050ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3918ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 4311ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6916ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3895ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1835ms
     ✓ uses tested on a local formal row with no source discriminator 4733ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 9443ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 7145ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 9959ms
     ✓ diagnostic comparison runs each unchanged failed file once 2766ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2227ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1294ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1842ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2440ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4111ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2305ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 7749ms
     ✓ does not attribute a later report generation to the original suite 3785ms
     ✓ compares distinct classes in one file with one runner invocation 3762ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7832ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2785ms
     ✓ keeps gate generations separate across resume and reused log retries 6061ms
     ✓ recognizes passing reports and custom logs by captured provenance 3960ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 9440ms
     ✓ rejects source edits and unsafe generated output claims 14941ms
     ✓ invalidates passing observations when source or capture changes during comparison 11952ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 6849ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1447ms
     ✓ a failing file absent at the base commit is the branch's 771ms
     ✓ no JUnit report reads unknown 352ms
     ✓ an undeclared bkit:test:file reads unknown 652ms
     ✓ a failed base install reads unknown and removes the worktree 702ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1018ms
     ✓ copies the worktreeCopy entries into the base checkout 1001ms
     ✓ no origin/dev ref reads unknown 488ms
     ✓ a base file run that writes no report reads unknown 1051ms
     ✓ a passing CI run at the exact base sha settles none without a local run 631ms
     ✓ a CI run that cannot settle the base falls back to the local run 5687ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1533ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1019ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1112ms
     ✓ the base test run does not inherit the hooks-off git config 1030ms
     ✓ adopt follows the run's runtimeWorktrees 2244ms
     ✓ worktreeInstall off reads unknown 548ms
     ✓ preserves pinned plain base numbers and nested-report case order 5510ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 5175ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 12802ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 7755ms
     ✓ refuses to overwrite a symlink target at --out 5411ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 3292ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5594ms
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (79 tests) 297410ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 4244ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 374ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 2487ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 3155ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 2570ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 2270ms
       ✓ label removed gives label-absent, skip and a summary row 2121ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 2528ms
       ✓ jira marker AB2-12 dispatches 1426ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 1549ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 1625ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 2619ms
       ✓ %s fetch output is unreadable reason=output-unparseable 2446ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 528ms
       ✓ feat branch with no marker and no feature row gives no-issue 1488ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 4161ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 2136ms
       ✓ dev subject naming several issues is a no-FID no-op 2424ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 518ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 2786ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 2900ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 6258ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 4038ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 1107ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2728ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 2389ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 5187ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 381ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1426ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1317ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 2725ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 1753ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1306ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1411ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1421ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 2307ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 3145ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 2919ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2635ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 2905ms
       ✓ a branch with no status.jsonl dispatches as before 2386ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 3598ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 7609ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 5418ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 6079ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 6286ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 3269ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 3630ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 5001ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (8)
     ✓ both CI triggers skip an unanswered build and report waiting 17487ms
     ✓ CI success routes ship to the answered build 12623ms
     ✓ CI failure routes debug to the answered build 18888ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 55486ms
     ✓ recent activity permits only a released and answered build to resume 20451ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 16204ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 10099ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 8104ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (201 tests) 318099ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 464ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1618ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 408ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 708ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 364ms
     ✓ writes no limits for a workflow with no ask point 360ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 344ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 466ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 669ms
       ✓ a new run in the same chat gets its own session row 510ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 604ms
       ✓ workflows start writes a session row with platform unknown when no host is found 658ms
       ✓ a run resumed in another host gets a second session row naming that host 819ms
     ✓ opens the next run after a finished one, and after another workflow's run 440ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 420ms
     ✓ design / plan / build / debug book in the current worktree 424ms
     ✓ --lock-held checks the lock is ours 472ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 433ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 619ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 350ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 434ms
     ✓ an OPEN decision of an earlier run never resurfaces 446ms
     ✓ an OPEN decision mid-build prints its header fields 418ms
     ✓ openDecision carries the Gate header 350ms
     ✓ openDecision carries the Source changed header 395ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 357ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 634ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 320ms
     ✓ openDecision gate is null without the header 336ms
     ✓ openDecision gate ignores a Gate line below the header 340ms
     ✓ reads Test attempt from a tests pause 372ms
   ✓ waiting question handovers (8)
     ✓ handover --post --question sets bkit:question and prints label transition 762ms
     ✓ handover --post without --question leaves bkit:question unset 476ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 672ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 462ms
     ✓ fail --post drops bkit:question when adding bkit:failed 553ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1966ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 736ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 1168ms
   ✓ unattended workflow waiting (17)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 405ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 723ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1409ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 3143ms
     ✓ waiting locates the feature build from main for ship and debug 1424ms
     ✓ waiting exits 0 for a completed or failed run 650ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 321ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 908ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 882ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1404ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 330ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 309ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 434ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 305ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 713ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 714ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 1323ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1125ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1169ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1125ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1071ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 854ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 359ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 380ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2527ms
     ✓ --flush with nothing to record commits and pushes nothing 1307ms
     ✓ --flush carries the named worktree's logs into the dev commit 2509ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3150ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3378ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2908ms
     ✓ closePr titles the PR by the record it carries 2910ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16274ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4477ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5238ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3208ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2908ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2953ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3322ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3893ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5556ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15859ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3215ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3463ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 5344ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4592ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4239ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 4721ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4088ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3642ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3411ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3758ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3648ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5437ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5526ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5622ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3803ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3348ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5428ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3857ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3898ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1171ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 827ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1193ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1044ms
       ✓ --ref, no push → route stop, no message 636ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 959ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3250ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3312ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2916ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3523ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2901ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2883ms
     ✓ --push on dev never carries a row whose references name another feature 2557ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2561ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4850ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2379ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1136ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7033ms
   ✓ bkit workflows promote (7)
     ✓ archives a changed canonical, then writes the highest draft as the canonical 342ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 440ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 465ms
     ✓ names the branch, not the remote-tracking ref, in each URL 472ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1293ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 640ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 519ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 379ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2201ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 636ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 2108ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 800ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 691ms
     ✓ a second run's record does not let this FID's close commit 842ms
     ✓ record is present after workflows close and before the push 2228ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3723ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3573ms
       ✓ a run closed by workflow-failed keeps no parked copy 3509ms
       ✓ a run closed by workflow-done keeps no parked copy 3697ms
       ✓ a FAILED run gets no row 3175ms
       ✓ a DONE run gets no row 3078ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2822ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 357ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 388ms
     ✓ a run with no issue holds the prompt alone 377ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 759ms
     ✓ --plan is appended when the file exists and skipped when it does not 468ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 823ms
     ✓ a missing prompt file exits 13 352ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 532ms
     ✓ a grill file that was never appended is appended once, after a blank line 358ms
     ✓ a workflow with no grill file writes exactly the sections 373ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1479ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1090ms
     ✓ puts each --line after the summary, in flag order 1091ms
     ✓ --summary prints the file and keeps a copy in --outbox 1080ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 946ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 471ms
     ✓ a resumed start with another session keeps the run's first link 703ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 472ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1804ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 880ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1601ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 749ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2191ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 605ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 423ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 813ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 646ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 702ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 889ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 313ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 160901ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 530ms
     ✓ requires content in an unfinished list section before recording the review 538ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 358ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 348ms
     ✓ accepts section suffixes and ignores commented completion sections 540ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 339ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 384ms
     ✓ repairs two unfinished siblings individually before recording the review 505ms
     ✓ re-asks for missing and empty reviewer reports without writing status 488ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4632ms
     ✓ requires nonempty unfenced reviewer sections 563ms
     ✓ repairs one review in place and completes the original attempt once 376ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 319ms
     ✓ requires the recorded local test artifact when capture is derived 498ms
     ✓ requires local evidence for the Build producer named by its clamp log 1476ms
     ✓ finishes an empty changed test scope with no named artifact 342ms
     ✓ finishes validated CI evidence rounds without local clamp records 545ms
     ✓ finishes a CI round only with its own failed job count 746ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 327ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 530ms
     ✓ done --group writes group on the row 381ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 646ms
     ✓ carries extra fields, parsed as JSON when they are JSON 416ms
     ✓ reports a failed commit with exit 8 without writing the row 660ms
     ✓ a failed commit leaves no row staged in the index 502ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 564ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 479ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 622ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 398ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 657ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 375ms
     ✓ --ref reads the status file as committed on that ref, not from disk 411ms
     ✓ --ref exits 3 when the ref does not carry the status file 518ms
     ✓ fails on a placeholder left in the artifact 330ms
     ✓ fails when the row's verdict differs from the artifact's 358ms
     ✓ fails when the row does not list the artifact, or carries another attempt 351ms
     ✓ fails on a missing artifact 358ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 548ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 302ms
   ✓ bkit steps finish (33)
     ✓ records each challenge finding's goal in the step row's snapshot 384ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 646ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 882ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 788ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 865ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 558ms
       ✓ keeps derived text out of comment bodies and commit descriptions 754ms
       ✓ rejects overlapping artifact roles after attempt expansion 319ms
       ✓ rejects filesystem aliases across authored and derived roles 421ms
       ✓ requires copied evidence without reading it as authored content 390ms
       ✓ refuses missing and empty required copied evidence before a row is written 348ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 338ms
       ✓ a missing --derived-artifact is skipped and not recorded 400ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 395ms
     ✓ a true | false header field is true when any agent sets it true 555ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 368ms
     ✓ finishes debug-failure-remediate without a Strategy header 468ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 564ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 711ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 397ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1019ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1205ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 921ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1198ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1922ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1132ms
     ✓ --post needs --number; without --post there is no tracker key 742ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 361ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 875ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 662ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 376ms
     ✓ --attempt-of checks the row carries the derived counter 455ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1269ms
     ✓ writeStepRow refuses when a recorded path changed 1318ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 658ms
     ✓ writeStepRow appends its commit sha to the record 1105ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1112ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 541ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1045ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 1016ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1444ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 562ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1548ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1312ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 1101ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 517ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1332ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 587ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 644ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 673ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 708ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1223ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 543ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 520ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 566ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 561ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 645ms
     ✓ the refusal names the recorded baseline to restore 528ms
     ✓ refuses a later code step that changes a BLOCKED change again 579ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 632ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1149ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 512ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 534ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 574ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 570ms
     ✓ the same contradicted finish run again adds no second task or row 666ms
     ✓ exit 11 adds a takeover while the owning task is open 578ms
     ✓ a mixed refusal names both tests and words the problem for each kind 669ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 614ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 491ms
     ✓ preserves the baseline blob in a legacy additive change record 527ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1100ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 867ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1116ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1014ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 552ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 571ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 739ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 879ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 996ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 575ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 832ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 462ms
     ✓ does not count an artifact the run found committed when it started 543ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 394ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 706ms
     ✓ commits a bkit.workflows change that only rewords comments 715ms
     ✓ commits a package.json change outside bkit.workflows 599ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 978ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 366ms
     ✓ does not count a fenced line under ## CRITICAL as an item 321ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 342ms
     ✓ counts numbered items under ## CRITICAL 425ms
     ✓ counts plus items under ## CRITICAL 400ms
     ✓ counts a verify gap line ending Fixable with a bold label 302ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 357ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 419ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 340ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 339ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-build-plan-verify report 317ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1690ms
     ✓ the gaps-remediate and holistic steps build the output too 2602ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 782ms
     ✓ an empty bkit:generate script counts as undeclared 795ms
     ✓ a step that is not a code step never runs bkit:generate 730ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1678ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1450ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1580ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1158ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1539ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1636ms
     ✓ --commit=none does not run bkit:generate 338ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 920ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1235ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1212ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1151ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1489ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2642ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 897ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 874ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 693ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1062ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 878ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 857ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 960ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1217ms
     ✓ refuses steps done for build-plan-tests in the build workflow 327ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 819ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1581ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 692ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 429ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 536ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 538ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1260ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1163ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1409ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1113ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 835ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1004ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 689ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 364ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 569ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 303ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 499ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 314ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 327ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 116311ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 450ms
     ✓ design and plan in place on main are refused 395ms
     ✓ still adopts a cloud session branch whose upstream is main 372ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1880ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 529ms
     ✓ the adopted linked worktree holds the log directory 494ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 672ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2325ms
     ✓ says so when the adopted worktree has no hooks directory 1299ms
     ✓ does not report a ~ hooks directory that exists 833ms
     ✓ names no package install for a missing hooks directory outside the checkout 930ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 1076ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1362ms
     ✓ may debug in place on dev 603ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1375ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1319ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1050ms
     ✓ a new run of the same FID rewrites startSha 1557ms
     ✓ a resume of the same FID reuses the record 1486ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1981ms
       ✓ drops a commit id that is not on the branch 2011ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1977ms
       ✓ writes an empty commit list when the run has no run-commits row 2196ms
       ✓ ignores a row from before the open run started 2513ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2867ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2732ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2492ms
       ✓ ignores the row on origin/dev when the run there is closed 2797ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2351ms
         ✓ wins over the row on origin/dev, which is then not needed 2729ms
         ✓ wins over the row in the checkout's own log while the run is open 2293ms
         ✓ still drops a commit id that is not on the branch 2128ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1812ms
         ✓ is ignored when it was parked for another workflow 2184ms
         ✓ is removed once the record is rebuilt 1994ms
         ✓ is removed when the live record already stands for the open run 1682ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 918ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 885ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1032ms
     ✓ a stale record without a lock is replaced 1109ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 854ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2992ms
     ✓ names inherited commits and ship recovery in the refusal 727ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 869ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 859ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 349ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 312ms
     ✓ fails with a fetch error when there is no origin to rebase onto 465ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 425ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 464ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 442ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 416ms
     ✓ tells a caller inside the removed worktree where to cd 359ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 981ms
       ✓ preserves staged-only mode during landed cleanup 1126ms
       ✓ preserves staged-only type during landed cleanup 1007ms
       ✓ preserves staged-only deletion during landed cleanup 1046ms
       ✓ removes landed staged content when both index and working contents are on dev 1038ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1141ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2054ms
         ✓ still refuses appended friction rows as uncommitted 1243ms
         ✓ still refuses friction rows alone as uncommitted 1047ms
         ✓ still refuses another dirty path as uncommitted 1058ms
         ✓ still refuses an edited committed row as uncommitted 1076ms
         ✓ still refuses a removed committed row as uncommitted 1043ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1018ms
       ✓ deletes the proved local and remote branch at their landed tips 1070ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1035ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1567ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1582ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1219ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1347ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 627ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 658ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 324ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 379ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 998ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 317ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1905ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 370ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 531ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 790ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1292ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 319ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 500ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1905ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 794ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 531ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 1086ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 64935ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1417ms
   ✓ preserves the requested event for selected-workflow verification 688ms
   ✓ requires selected other-workflow success at the exact pushed head 1970ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 970ms
     ✓ a CI selection keeps the failed job names, capstone left out 473ms
     ✓ filters branch and PR discovery by configured workflow and exact head 558ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1221ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1264ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1175ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1201ms
     ✓ checks the named repository base and fails closed on missing evidence 578ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 437ms
     ✓ rejects MCP green runs from another workflow at the same head 359ms
     ✓ rejects MCP capstone jobs belonging to another run 585ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 682ms
     ✓ --fetch refreshes origin/<branch> before gating 619ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 545ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1136ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 572ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 770ms
     ✓ a failed re-trigger push names the cause in the log 535ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1035ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1744ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 727ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 542ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 591ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 680ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 379ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 940ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 899ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 444ms
     ✓ CLI: verdict JSON, body scan, exit codes 659ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 430ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1342ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 987ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 855ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 983ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 661ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 324ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 367ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1286ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 494ms
       ✓ without --repo no call gains a --repo flag 389ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1918ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 317ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 377ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 313ms
     ✓ debug: a failure test run is a failed run 315ms
     ✓ debug: a timed_out test run is a failed run 314ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 319ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 493ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 329ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 610ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 346ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 380ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1904ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 420ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 345ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 356ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 476ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 566ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 491ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 529ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 625ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 500ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 143414ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2402ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 508ms
     ✓ merged ship failure preserves label order while replacing stale next labels 317ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 866ms
     ✓ writes no row when status.jsonl does not exist 425ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 435ms
     ✓ aborts a rebase only when one is in progress 988ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 856ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 748ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 998ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1131ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 758ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1192ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 845ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1765ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 607ms
     ✓ --max-exceeded says a handover is due without any sentinel 572ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 464ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 457ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 504ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 393ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 374ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 381ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 485ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 350ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 327ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 471ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 429ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2159ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2080ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1033ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1022ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 960ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 933ms
     ✓ skips an error file in the log folder that is a directory 979ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 905ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 871ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 853ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 348ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 363ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 306ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 306ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 874ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 356ms
     ✓ bkit workflows fail treats an empty --next-step as absent 325ms
     ✓ a debug run in SOAK mode always needs a handover 547ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1070ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1393ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6193ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1019ms
       ✓ counts subagents of an earlier chat the run's session rows name 740ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1530ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 900ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1574ms
       ✓ records no context block, and still closes, outside a Claude Code session 765ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 842ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 672ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 705ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 647ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1469ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 670ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 860ms
     ✓ records ending held and publish false on the workflow-done row 884ms
     ✓ defaults the close row to ending done 681ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 757ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 743ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 713ms
     ✓ always writes the telemetry, whatever the runtime 686ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 542ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 696ms
     ✓ an unwritable stats path is logged and never fails the close 668ms
     ✓ appends the completeness row before the workflow-done row 778ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 858ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 802ms
     ✓ writes one completeness row per close 1088ms
     ✓ leaves out the previous run's rows that share a second with this run's start 596ms
     ✓ still closes when the completeness check throws 666ms
     ✓ still closes when the completeness row write throws 657ms
     ✓ ship: run.pr, size of the squash commit, and coverage 733ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1068ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 643ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 587ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1364ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 732ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1363ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 863ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 979ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 1055ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 994ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 915ms
     ✓ --record-step writes the close step's row before workflow-done 742ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 775ms
     ✓ --number without --outbox is a usage error 722ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2745ms
     ✓ preserves unlanded file deletions and ledger additions on close 5963ms
     ✓ preserves dirty work and uncertain branch evidence during close 5629ms
     ✓ preserves a local feature ref changed after its cleanup proof 5534ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2870ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2048ms
     ✓ a close that landed releases the lock 2608ms
     ✓ removes the worktree before it releases the lock 2693ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3534ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14629ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5024ms
       ✓ closePr refuses when the PR base is unknown 2651ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2358ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (268 tests) 63494ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 327ms
     ✓ decisions skip exits 1 when an item is not Accept 339ms
     ✓ decisions skip exits 1 when the loop question is not Decide 350ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 510ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 354ms
     ✓ pending --defer keeps the answer and marks it needs-decision 321ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 464ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 611ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 496ms
     ✓ recommends Decide when the last round changed no source 462ms
     ✓ recommends Try again when the last round made progress 522ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 542ms
     ✓ Try again is offered for every base verdict 772ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 408ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 420ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 803ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 453ms
   ✓ bkit decisions route (22)
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 313ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 488ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 392ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 416ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 383ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 371ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 473ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 486ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 457ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 433ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4489ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2390ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2918ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2047ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2372ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1469ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 780ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2690ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 895ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 444ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 322ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 422ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 592ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 420ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 844ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 314ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 326ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 355ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 322ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 356ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 39770ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 352ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 331ms
     ✓ brand-new untracked ledger is staged and committed 308ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 341ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 382ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 781ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 499ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 433ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 414ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 380ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 367ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 540ms
     ✓ commits a deleted literal file and a filename beginning with two dots 645ms
     ✓ commits a new dangling symlink as one file 423ms
     ✓ refuses removed directories and staged directory replacements without changing the index 318ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 406ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 379ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 532ms
     ✓ --path records its commit on the run's record, like every other commit mode 710ms
     ✓ a recorded ledger commits only the rows the run appended 800ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 968ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 760ms
     ✓ commitBookkeeping refuses when a recorded path changed 433ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 578ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 701ms
     ✓ under --mode=commit counts the squashed paths as something to commit 585ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 382ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 414ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 322ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 419ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 479ms
     ✓ a source file in the range: exit 7, path listed 353ms
     ✓ another FID's plan file in the range: exit 7 352ms
     ✓ from not an ancestor of to: exit 7 370ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3644ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 467ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 313ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 401ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 376ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 563ms
     ✓ real ledger append refuses supplied attribution without changing bytes 515ms
     ✓ an agent revision of an owner decision key is refused before any write 324ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 1154ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 34236ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 4837ms
     ✓ a foreign commit made mid-run never reaches the remote 4601ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4411ms
     ✓ push from a level local dev is a plain push 1769ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4223ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2529ms
     ✓ two records on dev: each push selects its own FID's commits 4114ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1820ms
     ✓ close commit tree excludes foreign files 2750ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3179ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 29915ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1126ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3301ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3097ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 701ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 4719ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 680ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4747ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 2743ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 3101ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 1007ms
     ✓ a resumed build run moves nothing 1591ms
     ✓ a third run moves run 2's files into build-run-2 867ms
     ✓ a name clash in build-run-n fails the start and moves nothing 728ms
     ✓ context brief --next returns group 1 after the move 1410ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 14595ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 578ms
     ✓ keeps each context's own section banner and drops every other context's 1327ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 390ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 542ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 452ms
     ✓ --base narrows the range to the commits after a group's start sha 349ms
     ✓ diff from a group start covers only the group's commits 421ms
     ✓ an empty range writes a one-line note and zero numbers 372ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 479ms
     ✓ --reset-log empties the step's clamp log before the record lands 734ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 310ms
     ✓ whole: nothing omitted and no copy kept 335ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 323ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 341ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 626ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 663ms
     ✓ context diff without --base leaves out an unpushed local dev commit 394ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 24094ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 695ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 875ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 470ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 442ms
     ✓ completes missing subagent attribution before a real append 457ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 459ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2626ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 645ms
     ✓ resolves a pending ledger intent after its invocation is stale 612ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 396ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 301ms
     ✓ prepares afresh when nothing landed and a foreign row followed 388ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 342ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 9129ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1241ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1874ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 362ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1298ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 7224ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 540ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 901ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 315ms
     ✓ challenge gate without --base sizes only the branch's own lines 407ms
   ✓ bkit challenge merge — shared findings integration (17)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 351ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 7965ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 415ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 348ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 638ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 904ms
     ✓ review check enforces active worktree containment and rejects drive-letter evidence-file paths 395ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 457ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 650ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 446ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8950ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 357ms
     ✓ progress resumes from saved run 384ms
     ✓ progress loop attempts and grants 979ms
     ✓ workflow progress command wiring progress specialized completion producers 4595ms
     ✓ workflow progress command wiring progress gate only completions 572ms
     ✓ progress excludes noncompletions 1217ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 7808ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1501ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 304ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ finds status.jsonl from --fid and --month 305ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1171ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (60 tests) 2097ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (115 tests) 4356ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 416ms
   ✓ bkit counters progress (18)
     ✓ judges codeChanged on source only, from the rounds' parent commits 300ms
   ✓ bkit counters progress without strategy fields (3)
     ✓ loopProgress reports stuck when the latest round makes no source change after an earlier closing round 339ms
   ✓ bkit counters escalate and escalate grant (17)
     ✓ counters escalate keeps --file relative without leaking checkout root across linked worktrees 351ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 7392ms
   ✓ repo facts on a real repository (6)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 361ms
     ✓ a host-made linked worktree holds the run 434ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 382ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1345ms
     ✓ runGit names ENOBUFS when output passes the limit 860ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 849ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 336ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1012ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1737ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (420 tests) 1256ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 1320ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 726ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 464ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (142 tests) 868ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 476ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 535ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 347ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 85ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 71ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 76ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 33ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 585175ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2666ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 352829ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1329ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 977ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1076ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1227ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1423ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2328ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1410ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 871ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 541ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 803ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 807ms
     ✓ design installs dependencies like build and debug 779ms
     ✓ plan installs dependencies like build and debug 761ms
     ✓ design stops on a failed install (5) 860ms
     ✓ plan stops on a failed install (5) 847ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 725ms
     ✓ tracks origin/feat/{fid} when only the remote has it 957ms
     ✓ fails without minting when origin cannot be reached 318ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 753ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1017ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2414ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 4222ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4493ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2574ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2633ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2545ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3603ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3146ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2126ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2273ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1983ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2121ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3219ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3202ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3060ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3128ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2837ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2818ms
     ✓ build: a leftover in a path with a space is set aside 2749ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2415ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2440ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2832ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2673ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2478ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2471ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3021ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1949ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2181ms
     ✓ build: restoring a file over a fully saved directory succeeds 2071ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1825ms
     ✓ build: saves an ignored submodule commit alone 3546ms
     ✓ build: saves an ignored submodule commit beside a source edit 3568ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4695ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3577ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3109ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1666ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1608ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2121ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1784ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2407ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2117ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2536ms
     ✓ build: honors a stable excludes file with different case in the config 2375ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1709ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2696ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2615ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2779ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2467ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2042ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3110ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2103ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2138ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1846ms
     ✓ build: a submodule with a changed commit survives resume 3818ms
     ✓ build: a submodule with an inner edit survives resume 3311ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2212ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2820ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2608ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2260ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2574ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 392ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1705ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1868ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1794ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2508ms
     ✓ commits leftovers when a copy entry points outside the checkout 1978ms
     ✓ never commits the entries setup copies in from the main checkout 2141ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2086ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1236ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1148ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1109ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1083ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1008ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1053ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1220ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1550ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1752ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 626ms
     ✓ leaves a clean worktree's history alone 1513ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1824ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2216ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2048ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2410ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2440ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2263ms
     ✓ does not mark a resumed worktree it did not create 964ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 942ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 800ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 383ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 304ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 356ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 550ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 928ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1892ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1547ms

 Test Files  34 passed (34)
   Affected  34 of 280 test files (related to 4 files)
      Tests  3367 passed (3367)
   Start at  22:27:07
   Duration  586.06s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798374425091-81620-a6a8aed6f8ca-jsja0O/reports/vitest-82819.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/workflows/generated-marker.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 120ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 29ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 127666ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2230ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 704ms
     ✓ writes no row when status.jsonl does not exist 356ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 342ms
     ✓ aborts a rebase only when one is in progress 811ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 691ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 572ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 683ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 765ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 656ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 827ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 497ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1232ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 438ms
     ✓ --max-exceeded says a handover is due without any sentinel 377ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 368ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 454ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 388ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 361ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 310ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1915ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1763ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 888ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 845ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 777ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 833ms
     ✓ skips an error file in the log folder that is a directory 759ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1073ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 896ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 896ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 314ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 354ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 329ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 328ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 320ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 759ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 354ms
     ✓ a debug run in SOAK mode always needs a handover 674ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1155ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1206ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6612ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 780ms
       ✓ counts subagents of an earlier chat the run's session rows name 842ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1892ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 936ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1865ms
       ✓ records no context block, and still closes, outside a Claude Code session 900ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 759ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 817ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 781ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 951ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1389ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 796ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 799ms
     ✓ records ending held and publish false on the workflow-done row 784ms
     ✓ defaults the close row to ending done 793ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 725ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 748ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 723ms
     ✓ always writes the telemetry, whatever the runtime 724ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 575ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 631ms
     ✓ an unwritable stats path is logged and never fails the close 571ms
     ✓ appends the completeness row before the workflow-done row 663ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 651ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 617ms
     ✓ writes one completeness row per close 1051ms
     ✓ leaves out the previous run's rows that share a second with this run's start 592ms
     ✓ still closes when the completeness check throws 644ms
     ✓ still closes when the completeness row write throws 654ms
     ✓ ship: run.pr, size of the squash commit, and coverage 725ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1096ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 682ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 637ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1489ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 742ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1688ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 883ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 1013ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 854ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 730ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 753ms
     ✓ --record-step writes the close step's row before workflow-done 554ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 672ms
     ✓ --number without --outbox is a usage error 621ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2513ms
     ✓ preserves unlanded file deletions and ledger additions on close 4004ms
     ✓ preserves dirty work and uncertain branch evidence during close 4032ms
     ✓ preserves a local feature ref changed after its cleanup proof 3997ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2112ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1513ms
     ✓ a close that landed releases the lock 2065ms
     ✓ removes the worktree before it releases the lock 2019ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2685ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14178ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4867ms
       ✓ closePr refuses when the PR base is unknown 2364ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2018ms
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (79 tests) 160951ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 3273ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 325ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1628ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 2041ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1657ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 1812ms
       ✓ label removed gives label-absent, skip and a summary row 1694ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 2102ms
       ✓ jira marker AB2-12 dispatches 1191ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 1157ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 1491ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 1982ms
       ✓ %s fetch output is unreadable reason=output-unparseable 2000ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 485ms
       ✓ feat branch with no marker and no feature row gives no-issue 1106ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 3734ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 1733ms
       ✓ dev subject naming several issues is a no-FID no-op 1710ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 365ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 2409ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 2220ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 4730ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 3307ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 972ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2467ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 2049ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 4350ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 348ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1116ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1143ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1848ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 1122ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1091ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1030ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1004ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1707ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 2068ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 2107ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2186ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 2254ms
       ✓ a branch with no status.jsonl dispatches as before 2053ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 2389ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 3097ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 2173ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1987ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 1973ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1577ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 1550ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1506ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (8)
     ✓ both CI triggers skip an unanswered build and report waiting 4704ms
     ✓ CI success routes ship to the answered build 7012ms
     ✓ CI failure routes debug to the answered build 7526ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 25546ms
     ✓ recent activity permits only a released and answered build to resume 9662ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 5008ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 5049ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 4629ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (201 tests) 213333ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 418ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1384ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 318ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 608ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 308ms
     ✓ writes no limits for a workflow with no ask point 314ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 326ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 575ms
       ✓ a new run in the same chat gets its own session row 334ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 504ms
       ✓ workflows start writes a session row with platform unknown when no host is found 551ms
       ✓ a run resumed in another host gets a second session row naming that host 723ms
     ✓ opens the next run after a finished one, and after another workflow's run 330ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 341ms
     ✓ design / plan / build / debug book in the current worktree 355ms
     ✓ --lock-held checks the lock is ours 409ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 357ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 562ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 307ms
     ✓ an OPEN decision of an earlier run never resurfaces 343ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 671ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 303ms
     ✓ reads Test attempt from a tests pause 331ms
   ✓ waiting question handovers (8)
     ✓ handover --post --question sets bkit:question and prints label transition 710ms
     ✓ handover --post without --question leaves bkit:question unset 431ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 600ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 405ms
     ✓ fail --post drops bkit:question when adding bkit:failed 489ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1898ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 623ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 993ms
   ✓ unattended workflow waiting (17)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 531ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1231ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2732ms
     ✓ waiting locates the feature build from main for ship and debug 1465ms
     ✓ waiting exits 0 for a completed or failed run 553ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 932ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 770ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1149ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 409ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 310ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 617ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 688ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 1061ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 820ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 821ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 909ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 958ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 637ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 314ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 301ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2118ms
     ✓ --flush with nothing to record commits and pushes nothing 1112ms
     ✓ --flush carries the named worktree's logs into the dev commit 2249ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2568ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2920ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2920ms
     ✓ closePr titles the PR by the record it carries 2627ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15304ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3901ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4119ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2491ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2109ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1952ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1959ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2205ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2941ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13222ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2246ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2286ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3048ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2089ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2388ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2456ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2817ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2710ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2172ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2420ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2116ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3258ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3746ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3419ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2217ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2094ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3418ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2433ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2367ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 615ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 480ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 645ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 607ms
       ✓ --ref, no push → route stop, no message 351ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 485ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1692ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2041ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1590ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1827ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1543ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1485ms
     ✓ --push on dev never carries a row whose references name another feature 1546ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1536ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2862ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1657ms
     ✓ --push commits in the named worktree, not the checkout it runs from 780ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4115ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 564ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1077ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 840ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 336ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 332ms
     ✓ a second run's record does not let this FID's close commit 385ms
     ✓ record is present after workflows close and before the push 849ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1713ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1622ms
       ✓ a run closed by workflow-failed keeps no parked copy 1736ms
       ✓ a run closed by workflow-done keeps no parked copy 1673ms
       ✓ a FAILED run gets no row 1542ms
       ✓ a DONE run gets no row 1619ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1458ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 404ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 370ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 689ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 543ms
     ✓ puts each --line after the summary, in flag order 705ms
     ✓ --summary prints the file and keeps a copy in --outbox 638ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 605ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 424ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 304ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1099ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 450ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 906ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 380ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1137ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 347ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 427ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 352ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 458ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 656ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 335ms

 Test Files  6 passed (6)
      Tests  532 passed (532)
   Start at  22:36:55
   Duration  214.26s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798374425091-81620-a6a8aed6f8ca-jsja0O/reports/vitest-85249.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
