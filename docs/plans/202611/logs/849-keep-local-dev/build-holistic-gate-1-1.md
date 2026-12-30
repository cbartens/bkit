
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/manage/SKILL.md .bkit/.env.example .bkit/README.md .bkit/allowlist.json .bkit/cli.md .bkit/cloud.md .bkit/core/.agents/context.md .bkit/core/.agents/docs.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/.cursor/hooks/bkit-preflight.sh .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/auth.test.ts .bkit/core/engine/checks/after/auth.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/checks/before/files.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/co … [bkit] line shortened, 5329 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (110 tests) 57225ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 476ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 728ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 393ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 846ms
     ✓ continues only the explicitly recorded target through the public merge command 625ms
     ✓ fetches the unseen feature head before classifying the base 378ms
     ✓ fast forwards the feature before either base path is chosen 796ms
     ✓ merges divergent feature tips without rebasing either side 488ms
     ✓ continues the feature merge before starting a dev merge 797ms
     ✓ publishes local code with a CI running head before bookkeeping 918ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1229ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 793ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 542ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 430ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 734ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 392ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 522ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 689ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 446ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 425ms
   ✓ branches sync (37)
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 443ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 448ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 365ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 305ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 354ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 305ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 317ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 428ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 324ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 517ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 349ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 474ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 487ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 351ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 405ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 384ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 318ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 846ms
   ✓ branches sync-dev (9)
     ✓ on dev: moves the checkout too, and installs only because dev moved 310ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 319ms
     ✓ names only the file whose branch version never reached dev 353ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 329ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 370ms
   ✓ branches land (35)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 430ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1187ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 1065ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 1387ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 396ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 1178ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 1060ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1105ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 983ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 974ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1609ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1734ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 586ms
     ✓ local: names unpushed dev as the cause when the branch carries it 542ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 530ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 524ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 543ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 600ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 377ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1769ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1027ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 983ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 454ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 399ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1257ms
     ✓ land removes the worktree when only the copied .env is untracked 1152ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 977ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1143ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 1287ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1131ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 63702ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 1087ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 833ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 302ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 304ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 1070ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 557ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 431ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 1151ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 436ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 496ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 560ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 515ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 437ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 313ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 681ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 322ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 670ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1083ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 570ms
       ✓ null/with-workflows 501ms
       ✓ array/no-workflows 549ms
       ✓ array/with-workflows 494ms
       ✓ string/no-workflows 489ms
       ✓ string/with-workflows 494ms
       ✓ deleted/no-workflows 554ms
       ✓ deleted/with-workflows 486ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 492ms
       ✓ deleted/with-workflows 506ms
       ✓ null/no-workflows 505ms
       ✓ null/with-workflows 496ms
       ✓ array/no-workflows 471ms
       ✓ array/with-workflows 463ms
       ✓ string/no-workflows 480ms
       ✓ string/with-workflows 488ms
       ✓ number/no-workflows 473ms
       ✓ number/with-workflows 457ms
     ✓ steps finish bounds generation and records timeout without committing 1089ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 592ms
     ✓ the gaps-remediate and holistic steps build the output too 1101ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1033ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1017ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1038ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 512ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 553ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 518ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 626ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 548ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 572ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 699ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1278ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 545ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 564ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 564ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 646ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 527ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 562ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 541ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 516ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 464ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 369ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 327ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 417ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (225 tests) 91319ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 415ms
   ✓ waiting question handovers (10)
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 406ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1189ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 344ms
   ✓ unattended workflow waiting (26)
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 370ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 944ms
     ✓ waiting locates the feature build from main for ship and debug 405ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 403ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 361ms
   ✓ bkit workflows handover (69)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 654ms
     ✓ --flush carries the named worktree's logs into the dev commit 644ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 582ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 639ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 649ms
     ✓ closePr titles the PR by the record it carries 655ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11430ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1047ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1269ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 767ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 597ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 644ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 683ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 724ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 917ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10997ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 595ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 564ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 844ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 649ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 622ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 687ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 667ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 706ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 646ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 669ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 634ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 973ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1026ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1145ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 775ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 669ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 956ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 652ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 627ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 640ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 836ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 660ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1207ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 617ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 571ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 953ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 587ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 660ms
     ✓ abort-mode --push on a feature branch emits localDev null 301ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 659ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 631ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 601ms
     ✓ --push on dev never carries a row whose references name another feature 630ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 637ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1219ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 486ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1555ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 361ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 422ms
     ✓ record is present after workflows close and before the push 365ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 677ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 701ms
       ✓ a run closed by workflow-failed keeps no parked copy 692ms
       ✓ a run closed by workflow-done keeps no parked copy 653ms
       ✓ a FAILED run gets no row 614ms
       ✓ a DONE run gets no row 637ms
     ✓ failed handover from dev removes the record and keeps recorded paths 619ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 437ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 444ms
     ✓ a debug run in place on dev leaves the localDev report to its push 622ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 454ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 436ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 655ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 309ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 466ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 313ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 418ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (125 tests) 49890ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 688ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 350ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 428ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 524ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 307ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1418ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 440ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 462ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 363ms
     ✓ writes one completeness row per close 351ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 312ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 535ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 500ms
   ✓ bkit workflows close --flush (ship) (18)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 940ms
     ✓ a blocked local dev sync still exits 0 823ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 832ms
     ✓ starts the detached min disk clean-up after the close 881ms
     ✓ preserves newer feature work when closing an already merged PR 841ms
     ✓ preserves unlanded file deletions and ledger additions on close 1591ms
     ✓ preserves dirty work and uncertain branch evidence during close 1506ms
     ✓ preserves a local feature ref changed after its cleanup proof 1295ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 880ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 594ms
     ✓ a close that landed releases the lock 860ms
     ✓ removes the worktree before it releases the lock 893ms
     ✓ close PR (dev refused the push) (5)
       ✓ closePr with base dev still merges 852ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11260ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1598ms
       ✓ an unmerged close PR reports localDev pending and fetches nothing 669ms
       ✓ closePr refuses when the PR base is unknown 600ms
     ✓ leaves a worktree no workflow created, and its branch, in place 663ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 44161ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 705ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 637ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 16590ms
     ✓ every prompt and workflow has the three header blocks 533ms
     ✓ sync has nothing left to rewrite 11409ms
     ✓ every clause reaches the cut-off of one surface it applies to 1878ms
   ✓ ledgers query readers (4)
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 5356ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 6339ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (238 tests) 33116ms
   ✓ branches push (27)
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 445ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 428ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 411ms
     ✓ the own-commit replay log names a manual step, not git pull --rebase 557ms
     ✓ --mode=dev replay emits localDev with the routine debug wording 575ms
     ✓ --mode=dev with nothing to push still emits localDev 392ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 550ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 514ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 511ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 564ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 432ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (139 tests) 25373ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 361ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 343ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a new run of the same FID rewrites startSha 324ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 372ms
       ✓ drops a commit id that is not on the branch 371ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 331ms
       ✓ writes an empty commit list when the run has no run-commits row 347ms
       ✓ ignores a row from before the open run started 361ms
       ✓ restores the commits from the row on origin/dev when the handover landed 441ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 436ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 406ms
       ✓ ignores the row on origin/dev when the run there is closed 473ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 427ms
         ✓ wins over the row on origin/dev, which is then not needed 535ms
         ✓ wins over the row in the checkout's own log while the run is open 464ms
         ✓ still drops a commit id that is not on the branch 476ms
         ✓ is ignored and removed when the checkout's log shows the run closed 438ms
         ✓ is ignored when it was parked for another workflow 463ms
         ✓ is removed once the record is rebuilt 441ms
         ✓ is removed when the live record already stands for the open run 387ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 657ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 486ms
         ✓ still refuses a removed committed row as uncommitted 303ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 362ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 384ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 356ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 834ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 504ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 421ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 24452ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 450ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1038ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 426ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 1403ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 552ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 718ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 512ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 584ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 327ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 634ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 383ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 605ms
(node:15696) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:15696) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:15696) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (235 tests) 21497ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 580ms
   ✓ requires selected other-workflow success at the exact pushed head 885ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 408ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 545ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 551ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 311ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1041ms
   ✓ bkit runs dispatch (21)
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 371ms
   ✓ bkit runs dispatch on dev (a debug run in place) (10)
     ✓ empty re-trigger via landEmptyOwnCommits emits localDev 387ms
     ✓ non-empty re-trigger via pushBranch emits localDev 755ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1078ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 406ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 574ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 19811ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 776ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 340ms
   ✓ bkit tests run --changed-since (21)
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 305ms
     ✓ --since-pass-of skips failing runs and steps it does not name 320ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 20565ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4569ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3481ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 773ms
     ✓ a genuinely new finding fails the gate 647ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 568ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 557ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 574ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1134ms
1-minute load 3.77, limit 0.00, waited 1 s — not started
1-minute load 3.77, limit 0.00, waited 1 s — not started
1-minute load 3.77, limit 0.00, waited 1 s — not started
[feat/test 4f2e2b2] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 14564ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1283ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1194ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 676ms
     ✓ does not fall back through a malformed later success receipt 344ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 300ms
     ✓ a pending attempt whose process is gone is not treated as running 635ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1222ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 667ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 397ms
       ✓ runs at normal speed and says so when the lock script is too old 1081ms
       ✓ changes nothing when the variable is '' 1082ms
       ✓ changes nothing when the variable is '0' 1077ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 381ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 393ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 511ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 11571ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 710ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 317ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 777ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 596ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 613ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1689ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1499ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 428ms
   ✓ post-fix progress includes intermediate commits since the preceding step 1290ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 743ms
   ✓ only tests pause early on stuck or worse progress 609ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 417ms
(node:30968) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:30968) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:30968) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (181 tests) 12905ms
   ✓ commitOwnSet (13)
     ✓ builds the rows commit again when somebody else's commit moves dev under the lock 345ms
     ✓ refuses and takes its commit back when dev moves on every attempt 302ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 940ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 11078ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 2278ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1295ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 746ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 314ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 351ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1384ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 344ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 351ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1369ms
   ✓ proveAtParent shared detached-worktree runner (8)
     ✓ records tests-replay test-span including load-high contention waitMs 1137ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 493ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 557ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 8139ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 1127ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 1193ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 1268ms
     ✓ counters progress raises on repeats during closing or unknown after round one 810ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 518ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 565ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
> [bkit] TRUNCATED HERE — 98 lines omitted. Dropped content was NOT read.
     ✓ worktree lower preserves staged defaults and refuses increases 339ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 352ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 627ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 413ms
     ✓ runs an audit template's project-section change through bkit:gate:min 461ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 354ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 362ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 374ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 437ms
     ✓ installs local dependencies against the built target tree 482ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 306ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 338ms
     ✓ a push that fails without a server answer is returned once, never retried 308ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 494ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 489ms
     ✓ lands from a clone whose fetch refspec omits dev 378ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 407ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/local-dev.test.ts (29 tests) 6985ms
   ✓ syncLocalDev (29)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 4278ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 831ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 806ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 3506ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 348ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 4265ms
   ✓ status resume suppresses gate rerun during verification recovery 386ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2692ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 2406ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (46 tests) 4149ms
   ✓ bkit roadmap mirror (9)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 437ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 435ms
     ✓ a refused dev push is logged, never fails the close 440ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 2379ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 1070 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 849 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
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
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (25 tests) 611ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 593ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 647ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 534ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 393ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 605ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 409ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 506ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 460ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 424ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 396ms
 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 410ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 299ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 382ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 353ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 373ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 199ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 231ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 264ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 137ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 260ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 167ms
(node:1550) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:1550) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 170ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 109ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 162ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (82 tests) 151ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 102ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 118ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 89ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 143ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 63ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 107ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 111ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 140ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 137ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 139ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 315ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 2300ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 583ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 493ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 520ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 101ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (38 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 53ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-P1gTIf/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 119ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 88ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 90ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 73ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 251ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 47ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-managed-1798636868565.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /tmp/bkit-test-managed-1798636868569.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /tmp/bkit-test-managed-1798636868571.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-slash-1798636868585.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 41ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (31 tests) 100ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 124ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 44ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 34ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 74ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 224ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (13 tests) 178ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 104ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 50ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 43ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 1649ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 514ms
     ✓ emits complete receipts only after all selected job logs succeed 800ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 331ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 85ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 398ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ZHLyew/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ZHLyew/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ZHLyew/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ZHLyew/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-ZHLyew/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ZHLyew/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-J6FaAF/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-J6FaAF/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-J6FaAF/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-J6FaAF/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-J6FaAF/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-J6FaAF/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-J6FaAF/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-J6FaAF/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-J6FaAF/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-J6FaAF/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 51ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-U0nOCH/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-U0nOCH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-U0nOCH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-U0nOCH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-U0nOCH/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-U0nOCH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-U0nOCH/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-U0nOCH/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-U0nOCH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-U0nOCH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-U0nOCH/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 63ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-0WtyYs/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-0WtyYs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-0WtyYs/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-0WtyYs/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-0WtyYs/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-0WtyYs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-0WtyYs/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /tmp/bkit-harvest-unit-0WtyYs/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-0WtyYs/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-0WtyYs/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-0WtyYs/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-tc0zGH/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-tc0zGH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-tc0zGH/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-tc0zGH/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-tc0zGH/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-tc0zGH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-tc0zGH/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-tc0zGH/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-tc0zGH/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-tc0zGH/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-dieBAk/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-dieBAk/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-dieBAk/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-dieBAk/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-dieBAk/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-dieBAk/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 208ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 60ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 53ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 32ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 72ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 74ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 66ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 61ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 44ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 19ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 80ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 397ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 320ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 60ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 16ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 101ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 53ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 37ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 32ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 37ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 17ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 114ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 112ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 16ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 398ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 84ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 2319ms
(node:3717) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:3717) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:3717) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:3717) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 79ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 17ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 14ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 96ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 39ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 30ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 51ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 16ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 18ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 25ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 657ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 29ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 31ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 103ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1442ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 309ms
     ✓ limits execSync and execFileSync the same way 615ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 340ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 23ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 42ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 4633ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 4611ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms

 Test Files  213 passed (213)
      Tests  11334 passed | 6 skipped (11340)
   Start at  13:16:59
   Duration  263.13s (tests 94%, import 3%, transform 2%, setup 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798636617919-20811-0daf59412811-PUf8Y4/reports/vitest-20984.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798636617919-20811-0daf59412811-PUf8Y4/reports/node-20974.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (150.119575ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (150.178818ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (62.313457ms)
✔ changed gate executes selected checks and propagates failures (1244.093605ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (341.015018ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (59.986303ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (65.38468ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (202.598358ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (121.103401ms)
✔ format skips a changed symlink instead of failing on it (1563.627871ms)
✔ format still fails a changed regular file prettier would rewrite (1587.086679ms)
✔ passes the limit args to the node --test stage (1763.153511ms)
✔ a changed workflow or prompt file runs the text ceiling test (134731.34852ms)
✔ a changed or deleted rules master runs the text ceiling test (66.348014ms)
✔ a deleted tracked prompt file runs the text ceiling test (33.771621ms)
✔ a missing ceiling test file fails the named stage when a text path changed (30.07396ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (80.927746ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (42.775531ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (38.503708ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2035.97489ms)
✔ prose stage passes on a clean changed covered .md file (1856.138908ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1509.688032ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1840.520818ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6056.376043ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3429.57299ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3216.294939ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (17.21648ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (873.774808ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (121.619131ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (570.631918ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (269.860026ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (302.967998ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (227.992909ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (343.060891ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (306.434441ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (287.810618ms)
ℹ tests 36
ℹ suites 0
ℹ pass 36
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 162342.729751

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798636617919-20811-0daf59412811-PUf8Y4/reports/bats-kG5wEo tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 96 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 93 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 98 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 90 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 89 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 92 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 83 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 88 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 94 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 89 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 93 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 92 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 100 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 99 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 404 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 351 ms
ok 17 says nothing about the network list # in 93 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 14 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 18 ms
ok 20 stub: the response selector is cleared before running its body # in 15 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 23 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 27 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 22 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 19 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 24 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 13 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 41 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 56 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 318 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 512 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 284 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 292 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 322 ms
ok 34 refresh drops a file deleted in the index from the build # in 257 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 343 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 181 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 431 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 185 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 111 ms
ok 40 an absent doc is built from the starter # in 97 ms
ok 41 a doc with one marker stops the run and is not written # in 95 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 89 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 94 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 90 ms
ok 45 the sweep prints the summary line the lane greps for # in 651 ms
ok 46 the lane's grep pattern rejects output without the summary line # in 17 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/auth.test.ts .bkit/core/engine/checks/after/auth.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/checks/before/files.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/install/check.integration.test.ts .bkit/core/engine/commands/install/doctor.integration.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/uninstall.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/install/upgrade.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test … [bkit] line shortened, 1691 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .agents/skills/manage/SKILL.md .bkit/README.md .bkit/allowlist.json .bkit/cli.md .bkit/cloud.md .bkit/core/.agents/context.md .bkit/core/.agents/docs.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/after/auth.test.ts .bkit/core/engine/checks/after/auth.ts .bkit/core/engine/checks/after/github.test.ts .bkit/core/engine/checks/after/github.ts .bkit/core/engine/checks/before/files.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/checks/tips/catalogue.test.ts .bkit/core/engine/checks/tips/catalogue.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine … [bkit] line shortened, 4607 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/docs.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/docs.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=CONTRIBUTING.md --glob=DETAILS.md --glob=README.md --glob=docs/areas.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/setup.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 27 files.
passed: true
skipped: null
files: 27

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base 457767e23a2a3c43b168672b39d52defc1abd3d5 (457767e23a2a3c43b168672b39d52defc1abd3d5) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 457767e23a2a3c43b168672b39d52defc1abd3d5
base: 457767e23a2a3c43b168672b39d52defc1abd3d5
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
[bkit] What's new in v6.4.0: [6.4.0] — 2026-12-29
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

12 finding(s) — 0 blocker, 12 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/12 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 2/12 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 3/12 [advisory] opencode-setup ---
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

--- 4/12 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 5/12 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 6/12 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 7/12 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, the Marketplace plugin account sign-in where offered; else run `agy mcp add --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" github https://api.githubcopilot.com/mcp/`, then `chmod 600 ~/.gemini/config/mcp_config.json` (that file holds the token in plain text).

--- 8/12 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 9/12 [advisory] cloud-secrets-three-locations ---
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

--- 10/12 [advisory] test-integration-env-not-asserted ---
Detect: `package.json#scripts.test:integration` exists, but no real-service env gating (TEST_REAL_APIS, SUPABASE_SERVICE_ROLE, service-role URL, or a `supabase start` chain) was found in the script, the CI workflow lane that runs it, or the vitest integration config.
Action: Confirm integration tests actually exercise real services — otherwise the CI integration step (your own, or the one in bkit's bkit-ci.yml template once adopted) is a no-op (KN-23 false-confidence loop). Provision the real-service env at ANY one of these layers (all are recognised):

  - script: "test:integration": "TEST_REAL_APIS=true SUPABASE_URL=$SUPABASE_DEV_URL vitest run --config=vitest.integration.config.ts"
  - CI lane: set `TEST_REAL_APIS` / export the service-role URL / chain `supabase start` around `turbo run test:integration` in the `.github/workflows/*.yml` job that runs it (keeps local `pnpm test:integration` env-agnostic)
  - vitest integration config: document/enforce the per-file `TEST_REAL_APIS` guard in the config the script `--config`s to.

Mocked by design (real-service coverage lives in E2E)? Opt out in the root package.json:

    "bkit": { "advisories": { "ignore": ["test-integration-env-not-asserted"] } }

--- 11/12 [advisory] workflow-lint-tools-missing ---
Detect: Local workflow-lint tooling incomplete (missing: actionlint, shellcheck). `pnpm bkit:lint:workflows` soft-skips without actionlint, and actionlint skips shellcheck on `run:` blocks without shellcheck — so GHA-expression and shell issues in .github/workflows/* are caught only in CI.
Action: Install both for pre-push parity (actionlint runs shellcheck automatically when it is on PATH):

    brew install actionlint shellcheck    # macOS

Then `pnpm bkit:lint:workflows` lints `.github/workflows/*` locally before you push.

--- 12/12 [advisory] mcp-env-missing-dotenv ---
Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.

--- Setup tips ---
Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.

1. Summarise long sessions earlier (compaction-window)
   Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
   Why: Each request re-reads the whole session so far. Left at the default, most hosts let a session grow close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
   Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 400,000 tokens is a starting value, not yet checked on a real build.
   Ask your agent: "Update `model_auto_compact_token_limit` at the top of .codex/config.toml (above the first `[section]`) from 300000 to 400000 to match `bkit.providers.autoCompactWindow`. For Antigravity CLI, export `AGY_CLI_AUTO_COMPACT_OVERRIDE=400000` in your shell profile."
   Agent steps: `.bkit/providers.md` § Context compaction. Codex: set `model_auto_compact_token_limit = 400000` in `.codex/config.toml`, above the first `[section]` header (currently 300000; differs from `bkit.providers.autoCompactWindow`: 400000). Antigravity CLI: export `AGY_CLI_AUTO_COMPACT_OVERRIDE=400000`.

==========================================================

[bkit-check] Wrote .bkit/advisories.md (12 items).

[bkit:gate:changed] graph: skipped — graphify is not installed

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/docs.md .bkit/core/.agents/context.md .bkit/core/.agents/docs.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/instructions.md .bkit/shared/.agents/plugins/bkit/bkit-cloud.md .bkit/shared/.claude/bkit-cloud.md .bkit/shared/.codex/bkit-cloud.md .bkit/shared/.cursor/bkit-cloud.md README.md docs/areas.md docs/capabilities.md docs/deployments.md docs/migrations.md docs/observability.md docs/security.md docs/setup.md docs/testing.md

0/25 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1705 of 4318 lines (147 KB of 379 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
