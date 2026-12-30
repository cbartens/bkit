
> @cbartens/bkit@6.4.0 bkit:gate:changed /home/user/bkit
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .lintstagedrc.json docs/deployments.md docs/testing.md package.json scripts/gate/bkit-check-staged.mjs


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 30458ms
   ✓ branches sync feature coverage (3)
     ✓ retains coverage across proven automatic dev integration and bookkeeping 429ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 502ms
     ✓ continues only the explicitly recorded target through the public merge command 343ms
     ✓ fast forwards the feature before either base path is chosen 470ms
     ✓ continues the feature merge before starting a dev merge 455ms
     ✓ publishes local code with a CI running head before bookkeeping 515ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 682ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 427ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 318ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 409ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 373ms
   ✓ branches sync (37)
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 517ms
   ✓ branches land (29)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 643ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 626ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 647ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 776ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1000ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1313ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 396ms
     ✓ local: names unpushed dev as the cause when the branch carries it 479ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 457ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 351ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 386ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1030ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 590ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 696ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 728ms
     ✓ land removes the worktree when only the copied .env is untracked 772ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 752ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 611ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 791ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 656ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 36273ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 625ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 492ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 606ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 309ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 639ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 377ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 310ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 587ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 300ms
       ✓ null/with-workflows 325ms
       ✓ array/no-workflows 310ms
       ✓ deleted/no-workflows 305ms
       ✓ deleted/with-workflows 330ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 301ms
       ✓ array/no-workflows 305ms
       ✓ array/with-workflows 302ms
       ✓ string/with-workflows 306ms
       ✓ number/no-workflows 300ms
     ✓ steps finish bounds generation and records timeout without committing 1055ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 347ms
     ✓ the gaps-remediate and holistic steps build the output too 642ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 608ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 604ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 609ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 335ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 312ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 379ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 317ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 325ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 404ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 697ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 328ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 321ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 344ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 311ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 304ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 56191ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 612ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 493ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 314ms
     ✓ --flush carries the named worktree's logs into the dev commit 303ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 324ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 356ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 334ms
     ✓ closePr titles the PR by the record it carries 329ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10812ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 521ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 548ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 364ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 307ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 333ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 334ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 387ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 501ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10577ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 388ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 384ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 525ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 393ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 380ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 445ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 425ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 439ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 376ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 423ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 398ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 674ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 649ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 658ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 499ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 442ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 612ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 440ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 417ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 345ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 440ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 364ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 419ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 336ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 359ms
     ✓ --push on dev never carries a row whose references name another feature 336ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 321ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 641ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 310ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 851ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 411ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 381ms
       ✓ a run closed by workflow-failed keeps no parked copy 358ms
       ✓ a run closed by workflow-done keeps no parked copy 373ms
       ✓ a FAILED run gets no row 360ms
       ✓ a DONE run gets no row 368ms
     ✓ failed handover from dev removes the record and keeps recorded paths 344ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 31068ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 394ms
     ✓ workflows fail derives every closed-list cause and validates --cause 913ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 490ms
     ✓ preserves unlanded file deletions and ledger additions on close 929ms
     ✓ preserves dirty work and uncertain branch evidence during close 900ms
     ✓ preserves a local feature ref changed after its cleanup proof 771ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 463ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 369ms
     ✓ a close that landed releases the lock 462ms
     ✓ removes the worktree before it releases the lock 458ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 519ms
       ✓ a second refused close for one FID reuses the open ship-close PR 10824ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1253ms
       ✓ closePr refuses when the PR base is unknown 456ms
     ✓ leaves a worktree no workflow created, and its branch, in place 422ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 31778ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 405ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 360ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 11462ms
     ✓ every prompt and workflow has the three header blocks 422ms
     ✓ sync has nothing left to rewrite 8565ms
     ✓ every clause reaches the cut-off of one surface it applies to 1308ms
   ✓ ledgers query readers (4)
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 3737ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 5039ms
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13827) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 20560ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 19057ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 317ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 21130ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 349ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 365ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 351ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 403ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests) 17320ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits from the row on origin/dev when the handover landed 342ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 340ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 302ms
       ✓ ignores the row on origin/dev when the run there is closed 346ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 310ms
         ✓ wins over the row on origin/dev, which is then not needed 341ms
         ✓ wins over the row in the checkout's own log while the run is open 301ms
         ✓ still drops a commit id that is not on the branch 322ms
         ✓ is ignored and removed when the checkout's log shows the run closed 308ms
         ✓ is ignored when it was parked for another workflow 328ms
         ✓ is removed once the record is rebuilt 312ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 430ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 310ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 633ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 312ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (329 tests) 16391ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 319ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 693ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 931ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 385ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 442ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 302ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 367ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 382ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 374ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 13875ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 376ms
   ✓ requires selected other-workflow success at the exact pushed head 594ms
   ✓ bkit runs locate (16)
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 371ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 377ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1028ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1049ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 395ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 13192ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3021ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2265ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 418ms
     ✓ a genuinely new finding fails the gate 375ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 385ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 395ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 380ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 742ms
1-minute load 2.58, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 12149ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 492ms
1-minute load 2.58, limit 0.00, waited 1 s — not started
1-minute load 2.58, limit 0.00, waited 1 s — not started
[feat/test 9ec2d00] gate
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 11580ms
   ✓ pushToDev (37)
     ✓ dev moved: rebuilds on the new dev and pushes again 387ms
     ✓ dev moved before every push: exhausted, nothing landed 572ms
     ✓ a replay retries on the new dev when dev moved 400ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 350ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 489ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 862ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 860ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 869ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 900ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 10042ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 780ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 750ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 413ms
     ✓ a pending attempt whose process is gone is not treated as running 376ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 654ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 374ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ runs at normal speed and says so when the lock script is too old 1048ms
       ✓ changes nothing when the variable is '' 1046ms
       ✓ changes nothing when the variable is '0' 1044ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 320ms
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

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 8447ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 1489ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 938ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 530ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1246ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1246ms
   ✓ proveAtParent shared detached-worktree runner (8)
     ✓ records tests-replay test-span including load-high contention waitMs 1084ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 389ms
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

 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 6983ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 416ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 448ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 360ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 360ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 985ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 874ms
   ✓ post-fix progress includes intermediate commits since the preceding step 809ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 508ms
   ✓ only tests pause early on stuck or worse progress 414ms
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

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (64 tests) 9665ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 356ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 350ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 330ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 352ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 355ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 377ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 372ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 318ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 384ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 304ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 320ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 344ms
     ✓ lower refuses a cherry-pick of a raise that already landed 339ms
     ✓ lower refuses a revert run while a rebase is paused 307ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 367ms
     ✓ lower refuses git am -3 of a raise patch that already landed 348ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on linux
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 6536ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 678ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 5039ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 755ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 697ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 823ms
     ✓ counters progress raises on repeats during closing or unknown after round one 515ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 320ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 375ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (151 tests | 1 skipped) 4219ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1801ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 557ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 444ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 3924ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 312ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 461ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 3494ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 3131ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1301ms
     ✓ runGit names ENOBUFS when output passes the limit 507ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 537ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 3139ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 336ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 366ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 329ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 576ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (141 tests) 3470ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 591ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 3044ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2514ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 2361ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 3023ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2496ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2489ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 2291ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 446ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 2120ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 2536ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 441ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 1483ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 1716ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1417ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 604ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
> [bkit] TRUNCATED HERE — 1066 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 302ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes the cloud setup doc at 0600, and its own sweeps leave it there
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 318ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 309ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 325ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 314ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 301ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests | 1 skipped) 264ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 315ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 288ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 249ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 239ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 178ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 221ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 223ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 221ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 258ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 223ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 219ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 207ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 228ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 197ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 175ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 171ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 163ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 175ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 138ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 143ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 116ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 124ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 125ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gsQVeL/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gsQVeL/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gsQVeL/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-gsQVeL/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-gsQVeL/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-gsQVeL/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-Ddvkjx/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-Ddvkjx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-Ddvkjx/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-Ddvkjx/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-Ddvkjx/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-Ddvkjx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-Ddvkjx/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-Ddvkjx/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-Ddvkjx/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-Ddvkjx/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-9UQAN6/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-9UQAN6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-9UQAN6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-9UQAN6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-9UQAN6/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-9UQAN6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-9UQAN6/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-9UQAN6/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-9UQAN6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-9UQAN6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-9UQAN6/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-P9ndpj/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-P9ndpj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-P9ndpj/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-P9ndpj/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-P9ndpj/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-P9ndpj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-P9ndpj/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /tmp/bkit-harvest-unit-P9ndpj/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-P9ndpj/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-P9ndpj/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-P9ndpj/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6ktBjF/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6ktBjF/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6ktBjF/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-6ktBjF/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6ktBjF/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6ktBjF/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6ktBjF/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /tmp/bkit-harvest-unit-6ktBjF/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6ktBjF/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6ktBjF/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 127ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6PdofO/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6PdofO/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6PdofO/bkit
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /tmp/bkit-harvest-unit-6PdofO/consumer-app
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /tmp/bkit-harvest-unit-6PdofO/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /tmp/bkit-harvest-unit-6PdofO/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 111ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 98ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 95ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 90ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 92ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 82ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 91ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 84ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 73ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 87ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 75ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 67ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 72ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 69ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 63ms
(node:13724) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:13724) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 90ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 67ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 66ms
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
[bkit-upgrade] Template not found: /tmp/bkit-upgrade-test-1kHttz/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 56ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 54ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 56ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 68ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 57ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 60ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 49ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 55ms
(node:13902) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:13902) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:13902) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:13902) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 50ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 44ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 52ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 55ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (38 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 46ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 49ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 37ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 44ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 44ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 35ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 40ms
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

 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 44ms
 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 34ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 36ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 38ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 32ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 33ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 25ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 27ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 23ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 22ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 20ms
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
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 20ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-managed-1798603218757.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /tmp/bkit-test-managed-1798603218759.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /tmp/bkit-test-managed-1798603218759.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /tmp/bkit-test-slash-1798603218766.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 22ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 17ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 16ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 20ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 23ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 12ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 11ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 10ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 4ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 4ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms

 Test Files  211 passed (211)
      Tests  11218 passed | 6 skipped (11224)
   Start at  03:57:42
   Duration  158.33s (tests 96%, import 3%, setup 1%, transform 1%)

JUNIT report written to /tmp/bkit-gate-exec-gen-1798603062125-7797-bb77e9cf9bf4-e8LQZf/reports/vitest-7986.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/tmp/bkit-gate-exec-gen-1798603062125-7797-bb77e9cf9bf4-e8LQZf/reports/node-7955.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (31.847294ms)
✔ changed gate executes selected checks and propagates failures (721.511201ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (164.771334ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (30.926269ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (32.000605ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (98.055366ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (58.720483ms)
✔ format skips a changed symlink instead of failing on it (803.463214ms)
✔ format still fails a changed regular file prettier would rewrite (911.709876ms)
✔ passes the limit args to the node --test stage (1015.980246ms)
✔ a changed workflow or prompt file runs the text ceiling test (74638.526676ms)
✔ a changed or deleted rules master runs the text ceiling test (36.962413ms)
✔ a deleted tracked prompt file runs the text ceiling test (18.92643ms)
✔ a missing ceiling test file fails the named stage when a text path changed (14.967635ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (35.899376ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (24.613429ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (22.098682ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1165.102108ms)
✔ prose stage passes on a clean changed covered .md file (1176.590543ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (912.721651ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1038.77517ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3529.138779ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1871.81606ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1849.719596ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.349515ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 90372.119888

[bkit:gate:changed] named: bats --report-formatter junit --output /tmp/bkit-gate-exec-gen-1798603062125-7797-bb77e9cf9bf4-e8LQZf/reports/bats-oikKV6 tests/shell/bkit-cloud-bootstrap-preflight.bats
1..24
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 67 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 66 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 67 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 67 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 68 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 66 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 62 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 66 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 67 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 65 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 67 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 66 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 74 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 71 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 223 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 232 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 69 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 68 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 69 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 82 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 71 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 67 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 68 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 105 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .lintstagedrc.json docs/deployments.md docs/testing.md package.json scripts/gate/bkit-check-staged.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=docs/deployments.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /home/user/bkit
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /home/user/bkit
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /home/user/bkit
> bkit ci slop

[bkit-ci] base 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e (726feefb7c0af82d10fc4839d184f2e8fd7a7b9e) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e
base: 726feefb7c0af82d10fc4839d184f2e8fd7a7b9e
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: skipped — graphify is not installed

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/deployments.md docs/testing.md

0/2 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1594 of 3471 lines (124 KB of 282 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
