Enforced: true
Red: 24
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks" | red | failure: settledPause is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source" | red | failure: sourceChangedSinceVerify is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers" | red | failure: sourceChangedSinceVerify is not a function |
| 1 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false" | red | failure: expected +0 to be 1 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed" | red | failure: expected +0 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions skip refuses continue when a decision header says no source change while git diff shows modified source" | red | failure: expected +0 to be 1 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once" | red | failure: verify settled: expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone" | red | failure: verify: expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route overrides a header claiming no source change when git diff shows a source change since verify" | red | failure: verify: expected undefined to match object { route: 'continue' } |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses" | red | failure: gate-only verify: expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red" | red | failure: holistic before it: expected undefined to match object { route: 'holistic', …(3) } |
| 2 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true" | red | failure: expected undefined to be 'build-summary' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red" | red | failure: expected { …(15) } to match object { gateRerun: true, …(4) } (10 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked" | red | failure: continue: expected { step: 'build-challenge', …(14) } to match object { step: 'build-plan-tasks', …(2) } (12 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route restarts full applicable verification without grants or ticks when its commit is missing" | red | failure: settled verify pause, commit unresolvable: expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" | red | failure: expected { step: 'build-plan-verify', …(14) } to match object { step: 'build-plan-verify', …(2) } (13 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer" | red | failure: expected { step: 'build-plan-verify', …(14) } to match object { step: 'build-plan-verify', …(2) } (13 matching properties omitted from actual) |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items" | red | failure: no Source changed header: expected [ …(2) ] to include 'build-plan-verify-holistic FAIL' |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse" | red | failure: fix 1: expected 2 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max" | red | failure: expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed" | red | failure: expected '## 🤖 Decision Pause\n\n1. Derive the…' to contain 'decisions route --file="docs/plans/{Y…' |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table" | red | failure: expected 73 to be less than 72 |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options" | red | failure: expected '## 🤖 Loop Question\n\n1. Read the lo…' to contain 'decisions counts --loop={LOOP_POINT} …' |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build resumes missing verification commits through full verification and fresh verdicts" | red | failure: expected '- **Resume:** After Step 2, `"{BKIT}"…' to contain 'verificationRecovery' |

## Gaps

None.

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

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (62 tests | 3 failed) 133ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 3ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 0ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 0ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 1ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 1ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 1ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 1ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 1ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 1ms
     ✓ a pause whose loop answer is Try again reads DECIDED 1ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 1ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 0ms
     ✓ is false for a gate that is not red 0ms
     ✓ is false for a pause that is not open 0ms
     ✓ is false for a From that re-runs nothing 0ms
     ✓ is false for an undecided item beside the loop question 0ms
     ✓ is false for a pause with no loop question 0ms
     ✓ is false for no open pause 0ms
   ✓ skipProblem (11)
     ✓ reads Source changed and the loop answer from the engine file 1ms
     ✓ an old file keeps its Source changed header after a ship row names it 1ms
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
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 0ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 0ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 1ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 0ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 1ms
     ✓ the row appended last wins even when its at is earlier 1ms
     ✓ a Decision line in a file with no Status header is not read as an answer 1ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 1ms
     ✓ a no-question file reads OPEN whatever Status line it carries 1ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 1ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 1ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 1ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 2ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 1ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 1ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 1ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 1ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 1ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 1ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 1ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 1ms
     ✓ a decision file with no readable question reads OPEN with questions 0 1ms
   ❯ pause settlement and live source change (3)
     × settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 5ms
     × sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 46ms
     × sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 44ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > pause settlement and live source change > settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks
TypeError: settledPause is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:737:14
    735|     ];
    736|     for (const [name, { read, rel }, expected] of cases) {
    737|       expect(settledPause(read, rel), name).toBe(expected);
       |              ^
    738|       expect(isPauseSettled(read, rel), name).toBe(expected);
    739|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > pause settlement and live source change > sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source
TypeError: sourceChangedSinceVerify is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:792:12
    790|     const r = repo();
    791|     r.write([startRow(true), r.verify({})]);
    792|     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
       |            ^
    793|     // Plan logs and ignored files are never source.
    794|     fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > pause settlement and live source change > sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers
TypeError: sourceChangedSinceVerify is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:824:12
    822|     const r = repo();
    823|     r.write([startRow(true)]);
    824|     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
       |            ^
    825|     expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull(…
    826|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 59 passed (62)
   Start at  08:56:44
   Duration  397ms (tests 67%, transform 17%, setup 9%, import 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RhSUPp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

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

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts (289 tests | 1 failed) 95135ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 54ms
     ✓ requires content in an unfinished list section before recording the review 49ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 48ms
     ✓ refuses an unfilled output-template section 43ms
     ✓ requires visible content in Surface-Area Map containing - None 41ms
     ✓ requires visible content in Surface-Area Map containing 1. None.
2. None 43ms
     ✓ requires visible content in OUT OF SCOPE containing <!-- Draft note about documentation
 45ms
     ✓ requires visible content in OUT OF SCOPE containing None
<!-- Draft note about documentation
 42ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 50ms
     ✓ accepts section suffixes and ignores commented completion sections 96ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 93ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 54ms
     ✓ repairs two unfinished siblings individually before recording the review 50ms
     ✓ re-asks for missing and empty reviewer reports without writing status 125ms
     ✓ re-asks for a pending reviewer body beneath a final header 42ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 1297ms
     ✓ requires nonempty unfenced reviewer sections 447ms
     ✓ repairs one review in place and completes the original attempt once 155ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 184ms
     ✓ requires the recorded local test artifact when capture is derived 634ms
     ✓ requires local evidence for the Build producer named by its clamp log 681ms
     ✓ finishes an empty changed test scope with no named artifact 129ms
     ✓ finishes validated CI evidence rounds without local clamp records 257ms
     ✓ finishes a CI round only with its own failed job count 366ms
     ✓ preserves local clamp enforcement when completing test rounds 98ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 97ms
     ✓ done prints progressLine 106ms
     ✓ progress output metadata 0ms
     ✓ gate progress number validation 93ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 267ms
     ✓ done --group writes group on the row 217ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 358ms
     ✓ --commit=none writes the row and leaves it uncommitted 106ms
     ✓ build-group-start records parentSha and group 95ms
     ✓ carries extra fields, parsed as JSON when they are JSON 223ms
     ✓ refuses artifact ["--artifact=logs/missing.md"] before writing anything 90ms
     ✓ refuses artifact ["--artifact=../outside.md"] before writing anything 82ms
     ✓ refuses an empty artifact 76ms
     ✓ rejects ["--verdict=PASS","--failures=1"] 70ms
     ✓ rejects ["--verdict=FAIL","--failures=0"] 70ms
     ✓ rejects ["--verdict=MAYBE"] 79ms
     ✓ rejects ["--strategy=YOLO"] 78ms
     ✓ rejects ["--failures=-1"] 81ms
     ✓ rejects ["--field=verdict=PASS"] 78ms
     ✓ rejects ["--status=SKIPPED"] 83ms
     ✓ needs a message unless --commit=none 108ms
     ✓ reports a failed commit with exit 8 without writing the row 648ms
     ✓ a failed commit leaves no row staged in the index 392ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 791ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 706ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1450ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 1047ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 946ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 86ms
     ✓ reads a header with a leftover Fingerprint line 79ms
     ✓ a missing artifact exits 4 88ms
     ✓ empty artifact exits 0 89ms
     ✓ pending artifact exits 1 91ms
     ✓ no marker artifact exits 2 90ms
     ✓ disallowed artifact exits 3 76ms
     ✓ bad failures artifact exits 4 84ms
     ✓ a required field that is absent is invalid (re-prompt) 82ms
     ✓ takes the allowed values from the subagent's own prompt, or from --allowed 90ms
     ✓ only reads above the marker 80ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 258ms
     ✓ fails when no row was written for the step 90ms
     ✓ --ref reads the status file as committed on that ref, not from disk 267ms
     ✓ --ref exits 3 when the ref does not carry the status file 265ms
     ✓ fails on a placeholder left in the artifact 217ms
     ✓ fails when the row's verdict differs from the artifact's 199ms
     ✓ fails when the row does not list the artifact, or carries another attempt 210ms
     ✓ fails on a missing artifact 219ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 235ms
     ✓ refuses a negative or non-integer attempt (2) 96ms
     ✓ records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set 116ms
     ✓ records a create-PR row's URL in artifacts, not a prUrl field 122ms
     ✓ the ship timeout row keeps its snake_case timeout_s key 94ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 126ms
     ✓ passes attempt 0, and gate --attempt=0 matches it 118ms
     ✓ fails a diagnose row missing its strategy, passes with it 226ms
     ✓ fails a run-tests row missing its scope, and an empty scope 361ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 108ms
     ✓ names every missing field at once 114ms
     ✓ asks nothing of a step that writes none of them 100ms
     ✓ ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes 14ms
   ✓ ledger writer references (1)
     ✓ every configured writer has a prompt file 0ms
   ✓ placeholderLines (8)
     ✓ locates visible reviewer draft markers beside completed editor comments 86ms
     ✓ flags a bare PENDING or a field left at PENDING, not prose that mentions it 1ms
     ✓ flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it 91ms
     ✓ flags the short label left at PENDING in Root cause: PENDING 91ms
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 89ms
     ✓ flags the short label left at PENDING in `Strategy: PENDING` 97ms
     ✓ flags the short label left at PENDING in Strategy: `PENDING`. 86ms
     ✓ flags the short label left at PENDING in | Scope: PENDING | 115ms
   ❯ bkit steps finish (32)
     ✓ preserves challenge findings in the event when a later round overwrites the report 130ms
     ✓ records each challenge finding's goal in the step row's snapshot 121ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 114ms
     × steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 211ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 377ms
     ✓ re-asks on a PENDING header (exit 5) and writes nothing 100ms
     ✓ --derived-artifact (13)
       ✓ rejects an agent request supplied only derived context before report reads 103ms
       ✓ keeps derived paths out of authored readers while recording and linking them 249ms
       ✓ keeps derived text out of comment bodies and commit descriptions 334ms
       ✓ rejects overlapping artifact roles after attempt expansion 216ms
       ✓ rejects filesystem aliases across authored and derived roles 215ms
       ✓ requires copied evidence without reading it as authored content 136ms
       ✓ refuses missing and empty required copied evidence before a row is written 206ms
       ✓ requires a local file for required copied evidence 102ms
       ✓ checks required copied evidence for later attempts and overlapping roles 94ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 117ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 99ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 96ms
       ✓ a missing --derived-artifact is skipped and not recorded 103ms
     ✓ re-asks (exit 6) when a field the prompt declares is missing 89ms
     ✓ refuses (exit 1) a row that would miss a field its gate requires, writing nothing 101ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 117ms
     ✓ a true | false header field is true when any agent sets it true 105ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 117ms
     ✓ records the header's Strategy on the row 113ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 109ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 279ms
     ✓ rejects --attempt with --attempt-of, and --agent with --verdict 94ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 211ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 370ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 458ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 367ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 396ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 658ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 401ms
     ✓ --post needs --number; without --post there is no tracker key 153ms
   ✓ bkit steps stub (4)
     ✓ copies the prior version under a PENDING header 94ms
     ✓ --strip-header drops the prior version's own header 88ms
     ✓ refuses --result-file as an unknown flag 85ms
     ✓ exits 4 when the prior version is missing or empty 92ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 83ms
     ✓ checks the FID's shape for the wired tracker 104ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 195ms
       ✓ gate --issue="" passes the fid check for dev-ci-failures under github 97ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 464ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 339ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 244ms
       ✓ gate --issue without --fid is a usage error 111ms
       ✓ gate --issue="" under none keeps today's check 129ms
     ✓ --attempt-of checks the row carries the derived counter 272ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 756ms
     ✓ writeStepRow refuses when a recorded path changed 798ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 347ms
     ✓ writeStepRow appends its commit sha to the record 664ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1155ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 307ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 551ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 554ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 678ms
     ✓ finds the run's plan beside its status file 0ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 352ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 752ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 680ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 499ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 288ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 710ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 382ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 464ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 515ms
     ✓ the tests step's finish passes its own group's and taken-over tests 583ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 485ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 389ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 420ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 401ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 360ms
     ✓ the refusal names the recorded baseline to restore 329ms
     ✓ the exit 11 help names restoration and takeover 0ms
     ✓ refuses a later code step that changes a BLOCKED change again 465ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 502ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 685ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 363ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 391ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 492ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 375ms
     ✓ the same contradicted finish run again adds no second task or row 437ms
     ✓ exit 11 adds a takeover while the owning task is open 426ms
     ✓ a mixed refusal names both tests and words the problem for each kind 491ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 489ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 393ms
     ✓ preserves the baseline blob in a legacy additive change record 367ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 709ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 538ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 647ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 628ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 387ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 401ms
     ✓ exit codes list 11 as planned tests touched and 15 as source touched in the tests step 0ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 521ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 699ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 851ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 492ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 916ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ refuses (exit 12) an attempt below the highest saved artifact, writing nothing 146ms
     ✓ passes the highest saved attempt, and ignores another group's artifacts 327ms
     ✓ does not count an artifact the run found committed when it started 384ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 240ms
     ✓ commits a package.json change outside bkit.workflows 406ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 758ms
   ✓ promptHeader (1)
     ✓ reads the Failures count rule of bkit-plan-review-1 1ms
   ✓ headerDeclaration (1)
     ✓ refuses an unknown count declaration 1ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 173ms
     ✓ reads None under ## CRITICAL as zero items 137ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 109ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 125ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 133ms
     ✓ refuses a challenge PASS with a HIGH task block 113ms
     ✓ refuses a challenge CONCERNS with a CRITICAL task block 116ms
     ✓ hands back a challenge task block it cannot read 122ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 119ms
     ✓ refuses a report the old render wrote whose Failures counted an OPTIONAL item 109ms
     ✓ checks each agent's count in a two-agent finish 107ms
     ✓ does not count a fenced line under ## CRITICAL as an item 122ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 142ms
     ✓ counts numbered items under ## CRITICAL 140ms
     ✓ counts plus items under ## CRITICAL 141ms
     ✓ refuses a line under ## CRITICAL that is no item, naming the line, instead of reading zero 113ms
     ✓ counts a verify gap line ending Fixable with a trailing period 118ms
     ✓ counts a verify gap line ending Fixable with a bold label 114ms
     ✓ counts a verify gap line ending Fixable with a code span 130ms
     ✓ refuses a verify gap line whose Fixable value it cannot read, naming the line 131ms
     ✓ reads a gap-count line that names Fixable values without counting it 148ms
     ✓ never counts the gap-count line 7 gaps: 6 `Fixable: true`, 1 `Fixable: false`., however it ends 136ms
     ✓ never counts the gap-count line 4 gaps: 2 `Fixable: true`, 2 `Fixable: false`., however it ends 159ms
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 142ms
     ✓ never counts the gap-count line 6 gaps, all `Fixable: true`., however it ends 125ms
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 118ms
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 117ms
     ✓ counts a first gap line that carries no list marker 125ms
   ✓ required sections in every agent's report (24)
     ✓ names every non-review prompt that declares report sections 13ms
     ✓ re-asks bkit-build-plan-current for a header-only report 103ms
     ✓ re-asks bkit-build-plan-gaps-remediate for a header-only report 109ms
     ✓ re-asks bkit-build-plan-tasks for a header-only report 110ms
     ✓ re-asks bkit-build-plan-tests for a header-only report 107ms
     ✓ re-asks bkit-build-plan-verify for a header-only report 105ms
     ✓ re-asks bkit-debug-failure-diagnose for a header-only report 111ms
     ✓ re-asks bkit-debug-failure-remediate for a header-only report 116ms
     ✓ re-asks bkit-debug-failure-reproduce for a header-only report 118ms
     ✓ re-asks bkit-debug-failure-soak for a header-only report 124ms
     ✓ re-asks bkit-design-organise for a header-only report 112ms
     ✓ re-asks bkit-design-spike for a header-only report 119ms
     ✓ re-asks bkit-ship-conflict-resolve for a header-only report 136ms
     ✓ re-asks bkit-ship-deferred-sweep for a header-only report 133ms
     ✓ names a missing heading apart from one left without content 128ms
     ✓ refuses None in a verify section whose prompt asks for content 122ms
     ✓ re-asks bkit-build-plan-verify for a placeholder left in a section 145ms
     ✓ re-asks bkit-debug-failure-diagnose for a placeholder left in a section 121ms
     ✓ re-asks bkit-ship-deferred-sweep for a placeholder left in a section 129ms
     ✓ re-asks bkit-build-plan-current for a placeholder left in a section 114ms
     ✓ finishes a filled bkit-build-plan-verify report 148ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 148ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 130ms
     ✓ finishes a filled bkit-build-plan-current report 130ms
   ✓ generateFailure (5)
     ✓ an output buffer overflow is a failure that names the buffer limit, though the exit status is 0 0ms
     ✓ a kill by a signal is a failure that names the signal 0ms
     ✓ a non-zero exit is a failure that names the exit code 0ms
     ✓ no exit code, no signal and no error is a failure whose text holds no null 0ms
     ✓ exit 0 with no signal and no error is no failure 0ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1499ms
     ✓ the gaps-remediate and holistic steps build the output too 2273ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 613ms
     ✓ an empty bkit:generate script counts as undeclared 1011ms
     ✓ a step that is not a code step never runs bkit:generate 662ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1672ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1642ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1652ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1465ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1303ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1290ms
     ✓ --commit=none does not run bkit:generate 200ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 781ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1366ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1457ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1134ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1427ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2427ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 997ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1016ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 673ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 867ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 828ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 819ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 762ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1141ms
     ✓ refuses steps done for build-plan-tests in the build workflow 322ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 696ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish > steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:1906:26
    1904|     write(cwd, "logs/status.jsonl", started);
    1905|     const unknown = await finish();
    1906|     expect(unknown.code).toBe(1);
       |                          ^
    1907|     expect(unknown.err).toMatch(/verif/i);
    1908|     expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 288 passed (289)
   Start at  08:56:45
   Duration  95.44s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-O632me/junit.xml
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

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (174 tests | 10 failed) 15040ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 123ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 70ms
     ✓ refuses a file without Gate: FAIL or not OPEN 46ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 46ms
     ✓ refuses a loop file with an undecided item question 84ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 41ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 38ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 39ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 42ms
     ✓ decisions skip exits 1 when the Source changed header is missing 39ms
     ✓ decisions skip exits 1 when an item is not Accept 40ms
     ✓ decisions skip exits 1 when the loop question is not Decide 43ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 43ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 91ms
     ✓ decisions skip exits 2 for a missing file 39ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 96ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 108ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 80ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 83ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 61ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 253ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 1ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 1ms
     ✓ parseDecisionItems reads one option per line and drops each effect 0ms
     ✓ parseDecisionItems reads Recommended: none as a hard blocker 0ms
     ✓ a lettered decision in a per-line file reads as the option its letter labels 0ms
     ✓ a per-line option whose text holds a slash or a middle dot stays one option 0ms
     ✓ a file mixing both layouts parses each item in its own layout 0ms
     ✓ reads the task a Fix now item names on its Fix task line 0ms
     ✓ decisionHeader reads the header block only 1ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 1ms
     ✓ a lettered recommendation still settles its item by name 1ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 1ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 160ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 323ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 191ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 260ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 165ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 106ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 235ms
     ✓ pending --defer keeps the answer and marks it needs-decision 223ms
     ✓ --defer letters the options in the deferral row 209ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 151ms
     ✓ refuses a malformed --month 51ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 52ms
     ✓ refuses Q1 when the engine file holds the loop question 49ms
     ✓ refuses a question line written with an en dash, naming the line 42ms
     ✓ refuses a question whose bold closes before the colon, naming the line 44ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 38ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 43ms
     ✓ accepts a correctly written question numbered Q10 50ms
     ✓ refuses a file with no question when the engine file holds no loop question 42ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 127ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 41ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 39ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 171ms
   ✓ bkit decisions counts (38)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 92ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 97ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 43ms
     ✓ check returns no loop display for a bare counts row 42ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 88ms
     ✓ counts appends a separate row when the last status line has no final newline 100ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 91ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 277ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 423ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 135ms
     ✓ counts does not promise a fix when no failing test fails on the base 101ms
     ✓ counts does not claim progress on a first round 95ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 103ms
     ✓ carries the attempt, max and progress numbers in the row's loop 83ms
     ✓ recommends Decide when the last round changed no source 87ms
     ✓ recommends Try again when the last round made progress 114ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 120ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 136ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 102ms
     ✓ prints the attempt, progress, base and loop question lines in show 105ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 79ms
     ✓ holistic limit pause prints the rounds run, never above max 90ms
     ✓ prints the group gate's failing tests per round for the verify loop 85ms
     ✓ --loop on an unknown trend says the limit is used up 80ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 87ms
     ✓ base check all in adopt mode adds the merge sentence 190ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 91ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 97ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 78ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 78ms
     ✓ base check all says a gate still red after resume comes from this branch 72ms
     ✓ base check some names the split 78ms
     ✓ base check none keeps the trend and names the branch 72ms
     ✓ base check unknown keeps the trend and says why 72ms
     ✓ Try again is offered for every base verdict 632ms
     ✓ base check prints how many failing tests are also red on base 193ms
     ✓ a missing or malformed base check is a usage error that names the problem 111ms
     ✓ --loop needs --file 40ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 108ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 147ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 72ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 79ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 92ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 143ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 138ms
     ✓ refuses an --answer that is not Q{n} and an option letter 95ms
     ✓ refuses --reason as an unknown flag 105ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 195ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 42ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 40ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 37ms
     ✓ prints an old single-file decision's in-file answers 41ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 102ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 89ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 80ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 94ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 79ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 108ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 109ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 111ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 36ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 35ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 75ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 41ms
     ✓ headless apply writes no row when the loop question was built for a different question count 34ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 133ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 36ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 42ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 42ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 37ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 38ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 41ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 42ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 41ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 37ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 33ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 42ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 45ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 104ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 97ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 105ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 111ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 96ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 82ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 94ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 84ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 85ms
     ✓ sets why to headless under GITHUB_ACTION 84ms
     ✓ refuses a point of another workflow or an unknown point 37ms
     ✓ refuses an empty or multi-line field and writes nothing 92ms
     ✓ exits 3 and writes nothing when the status file is missing 66ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 97ms
   ✓ bkit decisions record --from-grill (6)
     ✓ writes one row per assumed grill answer, each needing confirmation 81ms
     ✓ writes nothing and exits 0 for None. 62ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 62ms
     ✓ refuses a malformed assumed line and writes no row at all 64ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 35ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 71ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 89ms
     ✓ writes the loop answer alone on Try again 72ms
     ✓ writes no row for a hard blocker 85ms
     ✓ refuses a missing --point and writes nothing 42ms
     ✓ refuses a point outside build 43ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 40ms
   ❯ bkit decisions source change from git (2)
     × decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 161ms
     × decisions skip refuses continue when a decision header says no source change while git diff shows modified source 106ms
   ❯ bkit decisions route (5)
     × decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 123ms
     × decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 132ms
     × decisions route overrides a header claiming no source change when git diff shows a source change since verify 136ms
     × decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 130ms
     × decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 137ms
   ❯ bkit decisions route with missing verification evidence (1)
     × decisions route restarts full applicable verification without grants or ticks when its commit is missing 133ms
   ❯ bkit decisions counts --loop for the debug fix and soak loops (2)
     × decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 42ms
     × decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 38ms

⎯⎯⎯⎯⎯⎯ Failed Tests 10 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions source change from git > decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3609:26
    3607|       root,
    3608|     );
    3609|     expect(flagged.code).toBe(2);
       |                          ^
    3610|     expect(fs.readFileSync(status, "utf-8")).toBe(before);
    3611|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions source change from git > decisions skip refuses continue when a decision header says no source change while git diff shows modified source
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3677:26
    3675|     fs.writeFileSync(src, "export const a = 2;\n");
    3676|     const changed = await skip();
    3677|     expect(changed.code).toBe(1);
       |                          ^
    3678|     expect(changed.json.route).toBeNull();
    3679|     expect(changed.json.problem).toMatch(/source/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once
AssertionError: verify settled: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3952:30
    3950|       const f = fixture({ pause: c.pause });
    3951|       const r = await f.route();
    3952|       expect(r.code, c.name).toBe(0);
       |                              ^
    3953|       expect(r.json, c.name).toMatchObject({
    3954|         route: c.route,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone
AssertionError: verify: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4021:34
    4019|       });
    4020|       const first = await f.route();
    4021|       expect(first.code, u.from).toBe(0);
       |                                  ^
    4022|       expect(first.json, u.from).toMatchObject({ granted: true });
    4023|       expect(f.allowances(), u.from).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route overrides a header claiming no source change when git diff shows a source change since verify
AssertionError: verify: expected undefined to match object { route: 'continue' }

- Expected:
{
  "route": "continue",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4101:32
    4099|       const f = fixture({ pause: pauseText({ from, loop: "B", items: A…
    4100|       const clean = await f.route();
    4101|       expect(clean.json, from).toMatchObject({ route: "continue" });
       |                                ^
    4102|       // A fresh pause whose header still says false, with the source …
    4103|       const g = fixture({ pause: pauseText({ from, loop: "B", items: A…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses
AssertionError: gate-only verify: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4155:30
    4153|       const f = fixture({ pause: c.pause });
    4154|       const r = await f.route();
    4155|       expect(r.code, c.name).toBe(0);
       |                              ^
    4156|       expect(r.json, c.name).toMatchObject({
    4157|         route: "retry",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red
AssertionError: holistic before it: expected undefined to match object { route: 'holistic', …(3) }

- Expected:
{
  "number": 7,
  "route": "holistic",
  "step": "build-plan-tasks",
  "subStep": 1,
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4202:66
    4200|         rows: takeoverRows(red),
    4201|       });
    4202|       expect((await holistic.route()).json, `holistic ${label}`).toMat…
       |                                                                  ^
    4203|         route: "holistic",
    4204|         ...toStep7,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route with missing verification evidence > decisions route restarts full applicable verification without grants or ticks when its commit is missing
AssertionError: settled verify pause, commit unresolvable: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4319:30
    4317|       const before = [status, plan, file].map((f) => fs.readFileSync(f…
    4318|       const r = await run(["decisions", "route", `--file=${file}`], ro…
    4319|       expect(r.code, c.name).toBe(0);
       |                              ^
    4320|       expect(r.json, c.name).toMatchObject({
    4321|         route: c.route,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions counts --loop for the debug fix and soak loops > decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse
AssertionError: fix 1: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4445:46
    4443|       for (const attempt of ["1", "2"]) {
    4444|         const r = await countsFor(closing, loop, attempt, "2");
    4445|         expect(r.code, `${loop} ${attempt}`).toBe(0);
       |                                              ^
    4446|         expect(r.json, `${loop} ${attempt}`).toMatchObject({ askNow: f…
    4447|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions counts --loop for the debug fix and soak loops > decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4495:27
    4493|     const f = debugStatus(FIX_STEP.soak, [4, 4]);
    4494|     const starting = await countsFor(f, "soak", "1", "2");
    4495|     expect(starting.code).toBe(0);
       |                           ^
    4496|     expect(starting.json).toMatchObject({ askNow: true });
    4497|     expect(said(starting.json)).toContain("**Q1 — Soak:** The fix atte…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 164 passed (174)
   Start at  08:58:23
   Duration  16.36s (tests 94%, transform 4%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HWkVe9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/step-table.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/step-table.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts (54 tests | 1 failed) 2439ms
   ✓ workflow progress (9)
     ✓ workflow progress runProgress flat workflow 4ms
     ✓ runProgress build groups 1ms
     ✓ runProgress groups added 1ms
     ✓ runProgress loop back 0ms
     ✓ runProgress bar width 2ms
     ✓ workflow progress runProgress all workflow numbers 2ms
     ✓ runProgress missing plan fallback 0ms
     ✓ workflow progress runProgress attempt suffix 0ms
     ✓ runProgress final completion only 0ms
   ✓ bkit status resume (44)
     ✓ a build stopped after build-challenge resumes at the challenge merge (Step 11) 25ms
     ✓ a build that stopped after Plan Convert resumes at Plan Convert (Step 4) 20ms
     ✓ a build that stopped after Plan Current resumes at Install Skills (Step 6) 21ms
     ✓ a build that stopped after Plan Verify resumes at Plan Verify (Step 8) 20ms
     ✓ the challenge round comes from status.jsonl, not the plan files 122ms
     ✓ a build-decision row's route places the resume point 72ms
     ✓ a retry decision after build-plan-verify resumes at that loop's fix step 21ms
     ✓ a retry decision after build-group-gate resumes at that loop's fix step 24ms
     ✓ a retry decision after build-plan-gaps-remediate resumes at that loop's fix step 21ms
     ✓ a retry decision after build-run-tests resumes at that loop's fix step 21ms
     ✓ bkit status resume ignores ship rows for the removed failure steps 22ms
     ✓ a retry decision with no loop row before it places no resume point 21ms
     ✓ a holistic verify PASS row with no gate row resumes at Plan Verify Holistic 22ms
     ✓ a holistic verify CONCERNS row with no gate row resumes at Plan Verify Holistic 22ms
     ✓ a holistic verify FAIL row with no gate row resumes at Plan Verify Holistic 26ms
     ✓ a holistic gaps fix resumes at Plan Execute, which runs a takeover group the fix added 45ms
     ✓ a decision after build-plan-verify-holistic with route retry resumes at build-plan-gaps-remediate-holistic 45ms
     ✓ a decision after build-plan-gaps-remediate-holistic with route retry resumes at build-plan-gaps-remediate-holistic 28ms
     ✓ a decision after build-plan-verify-holistic with route holistic resumes at build-plan-verify-holistic 20ms
     ✓ a continue decision after a holistic round resumes at Build Challenge 45ms
     ✓ a run stopped after a build-holistic-gate row resumes at Plan Verify Holistic 64ms
     ✓ retry after a holistic gate pause goes to the holistic fix round 32ms
     ✓ continue after a holistic gate pause goes to Build Challenge 33ms
     ✓ a continue decision after a group verify resumes at Plan Execute 116ms
     ✓ challengeDone is true once a round-2 challenge has merged 183ms
     ✓ old reconcile, remediate or tests rows resume at Run Tests (Step 12) 75ms
     ✓ ignores plan rows for steps the plan workflow no longer has 28ms
     ✓ a plan run stopped after the old complexity steps resumes at Summary, Step 7 22ms
     ✓ ignores rows that are not steps of the table (a red-test row, the decision) 18ms
     ✓ a run stopped right after a build-takeover row resumes where the row before it places 40ms
     ✓ build-plan-tests is step 7 Plan Execute resuming at build-plan-tests 21ms
     ✓ a HANDOVER execute resumes at Plan Execute with the same group; PASS goes on to verify 52ms
     ✓ plan: a completed step resumes at the next one 139ms
     ✓ plan: no rows resumes at Step 1; setup rows alone at Step 3 58ms
     ✓ design: a completed step resumes at the next one 186ms
     ✓ design: no rows resumes at Step 1; setup rows alone at Step 3 57ms
     ✓ build: a completed step resumes at the next one 167ms
     ✓ build: no rows resumes at Step 1; setup rows alone at Step 3 60ms
     ✓ debug: a completed step resumes at the next one 136ms
     ✓ debug: no rows resumes at Step 1; setup rows alone at Step 3 58ms
     ✓ ship: a completed step resumes at the next one 113ms
     ✓ ship: no rows resumes at Step 1; setup rows alone at Step 3 47ms
     ✓ a finished run, or another workflow's run, resumes at Step 1 32ms
     ✓ refuses an unknown workflow, and a malformed log (exit 3) 19ms
   ❯ Decision Pause routing table (1)
     × DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/step-table.test.ts > Decision Pause routing table > DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true
AssertionError: expected undefined to be 'build-summary' // Object.is equality

- Expected:
"build-summary"

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts:670:51
    668|
    669|   it("DECISION_ROUTES and resolveDecisionTarget resolve summary and ro…
    670|     expect(DECISION_ROUTES.build?.routes.summary).toBe("build-summary"…
       |                                                   ^
    671|     expect(DECISION_ROUTES.build?.routes.fix).toBe("build-plan-tasks");
    672|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 53 passed (54)
   Start at  08:58:42
   Duration  3.22s (tests 82%, import 9%, transform 7%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-6JBeQI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (117 tests | 3 failed) 3263ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 10ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 58ms
     ✓ clears saved CI routing immediately for explicit local selection 28ms
     ✓ counts reproduction and fixes only in the active generation 51ms
     ✓ orders covering gates for red tiers and preserves live off 70ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 79ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 2ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (21)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 1ms
     ✓ prints the parentSha of the step's last row in the active run, per group 1ms
     ✓ prints the source of the step's last row in the active run, else null 1ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 2ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 1ms
     ✓ gives STANDARD when no strategy is recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 2ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 1ms
     ✓ fails a --require'd strategy outside the ladder 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 2ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 1ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 1ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 1ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 1ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 2ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 22ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 52ms
     ✓ status resume prints gateRerun false when another question is undecided 21ms
     ✓ status resume prints gateRerun false for a closed pause 22ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 20ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 38ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 37ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 36ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 36ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 40ms
     ✓ status resume prints gateRerun false with no active run 17ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 18ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 36ms
     ✓ a debug run past Step 3 with no readable test round exits 4 20ms
     ✓ another workflow prints null test round fields 20ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 3ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 21ms
     ✓ a resumed run keeps its attempt number 20ms
     ✓ fix rounds used up across runs (debug.fix.maxAttempts) enter SOAK 18ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 38ms
     ✓ [soak] and [repro] in the prompt 20ms
     ✓ a resumed run that soaked continues in SOAK 23ms
     ✓ soak rows of a finished run do not force SOAK on the next run 20ms
     ✓ an escalation recorded only in workflow-meta survives a resume 19ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 38ms
     ✓ finds status.jsonl from --fid and --month 160ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 35ms
     ✓ reads publish.local on LOCAL without a token 17ms
     ✓ coerces publish false to true on a non-LOCAL runtime 16ms
     ✓ accepts --prompt-file with --workflow=build 16ms
     ✓ ignores publish=maybe and falls through to config 18ms
     ✓ refuses publish without a runtime-resolved row 19ms
     ✓ prints publishSource for token, local, remote and coerced 72ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 2ms
     ✓ an expected field is also required: missing exits 4 1ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 1ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 1ms
     ✓ --debug-attempt=run records the active run's number 1ms
     ✓ meta refuses --plan-source 1ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 1ms
     ✓ rejects [] 1ms
     ✓ never starts a log 1ms
   ✓ bkit status row (8)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 1ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 0ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 88ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 79ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 108ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 107ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 34ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 64ms
   ✓ bkit status invocation (9)
     ✓ issues invocation metadata from an explicit run and registered step 171ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 118ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 91ms
     ✓ still accepts a status file named through a linked alias of the checkout 87ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 72ms
     ✓ writes no absolute checkout path into the run's committed invocation event 159ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 203ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 277ms
     ✓ registers the no-plan conversion step 70ms
   ❯ bkit status resume with an unticked takeover task (3)
     × status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 28ms
     × status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 21ms
     × status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 109ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status resume with an unticked takeover task > status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red
AssertionError: expected { …(15) } to match object { gateRerun: true, …(4) }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateRerun": true,
-   "number": 7,
+   "number": 10,
    "rerunFrom": "holistic",
-   "step": "build-plan-tasks",
-   "title": "Plan Execute",
+   "step": "build-plan-verify-holistic",
+   "title": "Plan Verify Holistic",
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2178:24
    2176|     const plain = await resume(feature({ rows: holisticRows, pause: ho…
    2177|     expect(plain.code).toBe(0);
    2178|     expect(plain.json).toMatchObject({
       |                        ^
    2179|       gateRerun: true,
    2180|       rerunFrom: "holistic",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status resume with an unticked takeover task > status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked
AssertionError: continue: expected { step: 'build-challenge', …(14) } to match object { step: 'build-plan-tasks', …(2) }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
-   "number": 7,
-   "step": "build-plan-tasks",
-   "title": "Plan Execute",
+   "number": 11,
+   "step": "build-challenge",
+   "title": "Build Challenge",
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2210:29
    2208|       const r = await resume(feature({ rows: decided(route) }));
    2209|       expect(r.code, route).toBe(0);
    2210|       expect(r.json, route).toMatchObject({
       |                             ^
    2211|         step: "build-plan-tasks",
    2212|         number: 7,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status resume with an unticked takeover task > status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers
AssertionError: expected { step: 'build-plan-verify', …(14) } to match object { step: 'build-plan-verify', …(2) }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
    "number": 8,
    "step": "build-plan-verify",
-   "verificationRecovery": {
-     "group": 1,
-     "scope": "group",
-   },
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2300:23
    2298|     const open = await resume(mixed);
    2299|     expect(open.code).toBe(0);
    2300|     expect(open.json).toMatchObject({
       |                       ^
    2301|       step: "build-plan-verify",
    2302|       number: 8,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 114 passed (117)
   Start at  08:58:47
   Duration  4.00s (tests 87%, import 6%, transform 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FdOMBV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests | 1 failed) 32498ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2434ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2094ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1694ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1532ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1618ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1707ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1344ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 934ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1008ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1016ms
     ✓ the code step's refusal identifies the recorded red to restore 970ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1690ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4826ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6347ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2639ms
   ❯ missing verification evidence recovery over the real CLI (1)
     × real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 642ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts > missing verification evidence recovery over the real CLI > real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer
AssertionError: expected { step: 'build-plan-verify', …(14) } to match object { step: 'build-plan-verify', …(2) }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
    "number": 8,
    "step": "build-plan-verify",
-   "verificationRecovery": {
-     "group": 1,
-     "scope": "group",
-   },
  }

 ❯ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:1163:31
    1161|         const recovery = resume();
    1162|         expect(recovery.status, recovery.stderr).toBe(0);
    1163|         expect(recovery.json).toMatchObject({
       |                               ^
    1164|           step: "build-plan-verify",
    1165|           number: 8,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 15 passed (16)
   Start at  08:58:53
   Duration  33.21s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-67Hd9o/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (116 tests | 1 failed) 113ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ❯ buildSummary (96)
     ✓ writes the header every reader expects, and the next step with the ref 4ms
     ✓ the summary lists tests that changed hands 2ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 1ms
     ✓ writes Docs: not synced on a held summary 1ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 1ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 1ms
     ✓ design clears only the review covered by a passing update 1ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 2ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 1ms
     ✓ resolves challenge findings only through their matching round's verified tasks 8ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 5ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 2ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 12ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 2ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ❯ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       × buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 9ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 1ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 1ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 1ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 0ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 0ms
     ✓ a diagnose FAIL followed by a passing run on a different scope still counts 0ms
     ✓ a diagnose FAIL followed by a passing run with no scope still counts 0ms
     ✓ a debug-failure-soak FAIL followed by a passing same-scope run still counts 0ms
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 0ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 0ms
     ✓ prints plans with covered workstreams 0ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 1ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 1ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 0ms
     ✓ consolidates documentation warnings from the active run without changing its verdict 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ includes a design artifact's warning record in the design summary 0ms
     ✓ reads pretty-printed and one-line warning records from a jsonl fence 0ms
     ✓ a documentation warning with line breaks and a backtick renders as one line per field 1ms
     ✓ excludes raw tracker text in related-issues.md from documentation warnings 0ms
     ✓ excludes the debug tracker sweep context-related-N.md from documentation warnings 0ms
     ✓ ignores a warning record placed after a forged closing marker in a fenced context artifact 1ms
     ✓ ignores warning records inside an UNTRUSTED fence 1ms
     ✓ a plan built from the unfilled bkit-plan.md template yields no documentation warning 1ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 2ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 3ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 2ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
   ✓ buildSummary (17)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 1ms
     ✓ marks a build row that needs confirmation 1ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 2ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a holistic pause > buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items
AssertionError: no Source changed header: expected [ …(2) ] to include 'build-plan-verify-holistic FAIL'
 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:1281:33
    1279|       for (const [name, text] of Object.entries(refused)) {
    1280|         const s = run(text);
    1281|         expect(s.reasons, name).toContain("build-plan-verify-holistic …
       |                                 ^
    1282|         expect(s.reasons, name).toContain("build-plan-gaps-remediate-h…
    1283|         expect(s.markdown, name).not.toContain("resolved by the Decisi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 115 passed (116)
   Start at  08:59:28
   Duration  752ms (import 42%, transform 27%, tests 22%, setup 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-R6K6KD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (371 tests | 4 failed) 750ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 84ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 3ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 27ms
     ✓ close next-label snapshots single-quote each label name 30ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 40ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 3ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 4ms
     ✓ bounds interrupted reviewer recovery before completion 3ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 3ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 2ms
     ✓ build calls only verbs and flags the CLI has 4ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 11ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 3ms
     ✓ no prompt or workflow names --result-file 4ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 3ms
     ✓ no prompt or workflow writes a file with a shell heredoc 6ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 1ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 3ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 19ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 17ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 2ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 2ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (50)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 1ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 14ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 1ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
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
     ✓ live docs name no build step the table does not carry 4ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 4ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 1ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 2ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 4ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 2ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 8ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 18ms
     ✓ replaces each phase fallback with one complete fenced result 9ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 1ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 1ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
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
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 5ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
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
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 1ms
     ✓ the Decision Pause continue route is taken only through decisions skip 1ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 1ms
     ✓ the continue decision tick runs before the build-decision row is recorded 1ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 2ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 11ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 13ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 11ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 32ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 4ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ❯ Decision Pause routing and Debug loop questions live in the engine (4)
     × bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 10ms
     × bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 1ms
     × bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 11ms
     × bkit-build resumes missing verification commits through full verification and fresh verdicts 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed
AssertionError: expected '## 🤖 Decision Pause\n\n1. Derive the…' to contain 'decisions route --file="docs/plans/{Y…'

- Expected
+ Received

- decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+ ## 🤖 Decision Pause
+
+ 1. Derive the decision number:
+    ```bash
+    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+    ```
+    Hold `value` as `DECISION`.
+ 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
+
+    ```bash
+    "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
+    ```
+
+    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
+
+    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
+    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
+    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
+      ```
+      **Q{n} — {title}:** {question}
+      A) {name} — {what happens if the owner picks it}
+      B) {name} — {what happens if the owner picks it}
+      Recommended: A) {name} — {reason}
+      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
+      ```
+      A hard blocker (no agent can settle it) has `Recommended: none — {why}` and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+
+    Items:
+    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
+    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` → write one item per `Identified Gaps Log` line of `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-{GROUP}-*-log.md` when it has one.
+    - For either `VERIFY_GAPS` list:
+      - Title each item `Task {N}` from its `TASK {N}` gap line, so a decision tick finds the task. A gap with no task number gets its description as the title.
+      - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
+      - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
+      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+      - A group-gate failure is never an item: the loop question carries it.
+    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
+      - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+      - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. Write `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item. `Fix now` with no direction keeps the task as written.
+      - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
+      - Title each item with its task number, if any, then its `Location` in brackets.
+      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
+      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
+    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
+    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+
+    `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+
+    ```bash
+    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
+    ```
+
+    ```bash
+    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+    ```
+
+    - `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
+    - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) outputs, including empty or null: `rerunFrom` as `RERUN_FROM` and `show` as `PAUSE_SHOW`.
+
+ 3. Read the runtime:
+    ```bash
+    "{BKIT}" counters max --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
+    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
+    ```
+    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
+    ```bash
+    "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
+    ```
+    Route:
+    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
+    - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
+    - **Else** → **Failure Path**.
+ 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
+    - Show one message word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line; plain text, not through a host question tool.
+    - Offer only the file's options for each question; NEVER add one.
+    - Look up facts in the repo, docs and tools, and never ask the owner for them.
+    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=decision >/dev/null || exit 1
+      ```
+    - Record each reply before anything else:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer >/dev/null || exit 1
+      ```
+    - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+    - Route — first match wins:
+      - **If** the owner says stop, **or** answers `Stop` → step 8.
+      - **If** the loop question is answered `Try again` → step 6. The items then need no decision.
+      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
+        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
+        - Record the wait with the `owner-pause` block above.
+        - **Wait:** End the turn and wait for the answers.
+      - **Else** → step 5.
+ 5. Apply each decision:
+    - **If** the file is a reopened `DECIDED` / `ASSUMED` one → an item `"{BKIT}" decisions answers --file=…` lists as answered was applied in an earlier pass: write nothing already written — no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`; a plan tick already made stays.
+    - **Accept** by the owner → write the acceptance ONLY on that item's explicit approval from the owner. A "yes" to an `Accept` recommendation counts as approval.
+      - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
+        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
+        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
+        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
+      - **Else**:
+        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom). Set `by.step` = `build-decision`, write a `summary` that names `{FID}`, step `{PAUSE_STEP}` and the gap or finding, and set `rationale` = `accepted by owner: {human's reason}`.
+        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
+    - **Accept (assumed)**, written by `decisions apply` → write nothing else: no `docs/decisions.jsonl` row and no `TEST EXCEPTION`. Ship asks the owner to confirm the item later.
+      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
+    - **Fix now**:
+      - Write no test and no fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
+      - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
+      - Before `tests plan-check`, record `{N}`, the task that carries the fix. Drop `--answer` when `decisions answers` already lists the item answered `Fix now`:
+        ```bash
+        "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} --fix-task=Q{n}={N}
+        ```
+      - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
+        - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
+        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
+        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
+        - Keep the task open. Step 7 builds the rewritten block.
+      - **Else** → write a new task block:
+        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
+        - Give it `**DONE WHEN:**` and a `**TEST FIRST:**` written the same way.
+        - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
+        - Shape the task by the owner's direction, when the owner gave one.
+        - Place it:
+          - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
+          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
+          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
+      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
+      - Check the plan:
+        ```bash
+        "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+        ```
+        **If** exit non-zero → **Failure Path** naming each problem in the report.
+ 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
+
+    ```bash
+    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
+    ```
+
+    **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+
+    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
+
+    ```bash
+    "{BKIT}" ledgers commit --root="{WORKTREE_PATH}" --month={YYYYMM} --fid={FID} --mode=commit --path="docs/plans/{YYYYMM}/{FID}-plan.md" --message="docs({FID}): test exception accepted by owner bkit [skip ci]" >/dev/null || exit 1
+    ```
+
+    Set the route — first match wins:
+    - **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
+      - `DECISION_ROUTE` = `fix`.
+      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
+      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
+    - **If** any item was answered `Fix now` → `DECISION_ROUTE` = `fix`.
+    - **If** the loop question was answered `Try again` → `DECISION_ROUTE` = `retry`.
+    - **If** `From: verify` **or** `From: holistic` → ask the engine whether the answers settle the check, so the run can skip its re-run:
+
+      ```bash
+      "{BKIT}" decisions skip --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+      ```
+
+      - **If** exit 0 → `DECISION_ROUTE` = `continue`.
+      - **If** exit 1 → keep the re-run: the next rule sets the route. The printed fact says why the check runs again.
+      - **Else** → **Failure Path**.
+
+    - **If** `From: holistic` → `DECISION_ROUTE` = `holistic`.
+    - **If** `From: verify` → `DECISION_ROUTE` = `verify`.
+    - **If** `From: summary` → `DECISION_ROUTE` = `summary`.
+    - **Else** → `DECISION_ROUTE` = `tests`. This covers `From: tests` and `From: challenge`.
+
+    Clear `PAUSE_LOOP`. **If** `From: verify`, `From: holistic` **or** `From: tests` → the owner chose to go on, so give that loop one more full allowance when its limit is used up. Below the limit, or with `ask` = false, the command grants nothing and exits 1; both exits go on:
+    - **If** `From: verify`:
+
+      ```bash
+      "{BKIT}" counters grant --name=VERIFY_ATTEMPT --of=build-plan-verify:current --group={GROUP} --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
+      ```
+
+    - **If** `From: holistic` → count the allowance over the run's holistic fix rounds:
+
+      ```bash
+      "{BKIT}" counters grant --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --point=build.holistic --file="{STATUS}" --workflow=build
+      ```
+
+    - **Else**:
+
+      ```bash
+      "{BKIT}" counters grant --name=TEST_ATTEMPT --of=build-run-tests:current --point={PAUSE_POINT} --file="{STATUS}" --workflow=build
+      ```
+
+    **If** exit >= 2 → **Failure Path**.
+
+    **If** `DECISION_ROUTE` = `continue` → tick the accepted gaps' tasks before the decision is recorded, so a resume either reopens the unrecorded decision (the tick already made is kept) or finds the tasks ticked:
+    - **If** `From: verify`:
+
+      ```bash
+      "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+      ```
+
+    - **If** `From: holistic` → the accepted gaps span groups, so each task is ticked in its own group:
+
+      ```bash
+      "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+      ```
+
+    **If** exit != 0 → **Failure Path**.
+
+    Record the decision and its route. The loop counts are not reset:
+
+    ```bash
+    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
+    ```
+
+ 7. Route — first match wins:
+    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+    - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
+    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
+    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
+    - **If** `DECISION_ROUTE` = `retry` → Step 13.
+    - **If** `DECISION_ROUTE` = `continue` **and** `From: holistic` → Step 11.
+    - **If** `DECISION_ROUTE` = `continue` **and** `From: verify` → run step 6's verify `tasks tick` again (it ticks nothing twice), **If** exit != 0 → **Failure Path**, else Step 7.
+    - **If** `DECISION_ROUTE` = `verify` → re-run Step 8.
+    - **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
+    - **If** `DECISION_ROUTE` = `summary` → Step 15.
+    - **Else** → Step 12.
+ 8. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
+    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
+      ```bash
+      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+      ```
+    - **Else** → push the record, but NEVER onto a branch with an open PR:
+      ```bash
+      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+      ```
+    Route as **Failure Path** step 5 does, but go on to step 9 where it goes to its step 6.
+ 9. Release the lock. NEVER run `workflows fail`:
+    ```bash
+    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
+    ```
+    **STOP**, no further downstream steps.
+
+ ### 🔒 Gate — Decision Pause
+
+ - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
+ - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
+ - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+ - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
+ - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
+ - [ ] Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
+ - [ ] Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
+ - [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released
+
+ ---
+

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3612:19
    3610|     const build = workflow("build");
    3611|     const pause = section(build, /Decision Pause/);
    3612|     expect(pause).toContain(ROUTE_ARGS);
       |                   ^
    3613|     expect(pause).not.toContain("decisions skip");
    3614|     expect(pause).not.toContain("tasks tick");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table
AssertionError: expected 73 to be less than 72
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3639:35
    3637|   it("bkit-build Decision Pause has fewer condition lines than 72 and …
    3638|     const pause = section(workflow("build"), /Decision Pause/);
    3639|     expect(conditionLines(pause)).toBeLessThan(72);
       |                                   ^
    3640|     expect(conditionLines(pause)).toBeLessThan(76);
    3641|     // The engine's table holds every route the prose used to list.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options
AssertionError: expected '## 🤖 Loop Question\n\n1. Read the lo…' to contain 'decisions counts --loop={LOOP_POINT} …'

- Expected
+ Received

- decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}
+ ## 🤖 Loop Question
+
+ 1. Read the loop's progress:
+
+    ```bash
+    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
+    ```
+
+    Clear `LOOP_ROUTINE`. Hold newest `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` (`fix`) or `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+    - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+    - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
+    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
+    **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+ 2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+    ```bash
+    set -- --point=debug.soak --question="Q1 — Soak"
+    if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+    if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+    "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+    ```
+    **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+ 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
+    - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
+    - The question — first match wins:
+      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
+      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
+      - **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
+      - **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
+    - The two answers, one per line:
+      ```text
+      A) Stop — the run ends here with a handover; the next run resumes here
+      B) Try again — one more attempt runs
+      ```
+    - The recommendation, first match wins:
+      - **If** `LOOP_LIMIT` = true → `Recommended: A) Stop — the attempts set aside for this are used up`.
+      - **Else** → `Recommended: A) Stop — the attempts so far have not brought the failures down through a code change`.
+    - `Default if unanswered: the run waits for you`.
+    - The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
+      Record the wait → end turn → wait for the answer:
+    ```bash
+    "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
+    ```
+ 4. Record each reply before anything else:
+    ```bash
+    "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer >/dev/null || exit 1
+    ```
+    A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+    - **If** the answer is `Try again` **and** `LOOP_LIMIT` = true → give soak one more full allowance, clear `LOOP_LIMIT` → return to the calling step:
+      ```bash
+      "{BKIT}" counters grant --name=SOAK_ATTEMPT --of=debug-failure-soak:next --all-runs --point=debug.soak --file="{STATUS}" --workflow=debug >/dev/null || exit 1
+      ```
+    - **If** the answer is `Try again` → return to the calling step.
+    - **If** the answer is `Stop` → step 5.
+    - **Else** → answer the reply in plain text and ask Q1 again in the same message, then record the wait and end the turn:
+      ```bash
+      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
+      ```
+ 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
+    Push the record, never to a branch with an open PR:
+    ```bash
+    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+    ```
+    Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+ 6. Release this run's lock. NEVER run `workflows fail`:
+    ```bash
+    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
+    ```
+    **STOP**, no further downstream steps.
+
+ ### 🔒 Gate — Loop Question
+
+ - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+ - [ ] Unasked non-routine choices recorded (`decisions record`)
+ - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
+ - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
+ - [ ] Stop wrote a handover and released the lock
+
+ ---
+

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3666:18
    3664|     const debug = workflow("debug");
    3665|     const loop = section(debug, /Loop Question/);
    3666|     expect(loop).toContain(
       |                  ^
    3667|       'decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attemp…
    3668|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-build resumes missing verification commits through full verification and fresh verdicts
AssertionError: expected '- **Resume:** After Step 2, `"{BKIT}"…' to contain 'verificationRecovery'

- Expected
+ Received

- verificationRecovery
+ - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
+   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
+   - **If** `group` non-null → hold it as `GROUP`.
+   - Route — first match wins:
+     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
+     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
+     - **Else** → Step `number`.
+   - **Open decision:** Resume the pause `openDecision` returned:
+     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
+     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
+     3. **If** `from` = `challenge` → restore the tasks:
+        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
+        - NEVER go on to Step 11 sub-step 6: the pause routes.
+     4. Route on `status resume`:
+        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
+          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
+          - Run step 2's `decisions check`. Exit 6 → fix per `problem` and retry once. Failure → **Failure Path**.
+          - On success → **Decision Pause** step 2's final hold, then step 3.
+        - **If** `gateRerun` = true → the **Gate rerun** steps below.
+        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
+   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate, with no `counters grant`:
+     1. Set `DECISION_ROUTE` = `rerunFrom`.
+     2. Run § Pending takeovers.
+     3. Run **Decision Pause** step 6's `steps finish --step=build-decision` block.
+     4. Run `"{BKIT}" decisions apply --by=rerun --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`. An interruption before it leaves the pause `OPEN`, so the next resume re-runs the gate.
+     5. Route:
+        - **If** `rerunFrom` = `verify` → `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
+        - **If** `rerunFrom` = `holistic` → `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+        - **Else** → Step 12, the tests gate.

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3687:20
    3685|     const pause = section(build, /Decision Pause/);
    3686|     // Resume reads the signal before any open-decision branch; the pa…
    3687|     expect(resume).toContain("verificationRecovery");
       |                    ^
    3688|     expect(resume.indexOf("verificationRecovery")).toBeLessThan(
    3689|       resume.indexOf("**Open decision:**"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 367 passed (371)
   Start at  08:59:30
   Duration  1.71s (tests 53%, transform 23%, import 21%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nZuUr1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
