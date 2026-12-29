
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

Found 0 warnings and 0 errors.
Finished in 1.9s on 396 files with 5 rules using 10 threads.

> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/156 files need formatting

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 43:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 153 files.
passed: true
skipped: null
files: 153

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> bkit ci slop

[bkit-ci] base d5b7216941686dd55da6975fbe27271b5033fd84 (d5b7216941686dd55da6975fbe27271b5033fd84) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: d5b7216941686dd55da6975fbe27271b5033fd84
base: d5b7216941686dd55da6975fbe27271b5033fd84
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
      Coverage enabled with v8

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 131285ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 395ms
     ✓ design and plan in place on main are refused 518ms
     ✓ still adopts a cloud session branch whose upstream is main 346ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2493ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 834ms
     ✓ the adopted linked worktree holds the log directory 720ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 745ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2997ms
     ✓ says so when the adopted worktree has no hooks directory 1525ms
     ✓ does not report a ~ hooks directory that exists 727ms
     ✓ names no package install for a missing hooks directory outside the checkout 830ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 950ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1096ms
     ✓ may debug in place on dev 550ms
     ✓ adopts in place when the session is already on feat/{fid} 307ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1282ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1306ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1095ms
     ✓ a new run of the same FID rewrites startSha 1767ms
     ✓ a resume of the same FID reuses the record 2271ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2548ms
       ✓ drops a commit id that is not on the branch 2545ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2622ms
       ✓ writes an empty commit list when the run has no run-commits row 2921ms
       ✓ ignores a row from before the open run started 3181ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3311ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 3876ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2979ms
       ✓ ignores the row on origin/dev when the run there is closed 3108ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 3030ms
         ✓ wins over the row on origin/dev, which is then not needed 3372ms
         ✓ wins over the row in the checkout's own log while the run is open 2916ms
         ✓ still drops a commit id that is not on the branch 2834ms
         ✓ is ignored and removed when the checkout's log shows the run closed 3033ms
         ✓ is ignored when it was parked for another workflow 3072ms
         ✓ is removed once the record is rebuilt 2920ms
         ✓ is removed when the live record already stands for the open run 2387ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1333ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1305ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1438ms
     ✓ a stale record without a lock is replaced 1582ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1272ms
     ✓ refuses inherited unpublished dev commits in every ship mode 4341ms
     ✓ names inherited commits and ship recovery in the refusal 1011ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1205ms
     ✓ ship names a missing feat branch 452ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1141ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 449ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 344ms
     ✓ fails with a fetch error when there is no origin to rebase onto 488ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 308ms
       ✓ checks no disk when there are no cleanup step files 500ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 676ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 581ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 415ms
     ✓ never commits an entry only the main checkout's copy list names 413ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 498ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 383ms
     ✓ tells a caller inside the removed worktree where to cd 378ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1211ms
       ✓ preserves staged-only mode during landed cleanup 1237ms
       ✓ preserves staged-only type during landed cleanup 1188ms
       ✓ preserves staged-only deletion during landed cleanup 1234ms
       ✓ removes landed staged content when both index and working contents are on dev 1302ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1415ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2414ms
         ✓ still refuses appended friction rows as uncommitted 1304ms
         ✓ still refuses friction rows alone as uncommitted 1253ms
         ✓ still refuses another dirty path as uncommitted 1509ms
         ✓ still refuses an edited committed row as uncommitted 1442ms
         ✓ still refuses a removed committed row as uncommitted 1363ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1306ms
       ✓ deletes the proved local and remote branch at their landed tips 1484ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1632ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2230ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2313ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1641ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1517ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 604ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 548ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 429ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 666ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1009ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 124132ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1670ms
   ✓ preserves the requested event for selected-workflow verification 746ms
   ✓ requires selected other-workflow success at the exact pushed head 2413ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1249ms
     ✓ saves the failed job count without the capstone job 305ms
     ✓ a CI selection keeps the failed job names, capstone left out 626ms
     ✓ saves no failed job count when no job failed 342ms
     ✓ filters branch and PR discovery by configured workflow and exact head 768ms
     ✓ freezes explicit workflow run attempt and all failed job pages 331ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1953ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1839ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 2093ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1905ms
     ✓ checks the named repository base and fails closed on missing evidence 700ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 528ms
     ✓ rejects MCP green runs from another workflow at the same head 409ms
     ✓ rejects MCP capstone jobs belonging to another run 680ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 859ms
     ✓ --fetch refreshes origin/<branch> before gating 737ms
     ✓ tells an API error (20) from no run (10) 311ms
     ✓ config (5)
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 325ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 341ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 326ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 1102ms
       ✓ a source change past the validated head refuses (17) and names the path 341ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 536ms
       ✓ a validated sha that is not an ancestor refuses (17) 353ms
   ✓ bkit runs wait (10)
     ✓ CLI: a failed gh workflow run exits 5 309ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1245ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 863ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1544ms
     ✓ a failed re-trigger push names the cause in the log 1138ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1979ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3549ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1683ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 888ms
     ✓ gh-error: every poll errored 402ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1574ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1397ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 852ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1754ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 2066ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 874ms
     ✓ CLI: verdict JSON, body scan, exit codes 1547ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 856ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 2927ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1776ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1506ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1657ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 875ms
     ✓ re-trigger on dev only uses the record of its own FID 383ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 471ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 516ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 655ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 475ms
     ✓ a refused capstone records FAIL with its reason 323ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1533ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 448ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 815ms
       ✓ without --repo no call gains a --repo flag 957ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 3803ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 489ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 475ms
     ✓ refuses an unknown --reason 382ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 747ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 847ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 377ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 751ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 679ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 743ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 535ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 656ms
     ✓ debug: a failure test run is a failed run 772ms
     ✓ debug: a timed_out test run is a failed run 743ms
     ✓ debug: a startup_failure test run is a failed run 611ms
     ✓ debug: a test run still in progress or cancelled is not returned 683ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 670ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 593ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1322ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 471ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 1218ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 2063ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1369ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 1704ms
     ✓ --file and --step go together 773ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4357ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1085ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 866ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 1390ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1919ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 2032ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1931ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1914ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1873ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 1929ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 129761ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 1554ms
     ✓ names each net-new and worsened finding in the log and the JSON 1296ms
     ✓ fails on a net score rise with no net count change 1273ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 1248ms
     ✓ treats a net score at or below 0.001 as float noise 1371ms
     ✓ passes when the change only resolves findings 1377ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 1608ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base ref is not present locally, without running slop-scan 807ms
     ✓ skips (exit 0) when the base resolves to HEAD 919ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 1674ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 1608ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 887ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 1680ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 1539ms
     ✓ exits 4 on a dropped net field instead of silently passing 1349ms
     ✓ exits 4 on no summary instead of silently passing 1481ms
     ✓ exits 4 on output that is not JSON instead of silently passing 1476ms
     ✓ exits 5 when the base worktree cannot be created 592ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 1341ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 23849ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8505ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2182ms
     ✓ a genuinely new finding fails the gate 2984ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 3623ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 2841ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 3475ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 4067ms
   ✓ bkit ci prose — file selection (7)
     ✓ keeps tracked ignored prose and unusual filenames, skipping deleted tracked files 305ms
     ✓ does not follow a directory symlink replacing tracked prose 482ms
     ✓ defaults to every markdown file outside node_modules 452ms
     ✓ a one-level glob does not descend; ** does; each file once across globs 433ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 879ms
     ✓ explicit globs can select ignored prose and nested checkout files 560ms
     ✓ fails closed when a selected prose source cannot be read 389ms
     ✓ fails when vale is not installed 328ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 319ms
     ✓ fails (exit 1) when vale reports alerts 382ms
     ✓ exits 6 on a vale runtime error 395ms
     ✓ skips with exit 0 when no file matches 322ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 449ms
     ✓ falls back to vale sync when the main worktree has none 464ms
     ✓ fails when vale sync cannot restore the required styles 426ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 743ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 496ms
     ✓ is a usage error when the commit cannot be read 423ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 719ms
     ✓ exits 1 naming the code file, whatever the commit message says 798ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 872ms
     ✓ exits 1 on an all-zero remote head and on a branch that is not feat/{FID} 535ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 1427ms
     ✓ exits 7 when a commit cannot be read 503ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 757ms
     ✓ exits 1 naming the files outside, whatever the commit message says 753ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1339ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 869ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 779ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 1445ms
     ✓ a top-level glob in the setting does not reach into folders 627ms
     ✓ a push that changes no files is not proven a min push 637ms
     ✓ exits 7 when a commit or its base cannot be read 695ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 666ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 762ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 970ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 1087ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 830ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 753ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 811ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 834ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 800ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 702ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 876ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 1043ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 1039ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 1169ms
     ✓ --target=main refuses a change to an audit template's project section only 1416ms
     ✓ --target=main accepts a plans-only range 834ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 1357ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 1126ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 724ms
     ✓ without --target, an audit-only range is still a min push 714ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 940ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 631ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 814ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 711ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 905ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 654ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 639ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 820ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 827ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 1037ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 906ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 640ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 587ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 1350ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1703ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (145 tests) 413783ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 641ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 40287ms
     ✓ every prompt, workflow and utility agent has the three header blocks 695ms
     ✓ sync has nothing left to rewrite 23721ms
     ✓ every clause reaches the cut-off of one surface it applies to 2417ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 37067ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 36758ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 61030ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 108448ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 101465ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 76131ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 3531ms
     ✓ runs code.ts through its declared gate in the built checkout 3423ms
     ✓ runs code.ts through its declared gate in the built checkout 3723ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 3638ms
     ✓ runs an audit template's project-section change through bkit:gate:min 4172ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 3064ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 3081ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 3150ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1818ms
     ✓ runs the full gate for replayed debug code 2625ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 3353ms
     ✓ installs local dependencies against the built target tree 3089ms
     ✓ runs the configured frozen install even without root dependencies 1963ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 2268ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1960ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 2464ms
     ✓ never pushes local dev commits missing from origin/dev 2192ms
     ✓ dev moved: rebuilds on the new dev and pushes again 3412ms
     ✓ dev moved before every push: exhausted, nothing landed 5273ms
     ✓ any other refusal is returned, not retried 2143ms
     ✓ pushToDev replays a commit range onto origin/dev 1688ms
     ✓ a replay retries on the new dev when dev moved 2658ms
     ✓ pushToDev log line names what it lands 1542ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1417ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1570ms
     ✓ a push that fails without a server answer is returned once, never retried 1266ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1895ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1175ms
     ✓ lands from a clone whose fetch refspec omits dev 1669ms
     ✓ build throwing stops the landing and removes the throwaway checkout 385ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 525834ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 713ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2053ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 608ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 950ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 464ms
     ✓ writes no limits for a workflow with no ask point 562ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 479ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 670ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 972ms
       ✓ a new run in the same chat gets its own session row 598ms
       ✓ names the host with no session field when the host sets no chat-id variable 540ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 817ms
       ✓ workflows start writes a session row with platform unknown when no host is found 811ms
       ✓ a run resumed in another host gets a second session row naming that host 1012ms
     ✓ opens the next run after a finished one, and after another workflow's run 665ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 697ms
     ✓ design / plan / build / debug book in the current worktree 673ms
     ✓ --lock-held checks the lock is ours 430ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 455ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 843ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 358ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 352ms
     ✓ an OPEN decision of an earlier run never resurfaces 461ms
     ✓ an OPEN decision mid-build prints its header fields 349ms
     ✓ openDecision carries the Gate header 387ms
     ✓ openDecision carries the Source changed header 351ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 339ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 843ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 390ms
     ✓ openDecision gate is null without the header 385ms
     ✓ openDecision gate ignores a Gate line below the header 356ms
     ✓ reads Test attempt from a tests pause 445ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1887ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 561ms
     ✓ writes no row when status.jsonl does not exist 444ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 542ms
     ✓ aborts a rebase only when one is in progress 1107ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 749ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 766ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 588ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1802ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 621ms
     ✓ --max-exceeded says a handover is due without any sentinel 413ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 513ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 493ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 442ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 306ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 482ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 577ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 472ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 521ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 489ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 463ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 360ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 591ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 607ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2046ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1732ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 803ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 845ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 739ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 786ms
     ✓ skips an error file in the log folder that is a directory 999ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1150ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 814ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 821ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 336ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 478ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 447ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 507ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 323ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 369ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 381ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 401ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 685ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 569ms
     ✓ bkit workflows fail treats an empty --next-step as absent 406ms
     ✓ a debug run in SOAK mode always needs a handover 660ms
   ✓ bkit workflows close (31)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1633ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 950ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1123ms
     ✓ records ending held and publish false on the workflow-done row 1134ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 917ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 947ms
     ✓ an unwritable stats path is logged and never fails the close 906ms
     ✓ appends the completeness row before the workflow-done row 1117ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1018ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1161ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1741ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1063ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1042ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1029ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1070ms
     ✓ --number without --outbox is a usage error 906ms
     ✓ --flush is ship only 326ms
   ✓ bkit workflows handover (61)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 430ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 400ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2761ms
     ✓ --flush with nothing to record commits and pushes nothing 1440ms
     ✓ --flush carries the named worktree's logs into the dev commit 2845ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3179ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3394ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3136ms
     ✓ closePr titles the PR by the record it carries 3278ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16918ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5273ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5933ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3712ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3466ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3476ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3756ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5400ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 7572ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 18281ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4310ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4071ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 9893ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 6527ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 5221ms
     ✓ a close that landed releases the lock 5943ms
     ✓ removes the worktree before it releases the lock 5991ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 356ms
     ✓ names the branch, not the remote-tracking ref, in each URL 377ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 980ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 449ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 369ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 394ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1219ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 479ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2426ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2457ms
       ✓ a run closed by workflow-failed keeps no parked copy 2571ms
       ✓ a run closed by workflow-done keeps no parked copy 2414ms
       ✓ a FAILED run gets no row 3062ms
       ✓ a DONE run gets no row 2742ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2397ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 626ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 959ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1037ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 332ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 517ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 372ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 324ms
     ✓ staging failure: exit 4 and no commit is created, no false success 315ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 391ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 410ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 342ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 326ms
       ✓ real appended decision revisions reach only their run summary after resume 1141ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (291 tests) 151140ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 339ms
     ✓ finishes validated CI evidence rounds without local clamp records 736ms
     ✓ finishes a CI round only with its own failed job count 1098ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 318ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ build-group-start records parentSha and group 318ms
     ✓ carries extra fields, parsed as JSON when they are JSON 784ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 371ms
     ✓ rejects ["--strategy=YOLO"] 383ms
     ✓ needs a message unless --commit=none 349ms
     ✓ reports a failed commit with exit 8 without writing the row 901ms
     ✓ a failed commit leaves no row staged in the index 684ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1023ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 908ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1037ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 638ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1220ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 806ms
     ✓ --ref reads the status file as committed on that ref, not from disk 764ms
     ✓ --ref exits 3 when the ref does not carry the status file 712ms
     ✓ fails on a placeholder left in the artifact 765ms
     ✓ fails when the row's verdict differs from the artifact's 800ms
     ✓ fails when the row does not list the artifact, or carries another attempt 719ms
     ✓ fails on a missing artifact 657ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 812ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 347ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 315ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 336ms
     ✓ fails a diagnose row missing its strategy, passes with it 658ms
     ✓ fails a run-tests row missing its scope, and an empty scope 970ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 544ms
     ✓ asks nothing of a step that writes none of them 307ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 806ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1457ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 945ms
     ✓ --post needs --number; without --post there is no tracker key 327ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 477ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 1040ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 611ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 369ms
     ✓ --attempt-of checks the row carries the derived counter 769ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 492ms
     ✓ a step that is not a code step never runs bkit:generate 512ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1332ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1461ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1468ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 957ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1405ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1549ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1102ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1128ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 992ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1182ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1018ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1064ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1008ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1369ms
     ✓ refuses steps done for build-plan-tests in the build workflow 357ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 714ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 833ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1105ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 964ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 835ms
     ✓ produces byte-identical output to merge=union 2039ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 909ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 878ms
     ✓ refuses a lockfile whose regenerate command fails 721ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1311ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1277ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 708ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 799ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 983ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1704ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 845ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 774ms
       ✓ runs (0) with the landed path count once dev moved 1240ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 629ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 937ms
         ✓ compares with origin/dev when local dev is behind it 1432ms
         ✓ names the ref it skipped on when local dev and origin/dev match 693ms
         ✓ errors (2) when --against is given as well 712ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1398ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1973ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2964ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 690ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 877ms
     ✓ --mode=abort pushes when the branch has no open PR 972ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 711ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 703ms
     ✓ --open-pr carries the MCP answer and skips gh 1052ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1676ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1919ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3243ms
     ✓ skip-ci HEAD on the replay is refused 1210ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3049ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 973ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1808ms
     ✓ a fetch that fails exits 10 754ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1090ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 797ms
     ✓ scan-diff attributes deletion to its old test ins… 794ms
     ✓ scan-diff consumes each moved assertion once and … 981ms
     ✓ scan-diff does not match identical assertions fro… 842ms
     ✓ scan-diff does not match the same leaf test name … 845ms
     ✓ scan-diff does not match a same-named test with d… 960ms
     ✓ scan-diff does not match a same-named test with c… 1022ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 957ms
     ✓ --paths with no match exits 1 848ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 758ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1211ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1463ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1201ms
     ✓ scan-diff ignores a removed comment in a test file 978ms
     ✓ scan-diff ignores an assertion moved within the file 968ms
     ✓ scan-diff still reports a removed assertion 1094ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1011ms
     ✓ scan-diff finds an added pytest mark skip 1074ms
     ✓ scan-diff finds an added unittest skip 1012ms
     ✓ scan-diff finds an added bare skip call 940ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1058ms
     ✓ scan-diff ignores a marker literal in a non-test source file 991ms
     ✓ scan-diff ignores an assertion whose expectation changed 1220ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1205ms
     ✓ scan-diff reports a deleted test file 1431ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 986ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 7309ms
     ✓ publishes local code with a CI running head before bookkeeping 9628ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 12629ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 9663ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 7945ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 10225ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 4839ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 4564ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 6627ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3950ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3360ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1900ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2431ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1201ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 3733ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3731ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3276ms
     ✓ --merge-docs skips an empty bkit:generate script 3060ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 2469ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2873ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 4111ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2763ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3625ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4552ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2243ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 953ms
     ✓ exits 10 when the fetch fails 1024ms
     ✓ refuses --merge-docs with --head, and an unknown --head 921ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2818ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2405ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2160ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1912ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2299ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2504ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 2479ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2526ms
     ✓ a failed install stops ship (16) 2275ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2473ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2365ms
     ✓ exits 10 when the fetch fails 1639ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1545ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2787ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2503ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2323ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1184ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4335ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 727ms
     ✓ reports undeclared and runs nothing with an empty script 729ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 860ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1057ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 750ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 36296ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2520ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2473ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 375ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 400ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 410ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2577ms
     ✓ does not fall back through a malformed later success receipt 1408ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 933ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 959ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1036ms
     ✓ a gate that has not finished leaves no failed receipt 726ms
     ✓ the restore step leaves another worktree's .failed file alone 695ms
     ✓ a pending attempt whose process is gone is not treated as running 2962ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2195ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 609ms
     ✓ does not record a committed tree 594ms
     ✓ records no proof for a failed gate or lighter gate 1032ms
     ✓ requires integration proof when integration is declared 1236ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2141ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 484ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 770ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 569ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 469ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 554ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 709ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 305ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2141ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1175ms
     ✓ counts files committed since --base 627ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 797ms
     ✓ runs nothing and exits 0 when no file changed 565ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 541ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 854ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4124ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1644ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 347ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 304ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 426ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 463ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 447ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 360ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1228ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 443ms
     ✓ numbers runs within the workflow's active run and per step 1172ms
     ✓ tests run --file records the tested snapshot on its test-run row 507ms
     ✓ a FAIL test-run row records each failing case as file and name 529ms
     ✓ a PASS test-run row records no failed tests 1354ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 460ms
     ✓ preserves the formal result when local evidence capture is unavailable 1532ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1265ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1025ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1473ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1064ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 714ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 638ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 851ms
     ✓ a deleted file that no file mentions passes and the log says so 635ms
     ✓ a failed importer search runs the whole check 627ms
     ✓ --changed-since=feature-base starts at the feature's start commit 817ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 551ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 450ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 423ms
     ✓ a failing required push gate leaves the failed marker 412ms
     ✓ uncommitted code blocks the receipt until it is committed 877ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 607ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 339ms
     ✓ a planned test absent from a loaded report is a missing gap 303ms
     ✓ a file that fails to load is a red of kind red-not-loaded 489ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 444ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 675ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 321ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 386ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 551ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 483ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 578ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 665ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 496ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 832ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 662ms
     ✓ green: lists each gap kind, with the runner output 638ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1078ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 482ms
       ✓ green clears an exception-only task from a human commit 369ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 575ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 480ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 386ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 462ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 643ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 507ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 505ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 479ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 303ms
     ✓ reserves new comment opportunity within total delivery budget 741ms
     ✓ contains preparation state lock and reconciliation exceptions 315ms
     ✓ attempts independent attention after routine uncertainty 322ms
   ✓ trackerTarget (3)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 429ms
     ✓ invalidates missing corrupt and unsupported progress cache 1374ms
     ✓ contains cache read and write failures as standalone degradation 426ms
     ✓ uses legacy receipts and contains receipt failures 337ms
     ✓ records an engine-action row and skips the same key + body on a re-run 303ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ postCommentOnce: re-runs compare the marker hash, never the rewritten text (5)
     ✓ a different marker hash posts 400ms
     ✓ a status.jsonl write that fails after the post is done with a warning, never done false 309ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 30255ms
   ✓ workflow shell fences (4)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 413ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 324ms
     ✓ retries a failed create once, and exits 5 when it fails twice 437ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1699ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit prs probe (7)
     ✓ reports a CI-suppressing token in the title, any spelling, else null 370ms
     ✓ exits 4 when gh errors and 80 when it needs auth 385ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 444ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 312ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 317ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 350ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5371ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3642ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1473ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 633ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1988ms
     ✓ a refused dev push is logged, never fails the close 1885ms
     ✓ an unreachable remote is logged, never fails the close 672ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 13864ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 464ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1585ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 400ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 9688ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 483ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1987ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 352ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4225ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 10789ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 381ms
     ✓ counts commits behind origin/dev and the divergence age 455ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 645ms
   ✓ bkit repo info — the per-run session folder (4)
     ✓ prints a fresh, existing sessionDir under the outbox's sessions/ on every call 308ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 573ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 981ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 349ms
     ✓ challenge gate without --base sizes only the branch's own lines 438ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 5599ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 334ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 875ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 866ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1017ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 3925ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (118 tests) 4796ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 469ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 306ms
     ✓ follows summary cursors even when the first page is shorter than the limit 393ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 311ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ follows summary cursors even when the first page is shorter than the limit 396ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 341ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2440ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
> [bkit] TRUNCATED HERE — 436 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 2567ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 556ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 483ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 733ms
> [bkit] TRUNCATED HERE — 624 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 344 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1426ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 308ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 302ms
 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts (37 tests | 1 failed) 1206ms
   ✓ checkCoverage (11)
     ✓ the fixture passes 9ms
     ✓ a standing line no entry matches fails and prints the entry to add 1ms
     ✓ a local entry whose text left its file fails 0ms
     ✓ a listed verbatim carrier without the text fails 0ms
     ✓ a condensed carrier without a tagged local line fails 0ms
     ✓ a clause tagged with the rule backs a condensed carrier 0ms
     ✓ a tag naming no rule fails instead of pointing at another rule 1ms
     ✓ a clause rule or tag naming no rule fails 1ms
     ✓ a fit tag naming no rule or clause fails 1ms
     ✓ two entries 80% alike are flagged 1ms
     ✓ a drift excerpt not on its cited line fails 1ms
   ✓ refreshLocal (4)
     ✓ rewrites the copy of a line reworded in place, keeping its tags 1ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ checkCarry (5)
     ✓ a carry line naming each prompt that holds the whole rule passes 1ms
     ✓ a carry line naming a prompt without the whole rule fails 0ms
     ✓ a prompt holding a bkit rule its carry line does not name fails 0ms
     ✓ sync rewrites a copy of the rule's retired text in a carrying prompt's block 1ms
     ✓ a prompt that carries no rule is listed 1ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a drift item without a kept reason is open 1ms
   ❯ the repo (7)
     × has no coverage findings 930ms
     ✓ has no unreviewed near-alike entries 108ms
     ✓ every fit tag matches its target or records why it stays 6ms
> [bkit] TRUNCATED HERE — 90 lines omitted. Dropped content was NOT read.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-yTrCHz/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-QloBhW/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 2228ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-OdQzr9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 672ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 801ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (318 tests) 832ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1167ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 758ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (374 tests) 1144ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 1181ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 305ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 833ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (15 tests) 1104ms
 ✓ .bkit/core/engine/shared/chats.test.ts (30 tests) 1037ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 1216ms
   ✓ bkit skills prune (10)
     ✓ uninstalls unlisted skills from the union of folders and lock keys, never bkit-* 316ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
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

(node:85411) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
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

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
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

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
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

stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-lWbART/architecture.md — skipping (expected exactly one start/end)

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

 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 338ms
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (10 tests) 503ms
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

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained — retired settings entries > a contained template with a retired entry writes the pruned document in the file's own order
[bkit] .claude/settings.json: removed "mcp__claude_ai_Linear__*" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json. To allow it for the whole team, list the "Linear" server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives "mcp__claude_ai_Linear__*" for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 508ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 614ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 523ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 446ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 556ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 426ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 532ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 355ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 360ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 473ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 354ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 320ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 255ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 310ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 269ms
 ✓ .bkit/core/engine/render/trackers.test.ts (109 tests) 297ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 195ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (103 tests) 240ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 259ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (17 tests) 275ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 196ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 201ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 200ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 218ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 115ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (61 tests) 265ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 264ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 156ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 180ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 201ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 137ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 112ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-OVKvRZ/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/ledgers/status.test.ts (23 tests) 155ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 158ms
 ✓ .bkit/core/engine/shared/settings.test.ts (40 tests) 127ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (119 tests) 157ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 146ms
(node:94620) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:94620) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 138ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests) 160ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 82ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (147 tests) 180ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (12 tests) 143ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 112ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 70ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (11 tests) 125ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 115ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 89ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (24 tests) 122ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 95ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (29 tests) 82ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 97ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 118ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 40ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 90ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 85ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 87ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (10 tests) 87ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 77ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 96ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 92ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (9 tests) 81ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 73ms
(node:99833) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:99833) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:99833) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:99833) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 85ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 75ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 66ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (14 tests) 59ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 84ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 47ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (14 tests) 47ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 58ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 41ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 45ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 47ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 34ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797229166392.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797229166396.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797229166397.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797229166410.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 34ms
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

 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 34ms
 ✓ .bkit/core/engine/install/network-allowlist.test.ts (11 tests) 44ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 29ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (12 tests) 36ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 30ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 50ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 32ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 36ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 20ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (5 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 18ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 11ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 13ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 10ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 9ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > the repo > has no coverage findings
AssertionError: expected [ …(4) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   ".bkit/core/prompts/bkit-build-plan-current.md:58: no entry — add under #### bkit-build-plan-current: Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.",
+   ".bkit/core/workflows/bkit-build.md:599: no entry — add under #### bkit-build: Resolve the plan's base and the code landed since:",
+   "bkit-build: local entry no longer in the file: Resolve the plan's base commit and collect the code landed since it:",
+   "bkit-build-plan-current: local entry no longer in the file: Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.",
+ ]

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:350:42
    348| describe("the repo", () => {
    349|   it("has no coverage findings", { timeout: localLimit(60_000) }, () =…
    350|     expect(checkCoverage(STORE, CORPUS)).toEqual([]);
       |                                          ^
    351|   });
    352|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 195 passed (196)
      Tests  1 failed | 9770 passed | 3 skipped (9774)
   Start at  16:07:48
   Duration  704.50s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797228338943-14265-a247df602fa0-IudJqx/reports/vitest-44555.xml
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |   89.16 |       84 |   95.35 |   90.82 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.21 |     87.5 |   95.53 |   94.63 |                   
  auth.ts          |   99.04 |    94.94 |     100 |     100 | ...05,215,228,241 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |    93.79 |     100 |   97.01 | 275-276,287-288   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.33 |    91.66 |     100 |   93.29 | ...59,575,588,611 
 .../checks/before |   94.75 |    88.82 |   95.95 |   97.95 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |   94.89 |     90.9 |   95.65 |    98.7 | 196               
  index.ts         |   83.95 |    73.46 |     100 |     100 | ...42,150,158-179 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   93.79 |       94 |   88.46 |   94.05 | 213-221           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   88.67 |    84.63 |   94.02 |   90.63 |                   
  analysis.ts      |   93.47 |    85.52 |     100 |   97.22 | 539-548,600       
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   89.92 |    81.44 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.65 |     100 |     100 | 41,47             
  lib.ts           |   91.33 |     88.3 |   96.62 |    94.4 | ...6,903-918,1179 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |   82.97 |     77.5 |   72.72 |   82.22 | ...57-270,296-297 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    66.66 |     100 |     100 | 27                
 ...ne/commands/ci |   95.51 |    88.81 |   91.86 |   97.56 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   94.44 |    88.59 |     100 |    99.2 | 258               
 ...mmands/install |   50.93 |    48.22 |      60 |   51.76 |                   
  check.ts         |    9.09 |        0 |   33.33 |    9.09 | 46-62             
  doctor.ts        |   71.72 |    65.24 |   83.33 |   73.68 | ...40-283,319-340 
  install.ts       |   18.35 |    22.15 |      50 |   16.48 | ...30-134,205-616 
  uninstall.ts     |   69.63 |    66.75 |   68.42 |   70.76 | ...1162,1185-1352 
  upgrade.ts       |   32.55 |     30.5 |   33.33 |   33.69 | 365-368,547-1075  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |    90.1 |    84.48 |    95.9 |   91.84 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.64 |    83.71 |   98.92 |   91.42 | ...3568,3593,3742 
  challenge.ts     |   97.72 |    90.69 |     100 |   98.82 | 424-426,872       
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   96.24 |    87.03 |   98.19 |   97.12 | ...2042,2066,2069 
  counters.ts      |   98.41 |    96.74 |     100 |   99.25 | 369,872           
  decisions.ts     |   94.55 |    87.38 |   98.68 |   96.68 | ...1409,1474,1560 
  disk.ts          |   91.89 |    86.89 |   93.22 |   95.16 | ...39,550-558,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.32 |    94.83 |   98.73 |   98.88 | 160,446,927-928   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.99 |    91.16 |   96.61 |   97.48 | ...1173,1193-1203 
  junit.ts         |   93.15 |    81.43 |     100 |   95.78 | 59-62,65,123,301  
  ledgers.ts       |   89.97 |    81.89 |   96.05 |   92.43 | ...2955,3140,3149 
  locks.ts         |   95.16 |    82.85 |     100 |   96.29 | ...64-365,552-553 
  loops.ts         |     100 |      100 |     100 |     100 |                   
  open-decision.ts |   94.62 |    89.57 |     100 |   99.11 | 530,533,537,547   
  plan-blocks.ts   |   91.76 |    84.18 |     100 |   91.92 | ...33-735,738-739 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   98.66 |    88.37 |     100 |     100 | 101-124,148,191   
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |   96.54 |    92.79 |   98.96 |   97.03 | ...62,877,989-990 
  runs.ts          |   90.95 |    84.16 |   99.28 |   92.46 | ...3042,3086-3090 
  runtime.ts       |   97.84 |    86.66 |   94.44 |     100 | ...55,301,321-326 
  skills.ts        |     100 |     92.3 |     100 |     100 | 98,103            
  status.ts        |   95.56 |    94.07 |     100 |   96.53 | ...6,805,822,1040 
  step-base.ts     |   93.75 |    82.35 |     100 |   97.95 | 108               
  step-table.ts    |    96.8 |    96.58 |     100 |     100 | 262,279,300,320   
  steps.ts         |   92.87 |    85.89 |   95.53 |   93.76 | ...2770,2775,2777 
  ...y-findings.ts |   96.15 |    91.91 |     100 |   96.87 | 97,120            
  summary.ts       |      98 |    92.58 |     100 |   99.36 | 1037-1038,1091    
  tasks.ts         |   90.72 |     81.3 |   96.66 |   93.86 | ...68,885,916,920 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  tests-base.ts    |   69.69 |    67.39 |   86.76 |   75.11 | ...1047-1057,1064 
  tests-changed.ts |   96.89 |    89.65 |     100 |     100 | ...50-255,298,329 
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   94.98 |    88.86 |   98.04 |   95.84 | ...4238,4269-4270 
  tracker.ts       |   91.28 |    83.77 |   97.43 |    93.3 | ...2106,2132-2137 
  workflows.ts     |   93.99 |    85.38 |   99.01 |   95.63 | ...2252,2525,3300 
  worktrees.ts     |   49.02 |    54.93 |   61.36 |   51.07 | ...2364,2367-2368 
 engine/install    |   93.17 |    85.13 |   96.53 |   95.84 |                   
  cloud-env.ts     |   96.66 |    91.01 |     100 |    99.3 | 240,255           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 608-615           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    95.91 |     100 |     100 | 71,303            
  write.ts         |   91.01 |    84.98 |   94.04 |   93.67 | ...8-458,862,1162 
 engine/ledgers    |   95.49 |    92.93 |   98.08 |   96.98 |                   
  status.ts        |   94.02 |    92.77 |   98.03 |   97.74 | ...1093-1099,1133 
  telemetry.ts     |   96.24 |    93.01 |   98.11 |   96.62 | ...2080,2248,2609 
 engine/render     |   93.78 |    85.27 |     100 |   95.89 |                   
  hosts.ts         |   94.36 |    84.45 |     100 |   95.41 | ...63-264,694-695 
  models.ts        |   91.75 |    83.33 |     100 |   95.65 | ...82,268,290,324 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |      99 |    97.07 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |   99.06 |    98.57 |     100 |     100 | 272,323           
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.67 |    84.64 |   95.87 |    90.4 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.35 |    85.09 |   96.03 |   91.22 | ...1817-1902,1907 
-------------------|---------|----------|---------|---------|-------------------
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2045 of 4490 lines (154 KB of 365 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
