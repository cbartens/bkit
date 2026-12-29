
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine


> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/162 files need formatting

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 41:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 154 files.
passed: true
skipped: null
files: 154

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bkit ci slop

[bkit-ci] base c864a31583b3e365e734776e70f0dc653efc59ff (c864a31583b3e365e734776e70f0dc653efc59ff) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: c864a31583b3e365e734776e70f0dc653efc59ff
base: c864a31583b3e365e734776e70f0dc653efc59ff
added: 3
resolved: 3
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
      Coverage enabled with v8

 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (312 tests) 116464ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 417ms
     ✓ decisions skip exits 1 when the Source changed header is missing 311ms
     ✓ decisions skip exits 1 when an item is not Accept 419ms
     ✓ decisions skip exits 1 when the loop question is not Decide 370ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 716ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 351ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 312ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 432ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 328ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 405ms
     ✓ pending --defer keeps the answer and marks it needs-decision 401ms
     ✓ --defer letters the options in the deferral row 357ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 314ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 1602ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 693ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 591ms
     ✓ recommends Decide when the last round changed no source 583ms
     ✓ recommends Try again when the last round made progress 698ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 483ms
     ✓ Try again is offered for every base verdict 1011ms
   ✓ bkit decisions record (16)
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 302ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 570ms
     ✓ headless apply and record carry the step 350ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 523ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 312ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 401ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 414ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 472ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 1315ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 775ms
   ✓ bkit decisions route (27)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 2803ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 1398ms
     ✓ route --rerun records Try again by owner with why rerun 488ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 423ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 654ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 560ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 669ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 533ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 600ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 387ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 439ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 627ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 661ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 575ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 401ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 527ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 5829ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 2216ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 1138ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 7653ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 3066ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3851ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2329ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2959ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1626ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 998ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 3136ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 949ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 500ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 374ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 447ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 714ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 438ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 916ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 305ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 300ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 349ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 415ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 356ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 459ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply --by=manager refuses a protected edit without the owner's words or the link 316ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 675ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 1174ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 331ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 393ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 464ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 1755ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 2724ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 374ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 323ms
     ✓ check prints the same handover show on resume 451ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 360ms
   ✓ bkit decisions record --workflow=debug --by=manager (8)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 335ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 558ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 339ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 349ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 571ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 628ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 770ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 342ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 1356ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 425ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 647ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 399ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 447ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 624ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (343 tests) 230566ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 5774ms
   ✓ steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd 492ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 868ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 871ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 791ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 745ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 369ms
     ✓ requires content in an unfinished list section before recording the review 340ms
     ✓ accepts section suffixes and ignores commented completion sections 453ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 310ms
     ✓ repairs two unfinished siblings individually before recording the review 438ms
     ✓ re-asks for missing and empty reviewer reports without writing status 441ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 4298ms
     ✓ requires nonempty unfenced reviewer sections 620ms
     ✓ repairs one review in place and completes the original attempt once 341ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 312ms
     ✓ requires the recorded local test artifact when capture is derived 532ms
     ✓ requires local evidence for the Build producer named by its clamp log 1371ms
     ✓ finishes validated CI evidence rounds without local clamp records 465ms
     ✓ finishes a CI round only with its own failed job count 671ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 439ms
     ✓ done --group writes group on the row 357ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 552ms
     ✓ carries extra fields, parsed as JSON when they are JSON 320ms
     ✓ reports a failed commit with exit 8 without writing the row 595ms
     ✓ a failed commit leaves no row staged in the index 394ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 586ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 515ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 617ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 325ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 715ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 351ms
     ✓ --ref reads the status file as committed on that ref, not from disk 493ms
     ✓ --ref exits 3 when the ref does not carry the status file 500ms
     ✓ fails on a placeholder left in the artifact 461ms
     ✓ fails when the row's verdict differs from the artifact's 445ms
     ✓ fails when the row does not list the artifact, or carries another attempt 402ms
     ✓ fails on a missing artifact 453ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 468ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 560ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 354ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 799ms
     ✓ preserves challenge findings in the event when a later round overwrites the report 327ms
     ✓ records each challenge finding's goal in the step row's snapshot 307ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 614ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 782ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 721ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 638ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 473ms
       ✓ keeps derived text out of comment bodies and commit descriptions 611ms
       ✓ requires copied evidence without reading it as authored content 353ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 308ms
     ✓ a true | false header field is true when any agent sets it true 393ms
     ✓ finishes debug-failure-remediate without a Strategy header 318ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 418ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 594ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 358ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 757ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 955ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 749ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 807ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1336ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 890ms
     ✓ --post needs --number; without --post there is no tracker key 518ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 682ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 467ms
     ✓ --attempt-of checks the row carries the derived counter 343ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 919ms
     ✓ writeStepRow refuses when a recorded path changed 1121ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 489ms
     ✓ writeStepRow appends its commit sha to the record 950ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1007ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 5581ms
     ✓ steps finish refuses a third output from a successful graph refresh 973ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2754ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2106ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5521ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 435ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 994ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 910ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1183ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 2350ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 2067ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 2153ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 2311ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 1588ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 522ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1501ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 1046ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 944ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 477ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1529ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 3398ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 650ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 665ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 814ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 660ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1209ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 508ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 547ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 557ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 593ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 626ms
     ✓ the refusal names the recorded baseline to restore 538ms
     ✓ refuses a later code step that changes a BLOCKED change again 681ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 673ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1301ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 578ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 541ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 695ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 658ms
     ✓ the same contradicted finish run again adds no second task or row 805ms
     ✓ exit 11 adds a takeover while the owning task is open 597ms
     ✓ a mixed refusal names both tests and words the problem for each kind 682ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 637ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 517ms
     ✓ preserves the baseline blob in a legacy additive change record 540ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1079ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 842ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1061ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 969ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 536ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 460ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 739ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 937ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1102ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 716ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 1039ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 525ms
     ✓ does not count an artifact the run found committed when it started 596ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 349ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 636ms
     ✓ commits a bkit.workflows change that only rewords comments 752ms
     ✓ commits a package.json change outside bkit.workflows 737ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1181ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 423ms
     ✓ reads None under ## CRITICAL as zero items 326ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 320ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 343ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 321ms
     ✓ does not count a fenced line under ## CRITICAL as an item 389ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 425ms
     ✓ counts numbered items under ## CRITICAL 492ms
     ✓ counts plus items under ## CRITICAL 461ms
     ✓ counts a verify gap line ending Fixable with a trailing period 309ms
     ✓ counts a verify gap line ending Fixable with a code span 312ms
     ✓ reads a gap-count line that names Fixable values without counting it 304ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 313ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 304ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 328ms
     ✓ counts a first gap line that carries no list marker 306ms
   ✓ required sections in every agent's report (25)
     ✓ finishes a filled bkit-ship-deferred-sweep report 385ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 1086ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 2026ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 8530ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 11027ms
     ✓ steps finish bounds generation and records timeout without committing 1447ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1826ms
     ✓ the gaps-remediate and holistic steps build the output too 3028ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 830ms
     ✓ an empty bkit:generate script counts as undeclared 914ms
     ✓ a step that is not a code step never runs bkit:generate 804ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 2313ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 2282ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 2276ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 440ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1009ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1588ms
     ✓ --commit=none does not run bkit:generate 396ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1061ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1654ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1246ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1228ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1859ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3026ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1145ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1179ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 977ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1281ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1148ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1217ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1070ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1032ms
     ✓ refuses steps done for build-plan-tests in the build workflow 375ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1034ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2039ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 771ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 520ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 746ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 879ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1634ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1350ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1881ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1226ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 899ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1288ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 916ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 419ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 434ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 729ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 404ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 629ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 407ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 436ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 390ms
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 464ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 250916ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2544ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 4387ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2359ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4789ms
     ✓ continues only the explicitly recorded target through the public merge command 3145ms
     ✓ fetches the unseen feature head before classifying the base 2113ms
     ✓ fast forwards the feature before either base path is chosen 4313ms
     ✓ merges divergent feature tips without rebasing either side 2637ms
     ✓ continues the feature merge before starting a dev merge 4434ms
     ✓ publishes local code with a CI running head before bookkeeping 5274ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6898ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4361ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2959ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2316ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3892ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2127ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2473ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3707ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2250ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2315ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1491ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1591ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 814ms
     ✓ Path B once dev moved; --head checks a given commit 1165ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1220ms
     ✓ --merge-docs merges dev when docs/ is behind 1426ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1376ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1976ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2017ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1749ms
     ✓ --merge-docs skips an empty bkit:generate script 1514ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1304ms
     ✓ --merge-docs never merges on dev itself 1093ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1533ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1557ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1517ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1589ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 863ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2009ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1982ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2934ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1913ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2393ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3026ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2148ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2587ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1633ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 783ms
     ✓ exits 10 when the fetch fails 775ms
     ✓ refuses --merge-docs with --head, and an unknown --head 797ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1817ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1801ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1612ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1592ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1634ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1682ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 855ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 816ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4495ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1418ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1415ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1763ms
     ✓ a failed install stops ship (16) 1532ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1649ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1448ms
     ✓ exits 10 when the fetch fails 1044ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 756ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3232ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2760ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2317ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1325ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4847ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ PR not open (closed): stops (17) at once, no retry 1298ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 169707ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3176ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 311ms
     ✓ merged ship failure preserves label order while replacing stale next labels 329ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 918ms
     ✓ writes no row when status.jsonl does not exist 536ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 571ms
     ✓ aborts a rebase only when one is in progress 1115ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 978ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 883ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1025ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1038ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 814ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1015ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 714ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1534ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 550ms
     ✓ --max-exceeded says a handover is due without any sentinel 547ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 432ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 476ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 563ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 304ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 423ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 491ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 495ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 454ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 461ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 410ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 534ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 530ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2285ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2120ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1004ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1081ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 940ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1036ms
     ✓ skips an error file in the log folder that is a directory 1077ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1014ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 965ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1003ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 375ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 393ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 399ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 378ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 320ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 404ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 363ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 371ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 909ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 384ms
     ✓ bkit workflows fail treats an empty --next-step as absent 363ms
     ✓ a debug run in SOAK mode always needs a handover 695ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1345ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1500ms
     ✓ workflows fail derives every closed-list cause and validates --cause 7827ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 947ms
       ✓ counts subagents of an earlier chat the run's session rows name 1043ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2147ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1016ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2171ms
       ✓ records no context block, and still closes, outside a Claude Code session 1088ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 949ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1601ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1041ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 961ms
     ✓ records ending held and publish false on the workflow-done row 893ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 711ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 835ms
     ✓ an unwritable stats path is logged and never fails the close 823ms
     ✓ appends the completeness row before the workflow-done row 902ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 849ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1066ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1452ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 977ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 844ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2021ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 851ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 831ms
     ✓ --number without --outbox is a usage error 779ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3465ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6450ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 4075ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2732ms
     ✓ a close that landed releases the lock 3633ms
     ✓ removes the worktree before it releases the lock 3302ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 750ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 503ms
     ✓ fail --post drops bkit:question when adding bkit:failed 491ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 2016ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 706ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 1057ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 4543ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 2078ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 352ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 4492ms
     ✓ waiting locates the feature build from main for ship and debug 2064ms
     ✓ waiting exits 0 for a completed or failed run 789ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 375ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 1185ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 1136ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 437ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 356ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2520ms
     ✓ --flush with nothing to record commits and pushes nothing 1217ms
     ✓ --flush carries the named worktree's logs into the dev commit 2336ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2996ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3125ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2885ms
     ✓ closePr titles the PR by the record it carries 2816ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16196ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4469ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5434ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3552ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3151ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3163ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3097ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3323ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4484ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14685ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3273ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3282ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2599ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1321ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6388ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 308ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 407ms
     ✓ names the branch, not the remote-tracking ref, in each URL 382ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 935ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 452ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 391ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 315ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1434ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 482ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2496ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2784ms
       ✓ a run closed by workflow-failed keeps no parked copy 2737ms
       ✓ a run closed by workflow-done keeps no parked copy 2669ms
       ✓ a FAILED run gets no row 2776ms
       ✓ a DONE run gets no row 2936ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2575ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 343ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 1005ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1056ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 444ms
     ✓ a folder outside the outbox sessions folder is kept 312ms
   ✓ bkit workflows start — the run's progress link (3)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1966ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 856ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1770ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 668ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2191ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 661ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 492ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 723ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 616ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 754ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 966ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 372ms
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 421ms
     ✓ fails with a fetch error when there is no origin to rebase onto 669ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 352ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 367ms
     ✓ tells a caller inside the removed worktree where to cd 432ms
     ✓ fails with its own exit code when git cannot remove a marked path 353ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1593ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2899ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 668ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 405ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 715ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 968ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1540ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 348ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 659ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2231ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 815ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 335ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 708ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 931ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 766ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 3524ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 1057ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1602ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 4028ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2769ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2813ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 8427ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 7506ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 2202ms
   ✓ post-fix progress includes intermediate commits since the preceding step 7929ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3923ms
   ✓ only tests pause early on stuck or worse progress 3040ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 1036ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 940ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4422ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1552ms
   ✓ Darwin helper clock identity (5)
     ✓ expires conservatively for unreadable Darwin identity "" 311ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 356ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 345ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 345ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 326ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 572ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 316ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 306ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 303ms
     ✓ PASS is 0 failures with or without reports 575ms
     ✓ clears a previous attempt's reports before the gate runs 350ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 332ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 400ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1374ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 462ms
     ✓ numbers runs within the workflow's active run and per step 1405ms
     ✓ tests run --file records the tested snapshot on its test-run row 561ms
     ✓ a FAIL test-run row records each failing case as file and name 574ms
     ✓ a PASS test-run row records no failed tests 1517ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 567ms
     ✓ without --file no row is written and the output carries row null 333ms
     ✓ preserves the formal result when local evidence capture is unavailable 1740ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1658ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1383ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2082ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1294ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 820ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 807ms
     ✓ changed-since refuses a sha that names no commit 375ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 811ms
     ✓ a deleted file that no file mentions passes and the log says so 668ms
     ✓ a failed importer search runs the whole check 918ms
     ✓ --changed-since=feature-base starts at the feature's start commit 960ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 683ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 579ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 535ms
     ✓ a failing required push gate leaves the failed marker 450ms
     ✓ uncommitted code blocks the receipt until it is committed 882ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 573ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 356ms
     ✓ a planned test absent from a loaded report is a missing gap 401ms
     ✓ a file that fails to load is a red of kind red-not-loaded 626ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 440ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 431ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 673ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 341ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 823ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 408ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 379ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1392ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 661ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 617ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 868ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 794ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 741ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 594ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 544ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 913ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 609ms
     ✓ green: lists each gap kind, with the runner output 606ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1006ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 314ms
       ✓ green keeps an excepted existing test that fails as not-green 439ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 434ms
       ✓ green clears an exception-only task from a human commit 340ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 601ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 577ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 453ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 382ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1227ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 447ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 377ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 432ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 491ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 388ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 317ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 456ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 327ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 355ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 587ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 34904ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 5581ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 5412ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 754ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 649ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 5951ms
     ✓ counters progress raises on repeats during closing or unknown after round one 3305ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 2004ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 2557ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 1193ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 591ms
     ✓ refuses a code conflict and aborts the rebase on the spot 664ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 841ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 628ms
     ✓ produces byte-identical output to merge=union 1424ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 835ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 816ms
     ✓ refuses a lockfile whose regenerate command fails 700ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1122ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1100ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 676ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 769ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 901ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1062ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 715ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 599ms
       ✓ runs (0) with the landed path count once dev moved 1189ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 641ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 853ms
         ✓ compares with origin/dev when local dev is behind it 1309ms
         ✓ names the ref it skipped on when local dev and origin/dev match 708ms
         ✓ errors (2) when --against is given as well 577ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1321ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2031ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2818ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 824ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 966ms
     ✓ --mode=abort pushes when the branch has no open PR 961ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 724ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 629ms
     ✓ --open-pr carries the MCP answer and skips gh 857ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1419ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1764ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3108ms
     ✓ skip-ci HEAD on the replay is refused 1123ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2835ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1001ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1532ms
     ✓ a fetch that fails exits 10 670ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 828ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 775ms
     ✓ scan-diff attributes deletion to its old test ins… 764ms
     ✓ scan-diff consumes each moved assertion once and … 802ms
     ✓ scan-diff does not match identical assertions fro… 804ms
     ✓ scan-diff does not match the same leaf test name … 785ms
     ✓ scan-diff does not match a same-named test with d… 789ms
     ✓ scan-diff does not match a same-named test with c… 762ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 773ms
     ✓ --paths with no match exits 1 726ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 571ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 982ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1054ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 761ms
     ✓ scan-diff ignores a removed comment in a test file 782ms
     ✓ scan-diff ignores an assertion moved within the file 759ms
     ✓ scan-diff still reports a removed assertion 733ms
     ✓ scan-diff reports an assertion re-added only outside the test file 718ms
     ✓ scan-diff finds an added pytest mark skip 778ms
     ✓ scan-diff finds an added unittest skip 746ms
     ✓ scan-diff finds an added bare skip call 705ms
     ✓ scan-diff ignores a quoted skip in a documentation file 725ms
     ✓ scan-diff ignores a marker literal in a non-test source file 700ms
     ✓ scan-diff ignores an assertion whose expectation changed 805ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 723ms
     ✓ scan-diff reports a deleted test file 781ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 561ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 723ms
     ✓ reports undeclared and runs nothing with an empty script 750ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 931ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1032ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 723ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 70111ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 686ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 644ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 994ms
     ✓ a CI selection keeps the failed job names, capstone left out 523ms
     ✓ filters branch and PR discovery by configured workflow and exact head 580ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1469ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1441ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1313ms
     ✓ checks the named repository base and fails closed on missing evidence 530ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 364ms
     ✓ rejects MCP green runs from another workflow at the same head 364ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 578ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 328ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1128ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 577ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 834ms
     ✓ a failed re-trigger push names the cause in the log 544ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1407ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2059ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 843ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 608ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 831ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 848ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 450ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1184ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1186ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1172ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 757ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 436ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 318ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 336ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 393ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 312ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 323ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 328ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 328ms
     ✓ debug: a failure test run is a failed run 400ms
     ✓ debug: a timed_out test run is a failed run 423ms
     ✓ debug: a startup_failure test run is a failed run 524ms
     ✓ debug: a test run still in progress or cancelled is not returned 539ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 524ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 360ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1041ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 565ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1091ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 685ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 531ms
     ✓ --file and --step go together 378ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2849ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 652ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 516ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 490ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 556ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 589ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 598ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 598ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 337ms
     ✓ worktree lower preserves staged defaults and refuses increases 1012ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 811ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 674ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 607ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 1184ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 631ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2481ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 2494ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 361ms
     ✓ lower counts a staged edit to the rules file 846ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1332ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1902ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2028ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1563ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1600ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1620ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 964ms
     ✓ runs the full gate for replayed debug code 1182ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1858ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1290ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1361ms
     ✓ a push that fails without a server answer is returned once, never retried 1200ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2135ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1296ms
     ✓ lands from a clone whose fetch refspec omits dev 1718ms
     ✓ build throwing stops the landing and removes the throwaway checkout 415ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 59311ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 505ms
     ✓ names each net-new and worsened finding in the log and the JSON 482ms
     ✓ fails on a net score rise with no net count change 462ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 482ms
     ✓ treats a net score at or below 0.001 as float noise 490ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 458ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 494ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 476ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 558ms
     ✓ exits 4 on a dropped net field instead of silently passing 524ms
     ✓ exits 4 on no summary instead of silently passing 462ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5919ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1294ms
     ✓ a genuinely new finding fails the gate 910ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 933ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 902ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 399ms
     ✓ exits 1 naming the files outside, whatever the commit message says 417ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 722ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 529ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 570ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 41943ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2744ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2708ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 457ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 346ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 336ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2494ms
     ✓ does not fall back through a malformed later success receipt 1274ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 898ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1014ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1077ms
     ✓ a gate that has not finished leaves no failed receipt 734ms
     ✓ the restore step leaves another worktree's .failed file alone 668ms
     ✓ a pending attempt whose process is gone is not treated as running 2656ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1982ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 602ms
     ✓ does not record a committed tree 614ms
     ✓ records no proof for a failed gate or lighter gate 997ms
     ✓ requires integration proof when integration is declared 1186ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2173ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 542ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 391ms
     ✓ staging failure: exit 4 and no commit is created, no false success 392ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 573ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 500ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 369ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 351ms
       ✓ real appended decision revisions reach only their run summary after resume 1102ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 34086ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4536ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3326ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1315ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1489ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1020ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2407ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1190ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1171ms
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 345ms
     ✓ invalidates missing corrupt and unsupported progress cache 878ms
     ✓ contains cache read and write failures as standalone degradation 359ms
     ✓ records an engine-action row and skips the same key + body on a re-run 302ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 894ms
     ✓ counts files committed since --base 664ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 938ms
     ✓ runs nothing and exits 0 when no file changed 553ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 542ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 2735ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 569ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 368ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 414ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 325ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 375ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 767ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 312ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 523ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 309ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 340ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2746ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 361ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 502ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 735ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 464ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 400ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 771ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2470ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 687ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 675ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1211ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 403ms
     ✓ challenge gate without --base sizes only the branch's own lines 540ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 365ms
     ✓ refuses a PR from dev, main, or the base itself 343ms
     ✓ retries a failed create once, and exits 5 when it fails twice 303ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 318ms
   ✓ bkit prs probe ship entry (3)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 306ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 313ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 345ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 305ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 621ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1957ms
     ✓ a refused dev push is logged, never fails the close 1862ms
     ✓ an unreachable remote is logged, never fails the close 684ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 14710ms
   ✓ waiting question labels (5)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 607ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1335ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 363ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 11844ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info (11)
     ✓ counts commits behind origin/dev and the divergence age 403ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 709ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 362ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 526ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2145ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 494ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4762ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (98 tests) 6219ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 486ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1339ms
     ✓ runGit names ENOBUFS when output passes the limit 850ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 847ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 381ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 607ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5517ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 478ms
     ✓ follows summary cursors even when the first page is shorter than the limit 386ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 328ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 355ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 309ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 9709ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 369ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 303ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 312ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2790ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1420ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3272ms
   ✓ selected CI context evidence (3)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 2523ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 527ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 445ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 763ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1447ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 623ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 945 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 302 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2435ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 302ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 503ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 780ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 366ms
> [bkit] TRUNCATED HERE — 141 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2192ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 332ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 1912ms
   ✓ plan review summary and unreviewed listing (12)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 340ms
   ✓ guardRepoConfig (6)
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 331ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 305ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 937ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[test] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1437ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1126ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 585ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1078ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 328ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 417ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 1664ms
   ✓ loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate 480ms
   ✓ group gate scope (5)
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 318ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 968ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1490ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-UvjYaL/architecture.md — skipping (expected exactly one start/end)

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (71 tests | 1 failed) 2053ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 10ms
   ✓ hold-once › a different command or another session is refused again 6ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 4ms
   ✓ hard tier › a --force-with-lease push is refused on every call 11ms
   ✓ hard tier › a --force-if-includes push is refused on every call 3ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 4ms
   ✓ hard tier › sudo and doas are refused 3ms
   ✓ hard tier › publish, gh repo delete and manage end are refused 5ms
   ✓ hard tier › root deletes and root chmod are refused 4ms
   ✓ refuse-once tier › recoverable git commands are refused once 9ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 6ms
   ✓ allow tier › git stash list and show are allowed anywhere 17ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 6ms
   ✓ chained and wrapped forms keep their tier 5ms
   ✓ a command past the analysis limit is a hard deny with split advice 126ms
   ✓ a command past the parse deadline is refused once 3ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 13ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 6ms
   ✓ secret tier › a shell read of a .env file is refused once 21ms
   ✓ secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 6ms
   ✓ secret tier › a private-key content read is a hard deny on every host 5ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 8ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 5ms
   ✓ secret tier › a secret-named variable sent to a host off the allowlist is a hard deny on every call and host 38ms
   ✓ secret tier › a secret-named variable sent to an allowlisted host keeps today's tier 14ms
   ✓ secret tier › a secret-named variable sent only to this machine is not a hard deny 5ms
   ✓ secret tier › a non-secret variable or an unexpanded secret name is only the fetch tier 8ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 4ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 5ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 7ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 5ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 170ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 18ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 143ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 7ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 5ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 36ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 19ms
   ✓ production tier › gh release create is production 23ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 23ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 13ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 14ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 61ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 14ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 2ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 2ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 9ms
   ✓ scratch › isScratchPath is true for a path outside the repository 4ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 5ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 6ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 10ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 7ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 10ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 11ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 9ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 9ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 12ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 40ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 13ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 9ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 4ms
   ✓ decisions apply --by=manager and --by=headless get no ask and no refusal on any host in any mode 182ms
   ✓ the owner answer gets no ask and no refusal on any host, mode or spelling 46ms
   ✓ a guarded command chained with an owner answer keeps its own verdict 10ms
   ✓ secretFileKind evaluates repeated wildcards and brace alternations within the hook latency budget 4ms
   ✓ secretFileKind classifies uppercase and mixed-case .env names while keeping .env.example non-secret 9ms
   ✓ secretFileKind stays linear on large brace alternations with unclosed brackets or braces 265ms
   ✓ mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret 9ms
   × advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny 432ms
   ✓ mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively 6ms
   ✓ mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket 5ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1618ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 509ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 651ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 453ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-7gxqGT/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-CDJpyh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-T0YjTV/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-T0YjTV/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-aIkpE4/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > drops a retired entry even when the template is otherwise contained
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > dry run records the same write and leaves the file untouched
[bkit] .claude/settings.json: would remove "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a grant bkit would remove for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a second run after pruning writes nothing
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-12Ej3j/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a consumer hook beside a moved bkit hook is kept and not reported
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-CSE4wj/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-niLd8N/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-x04gKu/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-x04gKu/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-x04gKu/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-DvZW6z/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-S8STPF/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1HxMar/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/install/write.test.ts (161 tests) 927ms
   ✓ writeTier2 — retired OpenCode guardrails, gateguard and rules drivers (docs/migrations.md) (2)
     ✓ upgraded OpenCode plugins load from a 6.3.0 driver and from an edited driver that imports fileURLToPath 318ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-vSdf2w/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 776ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (155 tests) 1181ms
   ✓ buildSummary (50)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 675ms
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 901ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 410ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 866ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 543ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 429ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 922ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 752ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 537ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 291ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 308ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 417ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 665ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 557ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 387ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 257ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 211ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 339ms
 ❯ .bkit/core/engine/commands/conventions.test.ts (17 tests | 1 failed) 560ms
   ✓ registered commands include bkit loops next with workflow conventions 15ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 449ms
     ✓ have unique nouns 0ms
     ✓ are reachable: bkit <noun> <verb> --help routes to the command 13ms
   ❯ command sources (4)
     ✓ each export a command, and every exported command is in COMMANDS (reachable) 38ms
     ✓ each have a test file next to them 1ms
     × the engine's shared/ helpers each have a test file next to them 9ms
     ✓ write only through ctx.log / ctx.emit, so stderr is always tagged [bkit-<noun>] 13ms
   ✓ the convention checker rejects what it should (9)
     ✓ accepts a conforming command 0ms
     ✓ rejects a camelCase flag 0ms
     ✓ rejects a snake_case output key 0ms
     ✓ rejects no output keys 0ms
     ✓ rejects a shared-range exit code 0ms
     ✓ rejects an uppercase noun 0ms
     ✓ rejects a command whose source can exit with a code no --help lists 0ms
     ✓ reads the exit codes a help text actually lists, so the help check can fail 0ms
     ✓ finds the own exit codes a real source can return, through constants and exit-code maps 16ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 518ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 437ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 168ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 190ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (156 tests) 185ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 393ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 391ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 397ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 333ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 190ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 95ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 271ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 318ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 283ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 229ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 214ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 316ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 328ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 116ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 188ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 100ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (36 tests) 275ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 153ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 111ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 143ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-7nBfnP/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 207ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 160ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 187ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 199ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 164ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 144ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 128ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 234ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 183ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 159ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 110ms
(node:46855) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:46855) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 68ms
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 144ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 111ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 113ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 106ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 155ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 94ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 126ms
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

 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 113ms
 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 79ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 25ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 62ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 79ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 84ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 65ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 103ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 111ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 68ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 24ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 50ms
(node:50629) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:50629) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:50629) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:50629) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 76ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 93ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (38 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 143ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 48ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 76ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 40ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 26ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 23ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 56ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 47ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 28ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 71ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798508452222.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798508452226.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798508452227.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798508452242.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 48ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (29 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 41ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 24ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 34ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 29ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 31ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 33ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 44ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 32ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 37ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 35ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 28ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 16ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/conventions.test.ts > command sources > the engine's shared/ helpers each have a test file next to them
AssertionError: expected [ 'decision-order.ts' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "decision-order.ts",
+ ]

 ❯ .bkit/core/engine/commands/conventions.test.ts:289:22
    287|       (f) => !fs.existsSync(path.join(dir, f.replace(/\.ts$/, ".test.t…
    288|     );
    289|     expect(untested).toEqual([]);
       |                      ^
    290|   });
    291|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny
AssertionError: expected Object{ tier: 'edit', …(1) } to match object { tier: 'deny', table: 'hard', …(1) }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "id": "live-file-write",
-   "table": "hard",
-   "tier": "deny",
+   "tier": "edit",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1600:19
    1598|   const arg = "{" + "*[,".repeat(14000) + "}";
    1599|   const verdict = classifyShell(`cat ${arg} && echo x > .claude/settin…
    1600|   expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "li…
       |                   ^
    1601| });
    1602|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  2 failed | 208 passed (210)
      Tests  2 failed | 11014 passed | 3 skipped (11019)
   Start at  11:30:13
   Duration  644.11s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798507693158-44281-620fcc466187-Ou3fGP/reports/vitest-58581.xml
[34m % [39m[2mCoverage report from [22m[33mv8[39m
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   88.21 |    82.12 |   93.72 |   89.86 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.25 |     87.3 |   95.86 |   94.65 |                   
  auth.ts          |   98.95 |    94.56 |     100 |     100 | ...00,210,223,236 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |     93.1 |     100 |   97.05 | 288-289,300-301   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.75 |    91.77 |     100 |   93.56 | ...71,588,645,668 
 .../checks/before |   95.04 |    89.35 |   96.36 |   97.95 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |      96 |    93.33 |   96.42 |   98.97 | 197               
  index.ts         |   85.55 |    76.36 |     100 |     100 | ...53,161,172-193 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   94.11 |    92.98 |   90.62 |   94.26 | 252-263           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   90.47 |    84.05 |   94.33 |   92.55 |                   
  analysis.ts      |    95.9 |    83.71 |   98.64 |   98.14 | 726-735,787,1233  
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   90.64 |    82.47 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.65 |     100 |     100 | 41,47             
  lib.ts           |   91.09 |    87.29 |   97.05 |   94.97 | ...1359,1408,1471 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |   87.31 |    77.02 |      75 |   86.82 | ...28-441,467-468 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    85.71 |     100 |     100 | 40                
 ...ne/commands/ci |   95.61 |    89.05 |   91.95 |   97.61 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   95.03 |     89.5 |     100 |   99.28 | 294               
 ...mmands/install |   49.68 |    48.51 |   61.17 |   50.25 |                   
  check.ts         |   76.92 |    53.33 |   66.66 |   76.92 | 53,65,71          
  doctor.ts        |    75.3 |    70.25 |   86.66 |   77.12 | ...76-319,399-420 
  install.ts       |   15.76 |    19.89 |   42.85 |   13.82 | ...34-138,209-707 
  uninstall.ts     |   69.36 |    66.75 |   68.42 |   70.46 | ...1165,1188-1366 
  upgrade.ts       |   29.48 |    29.36 |   33.33 |   30.29 | 374-377,557-1164  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |   88.44 |    81.75 |   93.48 |   90.19 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.66 |    83.79 |   98.93 |   91.43 | ...3618,3643,3791 
  challenge.ts     |   98.98 |    91.41 |     100 |   98.82 | 274-276,764       
  ...ion-advice.ts |     100 |    88.75 |     100 |     100 | 112,136,143-150   
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   63.63 |    43.83 |   69.55 |   63.64 | ...3791,3815,3818 
  counters.ts      |   95.19 |     90.4 |   97.19 |   96.59 | ...1644,1650,1661 
  decisions.ts     |   94.33 |    88.11 |   98.54 |   95.56 | ...2403,2584,2857 
  disk.ts          |   93.69 |    87.77 |   96.61 |   97.02 | ...46,262,339,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.16 |    94.72 |   98.75 |   98.92 | 161,447,952-953   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.86 |    91.38 |   96.61 |   97.53 | ...1190,1210-1220 
  junit.ts         |   93.09 |    85.05 |   97.77 |   94.91 | ...95-496,513,691 
  ledgers.ts       |   89.97 |    81.87 |   96.05 |   92.43 | ...2959,3144,3153 
  locks.ts         |   93.54 |    82.85 |   92.85 |   93.82 | ...65-366,553-554 
  loop-defs.ts     |     100 |      100 |     100 |     100 |                   
  loops.ts         |   95.68 |    92.22 |     100 |     100 | ...79,242-245,276 
  open-decision.ts |   95.43 |    90.77 |     100 |   99.32 | ...,977,1356,1823 
  plan-blocks.ts   |   92.22 |    85.34 |     100 |   92.35 | ...71-773,776-777 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   91.62 |    85.94 |   97.61 |   94.55 | ...75,584-586,750 
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  ...w-findings.ts |   96.73 |    89.82 |   98.95 |   99.03 | ...1194-1195,1301 
  review.ts        |   89.86 |     77.7 |   97.87 |    92.7 | ...24,830,836,887 
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |   94.67 |     87.7 |   99.26 |    95.7 | ...1701,1830-1831 
  runs.ts          |   90.96 |    84.22 |   99.28 |   92.47 | ...3043,3092-3096 
  runtime.ts       |   98.11 |    87.65 |   95.23 |     100 | ...78,324,344-349 
  scrub-secrets.ts |     100 |    82.35 |     100 |     100 | 56-62             
  skills.ts        |   96.22 |    88.49 |     100 |   98.57 | 199-200           
  status.ts        |   96.03 |    90.96 |   98.78 |   96.98 | ...1197,1235,1324 
  step-base.ts     |   96.87 |     89.7 |     100 |     100 | ...,50,57,110-111 
  step-table.ts    |   97.27 |    95.94 |     100 |     100 | ...91,312,333,475 
  steps.ts         |   87.76 |    80.73 |   91.12 |   88.67 | ...3673,3678,3680 
  ...y-findings.ts |   96.29 |    83.07 |     100 |   96.42 | ...18-225,331-332 
  summary.ts       |   96.64 |    89.71 |   98.49 |   98.02 | ...1297-1298,1351 
  tasks.ts         |   90.66 |    81.89 |   96.84 |   93.86 | ...,975,1006,1010 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  test-identity.ts |    96.9 |     92.2 |     100 |   99.13 | 383,429           
  test-proof.ts    |    84.6 |    74.46 |   85.71 |   85.46 | ...2049,2075-2078 
  tests-base.ts    |   72.82 |     70.4 |   87.67 |   78.29 | ...1375,1388,1496 
  tests-changed.ts |   95.63 |    84.11 |     100 |   98.82 | 244-245           
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   94.56 |    87.53 |   97.81 |   96.11 | ...4060-4061,4213 
  time-split.ts    |    95.6 |    84.13 |     100 |    98.1 | 265-267           
  tracker.ts       |    91.4 |    84.04 |   97.43 |   93.44 | ...2109,2135-2140 
  workflows.ts     |   90.65 |     84.6 |   94.86 |   92.69 | ...3400,3689,4558 
  worktrees.ts     |   57.72 |    61.81 |   65.27 |   60.38 | ...2725,2728-2729 
 engine/install    |   93.64 |    85.84 |    96.8 |   96.29 |                   
  cloud-env.ts     |   96.69 |    91.01 |     100 |    99.3 | 240,255           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 634-641           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    96.07 |     100 |     100 | 71,306            
  write.ts         |   92.35 |    86.36 |   95.09 |   94.95 | ...-498,1034,1365 
 engine/ledgers    |   94.81 |    92.15 |   96.93 |   96.22 |                   
  status.ts        |   94.49 |    92.45 |   94.95 |   97.28 | ...1480-1486,1520 
  telemetry.ts     |      95 |    91.98 |   98.28 |   95.66 | ...2524,2692,3058 
 engine/render     |   94.05 |    85.18 |     100 |   96.14 |                   
  hosts.ts         |   94.44 |    83.05 |     100 |   95.65 | ...25-326,784-785 
  models.ts        |   92.98 |    85.28 |     100 |   96.11 | ...62,582,604,638 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |   99.61 |    98.03 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |     100 |    99.47 |     100 |     100 | 425               
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.58 |     84.7 |   95.83 |    90.3 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.25 |    85.16 |      96 |   91.12 | ...1790-1875,1880 
-------------------|---------|----------|---------|---------|-------------------

=============================== Coverage summary ===============================
Statements   : 88.21% ( 33499/37974 )
Branches     : 82.12% ( 27887/33958 )
Functions    : 93.72% ( 5075/5415 )
Lines        : 89.86% ( 29496/32821 )
================================================================================
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2287 of 5169 lines (190 KB of 432 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
