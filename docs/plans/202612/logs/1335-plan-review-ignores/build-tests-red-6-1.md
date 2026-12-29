Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a plan review's Accept is the manager's and names ask:build.plan" | red | failure: expected { Object (by, point) } to deeply equal { by: 'manager', …(1) } |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a plan review's Accept and names ask:build.plan" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (ask:build.plan) : expected 7 to be +0 // Object.is equality |
| 18 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the engine's who-may-answer points match the authority table groups" | red | failure: ask:build.plan must be a Group 4 row: expected '2' to be '4' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

Found 0 warnings and 0 errors.
Finished in 431ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (84 tests | 1 failed) 6953ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 14ms
     ✓ decisionHeader reads the header block only, first value winning 1ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 1ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 4ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 6ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 4ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 2ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 3ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 4ms
     ✓ a pause whose loop answer is Try again reads DECIDED 8ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 5ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 0ms
     ✓ is false for a gate that is not red 0ms
     ✓ is false for a pause that is not open 0ms
     ✓ is false for a From that re-runs nothing 0ms
     ✓ is false for an undecided item beside the loop question 0ms
     ✓ is false for a pause with no loop question 0ms
     ✓ is false for no open pause 0ms
   ✓ skipProblem (11)
     ✓ reads Source changed and the loop answer from the engine file 9ms
     ✓ an old file keeps its Source changed header after a ship row names it 3ms
     ✓ is null when all five conditions hold 0ms
     ✓ names the first failing fact: no From header 0ms
     ✓ names the first failing fact: From is "tests", not verify or holistic 0ms
     ✓ names the first failing fact: Q2 is "Fix now — do it", not Accept 0ms
     ✓ names the first failing fact: Q2 is undecided, not Accept 0ms
     ✓ names the first failing fact: the loop question Q1 is "Try again", not Decide 0ms
     ✓ names the first failing fact: Gate: FAIL header: the gate is red 0ms
     ✓ names the first failing fact: no Source changed header 0ms
     ✓ names the first failing fact: Source changed is "true", not false 0ms
   ✓ decision rows (29)
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 3ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 1ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 5ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 6ms
     ✓ the row appended last wins even when its at is earlier 2ms
     ✓ a Decision line in a file with no Status header is not read as an answer 3ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 2ms
     ✓ a no-question file reads OPEN whatever Status line it carries 4ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 6ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 4ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 4ms
     ✓ an automatic Stop by worker stays automatic in a live session 7ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 10ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 4ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 4ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 4ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 6ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 4ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 3ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 5ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 5ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 3ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 3ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 6ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 6ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 5ms
     ✓ a decision file with no readable question reads OPEN with questions 0 5ms
   ✓ pause settlement and live source change (9)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 35ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 633ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 465ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 339ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 1130ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 1732ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 823ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 290ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 1172ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 7ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 5ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 4ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 4ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 7ms
   ❯ whoMayAnswer (10)
     ✓ a verify loop question is the manager's for every option 10ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 3ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 12ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 5ms
     ✓ a challenge finding with no readable severity is the owner's to accept 12ms
     ✓ an item with no recommended option is the owner's for every option 3ms
     ✓ a Sensitive files item is the owner's for every option 4ms
     × a plan review's Accept is the manager's and names ask:build.plan 18ms
     ✓ an unknown pause question is the owner's and reads unclassified 8ms
     ✓ each owner-only pause question names its table point 29ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > a plan review's Accept is the manager's and names ask:build.plan
AssertionError: expected { Object (by, point) } to deeply equal { by: 'manager', …(1) }

- Expected
+ Received

  {
-   "by": "manager",
+   "by": "owner",
    "point": "ask:build.plan",
  }

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1456:62
    1454|     });
    1455|     for (const option of ["Accept", "Stop"]) {
    1456|       expect(whoMayAnswer(d.read, d.rel, d.item(1), option)).toEqual({
       |                                                              ^
    1457|         by: "manager",
    1458|         point: "ask:build.plan",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 83 passed (84)
   Start at  11:02:40
   Duration  7.93s (tests 93%, import 2%, transform 2%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5izAED/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 361ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (268 tests | 1 failed) 60217ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 482ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 59ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 390ms
     ✓ decisions skip exits 1 when the Source changed header is missing 320ms
     ✓ decisions skip exits 1 when an item is not Accept 453ms
     ✓ decisions skip exits 1 when the loop question is not Decide 422ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 295ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 772ms
     ✓ decisions skip exits 2 for a missing file 51ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 198ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 243ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 231ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 216ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 158ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 350ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 181ms
     ✓ apply --by=worker records why headless in a headless run 208ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 108ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 121ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 52ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 48ms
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
     ✓ decisionHeader reads the header block only 0ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 0ms
     ✓ a lettered recommendation still settles its item by name 1ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 240ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 444ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 188ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 328ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 201ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 237ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 416ms
     ✓ pending --defer keeps the answer and marks it needs-decision 381ms
     ✓ --defer letters the options in the deferral row 460ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 314ms
     ✓ refuses a malformed --month 106ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 61ms
     ✓ refuses Q1 when the engine file holds the loop question 43ms
     ✓ refuses a question line written with an en dash, naming the line 53ms
     ✓ refuses a question whose bold closes before the colon, naming the line 58ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 61ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 43ms
     ✓ accepts a correctly written question numbered Q10 63ms
     ✓ refuses a file with no question when the engine file holds no loop question 52ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 164ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 49ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 83ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 188ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 166ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 188ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 62ms
     ✓ check returns no loop display for a bare counts row 68ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 40ms
     ✓ counts appends a separate row when the last status line has no final newline 137ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 149ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 538ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 1124ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 362ms
     ✓ counts does not promise a fix when no failing test fails on the base 150ms
     ✓ counts does not claim progress on a first round 174ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 630ms
     ✓ carries the attempt, max and progress numbers in the row's loop 144ms
     ✓ recommends Decide when the last round changed no source 619ms
     ✓ recommends Try again when the last round made progress 903ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 166ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 161ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 560ms
     ✓ prints the attempt, progress, base and loop question lines in show 93ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 93ms
     ✓ holistic limit pause prints the rounds run, never above max 79ms
     ✓ prints the group gate's failing tests per round for the verify loop 180ms
     ✓ --loop on an unknown trend says the limit is used up 117ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 86ms
     ✓ base check all in adopt mode adds the merge sentence 180ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 96ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 85ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 87ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 94ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 183ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 154ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 79ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 88ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 89ms
     ✓ base check all says a gate still red after resume comes from this branch 83ms
     ✓ base check some names the split 83ms
     ✓ base check none keeps the trend and names the branch 81ms
     ✓ base check unknown keeps the trend and says why 82ms
     ✓ Try again is offered for every base verdict 690ms
     ✓ base check prints how many failing tests are also red on base 181ms
     ✓ a missing or malformed base check is a usage error that names the problem 61ms
     ✓ --loop needs --file 36ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 122ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 98ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 52ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 50ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 51ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 148ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 150ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 134ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 111ms
     ✓ --answer with --fix-task still requires --by=owner 41ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 102ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 23ms
     ✓ refuses an --answer that is not Q{n} and an option letter 44ms
     ✓ refuses --reason as an unknown flag 79ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 134ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 38ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 40ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 23ms
     ✓ prints an old single-file decision's in-file answers 25ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 55ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 64ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 87ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 82ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 76ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 131ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 115ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 108ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 26ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 24ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 85ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 59ms
     ✓ worker apply writes no row when the loop question was built for a different question count 57ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 151ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 25ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 25ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 27ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 26ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 28ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 25ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 28ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 38ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 67ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 75ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 62ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 74ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 61ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 69ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 67ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 75ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 54ms
     ✓ sets why to headless under GITHUB_ACTION 54ms
     ✓ refuses a point of another workflow or an unknown point 27ms
     ✓ refuses an empty or multi-line field and writes nothing 71ms
     ✓ exits 3 and writes nothing when the status file is missing 47ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 68ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 161ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 135ms
     ✓ accepts goal: evidence only for a goal under Project Goals 99ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 79ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 129ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 158ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 118ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 87ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 118ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 112ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 52ms
     ✓ record writes by worker on every row 52ms
     ✓ writes nothing and exits 0 for None. 85ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 60ms
     ✓ refuses a malformed assumed line and writes no row at all 52ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 28ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 145ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 57ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 97ms
     ✓ writes the loop answer alone on Try again 87ms
     ✓ writes no row for a hard blocker 87ms
     ✓ refuses a missing --point and writes nothing 23ms
     ✓ refuses a point outside build 26ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 23ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 74ms
     ✓ strict new recommendation checks preserve both historical pause layouts 278ms
     ✓ headless apply and record carry the step 179ms
     ✓ assumed grill rows keep each question's reason 53ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 302ms
     ✓ generated loop recommendations carry a deciding step 90ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 151ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 139ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 143ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 155ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 545ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 315ms
   ✓ bkit decisions route (22)
     ✓ route --rerun records Try again by owner with why rerun 213ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 208ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 320ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 320ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 322ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 270ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 257ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 171ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 263ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 302ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 329ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 286ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 192ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 288ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3106ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2683ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3572ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 2378ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2512ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1411ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 940ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2734ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 775ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 415ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 74ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 174ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 265ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 174ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 340ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 512ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 322ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 823ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 215ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 205ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 207ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 217ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 172ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 270ms
     ✓ refuses to route a From: plan pause answered Stop 118ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 268ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 230ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 263ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 388ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 262ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 73ms
   ❯ bkit decisions apply --by=manager (14)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 121ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 63ms
     ✓ apply --by=manager refuses when no active marker lists the FID 70ms
     ✓ apply --by=manager needs --step and --goal at step 6 118ms
     ✓ apply --by=manager records Accept as Accept (assumed) 129ms
     × apply --by=manager records a plan review's Accept and names ask:build.plan 79ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 93ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 132ms
     ✓ apply --by=manager refuses a question the owner already answered 97ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 57ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 170ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 138ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 129ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 59ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 62ms
     ✓ answers prints a manager answer inside a bound managed run 47ms
   ✓ bkit decisions counts in a bound managed run (11)
     ✓ counts shows who may answer each option in a bound managed run 104ms
     ✓ counts show is unchanged outside a managed run 69ms
     ✓ counts shows an unclassified pause as owner only 89ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 88ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 89ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 152ms
     ✓ counts shows only the owner command form for the host the run's host file names 92ms
     ✓ counts shows only the owner command form for the host the run's host file names 81ms
     ✓ check shows the same who-may-answer lines on resume 138ms
     ✓ check prints the same handover show on resume 294ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 179ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 216ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager records a plan review's Accept and names ask:build.plan
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (ask:build.plan)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:7795:27
    7793|     );
    7794|     const r = await manager(root, file, "--answer=Q1=A", "--step=5", "…
    7795|     expect(r.code, r.err).toBe(0);
       |                           ^
    7796|     const rows = answerRows(file);
    7797|     expect(rows).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 267 passed (268)
   Start at  11:02:50
   Duration  61.28s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WydSUA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 200ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (28 tests | 1 failed) 238ms
   ✓ managed-run ask-point authority (27)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 14ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 13ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 21ms
     ✓ plan review is owner-only only when saved ask is enabled 8ms
     ✓ ship and local landing report assumptions without another question 6ms
     ✓ local landing claims a deferral only where a command writes it 5ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 6ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 8ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 15ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 19ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 3ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 15ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 29ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 4ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 14ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 1ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 1ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 7ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 1ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 6ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 20ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 4ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 1ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 1ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 4ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 1ms
   ❯ who-may-answer points (1)
     × the engine's who-may-answer points match the authority table groups 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > the engine's who-may-answer points match the authority table groups
AssertionError: ask:build.plan must be a Group 4 row: expected '2' to be '4' // Object.is equality

Expected: "4"
Received: "2"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2612:75
    2610|     expect(ownerPoints.length).toBeGreaterThanOrEqual(4);
    2611|     for (const point of ownerPoints) {
    2612|       expect(byPoint.get(point)?.group, `${point} must be a Group 4 ro…
       |                                                                           ^
    2613|     }
    2614|     expect(Object.keys(MANAGER_ANSWER_POINTS).sort()).toEqual(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 27 passed (28)
   Start at  11:03:54
   Duration  749ms (tests 63%, setup 16%, import 11%, transform 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7yvs0i/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
