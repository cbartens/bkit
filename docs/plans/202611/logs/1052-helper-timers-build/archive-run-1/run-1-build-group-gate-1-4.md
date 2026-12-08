
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/templates/scripts/ci/bkit-machine-lock.sh docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-3-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-4.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl scripts/ci/bkit-machine-lock.sh


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/templates/scripts/ci/bkit-machine-lock.sh docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-3-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-4.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl scripts/ci/bkit-machine-lock.sh

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (254 tests) 35047ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 937ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 373ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 531ms
     ✓ clears a previous attempt's reports before the gate runs 392ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 476ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 350ms
     ✓ numbers runs within the workflow's active run and per step 566ms
     ✓ tests run --file records the tested snapshot on its test-run row 725ms
     ✓ a FAIL test-run row records each failing case as file and name 496ms
     ✓ a PASS test-run row records no failed tests 638ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 400ms
     ✓ without --file no row is written and the output carries row null 528ms
   ✓ bkit tests run --changed-since (17)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 447ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 541ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 521ms
     ✓ --since-pass-of skips failing runs and steps it does not name 463ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 392ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 318ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 334ms
     ✓ a failed importer search runs the whole check 376ms
     ✓ --changed-since=feature-base starts at the feature's start commit 319ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 502ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 424ms
     ✓ uncommitted code blocks the receipt until it is committed 598ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 471ms
     ✓ only the required push gate records a receipt 593ms
   ✓ bkit tests red / green (49)
     ✓ a file that fails to load is a red of kind red-not-loaded 397ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 376ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 338ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 444ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 307ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 375ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 319ms
     ✓ green: a passed-accepted test is already landed, not a gap 331ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 784ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 906ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 409ms
       ✓ green leaves a changed test the plan no longer names out of changed 874ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1141ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 707ms
     ✓ green: --group audits only that group's tasks 441ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 364ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 464ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 388ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 327ms
 ✓ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts (113 tests) 229550ms
   ✓ machine lock slots, order and wait budgets (17)
     ✓ reports a remaining numbered slot under bash -e after the primary slot is released 629ms
     ✓ with N slots, N runs hold a named lock at once and run N+1 waits naming every holder 2212ms
     ✓ a slots value that is not a whole number >= 1 falls back to 1 and says so 967ms
     ✓ the tests lock exports BKIT_TEST_WORKERS as cores divided by slots, minus one, never below one 856ms
     ✓ with slots unset on 10 cores, two runs hold tests at once and a third waits naming both 2219ms
     ✓ with slots unset on 7 cores, a second run waits behind the first 983ms
     ✓ with slots unset, BKIT_TEST_WORKERS follows the core-count slots 1550ms
     ✓ a set BKIT_TEST_SLOTS overrides the core-count default both ways 2475ms
     ✓ an invalid slots value falls back to the core-count default and names it 1938ms
     ✓ with no working core probe, slots unset gives one slot 1024ms
     ✓ a killed tests-lock holder frees its slot within a second and the waiter starts 434ms
     ✓ taking the tests lock while holding the stack lock is refused, naming the lock order 389ms
     ✓ taking the tests lock while holding another named lock is refused, naming the lock order 563ms
     ✓ a child of a stack-lock holder asking for the tests lock is refused, naming the lock order 483ms
     ✓ a run with no TTY caps the lock wait at 60 s unless LOCAL_STACK_LOCK_WAIT_S is set 4148ms
     ✓ the tests lock records its held time by checkout on release and the next waiting note names the holder's last run 3105ms
   ✓ bkit-machine-lock.sh (36)
     ✓ terminating a run wrapper stops its gate before another run acquires the tests lock 1931ms
     ✓ a killed holder leaves no stale lock 337ms
     ✓ a waiting run starts as soon as the holder finishes, having said who it waits for 2256ms
     ✓ the wait gives up at LOCAL_STACK_LOCK_WAIT_S, naming the holder 1831ms
     ✓ a caller under `set -e` survives releasing a holder that is already gone 367ms
     ✓ a holder that stops before it answers fails the take at once instead of hanging 2031ms
     ✓ preserves fragmented successful FIFO re… 1540ms
     ✓ a named lock is machine-wide: checkouts of two different repos wait on the same named lock 2540ms
     ✓ the unnamed stack lock keeps its lock file path, so an older copy and this one exclude each other 1169ms
     ✓ run exits 73 naming bkit-test-awake.mjs when it is not beside the script, frees the lock and writes outcome refused 320ms
     ✓ run exits 73 when the bkit-test-awake.mjs beside the script has no --hold-s, frees the lock and writes outcome refused 338ms
     ✓ a runner started by a tests-lock holder still waits on a held unnamed stack lock, under this script and under an older copy 700ms
     ✓ run with no who names the run from LOCAL_STACK_LOCK_WHO, else the package.json script name 400ms
   ✓ machine lock status file (3)
     ✓ a nested run never writes the outer status file 330ms
   ✓ machine lock runtime slots (5)
     ✓ CLAUDE_CODE_REMOTE=true on 10 cores with slots unset gives one slot and nine workers 2136ms
     ✓ the Cursor marker in the main checkout gives one slot from a linked worktree 732ms
     ✓ BKIT_RUNTIME=LOCAL beats CLAUDE_CODE_REMOTE, and an invalid BKIT_RUNTIME gives one slot 816ms
     ✓ BKIT_TEST_SLOTS=2 overrides the cloud default 1394ms
     ✓ the slots subcommand prints slots and workers for the same cores and env as run 1840ms
   ✓ machine lock waiting order (35)
     ✓ tests-lock waiters run their commands in arrival order 1340ms
     ✓ stack-lock waiters run their commands in arrival order 485ms
     ✓ a run that releases the lock and asks again queues behind runs already waiting 1444ms
     ✓ with two slots, waiters take freed slots in arrival order 2285ms
     ✓ queued waiters keep their order while a copy without the queue also waits, and no two commands overlap 2555ms
     ✓ a waiter that gives up leaves the line and the runs behind it keep their order 2571ms
     ✓ a waiter whose caller is killed leaves the line and the runs behind it keep their order 815ms
     ✓ a waiter whose helper gets SIGTERM leaves the line at once and the runs behind it keep their order 2330ms
     ✓ a killed waiter's leftover ticket is skipped and removed, and the runs behind it keep their order 2351ms
     ✓ a try while a run waits first in line reports busy even when the lock is free 434ms
     ✓ the waiting note says where the run is in line 592ms
     ✓ a stray file in the queue folder neither blocks the line nor gets deleted 1313ms
     ✓ a stopped first-in-line waiter holds the line while the lock is free 1491ms
     ✓ a waiter that gives up and asks again within 120 s keeps its place in line 2258ms
     ✓ a held place older than 120 s is deleted and the re-ask joins the end of the line 1891ms
     ✓ a jump marker moves its waiting run to the front of the line 1114ms
     ✓ the newest jump marker goes first 917ms
     ✓ a jump marker that matches no waiting run is deleted 568ms
     ✓ a jumped run that gives up and asks again within 120 s keeps the front 2558ms
     ✓ concurrent first takes on a fresh cache exit 0 with no cannot-create refusal 97512ms
     ✓ a waiter whose caller ignores SIGHUP keeps its place when its helper gets SIGHUP 1031ms
     ✓ a one-slot waiter at the head does not block a two-slot waiter while slot 2 is free 571ms
     ✓ two-slot waiters take a free slot in arrival order 2118ms
     ✓ a ticket with no slot count blocks every slot behind it 1244ms
     ✓ publishes the complete holder record after its start identity is available 613ms
     ✓ keeps the legacy holder note separate from verified process identity 363ms
     ✓ structured queue identifies a live waiter and its process instance 747ms
     ✓ structured queue distinguishes a held place from an active waiter 1314ms
     ✓ structured queue preserves ambiguity and rejects dead or unverifiable tickets 1079ms
     ✓ structured queue leaves plain queue and slot ordering unchanged 945ms
     ✓ the queue subcommand lists live tickets and held places as who and checkout lines 1963ms
     ✓ the jump subcommand moves a ticket to the front and exits non-zero for an unknown who 1043ms
   ✓ machine lock hold limit (17)
     ✓ run stops a command that outlives LOCAL_STACK_LOCK_HOLD_S, exits 124, and names the holder, time held and limit 1613ms
     ✓ a run stopped at the hold limit writes outcome held-too-long, naming itself, to the status file 1489ms
     ✓ only the tests lock has a hold limit: a named or unnamed lock outlives LOCAL_STACK_LOCK_HOLD_S 4220ms
     ✓ without a ps that prints lstart, one note says the limit stops only the command, and the command is still stopped 1725ms
     ✓ a run waiting for the tests lock starts once the over-limit holder is stopped 2579ms
     ✓ a command that ignores TERM is killed after the grace period and the lock is freed 2598ms
     ✓ grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled 1444ms
     ✓ a grandchild whose parent exited is stopped with the command at the hold limit 5440ms
     ✓ a nested run reusing its parent's lock starts no hold timer of its own 3316ms
     ✓ an unset or invalid LOCAL_STACK_LOCK_HOLD_S uses 3600 s, and an invalid value says so once 722ms
     ✓ a command that finishes before the limit keeps its own exit status 1166ms
     ✓ a command's own exit 124 before the supervisor's limit stays 124 and writes no status file, even once the wrapper's clock passed the limit 4546ms
     ✓ with CI=true a run takes no lock and has no hold limit 2041ms
     ✓ a TERM to the wrapper is passed on to the command, and the wrapper exits 143 and frees the lock 494ms
     ✓ a TERM that arrives while the supervisor lists processes for the first time still reaches the command 3064ms
     ✓ a TERM during the hold-limit grace period lets the stop finish and the exit stays 124 1575ms

 Test Files  2 passed (2)
   Affected  2 of 248 test files (related to 14 files)
      Tests  367 passed (367)
   Start at  09:59:10
   Duration  229.64s (tests 100%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-group-gate-1-4.log.reports/vitest-53453.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts .bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/workflows/workflow-archive-snippet.integration.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/before/repo.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/locks.test.t … [bkit] line shortened, 1750 bytes dropped

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 139257ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 784ms
     ✓ produces byte-identical output to merge=union 379ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 380ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 349ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 898ms
     ✓ refuses a lockfile whose regenerate command fails 522ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 319ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 315ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 319ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 342ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 324ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 447ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 348ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 402ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 388ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 306ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 382ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 316ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 449ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 327ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 703ms
     ✓ runs exactly one git push 638ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 484ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 951ms
     ✓ --require-ci pushes as-is when dev has not moved 365ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 619ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 797ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 992ms
     ✓ --mode=abort pushes when the branch has no open PR 1035ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 378ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 711ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 410ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 492ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2407ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 599ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1468ms
     ✓ a level local dev is a plain push, recording nothing extra 420ms
     ✓ a record with no commits pushes nothing 311ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 839ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 321ms
   ✓ branches push --commit (5)
     ✓ a re-run after the commit landed pushes again without a second marker commit 323ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 329ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 313ms
   ✓ branches scan-diff (41)
     ✓ scan-diff attributes deletion to its old test ins… 329ms
     ✓ scan-diff consumes each moved assertion once and … 305ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 396ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 326ms
     ✓ --marker reads a diff over 1 MiB 305ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 423ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 340ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 306ms
     ✓ scan-diff ignores a removed comment in a test file 322ms
     ✓ scan-diff ignores an assertion moved within the file 304ms
     ✓ scan-diff finds an added unittest skip 311ms
     ✓ scan-diff finds an added bare skip call 335ms
     ✓ scan-diff ignores a quoted skip in a documentation file 302ms
     ✓ scan-diff reports a deleted test file 304ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1013ms
     ✓ a title that already carries the marker is left alone 980ms
     ✓ with no open PR: pushes the marker commit and edits no title 585ms
     ✓ a re-run is deduped: no second marker commit 834ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 808ms
     ✓ --title-set skips gh entirely 403ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 798ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1366ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 613ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1433ms
     ✓ continues only the explicitly recorded target through the public merge command 972ms
     ✓ fetches the unseen feature head before classifying the base 668ms
     ✓ fast forwards the feature before either base path is chosen 1404ms
     ✓ merges divergent feature tips without rebasing either side 704ms
     ✓ continues the feature merge before starting a dev merge 1088ms
     ✓ publishes local code with a CI running head before bookkeeping 1329ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2059ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1490ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 991ms
   ✓ branches sync (28)
     ✓ Path B once dev moved; --head checks a given commit 457ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 523ms
     ✓ --merge-docs merges dev when docs/ is behind 433ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 446ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 754ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 683ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 609ms
     ✓ --merge-docs skips an empty bkit:generate script 533ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 529ms
     ✓ --merge-docs never merges on dev itself 484ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 620ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 574ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 557ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 701ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 342ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 762ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1222ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 858ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 865ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 825ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 959ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 871ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 851ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 549ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 366ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 351ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1161ms
     ✓ a failed install stops ship (16) 948ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 341ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 348ms
     ✓ exits 10 when the fetch fails 325ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 585ms
     ✓ names only the file whose branch version never reached dev 563ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 447ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 628ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 361ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1266ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1144ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 989ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 996ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2802ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3309ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 538ms
     ✓ local: names unpushed dev as the cause when the branch carries it 585ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 573ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1762ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1541ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1382ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5869ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1491ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1201ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1746ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 830ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1796ms
     ✓ land removes the worktree when only the copied .env is untracked 1336ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1250ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1142ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3066ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1361ms
     ✓ landPr refuses a main-based PR without retrying 774ms
     ✓ landPr refuses when the PR base is unknown 692ms
     ✓ PR not open (closed): stops (17) at once, no retry 734ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 542ms
     ✓ --attempt names the merge round in a fix commit 519ms
     ✓ commits a rewritten and a deleted tracked file 449ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 620ms
     ✓ reports undeclared and runs nothing with no scripts 367ms
     ✓ reports undeclared and runs nothing with an empty script 376ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 408ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 408ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 303ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 476ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 523ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 734ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 585ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (150 tests) 150368ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 444ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 697ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 625ms
     ✓ .husky/pre-push: empty stdin → gates still run 398ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 661ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 585ms
     ✓ tag pushed with a branch → gates run 909ms
     ✓ branch with files no origin dev / main tip has → gates run 492ms
     ✓ dev push with the files origin/dev already has → gates run 583ms
     ✓ main push with the files origin/main already has → gates run 508ms
     ✓ no origin dev / main ref fetched → a branch push gates 549ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 521ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 486ms
   ✓ .husky/pre-push CI-suppressor guard (12)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1017ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 734ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1154ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1094ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 691ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1011ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 691ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 872ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 996ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1281ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 730ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 734ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 511ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 748ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 505ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 711ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 492ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 1149ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 941ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 426ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 432ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 700ms
     ✓ .husky/pre-push: a gate fails → no disk prune 530ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 506ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 663ms
     ✓ a stale register stops the push before any gate runs 659ms
     ✓ bkit check fails → the push stops before any gate runs 467ms
     ✓ the dependency audit runs before any gate, when its script is present 1032ms
     ✓ no dependency-audit script → skipped, the gates still run 533ms
     ✓ no register script → skipped, the gates still run 784ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 664ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 580ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 504ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 593ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 454ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 433ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 455ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 422ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 333ms
     ✓ branch with an open PR into dev, register current → push goes on 322ms
     ✓ branch with no open PR → no check, push goes on 396ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 426ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 350ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 504ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 594ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 405ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 892ms
   ✓ .husky/pre-push min push (40)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1901ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 2268ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1507ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2451ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1405ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1302ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1626ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1627ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2009ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1894ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1171ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1208ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1221ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1119ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1199ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1419ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1556ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1410ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1909ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2510ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1331ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2375ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1161ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1570ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1447ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1678ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1494ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2171ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1738ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1369ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1777ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1384ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1311ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1172ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1156ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1745ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1226ms
     ✓ .husky/pre-push: a code push still runs them 1482ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1648ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1345ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 920ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 411ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 381ms
     ✓ untrusted .envrc still prints the direnv allow line 457ms
     ✓ no .envrc → no direnv call 485ms
     ✓ direnv not on PATH → gates run, no warning 1052ms
     ✓ CI set → no direnv call 751ms
     ✓ delete-only push through direnv exec → exit 0, no gate 955ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1899ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 1903ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1543ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1267ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 2458ms
     ✓ open PR that merges cleanly → gates run, no message 2488ms
     ✓ no open PR → no fetch, gates run 1756ms
     ✓ gh not on PATH → warns, gates run 1336ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2263ms
     ✓ base fetch fails → warns, gates run 2141ms
     ✓ dev push → no PR lookup 1329ms
     ✓ min push of a conflicting PR → blocked 2346ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 2389ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2331ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2113ms
     ✓ fork PR with the same head branch name → ignored, gates run 2427ms
     ✓ shallow clone → no base fetch, warns, gates run 2495ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 2288ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1849ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2002ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests) 165084ms
   ✓ bkit workflows start (18)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 323ms
   ✓ bkit workflows close (26)
     ✓ writes one completeness row per close 333ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 339ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 334ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 303ms
   ✓ bkit workflows handover (61)
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 325ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 779ms
     ✓ --flush with nothing to record commits and pushes nothing 393ms
     ✓ --flush carries the named worktree's logs into the dev commit 924ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1557ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2397ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1709ms
     ✓ closePr titles the PR by the record it carries 1726ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13039ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2044ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2076ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1228ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1773ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2080ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1649ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1233ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2292ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11999ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1233ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1245ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2212ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1018ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 761ms
     ✓ a close that landed releases the lock 1294ms
     ✓ removes the worktree before it releases the lock 1088ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1674ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1239ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 300ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 503ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1512ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1123ms
       ✓ a run closed by workflow-failed keeps no parked copy 1313ms
       ✓ a run closed by workflow-done keeps no parked copy 1239ms
       ✓ a FAILED run gets no row 1264ms
       ✓ a DONE run gets no row 1746ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1411ms
   ✓ bkit workflows input (10)
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 311ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1303ms
     ✓ saves the failed job count without the capstone job 396ms
     ✓ a CI selection keeps the failed job names, capstone left out 993ms
     ✓ counts the capstone job when it is the only failed job 400ms
     ✓ saves no failed job count when no job failed 435ms
     ✓ filters branch and PR discovery by configured workflow and exact head 602ms
     ✓ freezes explicit workflow run attempt and all failed job pages 435ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1143ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1262ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1136ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1182ms
     ✓ checks the named repository base and fails closed on missing evidence 708ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 444ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 456ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 545ms
     ✓ a failed re-trigger push names the cause in the log 825ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 888ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1125ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 614ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 465ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 664ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 317ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 612ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 716ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 932ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 416ms
     ✓ re-trigger on dev only uses the record of its own FID 516ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 680ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 355ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 539ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 549ms
     ✓ debug: a failure test run is a failed run 1052ms
     ✓ debug: a timed_out test run is a failed run 582ms
     ✓ debug: a startup_failure test run is a failed run 807ms
     ✓ debug: a test run still in progress or cancelled is not returned 564ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 570ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 713ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1355ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 440ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 325ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 389ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 363ms
     ✓ --file and --step go together 313ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1501ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 326ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 568ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 386ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 436ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 413ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 388ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 400ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ keeps published build completion and PR links in one terminal comment 4490ms
     ✓ continues after the prepared completion source disappears 2601ms
     ✓ records preparation and session association failures despite successful delivery 2540ms
     ✓ associates startup and run across restart or starts fresh safely 3718ms
     ✓ keeps successive phase runs separate in adopted and worktree execution 9817ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (71 tests) 72393ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 2370ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1460ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 1895ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1114ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
       ✓ refuses to dispatch uncounted when package.json cannot be read 1515ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2033ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1395ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 2360ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1070ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 845ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1601ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 945ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 894ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1358ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1451ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1511ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 1620ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1638ms
       ✓ a branch with no status.jsonl dispatches as before 1312ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 1858ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 3159ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 1522ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1851ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (206 tests) 48589ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 478ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 835ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 550ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 765ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 716ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 317ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 425ms
     ✓ a step that is not a code step never runs bkit:generate 504ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 710ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 918ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 766ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1297ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 771ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1273ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 316ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 628ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 441ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 608ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 462ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 471ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 406ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 904ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 167069ms
   ✓ ship feature reconciliation wiring (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1047ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1234ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1896ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 958ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 830ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 807ms
     ✓ plan installs dependencies like build and debug 773ms
     ✓ design stops on a failed install (5) 731ms
     ✓ plan stops on a failed install (5) 760ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 755ms
     ✓ tracks origin/feat/{fid} when only the remote has it 868ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 840ms
     ✓ reports a package manager that could not run (127) apart from a failed install 735ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1578ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1405ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1531ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1187ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1464ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1894ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1897ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1867ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1889ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1678ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1788ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 2380ms
     ✓ build: a submodule with an inner edit survives resume 1998ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1510ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1730ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1710ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1838ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1701ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1368ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 26194ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 683ms
     ✓ names each net-new and worsened finding in the log and the JSON 572ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 648ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 579ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 349ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 368ms
     ✓ exits 4 on a dropped net field instead of silently passing 347ms
     ✓ exits 4 on no summary instead of silently passing 327ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 821ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 486ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 540ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 511ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 321ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 365ms
     ✓ exits 6 on a vale runtime error 338ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ falls back to vale sync when the main worktree has none 333ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 626ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 725ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 813ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 849ms
   ✓ bkit tests helper progress (2)
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ the wait gives up at LOCAL_STACK_LOCK_WAIT_S, naming the holder 1728ms
     ✓ a caller under `set -e` survives releasing a holder that is already gone 402ms
     ✓ a holder that stops before it answers fails the take at once instead of hanging 2044ms
     ✓ preserves fragmented successful FIFO re… 1626ms
     ✓ stops and reaps an acquired holder afte… 497ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ the unnamed stack lock keeps its lock file path, so an older copy and this one exclude each other 1171ms
     ✓ run --lock holds the named lock for the command and passes its exit status on 371ms
     ✓ run exits 75 when the wait gives up, distinct from the command's own failure 469ms
     ✓ run exits 73 naming the path when the lock dir cannot be written 361ms
     ✓ run exits 73 naming /usr/bin/perl when perl is missing 444ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1106ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 732ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 504ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 564ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 539ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 465ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 575ms
     ✓ PASS is 0 failures with or without reports 383ms
     ✓ clears a previous attempt's reports before the gate runs 569ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 339ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 523ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 566ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 439ms
     ✓ numbers runs within the workflow's active run and per step 592ms
     ✓ tests run --file records the tested snapshot on its test-run row 437ms
     ✓ a FAIL test-run row records each failing case as file and name 447ms
     ✓ a PASS test-run row records no failed tests 709ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 319ms
   ✓ bkit tests run --changed-since (17)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 443ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 428ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 785ms
     ✓ --since-pass-of skips failing runs and steps it does not name 859ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 781ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 465ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 504ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 575ms
     ✓ a failed importer search runs the whole check 455ms
     ✓ --changed-since=feature-base starts at the feature's start commit 496ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 472ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 391ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 367ms
     ✓ a failing required push gate leaves the failed marker 337ms
     ✓ uncommitted code blocks the receipt until it is committed 668ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 375ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 351ms
     ✓ a planned test absent from a loaded report is a missing gap 629ms
     ✓ a file that fails to load is a red of kind red-not-loaded 423ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 458ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 542ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 328ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 336ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 475ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 434ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 414ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 478ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 406ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 517ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 399ms
     ✓ green: lists each gap kind, with the runner output 430ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 813ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 17035ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 722ms
     ✓ counts files committed since --base 402ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 507ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 575ms
     ✓ runs the --fallback gate even when no file changed, as it did before 536ms
> [bkit] TRUNCATED HERE — 402 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 155 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 159 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 206 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 172 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 176 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 454 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 171 lines omitted. Dropped content was NOT read.
   ✓ github client (8)
     ✓ hands gh BKIT_GH_TOKEN as GH_TOKEN when it is set 362ms
     ✓ gh exit 1 (error connecting to api.github.com) -> network 337ms
     ✓ github fetch marks a closed issue terminal and an open one not 628ms
   ✓ postCommentOnce (11)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 536ms
     ✓ invalidates missing corrupt and unsupported progress cache 692ms
     ✓ contains cache read and write failures as standalone degradation 367ms
     ✓ uses legacy receipts and contains receipt failures 325ms
     ✓ records an engine-action row and skips the same key + body on a re-run 329ms
   ✓ label writes (4)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
(node:39992) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 139 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
[bkit-install] write: .codex/agents/bkit-utility-update-tracker.toml
[bkit-install] write: .agents/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/skills/bkit-ship/SKILL.md
[bkit-install] codex: .codex/hooks.json
[bkit-install] codex: .codex/hooks/bkit-gateguard.cjs
[bkit-install] codex: .codex/hooks/bkit-readguard.cjs
[bkit-install] codex: .codex/hooks/bkit-rules.cjs
[bkit-install] codex: .codex/hooks/bkit-guardrails.cjs
[bkit-install] codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[bkit-install] antigravity: .agents/plugins/bkit/plugin.json
[bkit-install] antigravity: GEMINI.md
[bkit-install] antigravity: .agents/plugins/bkit/hooks.json
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)
[bkit-install] Running core payload pass
[bkit-install] Running bkit docs pass
[bkit-install] Running template copies pass
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] cursor: .cursor/hooks/bkit-guardrails.cjs
[bkit-install] cursor: .cursor/hooks/bkit-gateguard.cjs
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] codex: .codex/hooks/bkit-gateguard.cjs
[bkit-install] codex: .codex/hooks/bkit-guardrails.cjs
[bkit-install] codex: .codex/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)

stdout | .bkit/core/engine/install/modules/core.integration.test.ts > shared hook behaviour footprint (fresh install and upgrade) > upgrades shipped registrations without dropping consumer hook groups or permissions
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/components.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .cursor/commands/bkit-auto.md
[bkit-install] write: .cursor/commands/bkit-build.md
[bkit-install] write: .cursor/commands/bkit-debug.md
[bkit-install] write: .cursor/commands/bkit-design.md
[bkit-install] write: .cursor/commands/bkit-plan.md
[bkit-install] write: .cursor/commands/bkit-ship.md
[bkit-install] write: .cursor/agents/bkit-audit-generate.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-1.md
[bkit-install] write: .cursor/agents/bkit-build-challenge-2.md
[bkit-install] write: .cursor/agents/bkit-build-install-skills.md
[bkit-install] write: .cursor/agents/bkit-build-plan-convert.md
[bkit-install] write: .cursor/agents/bkit-build-plan-current.md
[bkit-install] write: .cursor/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tasks.md
[bkit-install] write: .cursor/agents/bkit-build-plan-tests.md
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .cursor/agents/bkit-design-generate.md
[bkit-install] write: .cursor/agents/bkit-design-organise.md
[bkit-install] write: .cursor/agents/bkit-design-review-1.md
[bkit-install] write: .cursor/agents/bkit-design-review-2.md
[bkit-install] write: .cursor/agents/bkit-design-spike.md
[bkit-install] write: .cursor/agents/bkit-design-update.md
[bkit-install] write: .cursor/agents/bkit-plan-generate.md
[bkit-install] write: .cursor/agents/bkit-plan-review-1.md
[bkit-install] write: .cursor/agents/bkit-plan-review-2.md
[bkit-install] write: .cursor/agents/bkit-plan-scope-check.md
[bkit-install] write: .cursor/agents/bkit-plan-update.md
[bkit-install] write: .cursor/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .cursor/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .cursor/agents/bkit-ship-update-docs.md
[bkit-install] write: .cursor/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .cursor/agents/bkit-utility-update-decisions.md
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .cursor/agents/bkit-utility-update-tracker.md
[bkit-install] cursor: .cursor/hooks.json
[bkit-install] cursor: .cursor/hooks/bkit-preflight.sh
[bkit-install] cursor: .cursor/rules/bkit-rules.mdc
[bkit-install] cursor: .cursor/hooks/bkit-guardrails.cjs
[bkit-install] cursor: .cursor/hooks/bkit-gateguard.cjs
[bkit-install] cursor: .cursor/hooks/bkit-readguard.cjs
[bkit-install] cursor: .cursor/mcp.json
[bkit-install] cursor: .cursor/cli.json
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[bkit-install] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[bkit-install] antigravity: .agents/plugins/bkit/plugin.json
[bkit-install] antigravity: GEMINI.md
[bkit-install] antigravity: .agents/plugins/bkit/hooks.json
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[bkit-install] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs
[bkit-install] write version pin: .bkit/version (6.2.0)
[bkit-install] Running core payload pass
[bkit-install] Running bkit docs pass
[bkit-install] Running template copies pass
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] cursor: .cursor/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/core.integration.test.ts > shared hook behaviour footprint (fresh install and upgrade) > upgrades a shipped Claude edit group without dropping a consumer hook inside it
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/components.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] core: package.json scripts added [bkit:gate:format, bkit:gate:min, bkit:gate:static, bkit:gate:static-unit, bkit:gate:install-static-unit-build, bkit:deps:outdated, bkit:deps:audit] — what a gate may run: .bkit/workflows.md § Local gate scripts
[bkit-install] core: added bkit.tracker, bkit.cloud, bkit.providers, bkit.testing, bkit.workflows, bkit.prompts, bkit.dependencies, bkit.advisories to package.json
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write version pin: .bkit/version (6.2.0)

 ✓ .bkit/core/engine/install/modules/core.integration.test.ts (168 tests) 15299ms
   ✓ deterministic bookkeeping contracts in a fresh consumer (1)
     ✓ installs and upgrades fresh consumers with deterministic bookkeeping contracts 7364ms
   ✓ shared hook behaviour footprint (fresh install and upgrade) (3)
     ✓ installs and upgrades shared hook behavior without replacing owned drivers 514ms
     ✓ upgrades shipped registrations without dropping consumer hook groups or permissions 477ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 10328ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 725ms
     ✓ a failing file absent at the base commit is the branch's 346ms
     ✓ an undeclared bkit:test:file reads unknown 303ms
     ✓ a failed base install reads unknown and removes the worktree 387ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 578ms
     ✓ copies the worktreeCopy entries into the base checkout 456ms
     ✓ a base file run that writes no report reads unknown 519ms
     ✓ a passing CI run at the exact base sha settles none without a local run 347ms
     ✓ a CI run that cannot settle the base falls back to the local run 2830ms
     ✓ a pull_request-event CI run at the base sha does not settle none 516ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 551ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 495ms
     ✓ the base test run does not inherit the hooks-off git config 515ms
     ✓ adopt follows the run's runtimeWorktrees 986ms
[machine-lock] ⏳ vitest all is waiting for tests (up to 5s), 1st in line: in use by first gate holder — /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build (pid 63494, since 10:09:13), no earlier run; second gate holder — /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build (pid 63881, since 10:09:13), no earlier run
[machine-lock] ❌ vitest all gave up after 0s waiting for tests, in use by wrapped gate holder — /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build (pid 65472, since 10:09:14), no earlier run
[machine-lock]    Let that run finish, or stop it. LOCAL_STACK_LOCK_WAIT_S sets how long to wait.
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts (8 tests) 5999ms
   ✓ raw Vitest global setup against wrapped gates (8)
     ✓ the global setup fails the Vitest run at once when its lock holder exits before teardown 1915ms
     ✓ the global setup waits for a held tests lock and takes it once the holder ends 664ms
     ✓ with slots unset on 10 cores, the global setup takes tests.2.lock beside a tests.lock holder 871ms
     ✓ with slots unset on 10 cores, the global setup waits only while both slots are held 886ms
     ✓ a gate and a plain vitest global setup started together on 10 cores both hold a slot with four workers each 591ms
     ✓ the global setup throws naming the holder when the wait gives up 320ms
     ✓ the global setup's teardown frees the tests lock 615ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 9075ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 462ms
     ✓ keeps each context's own section banner and drops every other context's 835ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 342ms
     ✓ --reset-log empties the step's clamp log before the record lands 639ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 416ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 396ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (6 tests) 10673ms
   ✓ the planned-test lock across groups (1)
     ✓ a cross-group change logged BLOCKED passes its own step and every later one, and green lists it as changed 2025ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1334ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1179ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1156ms
   ✓ a takeover of an earlier task's planned test (2)
     ✓ a takeover across groups lets the next code step finish 1472ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3504ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (133 tests) 5383ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (102 tests) 5160ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 554ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4604ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 500ms
     ✓ workflow progress command wiring progress specialized completion producers 2270ms
     ✓ progress excludes noncompletions 1000ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (52 tests) 2090ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 346ms
 ✓ .bkit/core/engine/commands/lib.test.ts (79 tests) 3775ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1322ms
     ✓ runGit names ENOBUFS when output passes the limit 691ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 595ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 1803ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1386ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (304 tests) 398ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (340 tests) 307ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (73 tests) 67ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1423ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (71 tests) 98ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (211 tests) 8590ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 366ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (52 tests) 963ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (48 tests) 1055ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 302ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (58 tests) 89ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (91 tests) 61ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 23821ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 595ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 372ms
     ✓ writes the linear marker shape, taking the tracker from package.json 316ms
     ✓ writes the jira marker shape, taking the tracker from package.json 318ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 317ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 494ms
     ✓ retries a failed create once, and exits 5 when it fails twice 401ms
     ✓ exits 5 when the open-PR probe errors 633ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 394ms
     ✓ prs open still opens against any other base 631ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1224ms
     ✓ refuses merged entry when current feature evidence cannot be read 430ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 401ms
   ✓ bkit prs probe (7)
     ✓ exits 4 when gh errors and 80 when it needs auth 306ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 424ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 668ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 352ms
     ✓ prs merge reads the base from the one pr view it already makes 343ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 592ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ exits 80 without updating when gh cannot read dev's required checks 525ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 2051ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 325ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 336ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 331ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (27 tests) 2505ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (50 tests) 6168ms
   ✓ bkit runtime detect — the table (17)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 433ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 356ms
 ✓ .bkit/core/engine/commands/workflow/branches-lock.integration.test.ts (4 tests) 2852ms
   ✓ branches push through a real pre-push lock (4)
     ✓ branches push exits 81 from the status file when git collapses the hook status 777ms
     ✓ branches push with a failing hook and an empty status file is a push failure 528ms
     ✓ branches push whose hook's status file says the hold limit stopped the gate exits 4, pushing nothing 563ms
     ✓ branches push passes LOCAL_STACK_LOCK_WAIT_S and LOCAL_STACK_LOCK_WHO to git push 982ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 2350ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 542ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 150ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 145ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 67ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (27 tests) 46ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 41210ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 743ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 315ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1127ms
     ✓ says so when the adopted worktree has no hooks directory 495ms
     ✓ names no package install for a missing hooks directory outside the checkout 347ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 410ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 522ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 578ms
     ✓ debug in place on dev from a linked worktree records its own checkout 740ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 537ms
     ✓ a new run of the same FID rewrites startSha 883ms
     ✓ a resume of the same FID reuses the record 734ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1004ms
       ✓ drops a commit id that is not on the branch 948ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 998ms
       ✓ writes an empty commit list when the run has no run-commits row 870ms
       ✓ ignores a row from before the open run started 964ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1118ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1148ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 928ms
       ✓ ignores the row on origin/dev when the run there is closed 939ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 661ms
         ✓ wins over the row on origin/dev, which is then not needed 717ms
         ✓ wins over the row in the checkout's own log while the run is open 730ms
         ✓ still drops a commit id that is not on the branch 951ms
         ✓ is ignored and removed when the checkout's log shows the run closed 931ms
         ✓ is ignored when it was parked for another workflow 914ms
         ✓ is removed once the record is rebuilt 955ms
         ✓ is removed when the live record already stands for the open run 924ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 436ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 467ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 681ms
     ✓ a stale record without a lock is replaced 654ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 446ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1590ms
     ✓ names inherited commits and ship recovery in the refusal 301ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 366ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 325ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 473ms
       ✓ preserves staged-only mode during landed cleanup 512ms
       ✓ preserves staged-only type during landed cleanup 591ms
       ✓ preserves staged-only deletion during landed cleanup 547ms
       ✓ removes landed staged content when both index and working contents are on dev 605ms
       ✓ deletes the proved local and remote branch at their landed tips 681ms
       ✓ retains the remote branch when origin refuses its conditional deletion 969ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 867ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 888ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 523ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (5 tests) 6312ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 574ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 382ms
     ✓ stops the step when the command crashed or was misused 789ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1807ms
     ✓ ship gates on CI and merges the pinned head 2758ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (18 tests) 282ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 191ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 72ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (21 tests) 79ms
(node:29162) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:29162) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (79 tests) 89ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 54ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 25ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 32ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/workflow-archive-snippet.integration.test.ts (6 tests) 964ms
 ✓ .bkit/core/engine/audits/templates/auto-route-marker.integration.test.ts (25 tests) 9142ms
   ✓ bkit [auto route] marker comes from the re-read labels (25)
     ✓ bkit-build.md held close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 640ms
       ✓ leaves the subject unchanged when bkit:auto is absent 680ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 645ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 741ms
       ✓ leaves the subject unchanged when no labels are passed 721ms
     ✓ bkit-build.md publish close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 663ms
       ✓ leaves the subject unchanged when bkit:auto is absent 662ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 629ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 633ms
       ✓ leaves the subject unchanged when no labels are passed 621ms
     ✓ bkit-debug.md publish close (6)
       ✓ threads the marker onto the close subject when the issue carries bkit:auto 530ms
       ✓ leaves the subject unchanged when bkit:auto is absent 501ms
       ✓ does not arm the route on the near-miss label bkit:auto-paused 532ms
       ✓ does not arm the route on the near-miss label no-bkit:auto 468ms
       ✓ leaves the subject unchanged when no labels are passed 462ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 4ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 1351ms
 ✓ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (15 tests) 28524ms
   ✓ bkit-design.md local close squash (6)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 2365ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 2351ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1867ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 959ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1857ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 2373ms
   ✓ bkit-plan.md local close squash (6)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 2177ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 2125ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 2292ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 1304ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 2308ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 2174ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 1972ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 1353ms
     ✓ held close records the rows, summary and worktree-only roadmap row 1045ms
 ✓ .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts (9 tests) 41315ms
   ✓ Debug CI evidence sequence (8)
     ✓ finishes local-only rounds through the actual Debug Step 3 commands 6002ms
     ✓ records the failed job count and reads an uncounted local round as unknown 6493ms
     ✓ finishes replacement CI evidence with the unchanged debug run number 3672ms
     ✓ finishes the first CI evidence round of the second debug run 1782ms
     ✓ checks the complete selected CI fix sequence against green and red final runs 5453ms
     ✓ reloads saved fixes and recollects explicitly replaced evidence generations 6960ms
     ✓ preserves local and repro overrides across actual workflow command sequences 9145ms
     ✓ blocks missing logs and wrong-branch evidence before source edits 1807ms

 Test Files  65 passed (65)
      Tests  5180 passed | 3 skipped (5183)
   Start at  10:03:00
   Duration  429.99s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-group-gate-1-4.log.reports/vitest-39726.xml

[bkit:gate:changed] named: node --test --test-timeout=180000 --test-force-exit .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-awake.test.mjs
✔ direct cancellation waits for SIGTERM cleanup (108.23275ms)
✔ shell cancellation waits for SIGTERM cleanup (162.749042ms)
✔ direct cancellation waits for SIGINT cleanup (82.969875ms)
✔ shell cancellation waits for SIGINT cleanup (143.409792ms)
✔ direct cancellation waits for SIGHUP cleanup (85.533584ms)
✔ shell cancellation waits for SIGHUP cleanup (145.845333ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (375.313583ms)
✔ shell cancellation follows a worker orphaned by a nested shell (233.02525ms)
✔ direct cancellation preserves a nested machine-lock owner (427.166042ms)
✔ shell cancellation preserves a nested machine-lock owner (515.823667ms)
✔ nested shell cancellation preserves a nested machine-lock owner (556.374834ms)
✔ a hard process-group timeout reaches a shell command during cleanup (91.002083ms)
✔ ships a command-scoped sleep prevention wrapper (0.095792ms)
✔ preserves arguments, output and nonzero exit status (72.520208ms)
✔ runs an entire shell chain and retains its failure (42.254333ms)
✔ reports a missing command as 127 (39.606792ms)
✔ requires a command (35.104792ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1214.254ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (131.298959ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (70.400417ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1312.159875ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1208.031958ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (32.331875ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (724.414791ms)
✔ --hold-s and --grace-s need whole numbers (88.941166ms)
✔ non-macOS platform selection runs commands without sleep prevention (46.259542ms)
✔ hard timeout escalation reaches a command that ignores TERM (155.1625ms)
✔ forwards POSIX cancellation to the command and releases the assertion (54.112167ms)
✔ holds a real macOS assertion only while the command runs (69.5495ms)
✔ direct cancellation waits for SIGTERM cleanup (108.107541ms)
✔ shell cancellation waits for SIGTERM cleanup (145.351917ms)
✔ direct cancellation waits for SIGINT cleanup (84.271416ms)
✔ shell cancellation waits for SIGINT cleanup (145.002ms)
✔ direct cancellation waits for SIGHUP cleanup (84.152833ms)
✔ shell cancellation waits for SIGHUP cleanup (148ms)
✔ shell cancellation reads complete readiness JSON when publication is interrupted (390.982ms)
✔ shell cancellation follows a worker orphaned by a nested shell (212.376583ms)
✔ direct cancellation preserves a nested machine-lock owner (436.039542ms)
✔ shell cancellation preserves a nested machine-lock owner (525.602667ms)
✔ nested shell cancellation preserves a nested machine-lock owner (556.570666ms)
✔ a hard process-group timeout reaches a shell command during cleanup (90.755291ms)
✔ ships a command-scoped sleep prevention wrapper (0.09775ms)
✔ preserves arguments, output and nonzero exit status (72.046917ms)
✔ runs an entire shell chain and retains its failure (42.496708ms)
✔ reports a missing command as 127 (39.806834ms)
✔ requires a command (36.925625ms)
✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1212.433333ms)
✔ --hold-s passes on the exit status and output of a command that finishes first (131.257917ms)
✔ --pass-fds hands the command the listed descriptors beyond stdio (70.513334ms)
✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1312.163083ms)
✔ --stopped-file that cannot be written still stops the command at the hold limit (1208.032417ms)
✔ --pass-fds naming a descriptor that is not open fails with the usage error (32.332417ms)
✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (725.352708ms)
✔ --hold-s and --grace-s need whole numbers (87.812791ms)
✔ non-macOS platform selection runs commands without sleep prevention (46.394209ms)
✔ hard timeout escalation reaches a command that ignores TERM (154.9125ms)
✔ forwards POSIX cancellation to the command and releases the assertion (54.267709ms)
✔ holds a real macOS assertion only while the command runs (69.777041ms)
ℹ tests 58
ℹ suites 0
ℹ pass 58
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 8255.958667

[bkit:gate:changed] named: bats tests/shell/bkit-status-holes-sweep.bats
1..2
ok 1 the sweep prints the summary line the lane greps for
ok 2 the lane's grep pattern rejects output without the summary line

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/templates/scripts/ci/bkit-machine-lock.sh docs/failures.jsonl docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-diff-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-2-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-3-log.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-4.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-3.md docs/plans/202611/logs/1052-helper-timers-build/build-tests-green-1-4.md docs/plans/202611/logs/1052-helper-timers-build/status.jsonl scripts/ci/bkit-machine-lock.sh
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 2382 of 13001 lines (176 KB of 885 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
