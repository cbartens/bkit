Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1054-plan-review-use-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "re-asks for missing and empty reviewer reports without writing status" | red | failure: expected [ 5, 6 ] to include 7 |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "re-asks for a pending reviewer body beneath a final header" | red | failure: expected [ 5, 6 ] to include 1 |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses header-only and truncated reports for every scoped reviewer" | red | failure: bkit-plan-review-1: expected [ 5, 6 ] to include +0 |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "requires nonempty unfenced reviewer sections" | red | failure: expected [ 5, 6 ] to include +0 |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "repairs one review in place and completes the original attempt once" | red | failure: expected [ 5, 6 ] to include 1 |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bounds interrupted reviewer recovery before completion" | red | failure: plan: expected 'Sandbox recovery: If the host reports…' to match /(?:current\|this).{0,80}(?:dispatch\|i…/i |
| 2 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "preserves interrupted reviewer recovery across host and tracker renders" | red | failure: bkit-build/github/claude: expected 'Sandbox recovery: If the host reports…' to match /(?:current\|this).{0,80}(?:dispatch\|i…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/steps.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/steps.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (211 tests | 5 failed) 123583ms
   ❯ interrupted reviewer reports (5)
     × re-asks for missing and empty reviewer reports without writing status 120ms
     × re-asks for a pending reviewer body beneath a final header 126ms
     × refuses header-only and truncated reports for every scoped reviewer 313ms
     × requires nonempty unfenced reviewer sections 136ms
     × repairs one review in place and completes the original attempt once 200ms
   ✓ test-round completion evidence (3)
     ✓ finishes validated CI evidence rounds without local clamp records 648ms
     ✓ finishes a CI round only with its own failed job count 413ms
     ✓ preserves local clamp enforcement when completing test rounds 93ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 122ms
     ✓ done prints progressLine 165ms
     ✓ progress output metadata 1ms
     ✓ gate progress number validation 115ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 343ms
     ✓ done --group writes group on the row 448ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 582ms
     ✓ --commit=none writes the row and leaves it uncommitted 184ms
     ✓ build-group-start records parentSha and group 175ms
     ✓ carries extra fields, parsed as JSON when they are JSON 276ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 131ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 112ms
     ✓ refuses an empty artifact 103ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 108ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 116ms
     ✓ rejects ["--verdict=MAYBE"] 548ms
     ✓ rejects ["--strategy=YOLO"] 164ms
     ✓ rejects ["--failures=-1"] 123ms
     ✓ rejects ["--field=verdict=PASS"] 101ms
     ✓ rejects ["--status=SKIPPED"] 110ms
     ✓ needs a message unless --commit=none 116ms
     ✓ reports a failed commit with exit 8 without writing the row 703ms
     ✓ a failed commit leaves no row staged in the index 694ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1206ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 892ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 968ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 711ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 866ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 627ms
     ✓ reads a header with a leftover Fingerprint line 656ms
     ✓ a missing artifact exits 4 634ms
     ✓ empty artifact exits 0 192ms
     ✓ pending artifact exits 1 189ms
     ✓ no marker artifact exits 2 224ms
     ✓ disallowed artifact exits 3 168ms
     ✓ bad failures artifact exits 4 194ms
     ✓ a required field that is absent is invalid (re-prompt) 203ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 179ms
     ✓ only reads above the marker 166ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 706ms
     ✓ fails when no row was written for the step 308ms
     ✓ --ref reads the status file as committed on that ref, not from disk 396ms
     ✓ --ref exits 3 when the ref does not carry the status file 650ms
     ✓ fails on a placeholder left in the artifact 400ms
     ✓ fails when the row's verdict differs from the artifact's 405ms
     ✓ fails when the row does not list the artifact, or carries another attempt 467ms
     ✓ fails on a missing artifact 353ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 481ms
     ✓ refuses a negative or non-integer attempt (2) 152ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 179ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 261ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 197ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 399ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 650ms
     ✓ fails a diagnose row missing its strategy, passes with it 421ms
     ✓ fails a run-tests row missing its scope, and an empty scope 515ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 182ms
     ✓ names every missing field at once 161ms
     ✓ asks nothing of a step that writes none of them 170ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 39ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 3ms
   ✓ placeholderLines (1)
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 4ms
   ✓ bkit steps finish (21)
     ✓ preserves challenge findings in the event when a later round overwrites the report 189ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 167ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 772ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 461ms
     ✓ --derived-artifact (4)
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 466ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 209ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 193ms
       ✓ a missing --derived-artifact is skipped and not recorded 209ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 174ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 188ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 210ms
     ✓ a true | false header field is true when any agent sets it true 246ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 245ms
     ✓ records the header's Strategy on the row 205ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 214ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 421ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 132ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 351ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 851ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 873ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 520ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 474ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 612ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 460ms
     ✓ --post needs --number; without --post there is no tracker key 163ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 91ms
     ✓ --strip-header drops the prior version's own header 88ms
     ✓ refuses --result-file as an unknown flag 129ms
     ✓ exits 4 when the prior version is missing or empty 237ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 154ms
     ✓ checks the FID's shape for the wired tracker 151ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 252ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 97ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 448ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 288ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 179ms
       ✓ gate --issue without --fid is a usage error 85ms
       ✓ gate --issue="" under none keeps today's check 71ms
     ✓ --attempt-of checks the row carries the derived counter 175ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 485ms
     ✓ writeStepRow refuses when a recorded path changed 543ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 352ms
     ✓ writeStepRow appends its commit sha to the record 578ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 962ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 294ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 478ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 549ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 735ms
     ✓ finds the run's plan beside its status file 1ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 659ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1739ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 744ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 439ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 201ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 522ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 261ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 230ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 409ms
     ✓ the tests step's finish passes its own group's and taken-over tests 679ms
     ✓ lets a code step through when its log's BLOCKED line names the changed planned test, and records the change on its row 390ms
     ✓ lets a code step through when its BLOCKED line names the changed test by the last segment of its name 415ms
     ✓ lets a gaps-remediate step through when its log's Gap BLOCKED line names the changed planned test 351ms
     ✓ records only the changed test when a BLOCKED line also names an unchanged one 640ms
     ✓ refuses only the changed planned tests no BLOCKED line of the log names 401ms
     ✓ the refusal names the BLOCKED line the engine reads 258ms
     ✓ the exit 11 help names the BLOCKED line that lets a change through 0ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 705ms
     ✓ refuses a later code step that changes a BLOCKED change again 562ms
     ✓ records the newer lines when a later code step re-changes a recorded test under a new BLOCKED line 1023ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1129ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 382ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 1291ms
     ✓ the refusal of a re-change says the logged reason is already recorded 765ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 521ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 422ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 508ms
     ✓ the same contradicted finish run again adds no second task or row 562ms
     ✓ exit 11 names no contradiction and adds no task while the owning task is open 613ms
     ✓ a mixed refusal names both tests and words the problem for each kind 587ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 1643ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 2582ms
     ✓ records the baseline blob on a BLOCKED-named change that only adds lines 864ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1356ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 483ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 959ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 691ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 479ms
     ✓ refuses a --field changedTests on a step finish 265ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 499ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 3ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 177ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 330ms
     ✓ does not count an artifact the run found committed when it started 460ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 220ms
     ✓ commits a package.json change outside bkit.workflows 394ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 995ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 2ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 6ms
   ✓ bkit steps finish (12)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 159ms
     ✓ reads None under ## CRITICAL as zero items 189ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 251ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 195ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 197ms
     ✓ refuses a challenge PASS with a HIGH task block 215ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 70ms
     ✓ hands back a challenge task block it cannot read 138ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 61ms
     ✓ checks each agent's count in a two-agent finish 51ms
     ✓ does not count a fenced line under ## CRITICAL as an item 119ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 61ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 8ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2557ms
     ✓ the gaps-remediate and holistic steps build the output too 1247ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 1301ms
     ✓ an empty bkit:generate script counts as undeclared 1131ms
     ✓ a step that is not a code step never runs bkit:generate 844ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1095ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1386ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1623ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 891ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1132ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1671ms
     ✓ --commit=none does not run bkit:generate 198ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 3678ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 4068ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 2157ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 2166ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 4632ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4525ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 2352ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2206ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1310ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 2310ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 2188ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1607ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1794ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2351ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > interrupted reviewer reports > re-asks for missing and empty reviewer reports without writing status
AssertionError: expected [ 5, 6 ] to include 7
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:222:22
    220|       prepare(cwd);
    221|       const result = await run(cwd, reviewerFinish(regressionReview));
    222|       expect([5, 6]).toContain(result.code);
       |                      ^
    223|       expect(result.json.reask).toEqual({
    224|         agent: regressionReview.agent,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > interrupted reviewer reports > re-asks for a pending reviewer body beneath a final header
AssertionError: expected [ 5, 6 ] to include 1
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:255:20
    253|     write(cwd, "logs/review.md", partial);
    254|     const result = await run(cwd, reviewerFinish(regressionReview));
    255|     expect([5, 6]).toContain(result.code);
       |                    ^
    256|     expect(result.json.reask).toEqual({
    257|       agent: regressionReview.agent,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > interrupted reviewer reports > refuses header-only and truncated reports for every scoped reviewer
AssertionError: bkit-plan-review-1: expected [ 5, 6 ] to include +0
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:276:38
    274|         write(cwd, "logs/review.md", partial);
    275|         const interrupted = await run(cwd, reviewerFinish(review));
    276|         expect([5, 6], review.agent).toContain(interrupted.code);
       |                                      ^
    277|         expect(interrupted.json.reask, review.agent).toEqual({
    278|           agent: review.agent,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > interrupted reviewer reports > requires nonempty unfenced reviewer sections
AssertionError: expected [ 5, 6 ] to include +0
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:299:22
    297|       write(cwd, "logs/review.md", reviewerHeader(regressionReview) + …
    298|       const result = await run(cwd, reviewerFinish(regressionReview));
    299|       expect([5, 6]).toContain(result.code);
       |                      ^
    300|       expect(result.json.reask).toEqual({
    301|         agent: regressionReview.agent,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > interrupted reviewer reports > repairs one review in place and completes the original attempt once
AssertionError: expected [ 5, 6 ] to include 1
 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:331:20
    329|     ];
    330|     const refused = await run(cwd, args);
    331|     expect([5, 6]).toContain(refused.code);
       |                    ^
    332|     expect(refused.json.reask).toEqual({
    333|       agent: regressionReview.agent,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 206 passed (211)
   Start at  16:03:32
   Duration  124.65s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RgizU2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (341 tests | 1 failed) 570ms
   ❯ interrupted reviewers (1)
     × bounds interrupted reviewer recovery before completion 16ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 3ms
     ✓ design calls only verbs and flags the CLI has 3ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 12ms
     ✓ debug calls only verbs and flags the CLI has 3ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 1ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 14ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 4ms
     ✓ no prompt or workflow names --result-file 7ms
     ✓ no workflow names decision-items.json or decisions compose 3ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 4ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 4ms
     ✓ no prompt or workflow writes a file with a shell heredoc 6ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 2ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 4ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 4ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (6)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 2ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 2ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 3ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 2ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 3ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 2ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 1ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (47)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 1ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ build challenge runs the size gate first 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 1ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 1ms
     ✓ build's comment numbers match the step table 15ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 5ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 1ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 3ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 3ms
     ✓ plan: the step table matches the step headings and their --step= calls 2ms
     ✓ build: the step table matches the step headings and their --step= calls 4ms
     ✓ debug: the step table matches the step headings and their --step= calls 2ms
     ✓ ship: the step table matches the step headings and their --step= calls 2ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 3ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 8ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 2ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 2ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 1ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 1ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 10ms
     ✓ plan and build hold the caps `repo info` prints 3ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 4ms
   ✓ design and plan close (7)
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 1ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 2ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 2ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 16ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 13ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 10ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 1ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 13ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 2ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 4ms
     ✓ plan's Locks header no longer waits on the lock file's age 4ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 1ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 4ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 3ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 3ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 9ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 4ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 2ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 2ms
     ✓ build: no wired-tracker block STOPs on a missing issue 2ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 6ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 10ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 1ms
     ✓ design: final messages start with the no-issue warning clause 2ms
     ✓ plan: final messages start with the no-issue warning clause 2ms
     ✓ build: final messages start with the no-issue warning clause 2ms
     ✓ debug: final messages start with the no-issue warning clause 2ms
     ✓ ship: final messages start with the no-issue warning clause 2ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 3ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 2ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 1ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 2ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 2ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 2ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 2ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 2ms
     ✓ design Step 11 requires an issue 1ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 2ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 1ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 6ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 4ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 1ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 1ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 1ms
     ✓ runs only the close gate on the held path 1ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 2ms
     ✓ the Decision Pause continue route is taken only through decisions skip 1ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 1ms
     ✓ the continue decision tick runs before the build-decision row is recorded 1ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 2ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 2ms
   ✓ planned tests a code step changed (9)
     ✓ an exit 11 re-ask offers the BLOCKED test line the engine reads 2ms
     ✓ Step 15 asks once about planned tests a code step changed, before the unproven ones 1ms
     ✓ a changed-test item offers Accept or Stop, recommended Accept 1ms
     ✓ the execute prompt's BLOCKED test line is one the engine reads 1ms
     ✓ the remediate prompt's BLOCKED test line is one the engine reads 1ms
     ✓ a changed-test item shows the test's line diff since its baseline 2ms
     ✓ the code prompts say a BLOCKED line lets through only a change that adds lines 2ms
     ✓ the verify prompt notes a planned test a code step changed and raises no gap 1ms
     ✓ the verify prompt reads a changed test's added lines for a skip, an early return or a reassignment 1ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 2ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > interrupted reviewers > bounds interrupted reviewer recovery before completion
AssertionError: plan: expected 'Sandbox recovery: If the host reports…' to match /(?:current|this).{0,80}(?:dispatch|i…/i

- Expected:
/(?:current|this).{0,80}(?:dispatch|invocation)/i

+ Received:
"Sandbox recovery: If the host reports a sandbox or permission denial: - Retry the same operation once through the host's approval mechanism only when permitted. - If approval is pending → pause the operation. - If approval is denied or unavailable → Failure Path . - Verify the retry's exit status and required outputs. - If the retry succeeds: - Continue from the interrupted sub-step. - Do not enter Failure Path for the recovered denial. Read-only helper recovery: If an agent-authored, read-only helper has a logic error: - Confirm the failed and corrected operations only read existing inputs and print to stdout. - If either operation writes, has other side effects or uncertain effects → its explicit failure route or Failure Path . - Correct the helper and retry once with the same inputs and intended read. - Keep the retry limit across helper rewrites and tool switches. - Verify the retry's exit status and required output for correctness and completeness. - If the retry fails or its output is unverified → Failure Path . - Resume the interrupted sub-step after verification, without Failure Path . Recoverable execution errors: Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:37:30
     35|         .replace(/[*`\n]/g, " ")
     36|         .replace(/\s+/g, " ");
     37|       expect(recovery, name).toMatch(/(?:current|this).{0,80}(?:dispat…
       |                              ^
     38|       expect(recovery, name).toMatch(/(?:host|agent|subagent).{0,100}(…
     39|       expect(recovery, name).toMatch(/(?:one|once|1).{0,100}(?:continu…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 340 passed (341)
   Start at  16:05:43
   Duration  2.10s (transform 36%, tests 33%, import 23%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-q5t9ZD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/catalog-parity.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/catalog-parity.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1054-plan-review-use

 ❯ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (12 tests | 1 failed) 406ms
   ✓ catalog parity — workflows (2)
     ✓ has at least one workflow file (sanity) 3ms
     ✓ every .bkit/workflows/*.md file has a `### `/<name>`` section in workflows.md 2ms
   ✓ catalog parity — prompts (2)
     ✓ has at least one prompt file (sanity) 1ms
     ✓ every .bkit/prompts/*.md agent is referenced in the prompts.md catalog 0ms
   ❯ rendered workflow comment contracts (8)
     × preserves interrupted reviewer recovery across host and tracker renders 12ms
     ✓ reuses the complete immutable rendered workflow matrix 1ms
     ✓ renders explicit invocation association at fileless and lifecycle posting sites 69ms
     ✓ renders engine progress authority with verbatim create only agent fallback 29ms
     ✓ renders nonfatal comment fallback friction and attempted delivery gates 39ms
     ✓ every rendered issues comment call carries a workflow-run proof its workflow holds 33ms
     ✓ the audit prompt's issues comment call carries its outbox body file 2ms
     ✓ no rendered Comments clause tells an agent to omit its run proof 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/catalog-parity.test.ts > rendered workflow comment contracts > preserves interrupted reviewer recovery across host and tracker renders
AssertionError: bkit-build/github/claude: expected 'Sandbox recovery: If the host reports…' to match /(?:current|this).{0,80}(?:dispatch|i…/i

- Expected:
/(?:current|this).{0,80}(?:dispatch|invocation)/i

+ Received:
"Sandbox recovery: If the host reports a sandbox or permission denial: - Retry the same operation once through the host's approval mechanism only when permitted. - If approval is pending → pause the operation. - If approval is denied or unavailable → Failure Path . - Verify the retry's exit status and required outputs. - If the retry succeeds: - Continue from the interrupted sub-step. - Do not enter Failure Path for the recovered denial. Read-only helper recovery: If an agent-authored, read-only helper has a logic error: - Confirm the failed and corrected operations only read existing inputs and print to stdout. - If either operation writes, has other side effects or uncertain effects → its explicit failure route or Failure Path . - Correct the helper and retry once with the same inputs and intended read. - Keep the retry limit across helper rewrites and tool switches. - Verify the retry's exit status and required output for correctness and completeness. - If the retry fails or its output is unverified → Failure Path . - Resume the interrupted sub-step after verification, without Failure Path . Recoverable execution errors: Apply the command's explicit recovery route first. If validation guarantees that no changes were made, correct the input from verified evidence and retry at most twice. Keep this correction budget across helper rewrites, tool switches and resume. Verify the required outputs and continue from the interrupted sub-step after success. Resume: After Step 2, \"{BKIT}\" status resume --workflow=build --file=\"{STATUS}\" names where the active IN_PROGRESS run picks up — after its last DONE step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step number . - Hold challengeRound as CHALLENGE_ROUND and challengeDone as CHALLENGE_DONE . - If group non-null → hold it as GROUP . - Route — first match wins: - If Step 2's workflows start --session-dir=\"{SESSION_DIR}\" printed openDecision != null → the Open decision steps below. - If step = build-plan-gaps-remediate-holistic → Step 10 sub-step 9. - If after = build-challenge → Step 11 sub-step 1's counters max --point=build.challenge block (hold value as CHALLENGE_MAX ), then sub-step 2, then sub-step 5. - Else → Step number . - Open decision: openDecision is a decision file whose pause reads OPEN , or a DECIDED / ASSUMED one that no build-decision row names (the run stopped after Decision Pause step 6 wrote the answers). An uncounted pause other than CHALLENGE , CHANGED_TESTS or UNPROVEN is skipped as unwritten: Step number follows. Resume from it: 1. Hold its decision as DECISION , question as PAUSE_QUESTION , pauseStep as PAUSE_STEP , group as GROUP , verifyAttempt as VERIFY_ATTEMPT , testAttempt as TEST_ATTEMPT and sourceChanged as SOURCE_CHANGED (null stays unset). 2. Set PAUSE_POINT = build.{from} . 3. If from = challenge → restore the round's tasks: - Run Step 11 sub-step 1's counters max --point=build.challenge block (hold value as CHALLENGE_MAX ). - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks. - Hold fixTasks as CHALLENGE_TASKS . - NEVER go on to Step 11 sub-step 6: the pause routes. 4. Route on status resume 's gateRerun , true when the open pause only asks to re-run a red gate: - If questions = 0 → the file breaks the item rule, or counted = false: - Rewrite the file's questions in Decision Pause step 2's form. - If counted = false → run step 2's decisions counts block, {COUNT_FLAGS} empty. - Step 2's decisions check block, then Decision Pause step 3. Exit 6 → fix per problem , re-run once; a second exit 6 → Failure Path . - If gateRerun = true → the Gate rerun steps below. - Else → Decision Pause step 3. - Gate rerun: Skip Decision Pause step 3 and re-run the gate, with no counters grant : 1. Set DECISION_ROUTE = rerunFrom . 2. Run § Pending takeovers. 3. Run Decision Pause step 6's steps finish --step=build-decision block. 4. Run \"{BKIT}\" decisions apply --by=rerun --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\" . An interruption before it leaves the pause OPEN , so the next resume re-runs the gate. 5. Route: - If rerunFrom = verify → VERIFY_VERDICT = PASS, the held {VERIFY_ATTEMPT} unchanged → Step 8 sub-step 8. - If rerunFrom = holistic → HOLISTIC_VERDICT = PASS → Step 10 sub-step 5. - Else → Step 12, the tests gate."

 ❯ .bkit/core/engine/audits/workflows/catalog-parity.test.ts:154:31
    152|         .replace(/[*`\n]/g, " ")
    153|         .replace(/\s+/g, " ");
    154|       expect(recovery, label).toMatch(/(?:current|this).{0,80}(?:dispa…
       |                               ^
    155|       expect(recovery, label).toMatch(/(?:one|once|1).{0,100}(?:contin…
    156|       expect(recovery, label).toMatch(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  16:05:50
   Duration  1.38s (tests 51%, transform 24%, import 15%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aBDtYp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
