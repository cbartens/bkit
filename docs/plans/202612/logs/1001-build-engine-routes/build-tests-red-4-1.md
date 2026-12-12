Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause" | red | failure: expected '[bkit-steps] attempt 1 is not the lat…' not to contain 'build-decision-1-2.md' |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit" | red | failure: expected true to be false // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write" | red | failure: From line removed: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (290 tests | 1 failed) 82005ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 83ms
     ✓ requires content in an unfinished list section before recording the review 92ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 86ms
     ✓ refuses an unfilled output-template section 76ms
     ✓ requires visible content in Surface-Area Map containing - None 84ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 74ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 75ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 83ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 108ms
     ✓ accepts section suffixes and ignores commented completion sections 172ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 153ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 94ms
     ✓ repairs two unfinished siblings individually before recording the review 101ms
     ✓ re-asks for missing and empty reviewer reports without writing status 219ms
     ✓ re-asks for a pending reviewer body beneath a final header 73ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 1628ms
     ✓ requires nonempty unfenced reviewer sections 298ms
     ✓ repairs one review in place and completes the original attempt once 79ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 104ms
     ✓ requires the recorded local test artifact when capture is derived 278ms
     ✓ requires local evidence for the Build producer named by its clamp log 748ms
     ✓ finishes an empty changed test scope with no named artifact 142ms
     ✓ finishes validated CI evidence rounds without local clamp records 287ms
     ✓ finishes a CI round only with its own failed job count 419ms
     ✓ preserves local clamp enforcement when completing test rounds 136ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 169ms
     ✓ done prints progressLine 193ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 182ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 335ms
     ✓ done --group writes group on the row 286ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 451ms
     ✓ --commit=none writes the row and leaves it uncommitted 136ms
     ✓ build-group-start records parentSha and group 133ms
     ✓ carries extra fields, parsed as JSON when they are JSON 277ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 95ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 122ms
     ✓ refuses an empty artifact 87ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 100ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 93ms
     ✓ rejects ["--verdict=MAYBE"] 102ms
     ✓ rejects ["--strategy=YOLO"] 89ms
     ✓ rejects ["--failures=-1"] 94ms
     ✓ rejects ["--field=verdict=PASS"] 92ms
     ✓ rejects ["--status=SKIPPED"] 125ms
     ✓ needs a message unless --commit=none 114ms
     ✓ reports a failed commit with exit 8 without writing the row 411ms
     ✓ a failed commit leaves no row staged in the index 720ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 600ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 700ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1104ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 722ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 483ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 90ms
     ✓ reads a header with a leftover Fingerprint line 97ms
     ✓ a missing artifact exits 4 93ms
     ✓ empty artifact exits 0 87ms
     ✓ pending artifact exits 1 94ms
     ✓ no marker artifact exits 2 101ms
     ✓ disallowed artifact exits 3 136ms
     ✓ bad failures artifact exits 4 97ms
     ✓ a required field that is absent is invalid (re-prompt) 98ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 134ms
     ✓ only reads above the marker 118ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 268ms
     ✓ fails when no row was written for the step 104ms
     ✓ --ref reads the status file as committed on that ref, not from disk 306ms
     ✓ --ref exits 3 when the ref does not carry the status file 307ms
     ✓ fails on a placeholder left in the artifact 291ms
     ✓ fails when the row's verdict differs from the artifact's 299ms
     ✓ fails when the row does not list the artifact, or carries another attempt 267ms
     ✓ fails on a missing artifact 282ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 274ms
     ✓ refuses a negative or non-integer attempt (2) 98ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 112ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 118ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 114ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 110ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 126ms
     ✓ fails a diagnose row missing its strategy, passes with it 224ms
     ✓ fails a run-tests row missing its scope, and an empty scope 341ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 119ms
     ✓ names every missing field at once 112ms
     ✓ asks nothing of a step that writes none of them 110ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 13ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 0ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 113ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 1ms
     ✓ flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it 96ms
     ✓ flags the short label left at PENDING in Root cause: PENDING 101ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 107ms
     ✓ flags the short label left at PENDING in `Strategy: PENDING` 95ms
     ✓ flags the short label left at PENDING in Strategy: `PENDING`. 114ms
     ✓ flags the short label left at PENDING in | Scope: PENDING | 95ms
   ❯ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 142ms
     ✓ records each challenge finding's goal in the step row's snapshot 120ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 222ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 310ms
     × steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 152ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 398ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 119ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 91ms
       ✓ keeps derived paths out of authored readers while recording and linking them 210ms
       ✓ keeps derived text out of comment bodies and commit descriptions 341ms
       ✓ rejects overlapping artifact roles after attempt expansion 155ms
       ✓ rejects filesystem aliases across authored and derived roles 154ms
       ✓ requires copied evidence without reading it as authored content 106ms
       ✓ refuses missing and empty required copied evidence before a row is written 157ms
       ✓ requires a local file for required copied evidence 76ms
       ✓ checks required copied evidence for later attempts and overlapping roles 79ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 89ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 73ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 74ms
       ✓ a missing --derived-artifact is skipped and not recorded 84ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 72ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 80ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 95ms
     ✓ a true | false header field is true when any agent sets it true 92ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 94ms
     ✓ records the header's Strategy on the row 94ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 91ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 205ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 67ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 157ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 288ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 385ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 329ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 370ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 594ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 342ms
     ✓ --post needs --number; without --post there is no tracker key 136ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 87ms
     ✓ --strip-header drops the prior version's own header 74ms
     ✓ refuses --result-file as an unknown flag 75ms
     ✓ exits 4 when the prior version is missing or empty 74ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 75ms
     ✓ checks the FID's shape for the wired tracker 103ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 169ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 85ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 321ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 250ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 185ms
       ✓ gate --issue without --fid is a usage error 74ms
       ✓ gate --issue="" under none keeps today's check 78ms
     ✓ --attempt-of checks the row carries the derived counter 187ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 498ms
     ✓ writeStepRow refuses when a recorded path changed 539ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 254ms
     ✓ writeStepRow appends its commit sha to the record 481ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 946ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 217ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 411ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 343ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 470ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 276ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 591ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 453ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 375ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 280ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 750ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 361ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 380ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 452ms
     ✓ the tests step's finish passes its own group's and taken-over tests 615ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 298ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 407ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 331ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 326ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 308ms
     ✓ the refusal names the recorded baseline to restore 296ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ refuses a later code step that changes a BLOCKED change again 362ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 385ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 630ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 292ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 290ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 336ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 316ms
     ✓ the same contradicted finish run again adds no second task or row 372ms
     ✓ exit 11 adds a takeover while the owning task is open 286ms
     ✓ a mixed refusal names both tests and words the problem for each kind 338ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 344ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 309ms
     ✓ preserves the baseline blob in a legacy additive change record 283ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 495ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 410ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 515ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 491ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 310ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 285ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 0ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 419ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 426ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 574ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 369ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 600ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 99ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 241ms
     ✓ does not count an artifact the run found committed when it started 325ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 192ms
     ✓ commits a package.json change outside bkit.workflows 308ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 597ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 1ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 1ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 93ms
     ✓ reads None under ## CRITICAL as zero items 101ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 76ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 85ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 83ms
     ✓ refuses a challenge PASS with a HIGH task block 73ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 77ms
     ✓ hands back a challenge task block it cannot read 85ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 92ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 82ms
     ✓ checks each agent's count in a two-agent finish 82ms
     ✓ does not count a fenced line under ## CRITICAL as an item 97ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 99ms
     ✓ counts numbered items under ## CRITICAL 92ms
     ✓ counts plus items under ## CRITICAL 95ms
     ✓ refuses a line under ## CRITICAL that is no item, naming the line, instead of reading zero 95ms
     ✓ counts a verify gap line ending Fixable with a trailing period 95ms
     ✓ counts a verify gap line ending Fixable with a bold label 92ms
     ✓ counts a verify gap line ending Fixable with a code span 93ms
     ✓ refuses a verify gap line whose Fixable value it cannot read, naming the line 95ms
     ✓ reads a gap-count line that names Fixable values without counting it 97ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 93ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 95ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 97ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 119ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 96ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 95ms
     ✓ counts a first gap line that carries no list marker 92ms
   ✓ required sections in every agent's report (24)
     ✓ names every non-review prompt that declares report sections 12ms
     ✓ re-asks bkit-build-plan-current for a header-only report 77ms
     ✓ re-asks bkit-build-plan-gaps-remediate for a header-only report 82ms
     ✓ re-asks bkit-build-plan-tasks for a header-only report 82ms
     ✓ re-asks bkit-build-plan-tests for a header-only report 132ms
     ✓ re-asks bkit-build-plan-verify for a header-only report 85ms
     ✓ re-asks bkit-debug-failure-diagnose for a header-only report 88ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 78ms
     ✓ re-asks bkit-debug-failure-reproduce for a header-only report 90ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 103ms
     ✓ re-asks bkit-design-organise for a header-only report 88ms
     ✓ re-asks bkit-design-spike for a header-only report 89ms
     ✓ re-asks bkit-ship-conflict-resolve for a header-only report 89ms
     ✓ re-asks bkit-ship-deferred-sweep for a header-only report 95ms
     ✓ names a missing heading apart from one left without content 89ms
     ✓ refuses None in a verify section whose prompt asks for content 94ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 171ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 97ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 93ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 93ms
     ✓ finishes a filled bkit-build-plan-verify report 253ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 104ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 105ms
     ✓ finishes a filled bkit-build-plan-current report 109ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 863ms
     ✓ the gaps-remediate and holistic steps build the output too 1280ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 477ms
     ✓ an empty bkit:generate script counts as undeclared 818ms
     ✓ a step that is not a code step never runs bkit:generate 516ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1507ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1088ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 823ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 950ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 890ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 732ms
     ✓ --commit=none does not run bkit:generate 172ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 511ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1173ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 736ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 718ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1478ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2539ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1149ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1009ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 944ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1199ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 972ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1013ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 933ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1530ms
     ✓ refuses steps done for build-plan-tests in the build workflow 334ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 780ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish > steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause
AssertionError: expected '[bkit-steps] attempt 1 is not the lat…' not to contain 'build-decision-1-2.md'

- Expected
+ Received

- build-decision-1-2.md
+ [bkit-steps] attempt 1 is not the latest: this run saved logs/build-decision-1-2.md after it — finish the latest attempt (nothing written)
+

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:2033:23
    2031|       "--commit=none",
    2032|     ]);
    2033|     expect(r.err).not.toContain("build-decision-1-2.md");
       |                       ^
    2034|     expect(r.code).toBe(0);
    2035|     expect(r.json.attempt).toBe(2);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 289 passed (290)
   Start at  09:59:38
   Duration  82.60s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cXA5ry/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (64 tests | 2 failed) 1612ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 17ms
     ✓ decisionHeader reads the header block only, first value winning 1ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 26ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 7ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 2ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 2ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 2ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 3ms
     ✓ a pause whose loop answer is Try again reads DECIDED 6ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 3ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 0ms
     ✓ is false for a gate that is not red 0ms
     ✓ is false for a pause that is not open 0ms
     ✓ is false for a From that re-runs nothing 0ms
     ✓ is false for an undecided item beside the loop question 0ms
     ✓ is false for a pause with no loop question 0ms
     ✓ is false for no open pause 0ms
   ✓ skipProblem (11)
     ✓ reads Source changed and the loop answer from the engine file 4ms
     ✓ an old file keeps its Source changed header after a ship row names it 2ms
     ✓ is null when all five conditions hold 0ms
     ✓ names the first failing fact: no From header 0ms
     ✓ names the first failing fact: From is "tests", not verify or holistic 0ms
     ✓ names the first failing fact: Q2 is "Fix now — do it", not Accept 0ms
     ✓ names the first failing fact: Q2 is undecided, not Accept 0ms
     ✓ names the first failing fact: the loop question Q1 is "Try again", not Decide 0ms
     ✓ names the first failing fact: Gate: FAIL header: the gate is red 0ms
     ✓ names the first failing fact: no Source changed header 0ms
     ✓ names the first failing fact: Source changed is "true", not false 0ms
   ✓ decision rows (28)
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 1ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 0ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 2ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 3ms
     ✓ the row appended last wins even when its at is earlier 1ms
     ✓ a Decision line in a file with no Status header is not read as an answer 2ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 2ms
     ✓ a no-question file reads OPEN whatever Status line it carries 11ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 3ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 2ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 2ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 6ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 4ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 4ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 16ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 3ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 3ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 27ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 4ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 2ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 2ms
     ✓ a decision file with no readable question reads OPEN with questions 0 2ms
   ❯ pause settlement and live source change (5)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 50ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 485ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 284ms
     × sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 326ms
     × sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 274ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > pause settlement and live source change > sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:865:59
    863|     expect(r.git("rev-parse", "HEAD^")).toBe(r.sha);
    864|     expect(r.git("show", "--name-only", "--format=", "HEAD")).toContai…
    865|     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
       |                                                           ^
    866|   });
    867|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > pause settlement and live source change > sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:873:59
    871|     fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n …
    872|     fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = …
    873|     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
       |                                                           ^
    874|
    875|     // A committed code change after the verify step's commit does cou…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 62 passed (64)
   Start at  10:01:03
   Duration  2.10s (tests 93%, setup 2%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HfdApk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (175 tests | 1 failed) 19976ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 97ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 57ms
     ✓ refuses a file without Gate: FAIL or not OPEN 28ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 26ms
     ✓ refuses a loop file with an undecided item question 65ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 29ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 159ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 29ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 97ms
     ✓ decisions skip exits 1 when the Source changed header is missing 105ms
     ✓ decisions skip exits 1 when an item is not Accept 149ms
     ✓ decisions skip exits 1 when the loop question is not Decide 147ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 114ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 256ms
     ✓ decisions skip exits 2 for a missing file 26ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 65ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 78ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 63ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 58ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 36ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 137ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 0ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 0ms
     ✓ parseDecisionItems reads one option per line and drops each effect 0ms
     ✓ parseDecisionItems reads Recommended: none as a hard blocker 0ms
     ✓ a lettered decision in a per-line file reads as the option its letter labels 0ms
     ✓ a per-line option whose text holds a slash or a middle dot stays one option 0ms
     ✓ a file mixing both layouts parses each item in its own layout 0ms
     ✓ reads the task a Fix now item names on its Fix task line 0ms
     ✓ decisionHeader reads the header block only 0ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 0ms
     ✓ a lettered recommendation still settles its item by name 0ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 92ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 188ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 89ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 162ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 113ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 73ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 154ms
     ✓ pending --defer keeps the answer and marks it needs-decision 170ms
     ✓ --defer letters the options in the deferral row 150ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 102ms
     ✓ refuses a malformed --month 36ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 27ms
     ✓ refuses Q1 when the engine file holds the loop question 25ms
     ✓ refuses a question line written with an en dash, naming the line 26ms
     ✓ refuses a question whose bold closes before the colon, naming the line 27ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 28ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 24ms
     ✓ accepts a correctly written question numbered Q10 26ms
     ✓ refuses a file with no question when the engine file holds no loop question 25ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 77ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 29ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 26ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 101ms
   ✓ bkit decisions counts (38)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 63ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 57ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 28ms
     ✓ check returns no loop display for a bare counts row 28ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 54ms
     ✓ counts appends a separate row when the last status line has no final newline 60ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 60ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 246ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 304ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 85ms
     ✓ counts does not promise a fix when no failing test fails on the base 54ms
     ✓ counts does not claim progress on a first round 51ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 230ms
     ✓ carries the attempt, max and progress numbers in the row's loop 56ms
     ✓ recommends Decide when the last round changed no source 258ms
     ✓ recommends Try again when the last round made progress 249ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 60ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 54ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 151ms
     ✓ prints the attempt, progress, base and loop question lines in show 59ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 59ms
     ✓ holistic limit pause prints the rounds run, never above max 57ms
     ✓ prints the group gate's failing tests per round for the verify loop 58ms
     ✓ --loop on an unknown trend says the limit is used up 60ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 59ms
     ✓ base check all in adopt mode adds the merge sentence 111ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 55ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 54ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 58ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 65ms
     ✓ base check all says a gate still red after resume comes from this branch 62ms
     ✓ base check some names the split 57ms
     ✓ base check none keeps the trend and names the branch 57ms
     ✓ base check unknown keeps the trend and says why 55ms
     ✓ Try again is offered for every base verdict 528ms
     ✓ base check prints how many failing tests are also red on base 139ms
     ✓ a missing or malformed base check is a usage error that names the problem 56ms
     ✓ --loop needs --file 31ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 90ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 112ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 45ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 54ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 76ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 144ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 133ms
     ✓ refuses an --answer that is not Q{n} and an option letter 58ms
     ✓ refuses --reason as an unknown flag 68ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 177ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 34ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 34ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 40ms
     ✓ prints an old single-file decision's in-file answers 34ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 66ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 73ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 69ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 77ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 74ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 84ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 84ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 84ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 32ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 32ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 68ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 38ms
     ✓ headless apply writes no row when the loop question was built for a different question count 31ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 111ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 30ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 31ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 34ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 35ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 35ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 39ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 34ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 33ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 37ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 50ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 33ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 69ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 65ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 57ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 71ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 58ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 60ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 61ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 65ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 79ms
     ✓ sets why to headless under GITHUB_ACTION 65ms
     ✓ refuses a point of another workflow or an unknown point 31ms
     ✓ refuses an empty or multi-line field and writes nothing 83ms
     ✓ exits 3 and writes nothing when the status file is missing 53ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 79ms
   ✓ bkit decisions record --from-grill (6)
     ✓ writes one row per assumed grill answer, each needing confirmation 65ms
     ✓ writes nothing and exits 0 for None. 58ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 59ms
     ✓ refuses a malformed assumed line and writes no row at all 61ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 28ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 62ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 79ms
     ✓ writes the loop answer alone on Try again 62ms
     ✓ writes no row for a hard blocker 60ms
     ✓ refuses a missing --point and writes nothing 27ms
     ✓ refuses a point outside build 26ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 25ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 346ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 173ms
   ❯ bkit decisions route (6)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2544ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1334ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 923ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1046ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1169ms
     × decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 123ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 553ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 318ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 70ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write
AssertionError: From line removed: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4294:31
    4292|         const before = f.bytes();
    4293|         const r = await f.route(...extra);
    4294|         expect(r.code, label).toBe(2);
       |                               ^
    4295|         expect(r.json?.route, label).not.toBe("tests");
    4296|         expect(f.bytes(), label).toEqual(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 174 passed (175)
   Start at  10:01:08
   Duration  20.70s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kbx5Jr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
