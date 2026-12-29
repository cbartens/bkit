Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1214-build-recording-fix-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a lone --fix-task needs no --by and keeps the recorded answer's by" | red | failure: [bkit-decisions] missing required flag --by : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a lone --fix-task with --by is refused, naming the lone form" | red | failure: expected +0 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--answer with --fix-task still requires --by=owner" | red | failure: expected '[bkit-decisions] missing required fla…' to contain '--answer needs --by=owner' |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--fix-task alone on a headless Fix now keeps the headless answer and adds its task" | red | failure: expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task" | red | failure: expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --fix-task alone on a file decisions check refuses writes no row and exits 6" | red | failure: expected 2 to be 6 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6" | red | failure: expected 2 to be 6 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1214-build-recording-fix

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (193 tests | 7 failed) 33436ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 116ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 50ms
     ✓ refuses a file without Gate: FAIL or not OPEN 31ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 29ms
     ✓ refuses a loop file with an undecided item question 97ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 33ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 257ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 31ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 190ms
     ✓ decisions skip exits 1 when the Source changed header is missing 190ms
     ✓ decisions skip exits 1 when an item is not Accept 283ms
     ✓ decisions skip exits 1 when the loop question is not Decide 241ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 179ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 429ms
     ✓ decisions skip exits 2 for a missing file 29ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 87ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 107ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 83ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 83ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 56ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 169ms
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
     ✓ a lettered recommendation still settles its item by name 0ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 108ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 214ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 100ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 185ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 119ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 91ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 181ms
     ✓ pending --defer keeps the answer and marks it needs-decision 192ms
     ✓ --defer letters the options in the deferral row 167ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 120ms
     ✓ refuses a malformed --month 41ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 28ms
     ✓ refuses Q1 when the engine file holds the loop question 27ms
     ✓ refuses a question line written with an en dash, naming the line 27ms
     ✓ refuses a question whose bold closes before the colon, naming the line 30ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 28ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 29ms
     ✓ accepts a correctly written question numbered Q10 32ms
     ✓ refuses a file with no question when the engine file holds no loop question 26ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 80ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 28ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 32ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 110ms
   ✓ bkit decisions counts (42)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 84ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 75ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 30ms
     ✓ check returns no loop display for a bare counts row 28ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 27ms
     ✓ counts appends a separate row when the last status line has no final newline 62ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 74ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 308ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 400ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 124ms
     ✓ counts does not promise a fix when no failing test fails on the base 75ms
     ✓ counts does not claim progress on a first round 72ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 371ms
     ✓ carries the attempt, max and progress numbers in the row's loop 74ms
     ✓ recommends Decide when the last round changed no source 380ms
     ✓ recommends Try again when the last round made progress 437ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 78ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 75ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 334ms
     ✓ prints the attempt, progress, base and loop question lines in show 73ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 75ms
     ✓ holistic limit pause prints the rounds run, never above max 77ms
     ✓ prints the group gate's failing tests per round for the verify loop 79ms
     ✓ --loop on an unknown trend says the limit is used up 79ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 81ms
     ✓ base check all in adopt mode adds the merge sentence 153ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 76ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 75ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 76ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 86ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 125ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 61ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 68ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 72ms
     ✓ base check all says a gate still red after resume comes from this branch 77ms
     ✓ base check some names the split 82ms
     ✓ base check none keeps the trend and names the branch 79ms
     ✓ base check unknown keeps the trend and says why 75ms
     ✓ Try again is offered for every base verdict 663ms
     ✓ base check prints how many failing tests are also red on base 171ms
     ✓ a missing or malformed base check is a usage error that names the problem 63ms
     ✓ --loop needs --file 31ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 102ms
   ❯ bkit decisions apply --by=owner and pending (12)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 114ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 55ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 46ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 54ms
     × --fix-task alone on a headless Fix now keeps the headless answer and adds its task 123ms
     × --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 117ms
     × a lone --fix-task needs no --by and keeps the recorded answer's by 105ms
     × a lone --fix-task with --by is refused, naming the lone form 154ms
     × --answer with --fix-task still requires --by=owner 40ms
     ✓ refuses an --answer that is not Q{n} and an option letter 62ms
     ✓ refuses --reason as an unknown flag 80ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 167ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 29ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 32ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 34ms
     ✓ prints an old single-file decision's in-file answers 32ms
   ❯ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 67ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 67ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 69ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 84ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 71ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 102ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 107ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 101ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 30ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 31ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 69ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 33ms
     ✓ headless apply writes no row when the loop question was built for a different question count 33ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 125ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 33ms
     × apply --fix-task alone on a file decisions check refuses writes no row and exits 6 41ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 39ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 36ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 31ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 27ms
     × apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 31ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 32ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 32ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 30ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 33ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 76ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 77ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 72ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 83ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 66ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 69ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 70ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 74ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 64ms
     ✓ sets why to headless under GITHUB_ACTION 71ms
     ✓ refuses a point of another workflow or an unknown point 31ms
     ✓ refuses an empty or multi-line field and writes nothing 87ms
     ✓ exits 3 and writes nothing when the status file is missing 60ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 92ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 76ms
     ✓ writes nothing and exits 0 for None. 62ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 64ms
     ✓ refuses a malformed assumed line and writes no row at all 62ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 34ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 179ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 66ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 99ms
     ✓ writes the loop answer alone on Try again 86ms
     ✓ writes no row for a hard blocker 85ms
     ✓ refuses a missing --point and writes nothing 32ms
     ✓ refuses a point outside build 31ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 31ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 71ms
     ✓ strict new recommendation checks preserve both historical pause layouts 288ms
     ✓ headless apply and record carry the step 203ms
     ✓ assumed grill rows keep each question's reason 63ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 288ms
     ✓ generated loop recommendations carry a deciding step 87ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 168ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 171ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 196ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 179ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 730ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 451ms
   ✓ bkit decisions route (6)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4264ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2340ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2702ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1776ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2094ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1240ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 689ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 350ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 73ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --fix-task alone on a headless Fix now keeps the headless answer and adds its task
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2599:20
    2597|     expect(headless).toMatchObject({ by: "headless" });
    2598|     const r = await lone(root, out, "--fix-task=Q2=31");
    2599|     expect(r.code).toBe(0);
       |                    ^
    2600|     const last = answerRows(out).at(-1)!;
    2601|     expect(last).toMatchObject({ q: 2, by: "headless", fixTask: 31, an…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2624:62
    2622|     const headless = answerRows(out).find((x) => x.q === 2)!;
    2623|     expect(headless.runtime).toBe("LOCAL");
    2624|     expect((await lone(root, out, "--fix-task=Q2=31")).code).toBe(0);
       |                                                              ^
    2625|     const last = answerRows(out).at(-1)!;
    2626|     const { at: _a, ...was } = headless;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > a lone --fix-task needs no --by and keeps the recorded answer's by
AssertionError: [bkit-decisions] missing required flag --by
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2645:27
    2643|     ).toBe(0);
    2644|     const r = await lone(root, out, "--fix-task=Q2=31");
    2645|     expect(r.code, r.err).toBe(0);
       |                           ^
    2646|     expect(r.err).not.toContain("missing required flag --by");
    2647|     expect(answerRows(out).at(-1)).toMatchObject({ q: 2, by: "headless…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > a lone --fix-task with --by is refused, naming the lone form
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2664:20
    2662|     const before = answerRows(out).length;
    2663|     const r = await owner(root, out, "--fix-task=Q2=31");
    2664|     expect(r.code).toBe(2);
       |                    ^
    2665|     expect(`${r.err}${JSON.stringify(r.json)}`).toContain("--fix-task …
    2666|     expect(answerRows(out)).toHaveLength(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=owner and pending > --answer with --fix-task still requires --by=owner
AssertionError: expected '[bkit-decisions] missing required fla…' to contain '--answer needs --by=owner'

- Expected
+ Received

- --answer needs --by=owner
+ [bkit-decisions] missing required flag --by
+ undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2675:55
    2673|     const bare = await lone(root, out, "--answer=Q2=B", "--fix-task=Q2…
    2674|     expect(bare.code).toBe(2);
    2675|     expect(`${bare.err}${JSON.stringify(bare.json)}`).toContain("--ans…
       |                                                       ^
    2676|     expect(answerRows(out)).toEqual([]);
    2677|     const r = await owner(root, out, "--answer=Q2=B", "--fix-task=Q2=3…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > apply --fix-task alone on a file decisions check refuses writes no row and exits 6
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3163:22
    3161|       const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1…
    3162|       const r = await run(["decisions", "apply", ...flags(root), `--fi…
    3163|       expect(r.code).toBe(EXIT_BAD_DECISION);
       |                      ^
    3164|       expect(String(r.json.problem)).toContain("decision-counts");
    3165|       expect(answers(file)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause file and its decision-counts row > apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6
AssertionError: expected 2 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3204:22
    3202|       expect(checked.code).toBe(EXIT_BAD_DECISION);
    3203|       const r = await run(["decisions", "apply", ...flags(root), `--fi…
    3204|       expect(r.code).toBe(EXIT_BAD_DECISION);
       |                      ^
    3205|       expect(r.json.problem).toBe(checked.json.problem);
    3206|       expect(answers(file)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 186 passed (193)
   Start at  11:36:19
   Duration  34.07s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-11FZR5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
