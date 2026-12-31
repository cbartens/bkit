
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/templates/scripts/ci/bkit-gate-changed.mjs .bkit/version .bkit/workflows.md dist/commands/workflow/loops.js dist/commands/workflow/tests.js docs/technology.md package.json pnpm-lock.yaml scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 37536ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 317ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 534ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 599ms
     ✓ continues only the explicitly recorded target through the public merge command 430ms
     ✓ fast forwards the feature before either base path is chosen 628ms
     ✓ merges divergent feature tips without rebasing either side 371ms
     ✓ continues the feature merge before starting a dev merge 558ms
     ✓ publishes local code with a CI running head before bookkeeping 649ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 836ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 564ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 367ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 491ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 309ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 345ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 474ms
   ✓ branches sync (37)
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 316ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 306ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 392ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 338ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 349ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 638ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 349ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 877ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 880ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 779ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 812ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1201ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1478ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 504ms
     ✓ local: names unpushed dev as the cause when the branch carries it 524ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 619ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 453ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 453ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1241ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 709ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 717ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 309ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 905ms
     ✓ land removes the worktree when only the copied .env is untracked 909ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 718ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 740ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 961ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 739ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 45964ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 797ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 631ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 782ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 422ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 330ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 869ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 319ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 323ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 378ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 367ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 309ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 473ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 384ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 768ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 383ms
       ✓ null/with-workflows 349ms
       ✓ array/no-workflows 350ms
       ✓ array/with-workflows 372ms
       ✓ string/no-workflows 406ms
       ✓ string/with-workflows 378ms
       ✓ deleted/no-workflows 398ms
       ✓ deleted/with-workflows 381ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 375ms
       ✓ deleted/with-workflows 405ms
       ✓ null/no-workflows 371ms
       ✓ null/with-workflows 357ms
       ✓ array/no-workflows 373ms
       ✓ array/with-workflows 345ms
       ✓ string/no-workflows 367ms
       ✓ string/with-workflows 367ms
       ✓ number/no-workflows 383ms
       ✓ number/with-workflows 369ms
     ✓ steps finish bounds generation and records timeout without committing 1071ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 432ms
     ✓ the gaps-remediate and holistic steps build the output too 789ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 756ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 775ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 733ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 387ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 418ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 377ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 478ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 382ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 388ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 535ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 929ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 432ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 446ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 378ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 483ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 414ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 411ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 402ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 421ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 338ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 304ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 64736ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 305ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 777ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 596ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 392ms
     ✓ --flush carries the named worktree's logs into the dev commit 403ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 432ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 480ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 457ms
     ✓ closePr titles the PR by the record it carries 437ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11033ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 660ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 677ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 451ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 421ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 430ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 437ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 502ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 618ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10726ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 488ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 476ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 683ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 476ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 446ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 563ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 539ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 530ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 513ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 522ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 493ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 717ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 720ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 741ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 493ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 517ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 691ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 554ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 508ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 470ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 549ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 417ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 492ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 445ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 449ms
     ✓ --push on dev never carries a row whose references name another feature 463ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 411ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 789ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 375ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1035ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 452ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 438ms
       ✓ a run closed by workflow-failed keeps no parked copy 462ms
       ✓ a run closed by workflow-done keeps no parked copy 457ms
       ✓ a FAILED run gets no row 445ms
       ✓ a DONE run gets no row 462ms
     ✓ failed handover from dev removes the record and keeps recorded paths 417ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 320ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 35127ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 412ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 395ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 13734ms
     ✓ every prompt and workflow has the three header blocks 420ms
     ✓ sync has nothing left to rewrite 9041ms
     ✓ every clause reaches the cut-off of one surface it applies to 1383ms
   ✓ ledgers query readers (4)
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 3984ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 5176ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 36085ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 532ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 313ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 301ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1101ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 306ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 316ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 323ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 343ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 597ms
     ✓ preserves unlanded file deletions and ledger additions on close 1145ms
     ✓ preserves dirty work and uncertain branch evidence during close 1129ms
     ✓ preserves a local feature ref changed after its cleanup proof 873ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 550ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 440ms
     ✓ a close that landed releases the lock 567ms
     ✓ removes the worktree before it releases the lock 529ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 604ms
       ✓ a second refused close for one FID reuses the open ship-close PR 10920ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1410ms
       ✓ closePr refuses when the PR base is unknown 475ms
     ✓ leaves a worktree no workflow created, and its branch, in place 461ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 25744ms
   ✓ branches push (22)
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 326ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 358ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 450ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 437ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 435ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 466ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 319ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 21296ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 306ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 315ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a new run of the same FID rewrites startSha 302ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 332ms
       ✓ drops a commit id that is not on the branch 351ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 358ms
       ✓ writes an empty commit list when the run has no run-commits row 343ms
       ✓ ignores a row from before the open run started 361ms
       ✓ restores the commits from the row on origin/dev when the handover landed 414ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 422ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 384ms
       ✓ ignores the row on origin/dev when the run there is closed 404ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 365ms
         ✓ wins over the row on origin/dev, which is then not needed 433ms
         ✓ wins over the row in the checkout's own log while the run is open 376ms
         ✓ still drops a commit id that is not on the branch 395ms
         ✓ is ignored and removed when the checkout's log shows the run closed 382ms
         ✓ is ignored when it was parked for another workflow 370ms
         ✓ is removed once the record is rebuilt 356ms
         ✓ is removed when the live record already stands for the open run 344ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 527ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 375ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 309ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 317ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 711ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 478ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 314ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 20406ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 377ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1009ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 345ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 1164ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 457ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 593ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 355ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 474ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 472ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 427ms
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:5124) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 21119ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19314ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 361ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (331 tests) 17912ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 644ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 319ms
   ✓ bkit tests plan-check (64)
     ✓ plan-check ignores a comment block in every container and hides no condition after it 1613ms
     ✓ plan-check ends a code fence with the quote or list item it opens in 448ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 15105ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3292ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2575ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 537ms
     ✓ a genuinely new finding fails the gate 478ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 463ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 453ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 469ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 867ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 14188ms
   ✓ pushToDev (37)
     ✓ runs code.ts through its declared gate in the built checkout 309ms
     ✓ runs an audit template's project-section change through bkit:gate:min 325ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 303ms
     ✓ installs local dependencies against the built target tree 349ms
     ✓ dev moved: rebuilds on the new dev and pushes again 483ms
     ✓ dev moved before every push: exhausted, nothing landed 706ms
     ✓ a replay retries on the new dev when dev moved 454ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 429ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 496ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 1207ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1121ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1147ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1126ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 15822ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 429ms
   ✓ requires selected other-workflow success at the exact pushed head 662ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 316ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 418ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 440ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1037ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1064ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 321ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 427ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (64 tests) 12427ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 441ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 456ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 431ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 437ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 470ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 478ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 492ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 420ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 479ms
     ✓ lower refuses while a text file is still unmerged 333ms
     ✓ check and update on a record in a merge conflict name the lower command 318ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 392ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 404ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 432ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 409ms
     ✓ lower refuses a cherry-pick of a raise that already landed 423ms
     ✓ lower refuses a revert run while a rebase is paused 421ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 435ms
     ✓ lower refuses git am -3 of a raise patch that already landed 456ms
1-minute load 3.15, limit 0.00, waited 1 s — not started
1-minute load 3.15, limit 0.00, waited 1 s — not started
1-minute load 3.15, limit 0.00, waited 1 s — not started
[feat/test e74ecf2] gate
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 9729ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 579ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 593ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 479ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 467ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1484ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 1254ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 383ms
   ✓ post-fix progress includes intermediate commits since the preceding step 1060ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 686ms
   ✓ only tests pause early on stuck or worse progress 570ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 358ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 11988ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 933ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 927ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 532ms
     ✓ a pending attempt whose process is gone is not treated as running 468ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 872ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 507ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ runs at normal speed and says so when the lock script is too old 1065ms
       ✓ changes nothing when the variable is '' 1062ms
       ✓ changes nothing when the variable is '0' 1061ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 310ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 337ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 401ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 10090ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 2016ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1158ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 648ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 317ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1329ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1321ms
   ✓ proveAtParent shared detached-worktree runner (8)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 6936ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 1055ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 1026ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 1136ms
     ✓ counters progress raises on repeats during closing or unknown after round one 670ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 396ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 505ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 9109ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 5170ms
   ✓ tests changed default base (10)
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 3363ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1306ms
     ✓ runGit names ENOBUFS when output passes the limit 505ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 605ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2577ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 2359ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 2678ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 402ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 316ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 324ms
     ✓ a refused dev push is logged, never fails the close 312ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 2057ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 1889ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1428ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 613ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
> [bkit] TRUNCATED HERE — 1057 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 535 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 87 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 395ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 399ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 411ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 398ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 353ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 361ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 358ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 317ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 301ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 293ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 292ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 326ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 336ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 312ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 297ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 282ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 291ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 226ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 241ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 237ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 216ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 200ms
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

 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 198ms
 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 178ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 121ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 176ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 167ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 179ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-DmRQS4/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-DmRQS4/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-DmRQS4/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-DmRQS4/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-DmRQS4/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-DmRQS4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-EUk6g4/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-EUk6g4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-EUk6g4/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-EUk6g4/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-EUk6g4/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-EUk6g4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-EUk6g4/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-EUk6g4/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-EUk6g4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-EUk6g4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ydQbeK/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ydQbeK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ydQbeK/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-ydQbeK/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-ydQbeK/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ydQbeK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ydQbeK/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-ydQbeK/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ydQbeK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-ydQbeK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-ydQbeK/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-5SGSrw/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-5SGSrw/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-5SGSrw/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-5SGSrw/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-5SGSrw/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-5SGSrw/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-5SGSrw/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /tmp/bkit-harvest-unit-5SGSrw/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-5SGSrw/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-5SGSrw/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-5SGSrw/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gYznp0/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gYznp0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gYznp0/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-gYznp0/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gYznp0/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gYznp0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gYznp0/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-gYznp0/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gYznp0/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gYznp0/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-lTQINJ/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-lTQINJ/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-lTQINJ/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-lTQINJ/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-lTQINJ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-lTQINJ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 143ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 165ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 114ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 100ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 106ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 104ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-zsJvCr/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 120ms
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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 85ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 106ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 82ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 94ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 99ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 62ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 95ms
(node:22913) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:22913) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 125ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 81ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 81ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 80ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 90ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 71ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 93ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 83ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 76ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 124ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 66ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 80ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 83ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 61ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (38 tests) 57ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 73ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 74ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 52ms
(node:23207) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:23207) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:23207) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23207) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 56ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 59ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 76ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 66ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 51ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 60ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 67ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 61ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 60ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 47ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 57ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 63ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 41ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 38ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 33ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 39ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 27ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 34ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 26ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-managed-1798630751097.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /tmp/bkit-test-managed-1798630751100.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /tmp/bkit-test-managed-1798630751102.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-slash-1798630751110.js — skipping

 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 31ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 21ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 24ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 26ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 30ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 25ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 23ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 26ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 16ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 15ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 10ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  211 passed (211)
      Tests  11246 passed | 6 skipped (11252)
   Start at  11:35:57
   Duration  197.04s (tests 93%, import 3%, transform 3%, setup 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798630556305-16115-f6be9d3fe0a5-8otP2T/reports/vitest-16307.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798630556305-16115-f6be9d3fe0a5-8otP2T/reports/node-16276.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (113.385713ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (111.985911ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (39.937145ms)
✔ changed gate executes selected checks and propagates failures (1508.325543ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (303.483587ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (41.142304ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (48.100299ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (146.038336ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (82.715116ms)
✔ format skips a changed symlink instead of failing on it (1089.595314ms)
✔ format still fails a changed regular file prettier would rewrite (1165.686495ms)
✔ passes the limit args to the node --test stage (1277.210469ms)
✔ a changed workflow or prompt file runs the text ceiling test (94634.973244ms)
✔ a changed or deleted rules master runs the text ceiling test (43.98845ms)
✔ a deleted tracked prompt file runs the text ceiling test (22.503705ms)
✔ a missing ceiling test file fails the named stage when a text path changed (19.720137ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (45.688241ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (29.305283ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (25.259689ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1528.355461ms)
✔ prose stage passes on a clean changed covered .md file (1518.950557ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1228.057882ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1305.699883ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4449.135193ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2489.863777ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2562.148537ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.268759ms)
✔ every failing stage writes a JUnit case (1918.721411ms)
✔ the template gate writes a JUnit case for a failing stage without a report (538.743719ms)
✔ both gates stay green with a folder named like a report in the report folder (259.832551ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (639.579171ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (86.027422ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (405.957102ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (193.64278ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (195.509186ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (163.302667ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (252.559683ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (211.585822ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (191.2747ms)
ℹ tests 39
ℹ suites 0
ℹ pass 39
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 118571.892699

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798630556305-16115-f6be9d3fe0a5-8otP2T/reports/bats-F2KHUL tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats
1..35
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 89 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 87 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 87 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 88 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 92 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 90 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 85 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 83 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 88 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 86 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 90 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 89 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 96 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 94 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 300 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 305 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 90 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 89 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 89 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 107 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 90 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 90 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 91 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 134 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 10 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 10 ms
ok 27 stub: the response selector is cleared before running its body # in 9 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 15 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 19 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 14 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 11 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 16 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 10 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 25 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 41 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/.bkit/workflows.md .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/templates/scripts/ci/bkit-gate-changed.mjs .bkit/workflows.md dist/commands/workflow/loops.js dist/commands/workflow/tests.js docs/technology.md package.json pnpm-lock.yaml scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/workflows.md --glob=docs/technology.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck
tmp/v10/base                             |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/base                             |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests

tmp/v10/base                             |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/base                             |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta
tmp/v10/base                             |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/base                             |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/new                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/new/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v10/old                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v10/old/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/base                              |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/base/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/cur                               |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/cur/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r7                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r7/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.overrides" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
tmp/v9/r8                                |  WARN  The field "pnpm.patchedDependencies" was found in /home/user/bkit/tmp/v9/r8/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base cbde27b05bb235ffe3a353cdac971dfd338262c2 (cbde27b05bb235ffe3a353cdac971dfd338262c2) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: cbde27b05bb235ffe3a353cdac971dfd338262c2
base: cbde27b05bb235ffe3a353cdac971dfd338262c2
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
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → **Secrets** → **New secret**. Add each line of the **Needed** block in `.cursor/bkit-cloud.md` (gitignored) as a **Runtime secret**, which programs read as an env var and the agent's transcript hides. The tools come from `.cursor/Dockerfile` and `.cursor/environment.json` in the repo; secrets come from this dashboard only.

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the **Needed** block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads all three from the environment, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the **Needed** block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

5. **Antigravity Remote Agents**: open `https://antigravity.google.com` → your project → **Project Settings > Environment** → **+ Add variable**. Paste the **Needed** block from `.agents/plugins/bkit/bkit-cloud.md` (gitignored), which also carries the setup script.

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

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.bkit/workflows.md docs/technology.md

0/2 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1681 of 3806 lines (145 KB of 321 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
