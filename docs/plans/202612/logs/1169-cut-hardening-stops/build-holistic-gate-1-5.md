
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts CHANGELOG.md dist/commands/launch.js dist/commands/workflow/branches.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts CHANGELOG.md dist/commands/launch.js dist/commands/workflow/branches.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (288 tests) 47677ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1085ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 306ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 427ms
     ✓ a failed commit leaves no row staged in the index 430ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 442ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 465ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 396ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 333ms
     ✓ writeStepRow refuses when a recorded path changed 390ms
     ✓ writeStepRow appends its commit sha to the record 334ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 443ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 356ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 392ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 492ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 487ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 327ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 454ms
     ✓ the tests step's finish passes its own group's and taken-over tests 309ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 384ms
     ✓ the same contradicted finish run again adds no second task or row 321ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 403ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 363ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 401ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 338ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 341ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 372ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 331ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 787ms
     ✓ the gaps-remediate and holistic steps build the output too 1134ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 334ms
     ✓ an empty bkit:generate script counts as undeclared 502ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 545ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 545ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 906ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 449ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 540ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 733ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 309ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 582ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 515ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 483ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 681ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1223ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 463ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 413ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 334ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 434ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 322ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 389ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 377ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 656ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 321ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 72019ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 670ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1328ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1071ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1481ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2479ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1220ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 634ms
     ✓ uses tested on a local formal row with no source discriminator 1616ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3214ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2324ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3604ms
     ✓ diagnostic comparison runs each unchanged failed file once 1014ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 767ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 516ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 800ms
     ✓ cannot verify a comparison when the runner edits the tracked source 889ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1801ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 986ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3011ms
     ✓ does not attribute a later report generation to the original suite 1298ms
     ✓ compares distinct classes in one file with one runner invocation 1371ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2671ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 765ms
     ✓ keeps gate generations separate across resume and reused log retries 1502ms
     ✓ recognizes passing reports and custom logs by captured provenance 975ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2199ms
     ✓ rejects source edits and unsafe generated output claims 4693ms
     ✓ invalidates passing observations when source or capture changes during comparison 2810ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1604ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 484ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 365ms
     ✓ copies the worktreeCopy entries into the base checkout 360ms
     ✓ a base file run that writes no report reads unknown 373ms
     ✓ a CI run that cannot settle the base falls back to the local run 2057ms
     ✓ a pull_request-event CI run at the base sha does not settle none 365ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 351ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 368ms
     ✓ the base test run does not inherit the hooks-off git config 386ms
     ✓ adopt follows the run's runtimeWorktrees 725ms
     ✓ preserves pinned plain base numbers and nested-report case order 1735ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1784ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4934ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2397ms
     ✓ refuses to overwrite a symlink target at --out 1652ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 958ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1868ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 58744ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1126ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 884ms
   ✓ bkit tests run (14)
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 318ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 303ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 509ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 332ms
     ✓ a log small enough is copied whole: not clamped, raw null 420ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 889ms
     ✓ numbers runs within the workflow's active run and per step 668ms
     ✓ tests run --file records the tested snapshot on its test-run row 374ms
     ✓ a FAIL test-run row records each failing case as file and name 436ms
     ✓ a PASS test-run row records no failed tests 676ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 360ms
     ✓ preserves the formal result when local evidence capture is unavailable 824ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 477ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 434ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 729ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 608ms
     ✓ --since-pass-of skips failing runs and steps it does not name 893ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 595ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 433ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 434ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 429ms
     ✓ a failed importer search runs the whole check 433ms
     ✓ --changed-since=feature-base starts at the feature's start commit 477ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 403ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 546ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 343ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 340ms
     ✓ a failing required push gate leaves the failed marker 318ms
     ✓ uncommitted code blocks the receipt until it is committed 481ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 367ms
     ✓ only the required push gate records a receipt 406ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 444ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 387ms
     ✓ a planned test that passes is a vacuous gap, exit 1 300ms
     ✓ a planned test absent from a loaded report is a missing gap 322ms
     ✓ a file that fails to load is a red of kind red-not-loaded 397ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 415ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 530ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 325ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 386ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 677ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 432ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 538ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 481ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 431ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 457ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 557ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 449ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 559ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 646ms
       ✓ a resumed tests red skips a taken-over entry 425ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 787ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 791ms
     ✓ green: a passed-accepted test is already landed, not a gap 422ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 520ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 770ms
     ✓ green: --group audits only that group's tasks 543ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 1014ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 747ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 607ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 787ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 639ms
     ✓ green: lists each gap kind, with the runner output 930ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1061ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 433ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 865ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 753ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 898ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 678ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 832ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1266ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 713ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 689ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1505ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 472ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 88280ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20601ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2498ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2299ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1853ms
     ✓ node — with no report path the test file is left as it was 19179ms
     ✓ bats — with no report path the test file is left as it was 2233ms
     ✓ node — with no report path the test file is left as it was 2178ms
     ✓ vitest — with no report path the test file is left as it was 1539ms
     ✓ a run naming files of two kinds is refused as a usage error 621ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 768ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1020ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 649ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 555ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 723ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 765ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30791ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 230062ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 307ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 592ms
     ✓ produces byte-identical output to merge=union 529ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 405ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 313ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 666ms
     ✓ refuses a lockfile whose regenerate command fails 432ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 469ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 433ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 390ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 359ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 442ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 326ms
     ✓ removes a stale sentinel when the rebase succeeds 303ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 509ms
     ✓ resolves a conflict in each of two replayed commits across rounds 362ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 343ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 467ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 369ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 406ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 398ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 342ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 364ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 349ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 318ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 325ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 396ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 463ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 449ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 562ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 334ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 401ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 714ms
     ✓ runs exactly one git push 642ms
     ✓ --set-upstream records the upstream 361ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 617ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1021ms
     ✓ --require-ci pushes as-is when dev has not moved 446ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 836ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1205ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 342ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 684ms
     ✓ --mode=abort pushes when the branch has no open PR 439ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 571ms
     ✓ --open-pr carries the MCP answer and skips gh 307ms
     ✓ --mode=abort on dev pushes plainly without probing 306ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1001ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 626ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 615ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1796ms
     ✓ skip-ci HEAD on the replay is refused 400ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 950ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1489ms
     ✓ a level local dev is a plain push, recording nothing extra 446ms
     ✓ a record with no commits pushes nothing 341ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 684ms
     ✓ a rewritten branch is refused, never forced 314ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 502ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 428ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 426ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 423ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 543ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 501ms
     ✓ an up-to-date branch is a no-op 351ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 597ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 306ms
     ✓ scan-diff still reports a new skip when its test … 321ms
     ✓ scan-diff reports a skip moved onto a different t… 365ms
     ✓ scan-diff does not cancel a skip moved between am… 335ms
     ✓ scan-diff does not spend an unchanged duplicate t… 327ms
     ✓ scan-diff recognizes a renamed test file 337ms
     ✓ scan-diff recognizes a suite moved into a differe… 303ms
     ✓ scan-diff attributes deletion to its old test ins… 334ms
     ✓ scan-diff consumes each moved assertion once and … 336ms
     ✓ scan-diff does not match identical assertions fro… 342ms
     ✓ scan-diff does not match the same leaf test name … 311ms
     ✓ scan-diff does not match a same-named test with d… 327ms
     ✓ scan-diff does not match a same-named test with c… 313ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 419ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 426ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 355ms
     ✓ --marker reads a diff over 1 MiB 340ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 357ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 336ms
     ✓ scan-diff finds an added skip 366ms
     ✓ scan-diff ignores a skip predating the base 310ms
     ✓ scan-diff reports a disabled test with its line 352ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 340ms
     ✓ scan-diff ignores a removed comment in a test file 344ms
     ✓ scan-diff ignores an assertion moved within the file 339ms
     ✓ scan-diff reports an assertion re-added only outside the test file 306ms
     ✓ scan-diff finds an added pytest mark skip 354ms
     ✓ scan-diff finds an added unittest skip 400ms
     ✓ scan-diff finds an added bare skip call 309ms
     ✓ scan-diff ignores a marker literal in a non-test source file 328ms
     ✓ scan-diff ignores an assertion whose expectation changed 332ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 347ms
     ✓ scan-diff reports a deleted test file 345ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 937ms
     ✓ a title that already carries the marker is left alone 575ms
     ✓ with no open PR: pushes the marker commit and edits no title 680ms
     ✓ a re-run is deduped: no second marker commit 798ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 845ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 311ms
     ✓ --title-set skips gh entirely 490ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1033ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1770ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 906ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1913ms
     ✓ continues only the explicitly recorded target through the public merge command 1247ms
     ✓ fetches the unseen feature head before classifying the base 852ms
     ✓ fast forwards the feature before either base path is chosen 1842ms
     ✓ merges divergent feature tips without rebasing either side 1130ms
     ✓ continues the feature merge before starting a dev merge 1984ms
     ✓ publishes local code with a CI running head before bookkeeping 2796ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3427ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2256ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1615ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1293ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2130ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1054ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1340ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2371ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1796ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1664ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1170ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1222ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 583ms
     ✓ Path B once dev moved; --head checks a given commit 991ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 976ms
     ✓ --merge-docs merges dev when docs/ is behind 1363ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1003ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1533ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1839ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1484ms
     ✓ --merge-docs skips an empty bkit:generate script 1647ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1152ms
     ✓ --merge-docs never merges on dev itself 1057ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1833ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1782ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1418ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1660ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 857ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2323ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1915ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2560ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1481ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1704ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2028ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1840ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2437ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1091ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 475ms
     ✓ exits 10 when the fetch fails 530ms
     ✓ refuses --merge-docs with --head, and an unknown --head 602ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1284ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1485ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1151ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1014ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1082ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1082ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 565ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 450ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3076ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 839ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1131ms
     ✓ a failed install stops ship (16) 909ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 859ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 831ms
     ✓ exits 10 when the fetch fails 734ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 534ms
     ✓ preserves unlanded file type changes in the shared landed comparison 596ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1232ms
     ✓ names only the file whose branch version never reached dev 1532ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1530ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1537ms
     ✓ a path under a directory named : that dev never touched is not reported landed 797ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 475ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 684ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3003ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2373ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2758ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1758ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3707ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4492ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 633ms
     ✓ local: names unpushed dev as the cause when the branch carries it 729ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 885ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1833ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1485ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1221ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4855ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1254ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1504ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1813ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1020ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2690ms
     ✓ land removes the worktree when only the copied .env is untracked 2341ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2314ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3517ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4639ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2523ms
     ✓ landPr refuses a main-based PR without retrying 780ms
     ✓ landPr refuses when the PR base is unknown 764ms
     ✓ PR not open (closed): stops (17) at once, no retry 1064ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 841ms
     ✓ --attempt names the merge round in a fix commit 818ms
     ✓ commits a rewritten and a deleted tracked file 1017ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1013ms
     ✓ reports undeclared and runs nothing with no scripts 639ms
     ✓ reports undeclared and runs nothing with an empty script 590ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 676ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 757ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 543ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 682ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 694ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 751ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 782ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 386ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 234777ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 442ms
   ✓ bkit workflows fail (48)
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 522ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 416ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 420ms
   ✓ bkit workflows close (27)
     ✓ defaults the close row to ending done 311ms
     ✓ writes one completeness row per close 434ms
     ✓ leaves out the previous run's rows that share a second with this run's start 329ms
     ✓ still closes when the completeness check throws 332ms
     ✓ still closes when the completeness row write throws 313ms
     ✓ ship: run.pr, size of the squash commit, and coverage 351ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 501ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 377ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 314ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 437ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 388ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 366ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 321ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 319ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 304ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 481ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 332ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1126ms
     ✓ --flush with nothing to record commits and pushes nothing 619ms
     ✓ --flush carries the named worktree's logs into the dev commit 1042ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1294ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1673ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1637ms
     ✓ closePr titles the PR by the record it carries 1411ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12556ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2235ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2265ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1319ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1508ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1548ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1539ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1409ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2512ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12634ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1773ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1962ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4028ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1768ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1213ms
     ✓ a close that landed releases the lock 1812ms
     ✓ removes the worktree before it releases the lock 1766ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ names the branch, not the remote-tracking ref, in each URL 368ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 422ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 386ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 939ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 559ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2656ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1952ms
       ✓ a run closed by workflow-failed keeps no parked copy 1737ms
       ✓ a run closed by workflow-done keeps no parked copy 1758ms
       ✓ a FAILED run gets no row 2340ms
       ✓ a DONE run gets no row 2101ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1712ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 453ms
> [bkit] TRUNCATED HERE — 155 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1587ms
     ✓ saves the failed job count without the capstone job 584ms
     ✓ a CI selection keeps the failed job names, capstone left out 965ms
     ✓ counts the capstone job when it is the only failed job 485ms
     ✓ saves no failed job count when no job failed 552ms
     ✓ filters branch and PR discovery by configured workflow and exact head 665ms
     ✓ freezes explicit workflow run attempt and all failed job pages 470ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1162ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1901ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1066ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1355ms
     ✓ checks the named repository base and fails closed on missing evidence 839ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 762ms
     ✓ rejects MCP green runs from another workflow at the same head 636ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 390ms
       ✓ a source change past the validated head refuses (17) and names the path 335ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 416ms
       ✓ a validated sha that is not an ancestor refuses (17) 312ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 443ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 922ms
     ✓ a failed re-trigger push names the cause in the log 1149ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1403ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1574ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 826ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 324ms
     ✓ gh-error: every poll errored 364ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 790ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 790ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 482ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 976ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1819ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1799ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 596ms
     ✓ re-trigger on dev only uses the record of its own FID 686ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 714ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1566ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 343ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 546ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 376ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 383ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 638ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 820ms
     ✓ debug: a failure test run is a failed run 623ms
     ✓ debug: a timed_out test run is a failed run 1138ms
     ✓ debug: a startup_failure test run is a failed run 891ms
     ✓ debug: a test run still in progress or cancelled is not returned 537ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 966ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 569ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1456ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 306ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 459ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 595ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 559ms
     ✓ --file and --step go together 513ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2660ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 484ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 510ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 535ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 627ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 619ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 572ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 591ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1166ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1504ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2561ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1282ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1072ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 945ms
     ✓ plan installs dependencies like build and debug 1028ms
     ✓ design stops on a failed install (5) 954ms
     ✓ plan stops on a failed install (5) 1062ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 941ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1085ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1035ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1272ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2862ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1800ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2169ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1882ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1713ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2481ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2519ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2189ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2197ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2624ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2983ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 3726ms
     ✓ build: a submodule with an inner edit survives resume 3100ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2926ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2521ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2643ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2615ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2864ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 512ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ prMarker writes a FID-only marker with github wired and no issue 604ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 497ms
     ✓ retries a failed create once, and exits 5 when it fails twice 633ms
     ✓ exits 5 when the open-PR probe errors 302ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 355ms
     ✓ prs open still opens against any other base 315ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 342ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 362ms
     ✓ exits 4 when gh errors and 80 when it needs auth 382ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 451ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ drops the force-build marker from the title subject 533ms
     ✓ takes an explicit --subject 601ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 710ms
     ✓ prs merge refuses a PR whose base is main 328ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 435ms
     ✓ prs merge refuses when the PR base is unknown 403ms
     ✓ prs merge reads the base from the one pr view it already makes 361ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 596ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 415ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 465ms
     ✓ never reads dev's required checks without --only-if-required 398ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 365ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 608ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 304ms
     ✓ is not green on an empty rollup (total 0) 637ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 696ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 460ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 6864ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3672ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1333ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 891ms
     ✓ runs an audit template's project-section change through bkit:gate:min 896ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 686ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 802ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 913ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 572ms
     ✓ runs the full gate for replayed debug code 1017ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1293ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1629ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1553ms
     ✓ a push that fails without a server answer is returned once, never retried 1359ms
     ✓ a failed fetch is returned before anything is built 503ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2036ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1571ms
     ✓ lands from a clone whose fetch refspec omits dev 1808ms
     ✓ build throwing stops the landing and removes the throwaway checkout 724ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 22972ms
   ✓ changedFiles (3)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1074ms
     ✓ counts files committed since --base 647ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 786ms
     ✓ runs nothing and exits 0 when no file changed 530ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 566ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4400ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1320ms
     ✓ runGit names ENOBUFS when output passes the limit 730ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 657ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 518ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 916ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 306ms
     ✓ challenge gate without --base sizes only the branch's own lines 397ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1817ms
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
> [bkit] TRUNCATED HERE — 432 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 165 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 162 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 164 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 161 lines omitted. Dropped content was NOT read.
[bkit-install] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-install] [dry-run] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 163 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 177 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 213 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 179 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 183 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 461 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 166 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 147 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 153 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 167 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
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
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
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
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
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
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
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
[bkit] .claude/settings.json: removed "Bash(sudo:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(brew install:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(pnpm publish:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(npm publish:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(bun publish:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git reset --hard:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git clean -fd:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git clean -fdx:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git filter-branch:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git checkout -- .:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git restore .:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git stash drop:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git stash clear:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git rebase -i:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(gh repo delete:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(gh pr close:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(gh release delete:*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git reset *--hard*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git -* reset *--hard*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git clean -*f*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git checkout *.)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git checkout * . *)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git restore *.)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git restore * . *)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git rebase * -i)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git rebase * -i *)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git rebase *--interactive*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git * --no-verify)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git * --no-verify *)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git commit -n*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git commit * -n)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git commit * -n *)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Read(./.env)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Read(./.env.*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Read(./**/.env)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Read(./**/.env.*)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Read(./.bkit/.env)" from permissions.ask, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -rf ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr /*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr $HOME/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(rm -fr ${HOME}/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write version pin: .bkit/version (6.2.0)

 ✓ .bkit/core/engine/install/modules/core.integration.test.ts (168 tests) 17333ms
   ✓ core package.json scripts — bkit:gate:* names, add-if-missing (3)
     ✓ a second install writes nothing once every gate name is present 343ms
   ✓ .bkit-version first-run signal extra-logging (2)
     ✓ second install (.bkit-version present at current version) suppresses first-run extra logging 363ms
   ✓ deterministic bookkeeping contracts in a fresh consumer (1)
     ✓ installs and upgrades fresh consumers with deterministic bookkeeping contracts 7988ms
   ✓ #1053 — a core install run re-records rendered outputs and drops .agents/ entries (3)
     ✓ re-records a stale entry for a rendered output whose file is already current 310ms
   ✓ shared hook behaviour footprint (fresh install and upgrade) (3)
     ✓ installs and upgrades shared hook behavior without replacing owned drivers 514ms
     ✓ upgrades shipped registrations without dropping consumer hook groups or permissions 538ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 63270ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 800ms
     ✓ names each net-new and worsened finding in the log and the JSON 553ms
     ✓ fails on a net score rise with no net count change 591ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 604ms
     ✓ treats a net score at or below 0.001 as float noise 569ms
     ✓ passes when the change only resolves findings 662ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 915ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 511ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 382ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 651ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 807ms
     ✓ exits 4 on a dropped net field instead of silently passing 469ms
     ✓ exits 4 on no summary instead of silently passing 479ms
     ✓ exits 4 on output that is not JSON instead of silently passing 553ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 945ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 738ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 705ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 854ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 684ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1654ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 904ms
     ✓ explicit globs can select ignored prose and nested checkout files 527ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 536ms
     ✓ fails (exit 1) when vale reports alerts 315ms
     ✓ exits 6 on a vale runtime error 359ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 456ms
     ✓ falls back to vale sync when the main worktree has none 321ms
     ✓ fails when vale sync cannot restore the required styles 342ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 345ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 300ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 549ms
   ✓ bkit ci min-push (44)
     ✓ exits 1 naming the files outside, whatever the commit message says 376ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 678ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 483ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 349ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 627ms
     ✓ a top-level glob in the setting does not reach into folders 333ms
     ✓ exits 7 when a commit or its base cannot be read 352ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 367ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 361ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 420ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 424ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 1200ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 755ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 491ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 1221ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 1114ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 1943ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 1969ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 2286ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 1632ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 2746ms
     ✓ --target=main refuses a change to an audit template's project section only 1471ms
     ✓ --target=main accepts a plans-only range 895ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 1212ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 1177ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 673ms
     ✓ without --target, an audit-only range is still a min push 680ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 841ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 736ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 1064ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 1002ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 802ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 782ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 787ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 980ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 850ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 1098ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 780ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 785ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 712ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 1544ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1547ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 4928ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 470ms
     ✓ counts deleted lines into changed 379ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 444ms
     ✓ is null when first is not an ancestor of last, or either is missing 318ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2691ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1701ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/after/index.test.ts (56 tests) 395ms
 ✓ .bkit/core/engine/commands/launch.integration.test.ts (2 tests) 416ms
 ✓ .bkit/core/engine/shared/settings.test.ts (39 tests) 116ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 97ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 31ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (160 tests) 58739ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 309ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 351ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 333ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 750ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 387ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 467ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 431ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 387ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 370ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 543ms
     ✓ commits a deleted literal file and a filename beginning with two dots 656ms
     ✓ commits a new dangling symlink as one file 405ms
     ✓ refuses removed directories and staged directory replacements without changing the index 325ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 923ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 508ms
     ✓ a path outside the checkout exits 6 with nothing committed 485ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 481ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 836ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 2137ms
     ✓ --path records its commit on the run's record, like every other commit mode 2921ms
     ✓ a recorded ledger commits only the rows the run appended 2205ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 3768ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 2347ms
     ✓ commitBookkeeping refuses when a recorded path changed 1033ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 1110ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 1264ms
     ✓ under --mode=commit counts the squashed paths as something to commit 1178ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 725ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 402ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 642ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 472ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 318ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 387ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 350ms
     ✓ carries untracked ledgers too 329ms
     ✓ keeps rows on separate lines when the destination has no final newline 352ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 727ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 773ms
     ✓ a source file in the range: exit 7, path listed 685ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 469ms
     ✓ only-bookkeeping refuses --month=* from the command line 414ms
     ✓ another FID's plan file in the range: exit 7 580ms
     ✓ from not an ancestor of to: exit 7 627ms
     ✓ unknown commit exits 3; a missing flag exits 2 394ms
   ✓ bkit ledgers append (25)
     ✓ append refuses a writer not listed for the kind 382ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 305ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 4483ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 581ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 355ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 521ms
     ✓ lands a standalone corrected candidate and reports the spend 340ms
     ✓ the correction-events file has mode 0600 422ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 350ms
     ✓ issues the same operation for rows whose keys are reordered 327ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 592ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 316ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 317ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 197619ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 435ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 736ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 525ms
     ✓ .husky/pre-push: empty stdin → gates still run 591ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 585ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 349ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 415ms
     ✓ .husky/pre-push: first and last lines name the log 770ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 335ms
     ✓ tag delete alongside that tag → still skipped 354ms
     ✓ tag on a commit no origin branch holds → gates run 778ms
     ✓ tag pushed with a branch → gates run 868ms
     ✓ release branch and a tag, both already tested → still skipped 343ms
     ✓ branch with files no origin dev / main tip has → gates run 795ms
     ✓ dev push with the files origin/dev already has → gates run 958ms
     ✓ main push with the files origin/main already has → gates run 986ms
     ✓ no origin dev / main ref fetched → a branch push gates 863ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 889ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 722ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1142ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 963ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1384ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 904ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1507ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1518ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 1045ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1072ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1205ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1191ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1122ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 1255ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2411ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1790ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1346ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 2435ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 678ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 628ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 668ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 672ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 694ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 899ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 590ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 522ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 588ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 1113ms
     ✓ .husky/pre-push: a gate fails → no disk prune 842ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 1836ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 1110ms
     ✓ a stale register stops the push before any gate runs 817ms
     ✓ bkit check fails → the push stops before any gate runs 738ms
     ✓ the dependency audit runs before any gate, when its script is present 892ms
     ✓ no dependency-audit script → skipped, the gates still run 746ms
     ✓ no register script → skipped, the gates still run 705ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1245ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 927ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1055ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 856ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1098ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1083ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1163ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 1158ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 829ms
     ✓ revert push to dev → no check, push goes on 306ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 768ms
     ✓ branch with an open PR into dev, register current → push goes on 541ms
     ✓ branch with no open PR → no check, push goes on 801ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 326ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 801ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 542ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 347ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 777ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 838ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 723ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1251ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 3594ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 4191ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 2350ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3344ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1936ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1905ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2207ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 2050ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2262ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1842ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1714ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1584ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1897ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1934ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1448ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1360ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1541ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1555ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1432ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1958ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2314ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1372ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2197ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1227ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1227ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1349ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1453ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1583ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1557ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1598ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1905ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2161ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2683ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2301ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1964ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2134ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1889ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1998ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1969ms
     ✓ .husky/pre-push: a code push still runs them 2015ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 2389ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1683ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 861ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 384ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 474ms
     ✓ untrusted .envrc still prints the direnv allow line 769ms
     ✓ no .envrc → no direnv call 664ms
     ✓ direnv not on PATH → gates run, no warning 1340ms
     ✓ CI set → no direnv call 765ms
     ✓ delete-only push through direnv exec → exit 0, no gate 537ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 919ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 869ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1024ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 2217ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 2571ms
     ✓ open PR that merges cleanly → gates run, no message 2447ms
     ✓ no open PR → no fetch, gates run 1789ms
     ✓ gh not on PATH → warns, gates run 1259ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1827ms
     ✓ base fetch fails → warns, gates run 2596ms
     ✓ dev push → no PR lookup 2111ms
     ✓ min push of a conflicting PR → blocked 2030ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1766ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 3717ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2246ms
     ✓ fork PR with the same head branch name → ignored, gates run 1647ms
     ✓ shallow clone → no base fetch, warns, gates run 2324ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 2341ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 2384ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2380ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 311762ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 552ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 632ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 406ms
     ✓ a refused --continue carries git's own reason 548ms
     ✓ --file records nothing for a refused rebase 406ms
     ✓ refuses a code conflict and aborts the rebase on the spot 424ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 916ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 335ms
     ✓ produces byte-identical output to merge=union 950ms
     ✓ restores a trailing newline so the next append starts on its own line 565ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 520ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 736ms
     ✓ refuses a union that leaves a line which is not JSON 438ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 567ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 904ms
     ✓ refuses a lockfile whose regenerate command fails 804ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 908ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1080ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 756ms
     ✓ refuses and aborts when both sides changed the hand-written region 479ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 584ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 619ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 817ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 391ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 473ms
     ✓ refuses and aborts when a side deleted the install record 421ms
     ✓ refuses a conflicted doc the repo's script does not list 394ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 380ms
     ✓ removes a stale sentinel when the rebase succeeds 522ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 715ms
     ✓ resolves a conflict in each of two replayed commits across rounds 741ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 627ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 875ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 695ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 826ms
     ✓ refuses another feature's plan log and names the rule in the reason 554ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 608ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 790ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 734ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 564ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 814ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 690ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 2025ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 3256ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 6031ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 4308ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 2059ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 2254ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 773ms
       ✓ skips (12) with no anchor 748ms
       ✓ skips (12) when the base is unreachable in this clone 951ms
       ✓ skips (12) when nothing landed since the base 867ms
       ✓ runs (0) with the landed path count once dev moved 1567ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 882ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1752ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 1075ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1423ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1874ms
     ✓ runs exactly one git push 2033ms
     ✓ --set-upstream records the upstream 1287ms
     ✓ refuses with no branch checked out 667ms
     ✓ --mode=dev refuses a feature checkout 411ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1295ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2162ms
     ✓ --require-ci pushes as-is when dev has not moved 848ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1494ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2734ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 747ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1201ms
     ✓ --mode=abort pushes when the branch has no open PR 970ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 953ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 338ms
     ✓ --open-pr carries the MCP answer and skips gh 527ms
     ✓ --mode=abort on dev pushes plainly without probing 530ms
     ✓ rejects an unknown mode 399ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1916ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1031ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1349ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3252ms
     ✓ skip-ci HEAD on the replay is refused 924ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1905ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2677ms
     ✓ a level local dev is a plain push, recording nothing extra 739ms
     ✓ a record with no commits pushes nothing 478ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 373ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1073ms
     ✓ a rewritten branch is refused, never forced 413ms
     ✓ refuses dev and main with exit 21 and pushes nothing 313ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 859ms
     ✓ refuses a detached HEAD (exit 5) 317ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 602ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 678ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 760ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1027ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 397ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 701ms
     ✓ an up-to-date branch is a no-op 395ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 598ms
     ✓ a fetch that fails exits 10 326ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 345ms
     ✓ scan-diff still reports a new skip when its test … 309ms
     ✓ scan-diff reports a skip moved onto a different t… 323ms
     ✓ scan-diff does not cancel a skip moved between am… 342ms
     ✓ scan-diff does not spend an unchanged duplicate t… 349ms
     ✓ scan-diff recognizes a renamed test file 360ms
     ✓ scan-diff recognizes a suite moved into a differe… 429ms
     ✓ scan-diff does not let unrelated additions hide a… 500ms
     ✓ scan-diff attributes deletion to its old test ins… 542ms
     ✓ scan-diff consumes each moved assertion once and … 421ms
     ✓ scan-diff does not match identical assertions fro… 400ms
     ✓ scan-diff does not match the same leaf test name … 409ms
     ✓ scan-diff does not match a same-named test with d… 389ms
     ✓ scan-diff does not match a same-named test with c… 377ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 352ms
     ✓ --paths with no match exits 1 323ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 428ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 454ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 330ms
     ✓ --marker reads a diff over 1 MiB 377ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 408ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 389ms
     ✓ scan-diff finds an added skip 474ms
     ✓ scan-diff ignores a skip predating the base 455ms
     ✓ scan-diff reports a disabled test with its line 449ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 374ms
     ✓ scan-diff ignores a removed comment in a test file 353ms
     ✓ scan-diff ignores an assertion moved within the file 344ms
     ✓ scan-diff still reports a removed assertion 342ms
     ✓ scan-diff reports an assertion re-added only outside the test file 301ms
     ✓ scan-diff finds an added pytest mark skip 344ms
     ✓ scan-diff finds an added unittest skip 346ms
     ✓ scan-diff finds an added bare skip call 342ms
     ✓ scan-diff ignores a quoted skip in a documentation file 361ms
     ✓ scan-diff ignores a marker literal in a non-test source file 385ms
     ✓ scan-diff ignores an assertion whose expectation changed 353ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 314ms
     ✓ scan-diff reports a deleted test file 348ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1166ms
     ✓ a title that already carries the marker is left alone 625ms
     ✓ with no open PR: pushes the marker commit and edits no title 647ms
     ✓ a re-run is deduped: no second marker commit 816ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 883ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 316ms
     ✓ --title-set skips gh entirely 457ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1019ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1585ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 894ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2990ms
     ✓ continues only the explicitly recorded target through the public merge command 2251ms
     ✓ fetches the unseen feature head before classifying the base 1832ms
     ✓ fast forwards the feature before either base path is chosen 3340ms
     ✓ merges divergent feature tips without rebasing either side 1688ms
     ✓ continues the feature merge before starting a dev merge 3048ms
     ✓ publishes local code with a CI running head before bookkeeping 3443ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4922ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2199ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1238ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 890ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2993ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1024ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1070ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2737ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1789ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1681ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1017ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1097ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 444ms
     ✓ Path B once dev moved; --head checks a given commit 626ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 500ms
     ✓ --merge-docs merges dev when docs/ is behind 565ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 729ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1322ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1838ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1103ms
     ✓ --merge-docs skips an empty bkit:generate script 987ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 949ms
     ✓ --merge-docs never merges on dev itself 762ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 881ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 804ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 804ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 859ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 590ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1697ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1581ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1569ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 783ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 904ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1523ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1406ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1785ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1273ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 530ms
     ✓ exits 10 when the fetch fails 461ms
     ✓ refuses --merge-docs with --head, and an unknown --head 545ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1381ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1052ms
     ✓ sync writes --sentinel under a linked folder inside the repository 794ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 786ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 961ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 764ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 381ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 341ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2321ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1061ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1916ms
     ✓ a failed install stops ship (16) 1675ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1654ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1606ms
     ✓ exits 10 when the fetch fails 1259ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 976ms
     ✓ preserves unlanded file type changes in the shared landed comparison 1074ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 2096ms
     ✓ names only the file whose branch version never reached dev 1719ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1391ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1536ms
     ✓ a path under a directory named : that dev never touched is not reported landed 697ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 458ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 426ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1594ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1564ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1680ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1532ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3241ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3735ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 853ms
     ✓ local: names unpushed dev as the cause when the branch carries it 938ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1076ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2964ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2535ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1558ms
     ✓ uses tree entry equivalence for design and plan land cleanup 10525ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4904ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3951ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3325ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1733ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5587ms
     ✓ land removes the worktree when only the copied .env is untracked 4839ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3957ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 4730ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5440ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3723ms
     ✓ landPr refuses a main-based PR without retrying 925ms
     ✓ landPr refuses when the PR base is unknown 1041ms
     ✓ PR not open (closed): stops (17) at once, no retry 1480ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1147ms
     ✓ --attempt names the merge round in a fix commit 844ms
     ✓ commits a rewritten and a deleted tracked file 958ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 832ms
     ✓ reports undeclared and runs nothing with no scripts 592ms
     ✓ reports undeclared and runs nothing with an empty script 553ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 546ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 518ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 363ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 461ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 457ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 520ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 498ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 307ms

 Test Files  15 passed (15)
      Tests  1272 passed (1272)
   Start at  16:54:13
   Duration  312.08s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796712484620-47568-0d8ddd155d3a-Fyh6Ij/reports/vitest-29066.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/launch.integration.test.ts .bkit/core/engine/commands/launch.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts CHANGELOG.md dist/commands/launch.js dist/commands/workflow/branches.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2381 of 14030 lines (184 KB of 963 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
