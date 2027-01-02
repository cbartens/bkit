
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/README.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/pipeline.md .bkit/templates.md .bkit/templates/scripts/ci/bkit-test-awake.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/version .bkit/workflows.md .husky/pre-push dist/install/modules/core.js dist/shared/settings.js docs/deployments.md docs/migrations.md docs/security.md docs/testing.md package.json scripts/ci/bkit-test-awake.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-powers.mjs scripts/ci/bkit-test-powers.test.mjs scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 32379ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 445ms
     ✓ workflows fail derives every closed-list cause and validates --cause 900ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 494ms
     ✓ preserves unlanded file deletions and ledger additions on close 1038ms
     ✓ preserves dirty work and uncertain branch evidence during close 949ms
     ✓ preserves a local feature ref changed after its cleanup proof 821ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 506ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 373ms
     ✓ a close that landed releases the lock 463ms
     ✓ removes the worktree before it releases the lock 492ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 541ms
       ✓ a second refused close for one FID reuses the open ship-close PR 10867ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1395ms
       ✓ closePr refuses when the PR base is unknown 499ms
     ✓ leaves a worktree no workflow created, and its branch, in place 462ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 42324ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 688ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 523ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 688ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 369ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 759ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 307ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 331ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 364ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 348ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 416ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 334ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 658ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 333ms
       ✓ null/with-workflows 341ms
       ✓ array/no-workflows 342ms
       ✓ array/with-workflows 379ms
       ✓ string/no-workflows 339ms
       ✓ string/with-workflows 344ms
       ✓ deleted/no-workflows 336ms
       ✓ deleted/with-workflows 327ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 358ms
       ✓ deleted/with-workflows 332ms
       ✓ null/no-workflows 330ms
       ✓ null/with-workflows 366ms
       ✓ array/no-workflows 347ms
       ✓ array/with-workflows 340ms
       ✓ string/no-workflows 326ms
       ✓ string/with-workflows 334ms
       ✓ number/no-workflows 364ms
       ✓ number/with-workflows 338ms
     ✓ steps finish bounds generation and records timeout without committing 1077ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 417ms
     ✓ the gaps-remediate and holistic steps build the output too 743ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 811ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 744ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 803ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 375ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 416ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 400ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 515ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 405ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 397ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 516ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 821ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 403ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 427ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 389ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 437ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 416ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 392ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 359ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 373ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 309ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 302ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 59673ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 626ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 509ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 379ms
     ✓ --flush carries the named worktree's logs into the dev commit 343ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 385ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 407ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 391ms
     ✓ closePr titles the PR by the record it carries 412ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10974ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 597ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 637ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 422ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 362ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 363ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 363ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 434ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 591ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10679ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 459ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 481ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 675ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 491ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 449ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 475ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 505ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 478ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 437ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 493ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 463ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 686ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 683ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 658ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 506ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 474ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 633ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 463ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 452ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 394ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 460ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 382ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 437ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 372ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 391ms
     ✓ --push on dev never carries a row whose references name another feature 378ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 354ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 692ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 340ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 890ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 398ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 376ms
       ✓ a run closed by workflow-failed keeps no parked copy 388ms
       ✓ a run closed by workflow-done keeps no parked copy 394ms
       ✓ a FAILED run gets no row 384ms
       ✓ a DONE run gets no row 403ms
     ✓ failed handover from dev removes the record and keeps recorded paths 349ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 34117ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 302ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 527ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 624ms
     ✓ continues only the explicitly recorded target through the public merge command 419ms
     ✓ fast forwards the feature before either base path is chosen 553ms
     ✓ merges divergent feature tips without rebasing either side 347ms
     ✓ continues the feature merge before starting a dev merge 601ms
     ✓ publishes local code with a CI running head before bookkeeping 676ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 882ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 505ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 401ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 479ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 354ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 473ms
   ✓ branches sync (37)
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 310ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 337ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 318ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 322ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 624ms
   ✓ branches land (29)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 627ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 613ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 600ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 594ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 975ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1147ms
     ✓ local: names unpushed dev as the cause when the branch carries it 318ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 342ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 435ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 440ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1182ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 623ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 832ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 362ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 802ms
     ✓ land removes the worktree when only the copied .env is untracked 713ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 607ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 736ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 959ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 635ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 33141ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 418ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 405ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 11893ms
     ✓ every prompt and workflow has the three header blocks 384ms
     ✓ sync has nothing left to rewrite 9476ms
     ✓ every clause reaches the cut-off of one surface it applies to 1400ms
   ✓ ledgers query readers (4)
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 3843ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 4808ms
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:23718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 22866ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 21252ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 21130ms
   ✓ branches push (22)
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 305ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 345ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 358ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 332ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 366ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 16981ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits from the row on origin/dev when the handover landed 316ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 318ms
       ✓ from the parked local copy (8)
         ✓ wins over the row on origin/dev, which is then not needed 346ms
         ✓ wins over the row in the checkout's own log while the run is open 306ms
         ✓ still drops a commit id that is not on the branch 319ms
         ✓ is ignored when it was parked for another workflow 311ms
         ✓ is removed once the record is rebuilt 306ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 453ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 319ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 434ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 318ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 13556ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3002ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2300ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 455ms
     ✓ a genuinely new finding fails the gate 407ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 439ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 430ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 391ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 792ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 16725ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 344ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 758ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 930ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 385ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 458ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 304ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 357ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 398ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 349ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 12510ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 559ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 13553ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 388ms
   ✓ requires selected other-workflow success at the exact pushed head 584ms
   ✓ bkit runs locate (16)
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 349ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 373ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1026ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1053ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 353ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 8599ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 1534ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 935ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 526ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1266ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1252ms
   ✓ proveAtParent shared detached-worktree runner (8)
     ✓ records tests-replay test-span including load-high contention waitMs 1097ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 405ms
1-minute load 2.74, limit 0.00, waited 1 s — not started
1-minute load 2.74, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 11627ms
   ✓ pushToDev (37)
     ✓ dev moved: rebuilds on the new dev and pushes again 400ms
     ✓ dev moved before every push: exhausted, nothing landed 569ms
     ✓ a replay retries on the new dev when dev moved 391ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 390ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 467ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 957ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 903ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 848ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 885ms
1-minute load 2.74, limit 0.00, waited 1 s — not started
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

[feat/test 2a1e034] gate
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

 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 10103ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 732ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 700ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 402ms
     ✓ a pending attempt whose process is gone is not treated as running 363ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 703ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 406ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ runs at normal speed and says so when the lock script is too old 1060ms
       ✓ changes nothing when the variable is '' 1047ms
       ✓ changes nothing when the variable is '0' 1052ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 337ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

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

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (64 tests) 10126ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 361ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 362ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 359ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 377ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 403ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 396ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 407ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 337ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 388ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 314ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 327ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 334ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 351ms
     ✓ lower refuses a cherry-pick of a raise that already landed 343ms
     ✓ lower refuses a revert run while a rebase is paused 323ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 360ms
     ✓ lower refuses git am -3 of a raise patch that already landed 372ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 7575ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 447ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 514ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 373ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 405ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 1103ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 956ms
   ✓ post-fix progress includes intermediate commits since the preceding step 846ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 519ms
   ✓ only tests pause early on stuck or worse progress 434ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 6717ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 708ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 4122ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 348ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 493ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 5349ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 803ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 745ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 844ms
     ✓ counters progress raises on repeats during closing or unknown after round one 527ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 317ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 419ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests | 1 skipped) 4340ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1910ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 579ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 458ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 3497ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 592ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 3665ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 3112ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1296ms
     ✓ runGit names ENOBUFS when output passes the limit 500ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 511ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2503ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 2356ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 1387ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 1412ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1419ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 605ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 1061 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 451 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 109 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 296ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 304ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 356ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 210ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 308ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 346ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 263ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 277ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 329ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 248ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 258ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 243ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 220ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 266ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 237ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 194ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 181ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 220ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 178ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 209ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 173ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 192ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 177ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 168ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 149ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 144ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 133ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 132ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-HnbP3g/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-HnbP3g/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-HnbP3g/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-HnbP3g/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-HnbP3g/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-HnbP3g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-yL1c3m/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-yL1c3m/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-yL1c3m/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-yL1c3m/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-yL1c3m/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-yL1c3m/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-yL1c3m/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-yL1c3m/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-yL1c3m/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-yL1c3m/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-BOzblq/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-BOzblq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-BOzblq/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-BOzblq/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-BOzblq/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-BOzblq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-BOzblq/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-BOzblq/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-BOzblq/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-BOzblq/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-BOzblq/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-zWvpTO/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-zWvpTO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-zWvpTO/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-zWvpTO/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-zWvpTO/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-zWvpTO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-zWvpTO/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /tmp/bkit-harvest-unit-zWvpTO/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-zWvpTO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-zWvpTO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-zWvpTO/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-KDmhaN/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-KDmhaN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-KDmhaN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-KDmhaN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-KDmhaN/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-KDmhaN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-KDmhaN/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-KDmhaN/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-KDmhaN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-KDmhaN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 121ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-alMWGg/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-alMWGg/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-alMWGg/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-alMWGg/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-alMWGg/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-alMWGg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 110ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 132ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 113ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 91ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 90ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 73ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 92ms
(node:26867) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:26867) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 90ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 49ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 69ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 81ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 69ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 73ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 86ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 65ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 54ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 69ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 60ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 62ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 75ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 60ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 44ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 60ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 55ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-fMsk7Q/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 57ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 52ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 46ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 58ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 67ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (38 tests) 48ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 41ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 29ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 25ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 43ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 49ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 44ms
(node:27310) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:27310) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:27310) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:27310) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 53ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 37ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 50ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 43ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 30ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 25ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 24ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 25ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 24ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 20ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 25ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 18ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 24ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-managed-1798603962157.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /tmp/bkit-test-managed-1798603962158.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /tmp/bkit-test-managed-1798603962159.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-slash-1798603962167.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 10ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 10ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 7ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  211 passed (211)
      Tests  11217 passed | 6 skipped (11223)
   Start at  04:09:58
   Duration  165.46s (tests 96%, import 3%, setup 1%, transform 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798603797862-18973-90b49cc0d916-eytgjQ/reports/vitest-19166.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798603797862-18973-90b49cc0d916-eytgjQ/reports/node-19135.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (90.955551ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (413.317655ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (270.233676ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (194.006438ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (450.795107ms)
    ✔ direct cancellation waits for SIGTERM cleanup (98.042148ms)
    ✔ shell cancellation waits for SIGTERM cleanup (138.870956ms)
    ✔ direct cancellation waits for SIGINT cleanup (96.824226ms)
    ✔ shell cancellation waits for SIGINT cleanup (145.692805ms)
    ✔ direct cancellation waits for SIGHUP cleanup (107.228276ms)
    ✔ shell cancellation waits for SIGHUP cleanup (137.204969ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (199.300282ms)
    ✔ direct cancellation preserves a nested machine-lock owner (458.200045ms)
    ✔ shell cancellation preserves a nested machine-lock owner (513.875082ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (533.554372ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (77.326749ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1192.814262ms)
    ✔ waits for a worker whose parent exits before ps answers (3683.160942ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (166.08376ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (190.842934ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (133.422716ms)
  ✔ live-process (9203.346009ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3769.96728ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11467.115153ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (575.579677ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (720.814425ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3330.041651ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (501.247653ms)
    ✔ preserves arguments, output and nonzero exit status (116.596486ms)
    ✔ runs an entire shell chain and retains its failure (102.959414ms)
    ✔ reports a missing command as 127 (83.971333ms)
    ✔ requires a command (37.388807ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1213.604505ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (131.557518ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (86.829099ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1205.965915ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1181.964803ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (28.578057ms)
    ✔ a PATH folder that may not be entered changes nothing about a --shell run (1045.68181ms)
    ✔ a normal end of a --shell chain sends a recorded background process no signal (628.952702ms)
    ✔ a --shell chain that exits 130 by itself leaves its background process running (670.538683ms)
    ✔ --hold-s and --grace-s need whole numbers (197.045587ms)
    ﹣ holds a real macOS assertion only while the command runs (0.62208ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4994.847329ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4052.126847ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3377.525171ms)
  ✔ worker-pool (21053.104392ms)
  ▶ terminal
    ✔ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (7128.077179ms)
    ✔ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (7131.291605ms)
    ✔ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (6759.288315ms)
    ✔ a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script (3794.856022ms)
    ✔ a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM (4620.197881ms)
    ✔ a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM (3665.403157ms)
    ✔ a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec (6719.948008ms)
    ✔ a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM (3706.135468ms)
    ✔ a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain (6720.604837ms)
    ✔ a Ctrl-C at a terminal still stops a background job when the wrapper is held up (7057.664166ms)
    ✔ a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each (7421.358519ms)
    ✔ a Ctrl-C at a terminal sends a reused process number no signal (7440.230713ms)
  ✔ terminal (21292.178786ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.200021ms)
✔ bkit-test-awake (21295.901858ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (100.808659ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (619.609946ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (235.453497ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (194.890802ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (429.314087ms)
    ✔ direct cancellation waits for SIGTERM cleanup (106.275746ms)
    ✔ shell cancellation waits for SIGTERM cleanup (121.552387ms)
    ✔ direct cancellation waits for SIGINT cleanup (102.931139ms)
    ✔ shell cancellation waits for SIGINT cleanup (157.933584ms)
    ✔ direct cancellation waits for SIGHUP cleanup (104.309187ms)
    ✔ shell cancellation waits for SIGHUP cleanup (129.115586ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (193.664476ms)
    ✔ direct cancellation preserves a nested machine-lock owner (476.545129ms)
    ✔ shell cancellation preserves a nested machine-lock owner (520.123212ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (587.951981ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (69.269018ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1128.435092ms)
    ✔ waits for a worker whose parent exits before ps answers (3662.05259ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (146.769963ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (177.187132ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (80.897254ms)
  ✔ live-process (9253.928347ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3847.514706ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11340.973248ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (629.419614ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (777.929263ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3284.928295ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (523.90011ms)
    ✔ preserves arguments, output and nonzero exit status (98.205267ms)
    ✔ runs an entire shell chain and retains its failure (85.52095ms)
    ✔ reports a missing command as 127 (46.756039ms)
    ✔ requires a command (29.420663ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1188.563011ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (120.062152ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (56.961165ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1215.624469ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1164.491189ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (36.888786ms)
    ✔ a PATH folder that may not be entered changes nothing about a --shell run (1039.496568ms)
    ✔ a normal end of a --shell chain sends a recorded background process no signal (609.975965ms)
    ✔ a --shell chain that exits 130 by itself leaves its background process running (680.630099ms)
    ✔ --hold-s and --grace-s need whole numbers (144.108053ms)
    ﹣ holds a real macOS assertion only while the command runs (4.885775ms) # SKIP
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4082.58952ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4104.490962ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3381.527949ms)
  ✔ worker-pool (20732.282109ms)
  ▶ terminal
    ✔ a Ctrl-C at a terminal also stops a recorded process outside the terminal's group (7232.655646ms)
    ✔ a Ctrl-C at a terminal stops a background job that a nested script started, with one TERM (7260.1143ms)
    ✔ a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running (6912.649322ms)
    ✔ a Ctrl-C at a terminal lets a foreground command finish its cleanup, with no TERM, in the chain and in a nested script (3906.221095ms)
    ✔ a Ctrl-C at a terminal lets a command under pnpm run finish its cleanup, with no TERM (4524.009384ms)
    ✔ a Ctrl-C at a terminal lets a worker finish its cleanup after its runner has exited, with no TERM (3715.985667ms)
    ✔ a Ctrl-C at a terminal stops the job of a shell that replaced itself with exec (6764.659865ms)
    ✔ a Ctrl-C at a terminal lets a nested script's background job finish its cleanup, with no TERM (3659.542549ms)
    ✔ a Ctrl-C at a terminal stops the background job of a dash -c or zsh -c chain (6764.250127ms)
    ✔ a Ctrl-C at a terminal still stops a background job when the wrapper is held up (7071.440439ms)
    ✔ a Ctrl-C at a terminal stops a background program and its child that both ignore INT, with one TERM each (7407.608598ms)
    ✔ a Ctrl-C at a terminal sends a reused process number no signal (7341.932762ms)
  ✔ terminal (21343.269102ms)
  ✔ ships a command-scoped sleep prevention wrapper (0.235724ms)
✔ bkit-test-awake (21351.072974ms)
✔ starts the tests without the file-permission powers when it runs as root on Linux (8.007784ms)
✔ leaves the command unchanged for any other user or system (0.377277ms)
✔ starts the command when a PATH folder may not be entered (222.290793ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (56.109557ms)
✔ changed gate executes selected checks and propagates failures (883.936819ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (198.863796ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (57.497263ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (40.976075ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (146.26978ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (71.082703ms)
✔ format skips a changed symlink instead of failing on it (1057.148262ms)
✔ format still fails a changed regular file prettier would rewrite (1369.208543ms)
✔ passes the limit args to the node --test stage (1471.306894ms)
✔ a changed workflow or prompt file runs the text ceiling test (80638.546072ms)
✔ a changed or deleted rules master runs the text ceiling test (35.650657ms)
✔ a deleted tracked prompt file runs the text ceiling test (20.582396ms)
✔ a missing ceiling test file fails the named stage when a text path changed (16.694095ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (38.197384ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (23.2053ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (22.923888ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1274.46833ms)
✔ prose stage passes on a clean changed covered .md file (1215.893965ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (903.788818ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1056.242818ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3553.715145ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1964.65653ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1899.970462ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.85314ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (517.190173ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (62.1063ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (310.532877ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (156.614949ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (157.376809ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (127.782516ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (185.164672ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (161.324813ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (160.321136ms)
ℹ tests 153
ℹ suites 8
ℹ pass 151
ℹ fail 0
ℹ cancelled 0
ℹ skipped 2
ℹ todo 0
ℹ duration_ms 98940.38075

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798603797862-18973-90b49cc0d916-eytgjQ/reports/bats-bNaSLy tests/shell/bkit-gh-stub.bats
1..11
ok 1 stub: a response script keeps argv and exit status through the stable executable # in 9 ms
ok 2 stub: a missing response script fails instead of using the normal fixtures # in 10 ms
ok 3 stub: the response selector is cleared before running its body # in 9 ms
ok 4 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 13 ms
ok 5 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 14 ms
ok 6 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 12 ms
ok 7 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 10 ms
ok 8 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 13 ms
ok 9 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 9 ms
ok 10 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 20 ms
ok 11 stub: --paginate emits one document per page; --slurp collapses them into an array # in 34 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/README.md .bkit/cloud.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/install/modules/core.integration.test.ts .bkit/core/engine/install/modules/core.ts .bkit/core/engine/shared/settings.test.ts .bkit/core/engine/shared/settings.ts .bkit/pipeline.md .bkit/templates.md .bkit/templates/scripts/ci/bkit-test-awake.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/workflows.md dist/install/modules/core.js dist/shared/settings.js docs/deployments.md docs/migrations.md docs/security.md docs/testing.md package.json scripts/ci/bkit-test-awake.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-powers.mjs scripts/ci/bkit-test-powers.test.mjs scripts/gate/bkit-gate-changed.mjs scripts/gate/bkit-gate-changed.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/security.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 9 files.
passed: true
skipped: null
files: 9

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base 723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda (723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda
base: 723f2aa7f89c2e231a7ae64d7bf9ba2a30188cda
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
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).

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

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.bkit/README.md .bkit/core/.bkit/cloud.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md docs/deployments.md docs/migrations.md docs/security.md docs/testing.md

0/9 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1673 of 3791 lines (143 KB of 315 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
