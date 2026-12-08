Enforced: true
Red: 20
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification" | red | failure: [bkit-decisions] unknown verb "record" — run `bkit decisions --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > sets why to headless under GITHUB_ACTION" | red | failure: [bkit-decisions] unknown verb "record" — run `bkit decisions --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses a point of another workflow or an unknown point" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain 'build.verify' |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an empty or multi-line field and writes nothing" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain 'line break' |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > exits 3 and writes nothing when the status file is missing" | red | failure: expected 2 to be 3 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain '--artifact' |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "bkit status row > refuses --type=auto-decision and names bkit decisions record" | red | failure: expected 'undefined[bkit-status] --type decisio…' to contain 'decisions record' |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes" | red | failure: expected { n: 1, totalMinutes: 6 } to deeply equal { n: 1, totalMinutes: 10 } |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation" | red | failure: [bkit-decisions] unknown verb "record" — run `bkit decisions --help` : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > writes nothing and exits 0 for None." | red | failure: [bkit-decisions] unknown verb "record" — run `bkit decisions --help` : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain 'Assumed, not confirmed' |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain '- Q3 no colon here' |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it" | red | failure: expected 'undefined[bkit-decisions] unknown ver…' to contain 'design.grill' |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own" | red | failure: [bkit-decisions] unknown verb "record" — run `bkit decisions --help` : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes one auto-decision row per item it settles" | red | failure: [bkit-decisions] unknown flag --point : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes the loop answer alone on Try again" | red | failure: [bkit-decisions] unknown flag --point : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > writes no row for a hard blocker" | red | failure: expected 2 to be 4 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a missing --point and writes nothing" | red | failure: expected +0 to be 2 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > refuses a point outside build" | red | failure: expected 'undefined[bkit-decisions] unknown fla…' to contain 'build.' |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file" | red | failure: expected 2 to be 3 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests | 46 failed) 3694ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 52ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 28ms
     ✓ refuses a file without Gate: FAIL or not OPEN 16ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 15ms
     ✓ refuses a loop file with an undecided item question 32ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 13ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 13ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 12ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 12ms
     ✓ decisions skip exits 1 when the Source changed header is missing 11ms
     ✓ decisions skip exits 1 when an item is not Accept 12ms
     ✓ decisions skip exits 1 when the loop question is not Decide 12ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 18ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 32ms
     ✓ decisions skip exits 2 for a missing file 11ms
   ❯ bkit decisions apply --by=headless (6)
     × an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 17ms
     × takes each recommendation: an Accept is assumed, Fix now is written as such 16ms
     × leaves hard blockers for the owner and exits with the hard-blocker code 13ms
     × a Recommended: none line with words after none passes the check and is a hard blocker headless 15ms
     × apply --by=headless leaves a Recommended: none item for the owner 15ms
     × labels the runtime from the main checkout's Cursor marker when run in a build worktree 54ms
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
   ❯ bkit decisions apply --by=owner and pending (11)
     × pending lists each assumed Accept nobody confirmed 20ms
     × --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 13ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 57ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 89ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 57ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 12ms
     × --defer writes one needs-decision deferral per listed item, then lists none 20ms
     × pending --defer keeps the answer and marks it needs-decision 19ms
     × --defer letters the options in the deferral row 20ms
     × pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 27ms
     ✓ refuses a malformed --month 16ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 12ms
     ✓ refuses Q1 when the engine file holds the loop question 11ms
     ✓ refuses a question line written with an en dash, naming the line 11ms
     ✓ refuses a question whose bold closes before the colon, naming the line 12ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 12ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 13ms
     ✓ accepts a correctly written question numbered Q10 12ms
     ✓ refuses a file with no question when the engine file holds no loop question 12ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 36ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 13ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 12ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 47ms
   ✓ bkit decisions counts (38)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 33ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 32ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 12ms
     ✓ check returns no loop display for a bare counts row 12ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 30ms
     ✓ counts appends a separate row when the last status line has no final newline 28ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 31ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 105ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 133ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 39ms
     ✓ counts does not promise a fix when no failing test fails on the base 28ms
     ✓ counts does not claim progress on a first round 29ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 27ms
     ✓ carries the attempt, max and progress numbers in the row's loop 28ms
     ✓ recommends Decide when the last round changed no source 28ms
     ✓ recommends Try again when the last round made progress 30ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 29ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 30ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 28ms
     ✓ prints the attempt, progress, base and loop question lines in show 29ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 28ms
     ✓ holistic limit pause prints the rounds run, never above max 26ms
     ✓ prints the group gate's failing tests per round for the verify loop 27ms
     ✓ --loop on an unknown trend says the limit is used up 28ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 28ms
     ✓ base check all in adopt mode adds the merge sentence 58ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 29ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 29ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 30ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 29ms
     ✓ base check all says a gate still red after resume comes from this branch 28ms
     ✓ base check some names the split 26ms
     ✓ base check none keeps the trend and names the branch 29ms
     ✓ base check unknown keeps the trend and says why 29ms
     ✓ Try again is offered for every base verdict 225ms
     ✓ base check prints how many failing tests are also red on base 63ms
     ✓ a missing or malformed base check is a usage error that names the problem 24ms
     ✓ --loop needs --file 12ms
   ❯ bkit decisions apply --by=headless (1)
     × appends an assumed Accept row per question and leaves the decision file unchanged 13ms
   ❯ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 50ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 23ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 23ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 24ms
     × --fix-task alone on a headless Fix now keeps the headless answer and adds its task 14ms
     × --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 12ms
     ✓ refuses an --answer that is not Q{n} and an option letter 27ms
     ✓ refuses --reason as an unknown flag 13ms
     × a multi-line --reason-file reaches only the decisions.jsonl rationale 12ms
   ❯ bkit decisions apply --by=headless (1)
     × exits non-zero on a decision file with no readable question 12ms
   ❯ bkit decisions apply --by=headless (2)
     × exits 6 on a loop pause whose own questions decisions check refuses 31ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 14ms
     ✓ prints an old single-file decision's in-file answers 12ms
   ❯ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 29ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 28ms
     × a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 30ms
     × a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 29ms
     × a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 29ms
     × a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 12ms
     × a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 13ms
     × a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 12ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 13ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 12ms
     × headless apply writes no row for a recommendation decisions check refuses, with no loop 30ms
     × headless apply writes no row for a recommendation decisions check refuses, on a loop pause 13ms
     × headless apply writes no row when the loop question was built for a different question count 12ms
     × a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 30ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 12ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 12ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 38ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 34ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 27ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 48ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 29ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 29ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 30ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 29ms
   ❯ bkit decisions record (6)
     × writes one auto-decision row with why and runtime from the runtime classification 12ms
     × sets why to headless under GITHUB_ACTION 12ms
     × refuses a point of another workflow or an unknown point 13ms
     × refuses an empty or multi-line field and writes nothing 12ms
     × exits 3 and writes nothing when the status file is missing 11ms
     × refuses an absolute or out-of-repo --artifact and writes nothing 11ms
   ❯ bkit decisions record --from-grill (6)
     × writes one row per assumed grill answer, each needing confirmation 11ms
     × writes nothing and exits 0 for None. 12ms
     × refuses a grill file with no Assumed, not confirmed heading 11ms
     × refuses a malformed assumed line and writes no row at all 12ms
     × refuses a point other than design.grill, or --question/--chose/--reason beside it 12ms
     × splits each assumed line at the first colon, so the answer keeps its own 11ms
   ❯ bkit decisions apply --by=headless (6)
     × writes one auto-decision row per item it settles 12ms
     × writes the loop answer alone on Try again 12ms
     × writes no row for a hard blocker 12ms
     × refuses a missing --point and writes nothing 42ms
     × refuses a point outside build 13ms
     × exits 3 and leaves the decision file unchanged without a status file 12ms

⎯⎯⎯⎯⎯⎯ Failed Tests 46 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question
AssertionError: [bkit-decisions] unknown flag --point
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:565:39
    563|       root,
    564|     );
    565|     expect(applied.code, applied.err).toBe(0);
       |                                       ^
    566|     const before = fs.readFileSync(out, "utf-8");
    567|     expect(openDecision(logs, root, "build", 1)).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > takes each recommendation: an Accept is assumed, Fix now is written as such
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:592:20
    590|       root,
    591|     );
    592|     expect(r.code).toBe(0);
       |                    ^
    593|     expect(r.json).toMatchObject({
    594|       status: "ASSUMED",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > leaves hard blockers for the owner and exits with the hard-blocker code
AssertionError: expected 2 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:618:20
    616|       root,
    617|     );
    618|     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
       |                    ^
    619|     expect(r.json).toMatchObject({ status: "OPEN", applied: [1], hardB…
    620|     expect(r.err).toContain("hard blockers need the owner: Q2");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > a Recommended: none line with words after none passes the check and is a hard blocker headless
AssertionError: expected 2 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:642:20
    640|       root,
    641|     );
    642|     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
       |                    ^
    643|     expect(r.json).toMatchObject({ applied: [1], hardBlockers: [2] });
    644|     expect(statusRows(out).some((x) => x.q === 2)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > apply --by=headless leaves a Recommended: none item for the owner
AssertionError: expected 2 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:669:20
    667|       root,
    668|     );
    669|     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
       |                    ^
    670|     expect(r.json).toMatchObject({ status: "OPEN", applied: [], hardBl…
    671|     expect(fs.readFileSync(out, "utf-8")).not.toContain("Decision:");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > labels the runtime from the main checkout's Cursor marker when run in a build worktree
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:693:20
    691|       wt,
    692|     );
    693|     expect(r.code).toBe(0);
       |                    ^
    694|     expect(JSON.stringify(statusRows(out))).toContain("(ask:false, CLO…
    695|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > pending lists each assumed Accept nobody confirmed
AssertionError: expected { items: [], count: +0, deferred: [] } to match object { count: 2, deferred: [] }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "count": 2,
+   "count": 0,
    "deferred": [],
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1003:20
    1001|     const r = await pending(root);
    1002|     expect(r.code).toBe(0);
    1003|     expect(r.json).toMatchObject({ count: 2, deferred: [] });
       |                    ^
    1004|     expect(r.json.items[0]).toMatchObject({
    1005|       file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --confirm writes the owner's decision row and the real Accept; --reject marks it rejected
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1021:26
    1019|     fs.writeFileSync(later, "fix it later\n");
    1020|     const confirm = await owner("1", "--confirm", `--reason-file=${fin…
    1021|     expect(confirm.code).toBe(0);
       |                          ^
    1022|     expect(confirm.json.decisionKey).toBe("7-x-accepted-task-3-src-a-t…
    1023|     const ledger = fs.readFileSync(path.join(root, "docs/decisions.jso…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --defer writes one needs-decision deferral per listed item, then lists none
AssertionError: expected [] to have a length of 2 but got +0

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1151:29
    1149|     const r = await pending(root, "--defer");
    1150|     expect(r.code).toBe(0);
    1151|     expect(r.json.deferred).toHaveLength(2);
       |                             ^
    1152|     const rows = fs
    1153|       .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > pending --defer keeps the answer and marks it needs-decision
AssertionError: expected [] to have a length of 2 but got +0

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1170:26
    1168|     const after = statusRows(out).filter((x) => x.type === "decision-a…
    1169|     const deferredRows = after.slice(before.length);
    1170|     expect(deferredRows).toHaveLength(2);
       |                          ^
    1171|     for (const [i, row] of deferredRows.entries()) {
    1172|       expect(row).toMatchObject({ q: i + 1, deferred: "needs-decision"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --defer letters the options in the deferral row
Error: ENOENT: no such file or directory, open '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-decisions-3angNw/docs/deferrals.jsonl'
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1184:10
    1182|     await pending(root, "--defer");
    1183|     const row = JSON.parse(
    1184|       fs.readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8"…
       |          ^
    1185|     );
    1186|     expect(row.description).toContain("Options: A) Accept / B) Fix now…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > pending refuses an invalid slug before decision lookup and leaves the fixture unchanged
AssertionError: expected { items: [], count: +0, deferred: [] } to match object { count: 2, deferred: [] }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "count": 2,
+   "count": 0,
    "deferred": [],
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1215:24
    1213|     const valid = await pending(root);
    1214|     expect(valid.code).toBe(0);
    1215|     expect(valid.json).toMatchObject({ count: 2, deferred: [] });
       |                        ^
    1216|     expect(valid.json.items[0]).toMatchObject({
    1217|       file: "docs/plans/202610/logs/7-x/build-decision-1-1.md",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > appends an assumed Accept row per question and leaves the decision file unchanged
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2296:20
    2294|       root,
    2295|     );
    2296|     expect(r.code).toBe(0);
       |                    ^
    2297|     expect(fs.readFileSync(out, "utf-8")).toBe(before);
    2298|     expect(fs.existsSync(engineOf(out))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --fix-task alone on a headless Fix now keeps the headless answer and adds its task
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2454:7
    2452|         )
    2453|       ).code,
    2454|     ).toBe(0);
       |       ^
    2455|     const headless = answerRows(out).find((x) => x.q === 2)!;
    2456|     expect(headless).toMatchObject({ by: "headless" });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2480:7
    2478|         )
    2479|       ).code,
    2480|     ).toBe(0);
       |       ^
    2481|     const headless = answerRows(out).find((x) => x.q === 2)!;
    2482|     expect(headless.runtime).toBe("LOCAL");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > a multi-line --reason-file reaches only the decisions.jsonl rationale
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2533:20
    2531|     const mdBefore = fs.readFileSync(out, "utf-8");
    2532|     const r = await owner(root, out, "--q=1", "--confirm", `--reason-f…
    2533|     expect(r.code).toBe(0);
       |                    ^
    2534|     const ledger = fs.readFileSync(path.join(root, "docs/decisions.jso…
    2535|     expect(ledger).toContain(marker);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > exits non-zero on a decision file with no readable question
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2556:20
    2554|       root,
    2555|     );
    2556|     expect(r.code).toBe(6);
       |                    ^
    2557|     expect(JSON.stringify(r.json)).not.toMatch(/"applied":\[[0-9]/);
    2558|     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("build-decis…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > exits 6 on a loop pause whose own questions decisions check refuses
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2580:20
    2578|       root,
    2579|     );
    2580|     expect(r.code).toBe(6);
       |                    ^
    2581|     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("Q2 \u2013");
    2582|     expect(statusRows(out).filter((x) => x.type === "decision-answer")…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a CHALLENGE pause never takes the agent's own Status and Decision lines as answers
 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers
 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a UNPROVEN pause never takes the agent's own Status and Decision lines as answers
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2770:28
    2768|         root,
    2769|       );
    2770|       expect(applied.code).toBe(EXIT_BAD_DECISION);
       |                            ^
    2771|       expect(answers(file)).toEqual([]);
    2772|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker
 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker
 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2800:26
    2798|         root,
    2799|       );
    2800|       expect(early.code).toBe(EXIT_BAD_DECISION);
       |                          ^
    2801|       expect((await run(["decisions", "counts", `--decision=${file}`],…
    2802|       expect((await run(["decisions", "check", `--file=${file}`], root…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > headless apply writes no row for a recommendation decisions check refuses, with no loop
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ applyRefusedRecommendation .bkit/core/engine/commands/workflow/decisions.test.ts:2871:20
    2869|       root,
    2870|     );
    2871|     expect(r.code).toBe(EXIT_BAD_DECISION);
       |                    ^
    2872|     expect(r.json.problem).toBe(checked.json.problem);
    2873|     return answers(file);
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2880:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > headless apply writes no row for a recommendation decisions check refuses, on a loop pause
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ applyRefusedRecommendation .bkit/core/engine/commands/workflow/decisions.test.ts:2871:20
    2869|       root,
    2870|     );
    2871|     expect(r.code).toBe(EXIT_BAD_DECISION);
       |                    ^
    2872|     expect(r.json.problem).toBe(checked.json.problem);
    2873|     return answers(file);
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2893:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > headless apply writes no row when the loop question was built for a different question count
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2913:20
    2911|       root,
    2912|     );
    2913|     expect(r.code).toBe(EXIT_BAD_DECISION);
       |                    ^
    2914|     expect(r.json.problem).toBe(checked.json.problem);
    2915|     expect(answers(file)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > a No recommendation line inside an item whose Recommended line names an option is not a hard blocker
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2941:20
    2939|       root,
    2940|     );
    2941|     expect(r.code).toBe(0);
       |                    ^
    2942|     expect(r.json).toMatchObject({ applied: [1], hardBlockers: [] });
    2943|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > writes one auto-decision row with why and runtime from the runtime classification
AssertionError: [bkit-decisions] unknown verb "record" — run `bkit decisions --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3206:27
    3204|     process.env.BKIT_RUNTIME = "LOCAL";
    3205|     const r = await run(["decisions", "record", `--file=${status}`, ..…
    3206|     expect(r.code, r.err).toBe(0);
       |                           ^
    3207|     const rows = answerRows(status);
    3208|     expect(rows).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > sets why to headless under GITHUB_ACTION
AssertionError: [bkit-decisions] unknown verb "record" — run `bkit decisions --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3225:27
    3223|     process.env.BKIT_RUNTIME = "GITHUB_ACTION";
    3224|     const r = await run(["decisions", "record", `--file=${status}`, ..…
    3225|     expect(r.code, r.err).toBe(0);
       |                           ^
    3226|     expect(answerRows(status)[0]).toMatchObject({ why: "headless", run…
    3227|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses a point of another workflow or an unknown point
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain 'build.verify'

- Expected
+ Received

- build.verify
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3247:23
    3245|     expect(other.code).toBe(2);
    3246|     const otherText = `${JSON.stringify(other.json)}${other.err}`;
    3247|     expect(otherText).toContain("build.verify");
       |                       ^
    3248|     expect(otherText).not.toMatch(NOT_A_CLI_REFUSAL);
    3249|     const unknown = await run(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses an empty or multi-line field and writes nothing
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain 'line break'

- Expected
+ Received

- line break
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3280:57
    3278|     );
    3279|     expect(multi.code).toBe(2);
    3280|     expect(`${JSON.stringify(multi.json)}${multi.err}`).toContain("lin…
       |                                                         ^
    3281|     const empty = await run(
    3282|       [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[28/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > exits 3 and writes nothing when the status file is missing
AssertionError: expected 2 to be 3 // Object.is equality

- Expected
+ Received

- 3
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3301:20
    3299|     process.env.BKIT_RUNTIME = "LOCAL";
    3300|     const r = await run(["decisions", "record", `--file=${status}`, ..…
    3301|     expect(r.code).toBe(3);
       |                    ^
    3302|     expect(fs.existsSync(status)).toBe(false);
    3303|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[29/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses an absolute or out-of-repo --artifact and writes nothing
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain '--artifact'

- Expected
+ Received

- --artifact
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3317:20
    3315|       expect(r.code).toBe(2);
    3316|       const text = `${JSON.stringify(r.json)}${r.err}`;
    3317|       expect(text).toContain("--artifact");
       |                    ^
    3318|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    3319|       expect(fs.readFileSync(status, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > writes one row per assumed grill answer, each needing confirmation
AssertionError: [bkit-decisions] unknown verb "record" — run `bkit decisions --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3346:27
    3344|       root,
    3345|     );
    3346|     expect(r.code, r.err).toBe(0);
       |                           ^
    3347|     const rows = answerRows(status);
    3348|     expect(rows).toHaveLength(2);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > writes nothing and exits 0 for None.
AssertionError: [bkit-decisions] unknown verb "record" — run `bkit decisions --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3363:27
    3361|       root,
    3362|     );
    3363|     expect(r.code, r.err).toBe(0);
       |                           ^
    3364|     expect(answerRows(status)).toEqual([]);
    3365|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > refuses a grill file with no Assumed, not confirmed heading
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain 'Assumed, not confirmed'

- Expected
+ Received

- Assumed, not confirmed
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3378:18
    3376|     expect(r.code).toBe(2);
    3377|     const text = `${JSON.stringify(r.json)}${r.err}`;
    3378|     expect(text).toContain("Assumed, not confirmed");
       |                  ^
    3379|     expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    3380|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[33/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > refuses a malformed assumed line and writes no row at all
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain '- Q3 no colon here'

- Expected
+ Received

- - Q3 no colon here
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3394:18
    3392|     expect(r.code).toBe(2);
    3393|     const text = `${JSON.stringify(r.json)}${r.err}`;
    3394|     expect(text).toContain("- Q3 no colon here");
       |                  ^
    3395|     expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    3396|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[34/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > refuses a point other than design.grill, or --question/--chose/--reason beside it
AssertionError: expected 'undefined[bkit-decisions] unknown ver…' to contain 'design.grill'

- Expected
+ Received

- design.grill
+ undefined[bkit-decisions] unknown verb "record" — run `bkit decisions --help`
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3416:67
    3414|     );
    3415|     expect(wrongPoint.code).toBe(2);
    3416|     expect(`${JSON.stringify(wrongPoint.json)}${wrongPoint.err}`).toCo…
       |                                                                   ^
    3417|     for (const flag of ["--question=Q", "--chose=A", "--reason=because…
    3418|       const r = await run(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > splits each assumed line at the first colon, so the answer keeps its own
AssertionError: [bkit-decisions] unknown verb "record" — run `bkit decisions --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3439:27
    3437|       root,
    3438|     );
    3439|     expect(r.code, r.err).toBe(0);
       |                           ^
    3440|     expect(answerRows(status)[0]).toMatchObject({ chose: "CSV: one fil…
    3441|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > writes one auto-decision row per item it settles
AssertionError: [bkit-decisions] unknown flag --point
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3453:27
    3451|       root,
    3452|     );
    3453|     expect(r.code, r.err).toBe(0);
       |                           ^
    3454|     const rows = answerRows(path.join(logs, "status.jsonl"));
    3455|     expect(rows).toHaveLength(2);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[37/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > writes the loop answer alone on Try again
AssertionError: [bkit-decisions] unknown flag --point
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3477:27
    3475|       root,
    3476|     );
    3477|     expect(r.code, r.err).toBe(0);
       |                           ^
    3478|     const rows = answerRows(path.join(logs, "status.jsonl"));
    3479|     expect(rows).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[38/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > writes no row for a hard blocker
AssertionError: expected 2 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3492:20
    3490|       root,
    3491|     );
    3492|     expect(r.code).toBe(EXIT_HARD_BLOCKERS);
       |                    ^
    3493|     const rows = answerRows(path.join(logs, "status.jsonl"));
    3494|     expect(rows.map((x) => x.q)).toEqual([1]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[39/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > refuses a missing --point and writes nothing
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3505:20
    3503|     process.env.BKIT_RUNTIME = "LOCAL";
    3504|     const r = await run(["decisions", "apply", "--by=headless", `--fil…
    3505|     expect(r.code).toBe(2);
       |                    ^
    3506|     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("--point");
    3507|     expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[40/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > refuses a point outside build
AssertionError: expected 'undefined[bkit-decisions] unknown fla…' to contain 'build.'

- Expected
+ Received

- build.
+ undefined[bkit-decisions] unknown flag --point
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3522:18
    3520|     expect(r.code).toBe(2);
    3521|     const text = `${JSON.stringify(r.json)}${r.err}`;
    3522|     expect(text).toContain("build.");
       |                  ^
    3523|     expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    3524|     expect(fs.readFileSync(status, "utf-8")).toBe(statusBefore);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[41/46]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=headless > exits 3 and leaves the decision file unchanged without a status file
AssertionError: expected 2 to be 3 // Object.is equality

- Expected
+ Received

- 3
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3537:20
    3535|       root,
    3536|     );
    3537|     expect(r.code).toBe(3);
       |                    ^
    3538|     expect(fs.readFileSync(out, "utf-8")).toBe(before);
    3539|     expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[42/46]⎯


 Test Files  1 failed (1)
      Tests  46 failed | 118 passed (164)
   Start at  14:41:12
   Duration  4.04s (tests 93%, transform 4%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ydTZkf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (112 tests | 1 failed) 1109ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 4ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 29ms
     ✓ clears saved CI routing immediately for explicit local selection 13ms
     ✓ counts reproduction and fixes only in the active generation 20ms
     ✓ orders covering gates for red tiers and preserves live off 24ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 29ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 1ms
     ✓ ignores a row type it does not know 1ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 0ms
     ✓ a command reading the log reports the malformed line with exit 3 0ms
   ✓ bkit status route (21)
     ✓ reads the last verdict and failures of a step in the active run, per group 0ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 0ms
     ✓ prints the parentSha of the step's last row in the active run, per group 0ms
     ✓ prints the source of the step's last row in the active run, else null 0ms
     ✓ counts absent failures as 0 when a verdict is present 0ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 0ms
     ✓ does not leak a completed run's verdict into a fresh run 0ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 0ms
     ✓ gives STANDARD when no strategy is recorded 0ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 0ms
     ✓ fails a --require'd mode that is missing or invalid 0ms
     ✓ is a usage error to require a step field without --step 0ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 0ms
     ✓ reports an invalid mode as null, never as a mode 0ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 0ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 0ms
     ✓ fails a --require'd strategy outside the ladder 0ms
     ✓ fails a --require'd verdict when the last DONE row carries none 0ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 0ms
     ✓ a non-numeric debugAttempt reads as 0 0ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 0ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 0ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 0ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 0ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 0ms
     ✓ repeats read the rows of earlier runs of the workflow 0ms
     ✓ a row without failedTests counts as no repeat 1ms
     ✓ a group's repeats read only that group's gate rows 0ms
     ✓ route prints repeatTests with the repeated tests only 0ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 0ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 0ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 8ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 19ms
     ✓ status resume prints gateRerun false when another question is undecided 9ms
     ✓ status resume prints gateRerun false for a closed pause 7ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 7ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 13ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 13ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 13ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 13ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 13ms
     ✓ status resume prints gateRerun false with no active run 6ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 7ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 12ms
     ✓ a debug run past Step 3 with no readable test round exits 4 6ms
     ✓ another workflow prints null test round fields 6ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 7ms
     ✓ a resumed run keeps its attempt number 7ms
     ✓ fix rounds used up across runs (debug.fix.maxAttempts) enter SOAK 7ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 13ms
     ✓ [soak] and [repro] in the prompt 7ms
     ✓ a resumed run that soaked continues in SOAK 7ms
     ✓ soak rows of a finished run do not force SOAK on the next run 7ms
     ✓ an escalation recorded only in workflow-meta survives a resume 7ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 13ms
     ✓ finds status.jsonl from --fid and --month 57ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 0ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 13ms
     ✓ reads publish.local on LOCAL without a token 6ms
     ✓ coerces publish false to true on a non-LOCAL runtime 6ms
     ✓ accepts --prompt-file with --workflow=build 6ms
     ✓ ignores publish=maybe and falls through to config 6ms
     ✓ refuses publish without a runtime-resolved row 5ms
     ✓ prints publishSource for token, local, remote and coerced 22ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 0ms
     ✓ exits 4 naming a field that holds another value 0ms
     ✓ an expected field is also required: missing exits 4 0ms
     ✓ checks a step field with --step, and refuses an unknown field 0ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 0ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 0ms
     ✓ --debug-attempt=run records the active run's number 0ms
     ✓ meta refuses --plan-source 0ms
     ✓ rejects ["--debug-mode=TURBO"] 0ms
     ✓ rejects ["--push-mode=REMOTE"] 0ms
     ✓ rejects ["--debug-attempt=0"] 0ms
     ✓ rejects [] 0ms
     ✓ never starts a log 0ms
   ❯ bkit status row (8)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 0ms
     × refuses --type=auto-decision and names bkit decisions record 4ms
     ✓ refuses ["--type=step-done"] 0ms
     ✓ refuses ["--type=Ship_Gate"] 0ms
     ✓ refuses ["--type=x","--field=at=now"] 0ms
     ✓ refuses ["--type=x","--field=Bad=1"] 0ms
     ✓ never starts a log (exit 3) 0ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 48ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 30ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 45ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 42ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 12ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 23ms
   ✓ bkit status invocation (7)
     ✓ issues invocation metadata from an explicit run and registered step 61ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 46ms
     ✓ refuses to issue an invocation through a status file symlinked out of the checkout 28ms
     ✓ writes no absolute checkout path into the run's committed invocation event 61ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 80ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 109ms
     ✓ registers the no-plan conversion step 29ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status row > refuses --type=auto-decision and names bkit decisions record
AssertionError: expected 'undefined[bkit-status] --type decisio…' to contain 'decisions record'

- Expected
+ Received

- decisions record
+ undefined[bkit-status] --type decision-answer is written by the engine; use `decisions apply`
+

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:1570:49
    1568|     ]);
    1569|     expect(r.code).toBe(2);
    1570|     expect(`${JSON.stringify(r.json)}${r.err}`).toContain("decisions r…
       |                                                 ^
    1571|     expect(fs.readFileSync(file, "utf-8")).toBe(before);
    1572|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 111 passed (112)
   Start at  14:41:17
   Duration  1.31s (tests 88%, import 6%, transform 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-qEeXsN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests | 1 failed) 1567ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 103ms
     ✓ counts deleted lines into changed 118ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 183ms
     ✓ is null when first is not an ancestor of last, or either is missing 120ms
     ✓ is all zero for an empty range 52ms
   ❯ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 0ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     × stepsBlock skips auto-decision rows in step minutes 5ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 1ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 1ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 0ms
     ✓ carries the latest challenge size gate on the challenge block 0ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (4)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 38ms
     ✓ ending is close-failed when the dispatch is unresolved 31ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 17ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 48ms
   ✓ agentContextBlock (15)
     ✓ per agent type: the largest context of any of its subagents and how many ran 2ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 1ms
     ✓ context block counts calls by their own time across the run's chats 2ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 1ms
     ✓ undefined, never a throw, when a folder cannot be read 1ms
     ✓ the block passes outcome-row validation 1ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 2ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 1ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 5ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID and the dir from CLAUDE_CONFIG_DIR 0ms
   ✓ antigravityTranscripts (1)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and falls back to ~/.gemini/antigravity 0ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 820ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > runStatusRows / stepsBlock / ciList > stepsBlock skips auto-decision rows in step minutes
AssertionError: expected { n: 1, totalMinutes: 6 } to deeply equal { n: 1, totalMinutes: 10 }

- Expected
+ Received

  {
    "n": 1,
-   "totalMinutes": 10,
+   "totalMinutes": 6,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:309:58
    307|       { type: "step-done", workflow: "design", step: "design-x", at: a…
    308|     ];
    309|     expect(stepsBlock(rows as never).byStep["design-x"]).toEqual({ n: …
       |                                                          ^
    310|   });
    311| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 55 passed (56)
   Start at  14:41:19
   Duration  1.75s (tests 92%, import 4%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PB6u7j/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
