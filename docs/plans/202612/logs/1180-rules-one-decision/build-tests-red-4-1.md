Enforced: true
Red: 7
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner" | red | failure: expected 'DECIDED' to be 'OPEN' // Object.is equality |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a resumed pause with nobody to ask stops again on its recorded Stop" | passed-accepted | passes; accepted by the tests step: the headless Stop row already reads back as the pause's answer; it guards the headless half of the owner direction |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner answer settles a pause whose automatic Stop stays listed" | passed-accepted | passes; accepted by the tests step: apply --by=owner already appends a second row after the automatic Stop at .bkit/core/engine/commands/workflow/decisions.ts; the test pins that it stays so |
| 13 | `.bkit/core/engine/commands/workflow/counters.test.ts` "grant gives the allowance for an owner answer at an ask:false pause" | red | failure: {"granted":false,"reason":"ask-off","value":2,"max":2,"grants":0}: expected 1 to be +0 // Object.is equality |
| 13 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build, debug and ship ask the stopped question on a live-session resume with ask false" | red | failure: build asks the stopped question on a live-session resume: expected [] to not deeply equal [] |
| 14 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "build Decision Pause routes a decisions counts exit 6 to fix its problem and retry" | red | failure: step 2's exit 6 route names `decisions counts`: expected false to be true // Object.is equality |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop" | red | failure: expected 'Stop' to be 'Decide' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision appended without --invocation is not attributed to the owner" | red | failure: [bkit-ledgers] appended 1 row(s) to docs/decisions.jsonl : expected [ 'owner' ] to not include 'owner' |
| 17 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decision row appended without --invocation is never stamped decided.by owner" | red | failure: an append with no verified invocation is refused: expected +0 not to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (177 tests | 2 failed) 7549ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 62ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 25ms
     ✓ refuses a file without Gate: FAIL or not OPEN 13ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 13ms
     ✓ refuses a loop file with an undecided item question 44ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 13ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 13ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 12ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 12ms
     ✓ decisions skip exits 1 when the Source changed header is missing 12ms
     ✓ decisions skip exits 1 when an item is not Accept 13ms
     ✓ decisions skip exits 1 when the loop question is not Decide 13ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 12ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 32ms
     ✓ decisions skip exits 2 for a missing file 12ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 30ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 39ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 31ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 31ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 19ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 74ms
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
     ✓ pending lists each assumed Accept nobody confirmed 69ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 103ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 54ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 98ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 56ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 40ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 86ms
     ✓ pending --defer keeps the answer and marks it needs-decision 89ms
     ✓ --defer letters the options in the deferral row 81ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 53ms
     ✓ refuses a malformed --month 19ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 12ms
     ✓ refuses Q1 when the engine file holds the loop question 13ms
     ✓ refuses a question line written with an en dash, naming the line 13ms
     ✓ refuses a question whose bold closes before the colon, naming the line 13ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 12ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 12ms
     ✓ accepts a correctly written question numbered Q10 14ms
     ✓ refuses a file with no question when the engine file holds no loop question 13ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 40ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 13ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 14ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 52ms
   ❯ bkit decisions counts (42)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 48ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 45ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 14ms
     ✓ check returns no loop display for a bare counts row 13ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 14ms
     ✓ counts appends a separate row when the last status line has no final newline 31ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 46ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 157ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 223ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 74ms
     ✓ counts does not promise a fix when no failing test fails on the base 45ms
     ✓ counts does not claim progress on a first round 46ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 48ms
     ✓ carries the attempt, max and progress numbers in the row's loop 48ms
     ✓ recommends Decide when the last round changed no source 45ms
     ✓ recommends Try again when the last round made progress 46ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 46ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 50ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 34ms
     ✓ prints the attempt, progress, base and loop question lines in show 49ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 52ms
     ✓ holistic limit pause prints the rounds run, never above max 50ms
     ✓ prints the group gate's failing tests per round for the verify loop 53ms
     ✓ --loop on an unknown trend says the limit is used up 58ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 57ms
     ✓ base check all in adopt mode adds the merge sentence 109ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 61ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 63ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 63ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 53ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 84ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 43ms
     × a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 58ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 61ms
     ✓ base check all says a gate still red after resume comes from this branch 60ms
     ✓ base check some names the split 61ms
     ✓ base check none keeps the trend and names the branch 63ms
     ✓ base check unknown keeps the trend and says why 65ms
     ✓ Try again is offered for every base verdict 485ms
     ✓ base check prints how many failing tests are also red on base 118ms
     ✓ a missing or malformed base check is a usage error that names the problem 38ms
     ✓ --loop needs --file 19ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 57ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 75ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 35ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 35ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 34ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 71ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 70ms
     ✓ refuses an --answer that is not Q{n} and an option letter 35ms
     ✓ refuses --reason as an unknown flag 43ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 106ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 23ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 23ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 22ms
     ✓ prints an old single-file decision's in-file answers 22ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 49ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 48ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 48ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 47ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 44ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 54ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 54ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 57ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 22ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 21ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 47ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 20ms
     ✓ headless apply writes no row when the loop question was built for a different question count 19ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 68ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 18ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 20ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 21ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 20ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 21ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 20ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 21ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 50ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 49ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 39ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 52ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 40ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 40ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 39ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 42ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 41ms
     ✓ sets why to headless under GITHUB_ACTION 37ms
     ✓ refuses a point of another workflow or an unknown point 17ms
     ✓ refuses an empty or multi-line field and writes nothing 50ms
     ✓ exits 3 and writes nothing when the status file is missing 31ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 46ms
   ✓ bkit decisions record --from-grill (6)
     ✓ writes one row per assumed grill answer, each needing confirmation 38ms
     ✓ writes nothing and exits 0 for None. 30ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 32ms
     ✓ refuses a malformed assumed line and writes no row at all 33ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 17ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 40ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 53ms
     ✓ writes the loop answer alone on Try again 40ms
     ✓ writes no row for a hard blocker 39ms
     ✓ refuses a missing --point and writes nothing 18ms
     ✓ refuses a point outside build 18ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 18ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 43ms
     ✓ strict new recommendation checks preserve both historical pause layouts 155ms
     ✓ headless apply and record carry the step 117ms
     ✓ assumed grill rows keep each question's reason 39ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 167ms
     ✓ generated loop recommendations carry a deciding step 58ms
   ❯ a pause whose loop took an automatic Stop (3)
     × a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 42ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 42ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 55ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions counts > a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop
AssertionError: expected 'Stop' to be 'Decide' // Object.is equality

Expected: "Decide"
Received: "Stop"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:2281:36
    2279|     const r = await countsAt(root, current, status, "--source-changed=…
    2280|     expect(r.code).toBe(0);
    2281|     expect(r.json.loopRecommended).toBe("Decide");
       |                                    ^
    2282|     expect(countsRows(logs).at(-1)).toMatchObject({
    2283|       loop: { recommended: "Decide", options: ["Try again", "Decide"] …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause whose loop took an automatic Stop > a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner
AssertionError: expected 'DECIDED' to be 'OPEN' // Object.is equality

Expected: "OPEN"
Received: "DECIDED"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3936:33
    3934|     const answers = await run(["decisions", "answers", `--file=${out}`…
    3935|     expect(answers.code).toBe(0);
    3936|     expect(answers.json.status).toBe("OPEN");
       |                                 ^
    3937|     expect(answers.json.items[0]).toMatchObject({ q: 1, answer: null }…
    3938|     expect(openDecision(logs, root, "build", 1)).toMatchObject({ statu…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 175 passed (177)
   Start at  11:35:15
   Duration  7.81s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NFdztc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/counters.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/counters.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts (91 tests | 1 failed) 1439ms
   ✓ bkit counters derive (12)
     ✓ next = count + 1, current = count, count = count 3ms
     ✓ current refuses 0 (the step's own row is missing); count allows it 1ms
     ✓ counts only the active run: a fresh run starts at attempt 1 1ms
     ✓ counters isolate by group 1ms
     ✓ rejects an empty or non-integer --group instead of silently counting every group 1ms
     ✓ a decision row never resets the count, and --since is refused 1ms
     ✓ de-dupes: distinct parentSha = two attempts, byte-identical replay = one 1ms
     ✓ treats a step name with shell metacharacters as data 1ms
     ✓ exits 3 on a missing file and 2 on an unknown position 1ms
     ✓ counts only DONE rows: a FAILED row is not an attempt 1ms
     ✓ a build resumed after an interleaved finished debug run keeps its run and its budget 1ms
     ✓ a paused run keeps counting after another workflow's run interleaves 1ms
   ✓ bkit counters run (6)
     ✓ is 1 before any run, and stays the same across the run's own start row 1ms
     ✓ is n+1 after a finished run, and a resume keeps its number 1ms
     ✓ an interleaved debug run leaves the paused build run in progress 0ms
     ✓ is n+1 after a FAILED run too 0ms
     ✓ counts only this workflow's runs; a union-merge duplicate is one run 1ms
     ✓ exits 3 on a missing file 0ms
   ✓ bkit counters route (10)
     ✓ continues at the cap and below 0ms
     ✓ exits 1 one over the cap, naming the counter on stderr 0ms
     ✓ a max of 0 lets value 0 through and stops value 1 0ms
     ✓ refuses value "" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "abc" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "1.5" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "-1" (exit 2, nothing on stdout) 0ms
     ✓ refuses an empty or non-integer max with nothing on stdout 0ms
     ✓ takes the max from an ask point with --point 10ms
     ✓ needs exactly one of --max and --point 0ms
   ✓ bkit counters route --of (6)
     ✓ derives the value from the active run's DONE rows of the step 1ms
     ✓ counts one group's rows with --group 1ms
     ✓ exits 4 when :current finds the step's own row missing 0ms
     ✓ sums the DONE rows of several steps with <step>,<step>:count 1ms
     ✓ refuses a step list off :count, a repeated step, or an empty list entry 1ms
     ✓ needs exactly one of --value and --of, and --file with --workflow for --of 1ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 294ms
     ✓ reads ask and the limit from bkit.workflows 27ms
     ✓ an invalid limit or ask takes its default 18ms
     ✓ takes the limit the run froze at its start, not package.json's live value 1ms
     ✓ reads package.json when the run froze no limit for the point 38ms
     ✓ holistic fix rounds count within the run without a reset 83ms
     ✓ build.holistic falls back to the package.json setting when the run's frozen limits lack it 19ms
     ✓ max --point takes the run's frozen limit with --file and --workflow, else package.json 20ms
     ✓ a headless run never asks 20ms
   ❯ bkit counters grant (5)
     ✓ grants one more full allowance at the used-up limit, and route counts it 80ms
     ✓ grants nothing below the limit, and nothing when nobody can agree 46ms
     × grant gives the allowance for an owner answer at an ask:false pause 27ms
     ✓ a grant raises only the loop it was given for 36ms
     ✓ counts grants of the active run only, unless --all-runs 38ms
   ✓ bkit counters progress (19)
     ✓ reports a falling count as closing and recommends another round 11ms
     ✓ loop progress prints the same nextStrategy as status route 10ms
     ✓ reports the same count as stuck and a rising count as worse 19ms
     ✓ leaves codeChanged null when git cannot compare the rounds 10ms
     ✓ judges codeChanged on source only, from the rounds' parent commits 169ms
     ✓ a round with no count reports unknown and no recommendation 11ms
     ✓ does not compare a CI round with a local gate round 1ms
     ✓ compares the last round with the earliest round of the same scope 11ms
     ✓ measures minutesPerRound over all rounds, not only the compared same-scope ones 11ms
     ✓ reports each round's scope 1ms
     ✓ judges codeChanged between the compared same-scope rounds 155ms
     ✓ trendLine names an unknown count instead of claiming no fewer failures 11ms
     ✓ trendLine says the rounds ran different tests 1ms
     ✓ a scope with a line break adds no line to the loop question 0ms
     ✓ trendLine for a fall without a code change says no source code changed 124ms
     ✓ trendLine for the same count states both counts 11ms
     ✓ trendLine prefers different scopes over a missing count 1ms
     ✓ --since-clean over unscoped holistic rounds still compares them 10ms
     ✓ exits 3 on a missing file 0ms
   ✓ loopProgress with a gate (7)
     ✓ adds the group gate's failing tests to each verify round 11ms
     ✓ a red gate row with no failure count makes the round unknown 1ms
     ✓ a red gate row with 0 counted failures makes the round unknown 1ms
     ✓ a verify round whose gate did not run adds no gate failures 1ms
     ✓ a not-run gate then a red gate has no trend 1ms
     ✓ a gate that ran and counted 0 reads 0 beside a not-run round that reads ? 1ms
     ✓ a red gate then a verify round with no gate run has no trend 1ms
   ✓ loopProgress with the holistic gate (4)
     ✓ holistic loop progress adds the holistic gate's failing tests to each round 11ms
     ✓ a clean holistic verify whose gate is red stays a round of the open loop 11ms
     ✓ a clean holistic verify with no gate row stays a round of the open loop 11ms
     ✓ a gate-mixed trend line names the holistic gate, not the group gate 1ms
   ✓ loopTrend (2)
     ✓ a fall without a code change is stuck, not closing 0ms
     ✓ a missing count is unknown, not stuck 0ms
   ✓ bkit counters max (2)
     ✓ returns one point's limit and ask setting, or every point as set 37ms
     ✓ refuses an unknown point 1ms
   ✓ bkit counters rows (5)
     ✓ counts rows of the type since the active run's workflow-started row 1ms
     ✓ an engine-action row between counted rows is not counted 0ms
     ✓ a resumed run does not inherit a crashed run's rows (no workflow-finished between) 0ms
     ✓ route --rows derives the value from typed rows of the active run 1ms
     ✓ starts at 1 on a fresh run, and refuses a bad position or a missing log 0ms
   ✓ bkit counters correction (2)
     ✓ shares correction budget across candidate operations and honors specific limits 2ms
     ✓ refuses a reused correction candidate id with different rows 1ms
   ✓ bkit counters --since-clean retired from route and grant (2)
     ✓ route refuses --since-clean as an unknown flag 1ms
     ✓ grant refuses --since-clean as an unknown flag 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > bkit counters grant > grant gives the allowance for an owner answer at an ask:false pause
AssertionError: {"granted":false,"reason":"ask-off","value":2,"max":2,"grants":0}: expected 1 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 1

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:770:56
    768|     ]);
    769|     const granted = await grant(answered, off);
    770|     expect(granted.code, JSON.stringify(granted.json)).toBe(0);
       |                                                        ^
    771|     expect(granted.json).toMatchObject({
    772|       granted: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 90 passed (91)
   Start at  11:35:24
   Duration  1.84s (tests 85%, import 9%, transform 5%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oJIOF0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (77 tests | 2 failed) 70ms
   ✓ 1. no bare *_ATTEMPT token and no counter arithmetic in workflow prose (22)
     ✓ .bkit/core/workflows/bkit-build.md: no bare *_ATTEMPT token in non-fenced prose 3ms
     ✓ .bkit/core/workflows/bkit-build.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ .bkit/core/workflows/bkit-debug.md: no bare *_ATTEMPT token in non-fenced prose 1ms
     ✓ .bkit/core/workflows/bkit-debug.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ .bkit/core/workflows/bkit-plan.md: no bare *_ATTEMPT token in non-fenced prose 1ms
     ✓ .bkit/core/workflows/bkit-plan.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 0ms
     ✓ .bkit/core/workflows/bkit-design.md: no bare *_ATTEMPT token in non-fenced prose 1ms
     ✓ .bkit/core/workflows/bkit-design.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ .bkit/core/workflows/bkit-ship.md: no bare *_ATTEMPT token in non-fenced prose 1ms
     ✓ .bkit/core/workflows/bkit-ship.md: no arithmetic on a {X_ATTEMPT} placeholder in prose 1ms
     ✓ negative control — the rules fire on known-bad lines and exempt only true placeholders (12)
       ✓ bare-token rule fires on: Init counters: `VERIFY_ATTEMPT` = 0 0ms
       ✓ bare-token rule fires on: Increment `TEST_ATTEMPT` + 1 0ms
       ✓ bare-token rule fires on: `GAPS_REMEDIATE_ATTEMPT` < 1 0ms
       ✓ bare-token rule fires on: `NORMAL_ATTEMPT` > 1 0ms
       ✓ bare-token rule fires on: `SOAK_ATTEMPT` reset to 0 0ms
       ✓ bare-token rule fires on: cost `${TEST_ATTEMPT}` in prose 0ms
       ✓ bare-token rule fires on: Hold `value` as `VERIFY_ATTEMPT` + 1 0ms
       ✓ bare-token rule fires on: **If** `TEST_ATTEMPT` is held **and** `TEST_ATTEMPT` = 2 0ms
       ✓ arithmetic rule fires on: Next attempt is `{TEST_ATTEMPT}` + 1 0ms
       ✓ arithmetic rule fires on: Increment {VERIFY_ATTEMPT} 0ms
       ✓ does NOT fire on a bare {VERIFY_ATTEMPT} placeholder or a MAX_TEST_ATTEMPT name 0ms
       ✓ does NOT fire on a hold target or a held check 0ms
   ✓ 2. ask points: none dead, none unknown (10)
     ✓ design.grill is read by --point= in a workflow fence 2ms
     ✓ build.verify is read by --point= in a workflow fence 2ms
     ✓ build.holistic is read by --point= in a workflow fence 1ms
     ✓ build.challenge is read by --point= in a workflow fence 1ms
     ✓ build.tests is read by --point= in a workflow fence 2ms
     ✓ debug.fix is read by --point= in a workflow fence 1ms
     ✓ debug.soak is read by --point= in a workflow fence 1ms
     ✓ ship.merge is read by --point= in a workflow fence 1ms
     ✓ every point a workflow passes by --point= exists 2ms
     ✓ the cloud router reads both debug limits from bkit.workflows 1ms
   ✓ 3. commit cadence — every counted step commits in-block or is explicitly exempted (5)
     ✓ non-vacuity: the counted steps are enumerated from the corpus, and there are several 2ms
     ✓ real corpus: every counted step commits in-block or is exempted 6ms
     ✓ the exemption list is current: each entry is a counted step whose row block really does not commit 3ms
     ✓ RED-PROOF: removing debug-run-tests from the exemption list reds the audit (real corpus) 5ms
     ✓ RED-PROOF: a fake counted step with --commit=none and no exemption reds the audit 0ms
   ✓ 4. completeness — every block that routes on or writes a counter derives it in-block (13)
     ✓ non-vacuity: counters are discovered from the corpus (route names and derive targets) 0ms
     ✓ real corpus: no block reads a counter it does not derive, or routes/writes a held placeholder 2ms
     ✓ MERGE_ATTEMPT counts ship-merge-pr rows plus ship-gate-refusal rows through `bkit counters route` 1ms
     ✓ real corpus: no counter is derived by raw jq over status.jsonl 1ms
     ✓ RED-PROOF: a counter derived by a raw jq length count reds the completeness rule 0ms
     ✓ RED-PROOF (shape): echo "$TEST_ATTEMPT" reds the rule in a non-deriving block 0ms
     ✓ RED-PROOF (shape): echo $TEST_ATTEMPT reds the rule in a non-deriving block 0ms
     ✓ RED-PROOF (shape): echo "${TEST_ATTEMPT}" reds the rule in a non-deriving block 0ms
     ✓ RED-PROOF (shape): "{BKIT}" steps finish --step=build-run-tests --attempt="${TEST_ATTEMPT}" reds the rule in a non-deriving block 0ms
     ✓ RED-PROOF (shape): "{BKIT}" counters route --name=TEST_ATTEMPT --value=$TEST_ATTEMPT --point=build.tests reds the rule in a non-deriving block 0ms
     ✓ RED-PROOF: a held placeholder on a routing or row-writing flag reds the rule 0ms
     ✓ RED-PROOF: deriving a DIFFERENT counter does not excuse a bare read 0ms
     ✓ does not flag a block deriving THEN reading its own counter, nor a $MAX_ reference 0ms
   ✓ 5. no $(( )) arithmetic on a counter — positions are the command's job (2)
     ✓ real corpus: no counter appears inside $(( )) 2ms
     ✓ RED-PROOF: the #58 off-by-one shape reds; arithmetic on a MAX_ threshold does not 0ms
   ✓ 6. mapping — each block derives the RIGHT counter, not merely a counter (4)
     ✓ real corpus: every deriving + row-writing block maps correctly 2ms
     ✓ the map is current: every entry is a deriving row block in the corpus 2ms
     ✓ RED-PROOF: a derive pointed at the wrong step reds the rule 0ms
     ✓ RED-PROOF: a deriving block whose row-step is absent from the map reds the rule 0ms
   ✓ 7. arithmetic-injection sink — no raw jq field reaches $(( )) (3)
     ✓ real corpus: no raw (non-length, non-tonumber-coerced) jq extraction feeds $(( )) 1ms
     ✓ RED-PROOF: fires on a raw jq -r field feeding $(( )) 0ms
     ✓ negative controls: a `| length` count and a `(tonumber? // 0)` coercion are not flagged 0ms
   ✓ 8. every bash block routing on $DEBUG_MODE reads it from bkit status route in-block (5)
     ✓ .bkit/core/workflows/bkit-build.md: every fence expanding $DEBUG_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-debug.md: every fence expanding $DEBUG_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-plan.md: every fence expanding $DEBUG_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-design.md: every fence expanding $DEBUG_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-ship.md: every fence expanding $DEBUG_MODE assigns it from status route 0ms
   ✓ 8. every bash block routing on $PUSH_MODE reads it from bkit status route in-block (5)
     ✓ .bkit/core/workflows/bkit-build.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-debug.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-plan.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-design.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
     ✓ .bkit/core/workflows/bkit-ship.md: every fence expanding $PUSH_MODE assigns it from status route 0ms
   ✓ 9. holistic loop wiring (build Step 10) (2)
     ✓ holistic rounds route and grant on build.holistic within the run 1ms
     ✓ holistic report and fix log names carry the run number 0ms
   ❯ 10. unattended loops and used-up limits take their recommendation (Decision order) (6)
     ✓ a headless tests-loop Stop reaches the handover 0ms
     ✓ build exhausted limits take their recommendation without asking 1ms
     ✓ build and debug unattended loops and used-up limits take their recommendation 1ms
     × build Decision Pause routes a decisions counts exit 6 to fix its problem and retry 4ms
     × build, debug and ship ask the stopped question on a live-session resume with ask false 1ms
     ✓ the soak switch is recorded as a decision 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 10. unattended loops and used-up limits take their recommendation (Decision order) > build Decision Pause routes a decisions counts exit 6 to fix its problem and retry
AssertionError: step 2's exit 6 route names `decisions counts`: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:923:80
    921|     );
    922|     expect(stepLine, "step 2 routes an exit 6 to fix and retry").toBeD…
    923|     expect(names(stepLine!), "step 2's exit 6 route names `decisions c…
       |                                                                                ^
    924|     // The resume rewrite: the exit 6 line sits under the sub-step tha…
    925|     const resume = text.slice(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 10. unattended loops and used-up limits take their recommendation (Decision order) > build, debug and ship ask the stopped question on a live-session resume with ask false
AssertionError: build asks the stopped question on a live-session resume: expected [] to not deeply equal []

Compared values have no visual difference.

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:943:83
    941|       lines(text).filter((l) => matchesAll(l, /resum/i, live, asks, as…
    942|     const build = resumeAsk(wf("build"), /`?ask`? = false|ask: false|`…
    943|     expect(build, "build asks the stopped question on a live-session r…
       |                                                                                   ^
    944|     const debug = resumeAsk(wf("debug"), /`LOOP_ASK` = false/);
    945|     expect(debug, "debug asks the Loop Question on a live-session resu…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 75 passed (77)
   Start at  11:35:27
   Duration  270ms (tests 56%, setup 21%, import 11%, transform 10%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-y3Htjm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (165 tests | 2 failed) 24850ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 211ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 188ms
     ✓ brand-new untracked ledger is staged and committed 161ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 150ms
     ✓ path containing a space is staged and committed 155ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 132ms
     ✓ staging failure: exit 4 and no commit is created, no false success 118ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 160ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 91ms
     ✓ a --month that is not six digits is refused and commits nothing 76ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 175ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 124ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 108ms
     ✓ --mode=stage stages the sweep but creates no commit 133ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 398ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 205ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 179ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 107ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 108ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 107ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 32ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 32ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 33ms
     ✓ root that is not a directory or not a repo exits 3 8ms
     ✓ --root defaults to the working directory 133ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 209ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 184ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 148ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 216ms
     ✓ commits a deleted literal file and a filename beginning with two dots 251ms
     ✓ commits a new dangling symlink as one file 175ms
     ✓ refuses removed directories and staged directory replacements without changing the index 135ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 162ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 53ms
     ✓ a path outside the checkout exits 6 with nothing committed 71ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 136ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 67ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 223ms
     ✓ --path records its commit on the run's record, like every other commit mode 367ms
     ✓ a recorded ledger commits only the rows the run appended 449ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 555ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 481ms
     ✓ commitBookkeeping refuses when a recorded path changed 270ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 354ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 351ms
     ✓ under --mode=commit counts the squashed paths as something to commit 329ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 217ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 142ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 228ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 152ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 117ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 104ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 96ms
     ✓ carries untracked ledgers too 101ms
     ✓ keeps rows on separate lines when the destination has no final newline 111ms
     ✓ src that is not a git repo exits 3 10ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 221ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 288ms
     ✓ a source file in the range: exit 7, path listed 240ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 159ms
     ✓ only-bookkeeping refuses --month=* from the command line 176ms
     ✓ another FID's plan file in the range: exit 7 232ms
     ✓ from not an ancestor of to: exit 7 221ms
     ✓ unknown commit exits 3; a missing flag exits 2 143ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 82ms
     ✓ append keeps a row's own repo 69ms
     ✓ append refuses a supplied ts 55ms
     ✓ append refuses a supplied schema or bkit 76ms
     ✓ append refuses a flat top-level field the top section moved into by 57ms
     ✓ append writes nothing when one row is invalid 63ms
     ✓ append refuses a row whose kind is not the ledger's 51ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 73ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 116ms
     ✓ append bumps a round-second mint 80ms
     ✓ append refuses an empty rows file 51ms
     ✓ append refuses an unknown or issues ledger 55ms
     ✓ append refuses a writer not listed for the kind 149ms
     ✓ append starts a new line when the ledger lacks its final newline 85ms
     ✓ append creates the ledger and its directory 82ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 81ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 113ms
     ✓ append replaces a supplied firstTs / updates with the computed values 85ms
     ✓ append continues the count from a compacted winner 93ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 88ms
     ✓ append writes status OPEN on a friction row given none 83ms
     ✓ append writes status OPEN on a deferral row given none 90ms
     ✓ append writes status OPEN on a failure row given none 91ms
     ✓ append keeps a given status next to a defaulted one 82ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2764ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 73ms
     ✓ --ledger narrows the run to one ledger 16ms
     ✓ --dry-run counts without writing 16ms
     ✓ a second run changes nothing 33ms
     ✓ refuses an unknown --ledger with a usage error 1ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 17ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 2ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 1ms
     ✓ refuses a Key that names a closed row 2ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 3ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 2ms
     ✓ passes on None 2ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 2ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 2ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 1ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 2ms
     ✓ reads a backticked key with a note in round brackets in the same entry 2ms
     ✓ keeps a sentence of prose unfilled 1ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 127ms
     ✓ triage keeps an out-of-goal deferral exempt 169ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 123ms
     ✓ triage keeps an own-cycle deferral exempt 123ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 232ms
     ✓ triage marks an unjustified deferral lazy 148ms
     ✓ triage writes an unjustified row with a minted ts 162ms
     ✓ triage writes no row for a closed deferral 133ms
     ✓ triage reports an adjudicated unjustified row outside exempt 122ms
     ✓ triage ignores another feature's deferral rows 164ms
     ✓ triage writes nothing when the FID has no deferral row 126ms
     ✓ triage refuses a plan with no task blocks 170ms
     ✓ triage refuses a plan whose task blocks do not parse 164ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 140ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 144ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 483ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 312ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 366ms
     ✓ lands a standalone corrected candidate and reports the spend 264ms
     ✓ the correction-events file has mode 0600 258ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 248ms
     ✓ issues the same operation for rows whose keys are reordered 270ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 69ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 69ms
     ✓ query --brief leaves out a field the stored row does not carry 59ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 58ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 57ms
     ✓ a negative --cursor offset is refused 58ms
     ✓ marks a page with a next cursor as not clean 65ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 66ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 175ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 110ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 111ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 111ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 378ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 84ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 193ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 218ms
     ✓ is invisible to the record listing and removes by fid 274ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 196ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 157ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 69ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 68ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 53ms
   ❯ bkit ledgers append --ledger=decisions provenance (5)
     ✓ append records step and goal in decided 123ms
     ✓ real ledger append refuses supplied attribution without changing bytes 136ms
     × a decision appended without --invocation is not attributed to the owner 99ms
     × a decision row appended without --invocation is never stamped decided.by owner 95ms
     ✓ Integration: append to the run summary (1)
       ✓ real appended decision revisions reach only their run summary after resume 879ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > a decision appended without --invocation is not attributed to the owner
AssertionError: [bkit-ledgers] appended 1 row(s) to docs/decisions.jsonl
: expected [ 'owner' ] to not include 'owner'
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3957:11
    3955|       written.map((row) => (row.decided as { by?: string } | undefined…
    3956|       res.err,
    3957|     ).not.toContain("owner");
       |           ^
    3958|   });
    3959|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > a decision row appended without --invocation is never stamped decided.by owner
AssertionError: an append with no verified invocation is refused: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3967:78
    3965|       ["--step=3"],
    3966|     );
    3967|     expect(res.code, "an append with no verified invocation is refused…
       |                                                                              ^
    3968|     expect(rowsIfAny(r).filter((x) => x.key === "plan-update-pick")).t…
    3969|     expect(JSON.stringify(rowsIfAny(r))).not.toMatch(/"decided":\{"by"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 163 passed (165)
   Start at  11:35:28
   Duration  25.21s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dXtGJ9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
