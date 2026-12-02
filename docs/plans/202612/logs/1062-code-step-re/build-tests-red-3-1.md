Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with a committed steps done build-plan-tests row" | red | failure: expected +0 to be 2 // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps done for build-plan-tests in the build workflow" | red | failure: expected +0 to be 2 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven" | red | failure: expected +0 to be 2 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore" | red | failure: expected +0 to be 2 // Object.is equality |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second" | red | failure: expected 2 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 126ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (21 tests | 2 failed) 18558ms
   ❯ the planned-test lock across groups (5)
     ✓ a persisted cross-group code change remains readable by later steps and green 1112ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 699ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 867ms
     × blocks a code step from reopening tests red with a committed steps done build-plan-tests row 536ms
     × blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 594ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 568ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 518ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 525ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 513ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 459ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 274ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 303ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 307ms
     ✓ the code step's refusal identifies the recorded red to restore 313ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 565ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 1580ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 2177ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2457ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 2026ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 645ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 1519ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > the planned-test lock across groups > blocks a code step from reopening tests red with a committed steps done build-plan-tests row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:616:31
    614|       "--message=chore(1-x): forged plan-tests",
    615|     );
    616|     expect(forgedDone.status).toBe(2);
       |                               ^
    617|     expect(git("rev-parse", "HEAD")).toBe(committedHead);
    618|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(stat…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > the planned-test lock across groups > blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:747:32
    745|       "--message=chore(1-x): rogue plan-tests",
    746|     );
    747|     expect(rogueFinish.status).toBe(2);
       |                                ^
    748|     expect(git("rev-parse", "HEAD")).toBe(committedHead);
    749|     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(stat…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 19 passed (21)
   Start at  12:06:58
   Duration  18.81s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-W4KHXC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

Found 0 warnings and 0 errors.
Finished in 137ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (245 tests | 2 failed) 29820ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 45ms
     ✓ requires content in an unfinished list section before recording the review 37ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 36ms
     ✓ refuses an unfilled output-template section 32ms
     ✓ requires visible content in Surface-Area Map containing - None 31ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 30ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 31ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 32ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 35ms
     ✓ accepts section suffixes and ignores commented completion sections 67ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 58ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 34ms
     ✓ repairs two unfinished siblings individually before recording the review 36ms
     ✓ re-asks for missing and empty reviewer reports without writing status 89ms
     ✓ re-asks for a pending reviewer body beneath a final header 32ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 693ms
     ✓ requires nonempty unfenced reviewer sections 121ms
     ✓ repairs one review in place and completes the original attempt once 38ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 46ms
     ✓ requires the recorded local test artifact when capture is derived 113ms
     ✓ requires local evidence for the Build producer named by its clamp log 197ms
     ✓ finishes an empty changed test scope with no named artifact 41ms
     ✓ finishes validated CI evidence rounds without local clamp records 120ms
     ✓ finishes a CI round only with its own failed job count 125ms
     ✓ preserves local clamp enforcement when completing test rounds 35ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 35ms
     ✓ done prints progressLine 42ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 36ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 95ms
     ✓ done --group writes group on the row 73ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 127ms
     ✓ --commit=none writes the row and leaves it uncommitted 41ms
     ✓ build-group-start records parentSha and group 41ms
     ✓ carries extra fields, parsed as JSON when they are JSON 81ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 31ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 32ms
     ✓ refuses an empty artifact 32ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 31ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 33ms
     ✓ rejects ["--verdict=MAYBE"] 30ms
     ✓ rejects ["--strategy=YOLO"] 32ms
     ✓ rejects ["--failures=-1"] 29ms
     ✓ rejects ["--field=verdict=PASS"] 30ms
     ✓ rejects ["--status=SKIPPED"] 32ms
     ✓ needs a message unless --commit=none 36ms
     ✓ reports a failed commit with exit 8 without writing the row 482ms
     ✓ a failed commit leaves no row staged in the index 188ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 228ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 214ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 433ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 198ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 454ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 40ms
     ✓ reads a header with a leftover Fingerprint line 32ms
     ✓ a missing artifact exits 4 29ms
     ✓ empty artifact exits 0 30ms
     ✓ pending artifact exits 1 29ms
     ✓ no marker artifact exits 2 30ms
     ✓ disallowed artifact exits 3 30ms
     ✓ bad failures artifact exits 4 30ms
     ✓ a required field that is absent is invalid (re-prompt) 37ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 33ms
     ✓ only reads above the marker 33ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 82ms
     ✓ fails when no row was written for the step 31ms
     ✓ --ref reads the status file as committed on that ref, not from disk 89ms
     ✓ --ref exits 3 when the ref does not carry the status file 85ms
     ✓ fails on a placeholder left in the artifact 77ms
     ✓ fails when the row's verdict differs from the artifact's 78ms
     ✓ fails when the row does not list the artifact, or carries another attempt 80ms
     ✓ fails on a missing artifact 80ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 78ms
     ✓ refuses a negative or non-integer attempt (2) 30ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 34ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 35ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 31ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 35ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 35ms
     ✓ fails a diagnose row missing its strategy, passes with it 70ms
     ✓ fails a run-tests row missing its scope, and an empty scope 107ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 36ms
     ✓ names every missing field at once 38ms
     ✓ asks nothing of a step that writes none of them 41ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 7ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 0ms
   ✓ placeholderLines (2)
     ✓ locates visible reviewer draft markers beside completed editor comments 42ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 1ms
   ✓ bkit steps finish (30)
     ✓ preserves challenge findings in the event when a later round overwrites the report 38ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 37ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 109ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 31ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 30ms
       ✓ keeps derived paths out of authored readers while recording and linking them 75ms
       ✓ keeps derived text out of comment bodies and commit descriptions 102ms
       ✓ rejects overlapping artifact roles after attempt expansion 85ms
       ✓ rejects filesystem aliases across authored and derived roles 63ms
       ✓ requires copied evidence without reading it as authored content 39ms
       ✓ refuses missing and empty required copied evidence before a row is written 60ms
       ✓ requires a local file for required copied evidence 31ms
       ✓ checks required copied evidence for later attempts and overlapping roles 32ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 36ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 33ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 33ms
       ✓ a missing --derived-artifact is skipped and not recorded 36ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 31ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 32ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 37ms
     ✓ a true | false header field is true when any agent sets it true 36ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 41ms
     ✓ records the header's Strategy on the row 40ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 39ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 94ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 31ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 68ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 122ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 159ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 121ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 159ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 228ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 152ms
     ✓ --post needs --number; without --post there is no tracker key 57ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 31ms
     ✓ --strip-header drops the prior version's own header 32ms
     ✓ refuses --result-file as an unknown flag 31ms
     ✓ exits 4 when the prior version is missing or empty 31ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 31ms
     ✓ checks the FID's shape for the wired tracker 38ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 70ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 35ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 137ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 102ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 68ms
       ✓ gate --issue without --fid is a usage error 31ms
       ✓ gate --issue="" under none keeps today's check 35ms
     ✓ --attempt-of checks the row carries the derived counter 75ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 189ms
     ✓ writeStepRow refuses when a recorded path changed 227ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 100ms
     ✓ writeStepRow appends its commit sha to the record 184ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 337ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 97ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 175ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 147ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 193ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 127ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 254ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 193ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 168ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 89ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 234ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 119ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 117ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 141ms
     ✓ the tests step's finish passes its own group's and taken-over tests 195ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 105ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 101ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 103ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 113ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 117ms
     ✓ the refusal names the recorded baseline to restore 100ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 215ms
     ✓ refuses a later code step that changes a BLOCKED change again 172ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 172ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 298ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 118ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 168ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 181ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 111ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 125ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 111ms
     ✓ the same contradicted finish run again adds no second task or row 141ms
     ✓ exit 11 adds a takeover while the owning task is open 118ms
     ✓ a mixed refusal names both tests and words the problem for each kind 155ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 135ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 110ms
     ✓ preserves the baseline blob in a legacy additive change record 110ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 180ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 152ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 190ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 180ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 111ms
     ✓ refuses a --field changedTests on a step finish 62ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 102ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 0ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 141ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 173ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 236ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 147ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 224ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 42ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 89ms
     ✓ does not count an artifact the run found committed when it started 114ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 70ms
     ✓ commits a package.json change outside bkit.workflows 119ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 213ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 0ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 0ms
   ✓ bkit steps finish (12)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 39ms
     ✓ reads None under ## CRITICAL as zero items 39ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 30ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 37ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 39ms
     ✓ refuses a challenge PASS with a HIGH task block 33ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 32ms
     ✓ hands back a challenge task block it cannot read 32ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 30ms
     ✓ checks each agent's count in a two-agent finish 33ms
     ✓ does not count a fenced line under ## CRITICAL as an item 38ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 36ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ❯ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 664ms
     ✓ the gaps-remediate and holistic steps build the output too 670ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 256ms
     ✓ an empty bkit:generate script counts as undeclared 224ms
     ✓ a step that is not a code step never runs bkit:generate 229ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 460ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 472ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 457ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 371ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 462ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 628ms
     ✓ --commit=none does not run bkit:generate 68ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 235ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 502ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 388ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 426ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 539ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 951ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 273ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 294ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 228ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 299ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 244ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 267ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 246ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 433ms
     × refuses steps done for build-plan-tests in the build workflow 87ms
     × refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 211ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > refuses steps done for build-plan-tests in the build workflow
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5215:26
    5213|       "--message=chore(1-x): forged plan-tests",
    5214|     ]);
    5215|     expect(autoRes.code).toBe(2);
       |                          ^
    5216|     expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(fa…
    5217|     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — a build code step makes the generated output current first > refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:5351:26
    5349|     const statusBefore = fs.readFileSync(path.join(proven, "logs/statu…
    5350|     const refused = await finishPlanTests(proven, "logs/build-plan-tes…
    5351|     expect(refused.code).toBe(2);
       |                          ^
    5352|     expect(git(proven, "rev-parse", "HEAD")).toBe(headBefore);
    5353|     expect(fs.readFileSync(path.join(proven, "logs/status.jsonl"), "ut…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 243 passed (245)
   Start at  12:07:18
   Duration  30.06s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-IUeHIV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

Found 0 warnings and 0 errors.
Finished in 148ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (264 tests | 1 failed) 30016ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 19ms
     ✓ records the selected run's failed job count 13ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 12ms
     ✓ runs local gates only after current-generation remediation or soak 515ms
     ✓ rejects CI rounds without active matching debug selection 12ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 11ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 20ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 19ms
     ✓ no package.json, no scripts, or unparseable -> null 40ms
     ✓ debug's live-first chain stops at the deepest declared tier 20ms
     ✓ with no e2e gate, debug runs the integration gate build runs 19ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 403ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 176ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 14ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 172ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 170ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 165ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 163ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 162ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 56ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 23ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 40ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 194ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 238ms
     ✓ --gate and --log are required 11ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 166ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 161ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 163ms
     ✓ PASS is 0 failures with or without reports 271ms
     ✓ clears a previous attempt's reports before the gate runs 177ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 162ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 191ms
     ✓ a log under the outbox is named main-checkout relative in the record 193ms
     ✓ a log small enough is copied whole: not clamped, raw null 170ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 168ms
     ✓ --artifact needs --fid and --step 12ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 337ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 226ms
     ✓ numbers runs within the workflow's active run and per step 348ms
     ✓ tests run --file records the tested snapshot on its test-run row 222ms
     ✓ a FAIL test-run row records each failing case as file and name 195ms
     ✓ a PASS test-run row records no failed tests 344ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 237ms
     ✓ without --file no row is written and the output carries row null 186ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 15ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 289ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 286ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 97ms
     ✓ the nothing-to-run row records the tested snapshot 101ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 94ms
     ✓ an empty selection whose raw log cannot be written records no PASS 98ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 410ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 379ms
     ✓ --since-pass-of skips failing runs and steps it does not name 494ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 443ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 298ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 56ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 286ms
     ✓ changed-since refuses a sha that names no commit 75ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 305ms
     ✓ a deleted file that no file mentions passes and the log says so 128ms
     ✓ a failed importer search runs the whole check 302ms
     ✓ --changed-since=feature-base starts at the feature's start commit 425ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 55ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 272ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 248ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 233ms
     ✓ a failing required push gate leaves the failed marker 214ms
     ✓ uncommitted code blocks the receipt until it is committed 304ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 257ms
     ✓ only the required push gate records a receipt 262ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 298ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 10ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 10ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 10ms
     ✓ keeps each case's classname and file attribute 10ms
     ✓ no testcase elements -> empty 9ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 11ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 10ms
     ✓ state: no report (misspelled path) 10ms
     ✓ state: load error named after the file 10ms
     ✓ state: zero tests 10ms
     ✓ state: the named test passed (code written first) 9ms
     ✓ state: the named test skipped (filter matched nothing) 9ms
     ✓ state: other tests only 10ms
     ✓ a name only matches whole trailing segments 10ms
     ✓ green needs every case of the named test to pass 10ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 11ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 10ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 10ms
     ✓ narrows to one group's tasks 9ms
     ✓ reads no task from old-format task lines 9ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 10ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 10ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 11ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 9ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 10ms
     ✓ lockBaselines follows a takeover chain to the newest lines 10ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 9ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 10ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 11ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 10ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 11ms
     ✓ refuses a task that depends on itself 10ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 10ms
     ✓ reads a CRLF plan's Reuse Inventory 10ms
     ✓ flags adjacent unticked groups that fit in one group 10ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 10ms
     ✓ ignores packing when an adjacent group has completed tasks 10ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 12ms
     ✓ the change-shape example in trackers.md parses 11ms
     ✓ change issue form example passes plan-check 14ms
     ✓ trackers.md change example shows every task field 12ms
     ✓ the shipped change form shows every plan cap with its settings default 11ms
     ✓ this repo's change form shows every plan cap with its settings default 11ms
     ✓ trackers.md shows each plan cap it names with its settings default 10ms
     ✓ README.md shows each plan cap it names with its settings default 12ms
     ✓ this repo's change form shows the caps this repo's package.json sets 11ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 40ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 25ms
     ✓ states the caps the template and workflows doc name 11ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 21ms
     ✓ plan-check refuses a task without DONE WHEN 25ms
     ✓ plan-check refuses DEPENDS ON a later group 39ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 36ms
     ✓ plan-check matches a Markdown heading symbol 37ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 25ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 26ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 25ms
     ✓ plan-check skips existence on ticked tasks 26ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 37ms
     ✓ plan-check refuses an unmapped matrix row 24ms
     ✓ plan-check refuses a delete with no supersession row 42ms
     ✓ plan-check refuses a matrix row mapped to two tasks 24ms
     ✓ plan-check refuses rows left in the old column order under the template header 25ms
     ✓ plan-check refuses rows with an extra cell under the template header 24ms
     ✓ plan-check refuses a task no matrix row maps to 24ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 37ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 23ms
     ✓ plan-check refuses a matrix header with an extra leading # column 22ms
     ✓ plan-check refuses a matrix header with Task not last 23ms
     ✓ plan-check refuses synonym matrix column names 23ms
     ✓ plan-check refuses a matrix header with no closing pipe 23ms
     ✓ plan-check accepts the template matrix header in any letter case 22ms
     ✓ plan-check refuses a Task cell naming an undefined task 23ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 34ms
     ✓ plan-check refuses a group with 6 tasks 22ms
     ✓ plan-check refuses a group with 26 planned tests 21ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 23ms
     ✓ plan-check report lists groups, not a verdict 24ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 23ms
     ✓ plan-check follows bkit.workflows.tasks 39ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 37ms
     ✓ a missing plan file is a usage error 10ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 50ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 28ms
       ✓ refuses a missing or unfilled Ledger rows line 46ms
       ✓ passes when the plan parses and every key has a decision or deferral row 45ms
       ✓ leaves the Ledger rows line unchecked without the flag 24ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 10ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 9ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 11ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 11ms
     ✓ starts at the call when the name sits on its own line under an open paren 10ms
     ✓ is stack-agnostic: pytest 11ms
     ✓ is stack-agnostic: go 10ms
     ✓ is stack-agnostic: rspec 10ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 11ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 10ms
     ✓ falls back to a suite line when nothing else carries the name 10ms
     ✓ is null when the name is not in the file, or there is no file 11ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 11ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 11ms
       ✓ tells two templates apart by their literal text 11ms
       ✓ finds one block for every row of the table 10ms
       ✓ reads an object-row `$name` placeholder 10ms
       ✓ matches no name with a template that holds no literal text 11ms
       ✓ prefers a test that carries the name literally over a template that matches it 10ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 11ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 10ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 10ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 13ms
       ✓ counts neighbouring placeholders as one hole 10ms
       ✓ matches a template's literal pieces only in order 11ms
       ✓ is null when neither a line nor a template matches the name 11ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 46ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 39ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 41ms
         ✓ starts a backtick table at its opening line, and locks its rows 40ms
         ✓ is null when a shallower line comes before the line that opens the table 10ms
         ✓ finds no each-title in console.log 12ms
         ✓ finds no each-title in util.format 11ms
         ✓ finds no each-title in a trailing comment 10ms
         ✓ finds no each-title in a SQL `$1` string 10ms
         ✓ finds no each-title in it("costs $5") 10ms
         ✓ matches a broad each-title only when its table holds the hole's text 10ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 34ms
         ✓ is null for a table held in a variable 11ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 11ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 11ms
         ✓ takes `%#` and `%$` as digits, without the table check 10ms
         ✓ reads Jest's `%p` placeholder 10ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 105ms
   ❯ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 271ms
     ✓ a planned test that passes is a vacuous gap, exit 1 192ms
     ✓ a planned test absent from a loaded report is a missing gap 189ms
     ✓ a file that fails to load is a red of kind red-not-loaded 234ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 239ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 65ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 320ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 212ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 192ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 50ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 364ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 273ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 248ms
       ✓ a later unproven result never replaces a proven red of the same lines 31ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 325ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 294ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 255ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 248ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 298ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 248ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 287ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 208ms
       ✓ a resumed tests red skips a taken-over entry 243ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 284ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 379ms
     ✓ green: a passed-accepted test is already landed, not a gap 275ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 246ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 314ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 325ms
       ✓ green leaves a changed test the plan no longer names out of changed 356ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 381ms
       ✓ green lists a changed test when test-first is not enforced 109ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 289ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 228ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 46ms
     ✓ green refuses a plan with no task markers 41ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 257ms
     ✓ green: --group audits only that group's tasks 216ms
     ✓ green: --group naming a group with no tasks is refused 40ms
     ✓ green: a code fence never closed is the reason, not missing task markers 45ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 311ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 299ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 260ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 313ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 272ms
     ✓ green: lists each gap kind, with the runner output 231ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 364ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 111ms
       ✓ green clears an exception-only task from a human commit 82ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 280ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 245ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 211ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 201ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 43ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 46ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 42ms
     × does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 42ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 353ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 685ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 512ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 315ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests red / green > does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:5755:26
    5753|     );
    5754|     const openRes = await red([], "logs/build-tests-red-same-second-op…
    5755|     expect(openRes.code).toBe(0);
       |                          ^
    5756|
    5757|     const committedGroup2 = {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 263 passed (264)
   Start at  12:07:49
   Duration  30.28s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ed2Cyb/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
