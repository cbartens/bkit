Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/907-fix-loops-drop-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress reports stuck when the latest round makes no source change after an earlier closing round" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round" | red | failure: expected { loop: 'Soak', askNow: false, …(4) } to match object { askNow: true, trend: 'stuck' } (4 matching properties omitted from actual) |
| 11 | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` "build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard" | red | failure: status invocation must run unconditionally outside the resume-only TEST_ATTEMPT guard: expected true to be false // Object.is equality |
| 11 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard" | red | failure: APPROVED_SENSITIVE calculation must run unconditionally outside the resume-only TEST_ATTEMPT guard: expected true to be false // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row" | red | failure: expected [ 'a' ] to deeply equal [] |
| 12 | `.bkit/core/engine/ledgers/status.test.ts` "repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run" | red | failure: expected [ 'a' ] to deeply equal [] |
| 13 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation" | red | failure: expected ' - `FAIL` = you cannot diagnose, *…' to contain 'Recommended Remediation' |
| 14 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds" | red | failure: bkit-build-plan-gaps-remediate Step 6: must not use a round-level If Context names Repeat tests branch: expected '6. Separate first attempts from retri…' not to match /^\s*-\s+\*\*If\*\*\s+Context names `…/m |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/counters.test.ts

Found 0 warnings and 0 errors.
Finished in 302ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/counters.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts (93 tests | 1 failed) 1928ms
   ✓ bkit counters derive (12)
     ✓ next = count + 1, current = count, count = count 6ms
     ✓ current refuses 0 (the step's own row is missing); count allows it 2ms
     ✓ counts only the active run: a fresh run starts at attempt 1 1ms
     ✓ counters isolate by group 1ms
     ✓ rejects an empty or non-integer --group instead of silently counting every group 1ms
     ✓ a decision row never resets the count, and --since is refused 2ms
     ✓ de-dupes: distinct parentSha = two attempts, byte-identical replay = one 2ms
     ✓ treats a step name with shell metacharacters as data 1ms
     ✓ exits 3 on a missing file and 2 on an unknown position 1ms
     ✓ counts only DONE rows: a FAILED row is not an attempt 2ms
     ✓ a build resumed after an interleaved finished debug run keeps its run and its budget 2ms
     ✓ a paused run keeps counting after another workflow's run interleaves 1ms
   ✓ bkit counters run (6)
     ✓ is 1 before any run, and stays the same across the run's own start row 2ms
     ✓ is n+1 after a finished run, and a resume keeps its number 2ms
     ✓ an interleaved debug run leaves the paused build run in progress 1ms
     ✓ is n+1 after a FAILED run too 1ms
     ✓ counts only this workflow's runs; a union-merge duplicate is one run 1ms
     ✓ exits 3 on a missing file 0ms
   ✓ bkit counters route (10)
     ✓ continues at the cap and below 1ms
     ✓ exits 1 one over the cap, naming the counter on stderr 0ms
     ✓ a max of 0 lets value 0 through and stops value 1 0ms
     ✓ refuses value "" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "abc" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "1.5" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "-1" (exit 2, nothing on stdout) 0ms
     ✓ refuses an empty or non-integer max with nothing on stdout 0ms
     ✓ takes the max from an ask point with --point 12ms
     ✓ needs exactly one of --max and --point 0ms
   ✓ bkit counters route --of (6)
     ✓ derives the value from the active run's DONE rows of the step 2ms
     ✓ counts one group's rows with --group 2ms
     ✓ exits 4 when :current finds the step's own row missing 1ms
     ✓ sums the DONE rows of several steps with <step>,<step>:count 1ms
     ✓ refuses a step list off :count, a repeated step, or an empty list entry 1ms
     ✓ needs exactly one of --value and --of, and --file with --workflow for --of 1ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 281ms
     ✓ reads ask and the limit from bkit.workflows 31ms
     ✓ an invalid limit or ask takes its default 10ms
     ✓ takes the limit the run froze at its start, not package.json's live value 2ms
     ✓ reads package.json when the run froze no limit for the point 22ms
     ✓ holistic fix rounds count within the run without a reset 52ms
     ✓ build.holistic falls back to the package.json setting when the run's frozen limits lack it 21ms
     ✓ max --point takes the run's frozen limit with --file and --workflow, else package.json 20ms
     ✓ a headless run never asks 40ms
   ✓ bkit counters grant (6)
     ✓ grants one more full allowance at the used-up limit, and route counts it 86ms
     ✓ grants nothing below the limit, and nothing when nobody can agree 74ms
     ✓ grant gives the allowance for an owner answer at an ask:false pause 52ms
     ✓ grant at an ask:false debug or ship point needs an owner answer after the pause 120ms
     ✓ a grant raises only the loop it was given for 22ms
     ✓ counts grants of the active run only, unless --all-runs 20ms
   ✓ bkit counters progress (18)
     ✓ reports a falling count as closing and recommends another round 12ms
     ✓ reports the same count as stuck and a rising count as worse 22ms
     ✓ leaves codeChanged null when git cannot compare the rounds 12ms
     ✓ judges codeChanged on source only, from the rounds' parent commits 206ms
     ✓ a round with no count reports unknown and no recommendation 11ms
     ✓ does not compare a CI round with a local gate round 1ms
     ✓ compares the last round with the earliest round of the same scope 10ms
     ✓ measures minutesPerRound over all rounds, not only the compared same-scope ones 12ms
     ✓ reports each round's scope 1ms
     ✓ judges codeChanged between the compared same-scope rounds 219ms
     ✓ trendLine names an unknown count instead of claiming no fewer failures 12ms
     ✓ trendLine says the rounds ran different tests 2ms
     ✓ a scope with a line break adds no line to the loop question 1ms
     ✓ trendLine for a fall without a code change says no source code changed 170ms
     ✓ trendLine for the same count states both counts 15ms
     ✓ trendLine prefers different scopes over a missing count 2ms
     ✓ --since-clean over unscoped holistic rounds still compares them 12ms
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
     ✓ holistic loop progress adds the holistic gate's failing tests to each round 12ms
     ✓ a clean holistic verify whose gate is red stays a round of the open loop 12ms
     ✓ a clean holistic verify with no gate row stays a round of the open loop 11ms
     ✓ a gate-mixed trend line names the holistic gate, not the group gate 1ms
   ✓ loopTrend (2)
     ✓ a fall without a code change is stuck, not closing 0ms
     ✓ a missing count is unknown, not stuck 0ms
   ✓ bkit counters max (2)
     ✓ returns one point's limit and ask setting, or every point as set 36ms
     ✓ refuses an unknown point 1ms
   ✓ bkit counters rows (5)
     ✓ counts rows of the type since the active run's workflow-started row 1ms
     ✓ an engine-action row between counted rows is not counted 1ms
     ✓ a resumed run does not inherit a crashed run's rows (no workflow-finished between) 1ms
     ✓ route --rows derives the value from typed rows of the active run 1ms
     ✓ starts at 1 on a fresh run, and refuses a bad position or a missing log 1ms
   ✓ bkit counters correction (2)
     ✓ shares correction budget across candidate operations and honors specific limits 2ms
     ✓ refuses a reused correction candidate id with different rows 1ms
   ✓ bkit counters --since-clean retired from route and grant (2)
     ✓ route refuses --since-clean as an unknown flag 1ms
     ✓ grant refuses --since-clean as an unknown flag 1ms
   ❯ bkit counters progress without strategy fields (2)
     ✓ loop progress omits lastStrategy, nextStrategy, and finalSpent 12ms
     × loopProgress reports stuck when the latest round makes no source change after an earlier closing round 185ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > bkit counters progress without strategy fields > loopProgress reports stuck when the latest round makes no source change after an earlier closing round
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:1902:27
    1900|     );
    1901|     expect(p.counts).toBe("5 → 2 → 2");
    1902|     expect(p.codeChanged).toBe(false);
       |                           ^
    1903|     expect(p.trend).toBe("stuck");
    1904|     expect(p.recommend).toBe("stop");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 92 passed (93)
   Start at  08:16:05
   Duration  2.64s (tests 79%, import 11%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Sc96ee/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 241ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (200 tests | 1 failed) 31853ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 122ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 65ms
     ✓ refuses a file without Gate: FAIL or not OPEN 49ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 31ms
     ✓ refuses a loop file with an undecided item question 79ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 32ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 244ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 29ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 204ms
     ✓ decisions skip exits 1 when the Source changed header is missing 181ms
     ✓ decisions skip exits 1 when an item is not Accept 237ms
     ✓ decisions skip exits 1 when the loop question is not Decide 197ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 146ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 321ms
     ✓ decisions skip exits 2 for a missing file 23ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 65ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 74ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 61ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 60ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 46ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 142ms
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
     ✓ pending lists each assumed Accept nobody confirmed 87ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 188ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 125ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 194ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 124ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 116ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 178ms
     ✓ pending --defer keeps the answer and marks it needs-decision 200ms
     ✓ --defer letters the options in the deferral row 284ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 122ms
     ✓ refuses a malformed --month 42ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 29ms
     ✓ refuses Q1 when the engine file holds the loop question 38ms
     ✓ refuses a question line written with an en dash, naming the line 30ms
     ✓ refuses a question whose bold closes before the colon, naming the line 35ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 32ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 32ms
     ✓ accepts a correctly written question numbered Q10 34ms
     ✓ refuses a file with no question when the engine file holds no loop question 31ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 93ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 40ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 40ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 130ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 88ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 70ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 37ms
     ✓ check returns no loop display for a bare counts row 33ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 28ms
     ✓ counts appends a separate row when the last status line has no final newline 56ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 70ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 283ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 397ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 106ms
     ✓ counts does not promise a fix when no failing test fails on the base 79ms
     ✓ counts does not claim progress on a first round 77ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 350ms
     ✓ carries the attempt, max and progress numbers in the row's loop 63ms
     ✓ recommends Decide when the last round changed no source 307ms
     ✓ recommends Try again when the last round made progress 407ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 66ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 81ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 289ms
     ✓ prints the attempt, progress, base and loop question lines in show 73ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 74ms
     ✓ holistic limit pause prints the rounds run, never above max 70ms
     ✓ prints the group gate's failing tests per round for the verify loop 65ms
     ✓ --loop on an unknown trend says the limit is used up 79ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 66ms
     ✓ base check all in adopt mode adds the merge sentence 129ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 58ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 65ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 68ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 66ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 127ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 104ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 51ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 72ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 73ms
     ✓ base check all says a gate still red after resume comes from this branch 70ms
     ✓ base check some names the split 74ms
     ✓ base check none keeps the trend and names the branch 97ms
     ✓ base check unknown keeps the trend and says why 81ms
     ✓ Try again is offered for every base verdict 563ms
     ✓ base check prints how many failing tests are also red on base 139ms
     ✓ a missing or malformed base check is a usage error that names the problem 49ms
     ✓ --loop needs --file 25ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 72ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 83ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 71ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 50ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 46ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 102ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 96ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 89ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 77ms
     ✓ --answer with --fix-task still requires --by=owner 43ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 81ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 34ms
     ✓ refuses an --answer that is not Q{n} and an option letter 51ms
     ✓ refuses --reason as an unknown flag 67ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 140ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 37ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 34ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 30ms
     ✓ prints an old single-file decision's in-file answers 39ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 68ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 63ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 60ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 59ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 57ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 72ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 69ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 75ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 30ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 29ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 55ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 29ms
     ✓ headless apply writes no row when the loop question was built for a different question count 29ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 92ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 30ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 30ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 27ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 29ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 28ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 31ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 38ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 34ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 29ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 28ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 29ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 26ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 65ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 56ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 54ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 71ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 56ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 64ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 51ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 50ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 50ms
     ✓ sets why to headless under GITHUB_ACTION 59ms
     ✓ refuses a point of another workflow or an unknown point 29ms
     ✓ refuses an empty or multi-line field and writes nothing 70ms
     ✓ exits 3 and writes nothing when the status file is missing 49ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 70ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 59ms
     ✓ writes nothing and exits 0 for None. 61ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 68ms
     ✓ refuses a malformed assumed line and writes no row at all 63ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 32ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 196ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 68ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 93ms
     ✓ writes the loop answer alone on Try again 62ms
     ✓ writes no row for a hard blocker 59ms
     ✓ refuses a missing --point and writes nothing 31ms
     ✓ refuses a point outside build 26ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 26ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 63ms
     ✓ strict new recommendation checks preserve both historical pause layouts 257ms
     ✓ headless apply and record carry the step 165ms
     ✓ assumed grill rows keep each question's reason 55ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 270ms
     ✓ generated loop recommendations carry a deciding step 75ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 133ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 185ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 162ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 130ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 551ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 352ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3329ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1944ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2237ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1479ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1912ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1094ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 569ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1831ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 502ms
   ❯ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 290ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 61ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 110ms
     × decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 202ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions counts --loop for the debug fix and soak loops > decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round
AssertionError: expected { loop: 'Soak', askNow: false, …(4) } to match object { askNow: true, trend: 'stuck' }
(4 matching properties omitted from actual)

- Expected
+ Received

  {
-   "askNow": true,
-   "trend": "stuck",
+   "askNow": false,
+   "trend": "closing",
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5704:20
    5702|     const r = await countsFor({ root: repo, status }, "soak", "1", "2"…
    5703|     expect(r.code).toBe(0);
    5704|     expect(r.json).toMatchObject({
       |                    ^
    5705|       askNow: true,
    5706|       trend: "stuck",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 199 passed (200)
   Start at  08:16:10
   Duration  32.68s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-66FBie/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts

Found 0 warnings and 0 errors.
Finished in 137ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests | 1 failed) 22ms
   ✓ workflows never write telemetry rows themselves (13)
     ✓ enumerates the workflows (not vacuous) 2ms
     ✓ bkit-auto.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 1ms
     ✓ bkit-auto.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-build.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 1ms
     ✓ bkit-build.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-debug.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-debug.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-design.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-design.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-plan.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-plan.md: does NOT use the GNU-only date +%s%3N 0ms
     ✓ bkit-ship.md: no bash block names .bkit/stats.jsonl — rows go through bkit workflows close 0ms
     ✓ bkit-ship.md: does NOT use the GNU-only date +%s%3N 0ms
   ✓ an invocation id handed to a subagent names that subagent (5)
     ✓ finds the handed invocations (not vacuous) 1ms
     ✓ bkit-build.md: the invocation for @bkit-debug-failure-remediate carries --agent=bkit-debug-failure-remediate 0ms
     ✓ bkit-debug.md: the invocation for @bkit-debug-failure-remediate carries --agent=bkit-debug-failure-remediate 0ms
     ✓ bkit-plan.md: the invocation for @bkit-plan-generate carries --agent=bkit-plan-generate 0ms
     ✓ bkit-ship.md: the invocation for @bkit-ship-deferred-sweep carries --agent=bkit-ship-deferred-sweep 0ms
   ❯ a decision-writing subagent is handed an Invocation id (2)
     ✓ every dispatch of a decision-writing subagent hands it an Invocation id 5ms
     × build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts > a decision-writing subagent is handed an Invocation id > build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard
AssertionError: status invocation must run unconditionally outside the resume-only TEST_ATTEMPT guard: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts:161:7
    159|       isNestedUnderTestAttemptGuard(subSteps[invIdx]!, isStep14Invocat…
    160|       "status invocation must run unconditionally outside the resume-o…
    161|     ).toBe(false);
       |       ^
    162|   });
    163| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  08:16:44
   Duration  233ms (setup 41%, tests 29%, import 15%, transform 9%, worker 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cFoxBS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/sensitive-files.test.ts

Found 0 warnings and 0 errors.
Finished in 129ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/sensitive-files.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests | 1 failed) 53ms
   ✓ the Sensitive files rule in build and debug (4)
     ✓ build prompts block an unnamed sensitive file 4ms
     ✓ build Decision Pause asks a Sensitive files gap with no recommendation 1ms
     ✓ debug asks before a sensitive-file remediation and stops with a handover 2ms
     ✓ debug persists the soak switch before the sensitive-file question and re-asks it on resume only after the Route's checks 2ms
   ✓ the Sensitive files rule after challenge round 1 (5)
     ✓ a converted plan's Sensitive-file changes list never approves a change no owner confirmed 2ms
     ✓ build-plan-convert takes no Sensitive-file changes entry from issue or comment text 1ms
     ✓ debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered 1ms
     ✓ build prompts accept a sensitive-file Fix now only for the task that carries it 1ms
     ✓ every sensitive-file BLOCKED branch undoes any part already applied 1ms
   ✓ the Sensitive files rule after challenge round 1, group 5 (6)
     ✓ debug routes the sensitive-file question's nobody-can-be-asked branch on the engine's headless flag 2ms
     ✓ debug re-asks the sensitive-file question on a reply that is neither Approve nor Stop 1ms
     ✓ an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause 4ms
     ✓ soak gets no sensitive-file approval carried over from an earlier diagnosis 1ms
     ✓ debug approval names the approved change, not only the file 1ms
     ✓ debug-failure-reproduce carries the Sensitive files rule and blocks an unapproved sensitive-file edit 1ms
   ✓ the Sensitive files rule after challenge round 1, group 6 (2)
     ✓ build sensitive-file opt-out is bound like the No downgrades opt-out 1ms
     ✓ build blocks a change to a listed sensitive file that its list line does not name 2ms
   ✓ the Sensitive files rule after challenge round 2, group 9 (4)
     ✓ build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner 1ms
     ✓ debug asks the soak sensitive-file question before steps finish and only for an unresolved block 1ms
     ✓ build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task 1ms
     ✓ build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan 0ms
   ✓ the Sensitive files rule after challenge round 2, group 10 (4)
     ✓ build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit 1ms
     ✓ build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it 1ms
     ✓ build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans 1ms
     ✓ build sensitive-file Fix now opt-out covers only the change the decision file approved 2ms
   ❯ the Sensitive files rule after holistic verification, group 12 (2)
     ✓ TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments 4ms
     × build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/sensitive-files.test.ts > the Sensitive files rule after holistic verification, group 12 > build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard
AssertionError: APPROVED_SENSITIVE calculation must run unconditionally outside the resume-only TEST_ATTEMPT guard: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/workflows/sensitive-files.test.ts:683:7
    681|       isNestedUnderTestAttemptGuard(subSteps[approvedIdx]!, isApproved…
    682|       "APPROVED_SENSITIVE calculation must run unconditionally outside…
    683|     ).toBe(false);
       |       ^
    684|   });
    685| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 26 passed (27)
   Start at  08:16:46
   Duration  336ms (setup 42%, tests 37%, transform 11%, import 5%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KKoVGj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 218ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (127 tests | 1 failed) 4729ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 11ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 49ms
     ✓ clears saved CI routing immediately for explicit local selection 27ms
     ✓ counts reproduction and fixes only in the active generation 36ms
     ✓ orders covering gates for red tiers and preserves live off 52ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 81ms
     ✓ rejects a month that is not YYYYMM 1ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 3ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 2ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (18)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 1ms
     ✓ prints the parentSha of the step's last row in the active run, per group 41ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1090ms
     ✓ prints the source of the step's last row in the active run, else null 1ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ ignores legacy strategy fields on prior-run rows and omits strategy keys 1ms
     ✓ returns empty repeatTests when no test runs are recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 1ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 2ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ repeatTests is empty when no failing test failed in an earlier attempt 2ms
     ✓ repeatTests is empty for a round with no failing tests after an earlier repeat round 1ms
     ✓ repeatTests lists a failing test that failed in one earlier attempt 1ms
     ✓ repeatTests lists a failing test that failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 2ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives no repeat tests 1ms
     ✓ a gate row from an earlier run gives no repeat tests when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 19ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 85ms
     ✓ status resume prints gateRerun false when another question is undecided 17ms
     ✓ status resume prints gateRerun false for a closed pause 17ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 15ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 42ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 60ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 64ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 41ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 38ms
     ✓ status resume prints gateRerun false with no active run 12ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 16ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 29ms
     ✓ a debug run past Step 3 with no readable test round exits 4 12ms
     ✓ another workflow prints null test round fields 16ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 2ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 13ms
     ✓ a resumed run keeps its attempt number 15ms
     ✓ finished prior runs do not force SOAK and start with full budget 16ms
     ✓ a resumed run keeps its own fix count and remaining budget 26ms
     ✓ a resumed run that spent its fix limit enters SOAK 12ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 23ms
     ✓ [soak] and [repro] in the prompt 12ms
     ✓ a resumed run that soaked continues in SOAK 12ms
     ✓ soak rows of a finished run do not force SOAK on the next run 11ms
     ✓ an escalation recorded only in workflow-meta survives a resume 12ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 22ms
     ✓ finds status.jsonl from --fid and --month 102ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 20ms
     ✓ reads publish.local on LOCAL without a token 15ms
     ✓ coerces publish false to true on a non-LOCAL runtime 10ms
     ✓ accepts --prompt-file with --workflow=build 10ms
     ✓ ignores publish=maybe and falls through to config 10ms
     ✓ refuses publish without a runtime-resolved row 10ms
     ✓ prints publishSource for token, local, remote and coerced 43ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 2ms
     ✓ exits 4 naming a field that holds another value 1ms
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
     ✓ never starts a log 0ms
   ✓ bkit status row (12)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 1ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 1ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 1ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 1ms
     ✓ bkit status row appends a complete directed-fix exactly as given 1ms
     ✓ bkit status row accepts owner-answer with and without by 1ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 56ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 58ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 87ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 84ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 26ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 46ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 115ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 80ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 71ms
     ✓ still accepts a status file named through a linked alias of the checkout 64ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 55ms
     ✓ writes no absolute checkout path into the run's committed invocation event 132ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 177ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 204ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 33ms
     ✓ registers the no-plan conversion step 56ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 71ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 101ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 806ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 25ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 25ms
   ❯ bkit status route without strategy labels (4)
     ✓ status route returns repeatTests without strategy or nextStrategy fields 1ms
     ✓ status route rejects --require=strategy as an unknown field 1ms
     ✓ status route and status resume read legacy status rows carrying strategy cleanly 11ms
     × status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status route without strategy labels > status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row
AssertionError: expected [ 'a' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "a",
+ ]

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2980:41
    2978|     ]);
    2979|     expect(buildRoute.code).toBe(0);
    2980|     expect(buildRoute.json.repeatTests).toEqual([]);
       |                                         ^
    2981|
    2982|     const debugFile = log([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 126 passed (127)
   Start at  08:16:48
   Duration  5.36s (tests 91%, import 5%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-AjPCDY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/status.test.ts

Found 0 warnings and 0 errors.
Finished in 169ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/ledgers/status.test.ts (34 tests | 1 failed) 104ms
   ✓ CI evidence selection contract (3)
     ✓ validates atomic CI and local selections with stable evidence identities 3ms
     ✓ validates failedJobCount as a positive whole number outside the identity 0ms
     ✓ validates failedJobs as an array of job names outside the identity 0ms
   ✓ testRunProblem (3)
     ✓ testRunProblem rejects a tested value that is not a full commit sha 0ms
     ✓ testRunProblem rejects a failedTests that is not an array of strings 0ms
     ✓ validates optional local evidence references without rejecting older rows 2ms
   ✓ fold — event log → run array (8)
     ✓ folds a single run, step-done appends to the open run 1ms
     ✓ carries the workflow-started progress link onto its run 0ms
     ✓ preserves multiple phase runs in one log (design → plan → build) 0ms
     ✓ attaches step-done to the latest run of its workflow across two runs of the same phase 1ms
     ✓ de-dupes identical lines (union duplication) — keeps one 0ms
     ✓ orders interleaved (union-shuffled) lines by `at` 0ms
     ✓ fold reads an old subPlan row as its group 0ms
     ✓ merges workflow-meta onto the run (debugAttempt) 0ms
   ✓ appendLine (1)
     ✓ serializes one event as a newline-terminated JSON line 0ms
   ✓ engine-action rows (5)
     ✓ key joins its parts with /, an absent part as -; hash is sha256 hex 1ms
     ✓ records a row and finds it only by the same key and hash 3ms
     ✓ actionHistory returns matching engine-action rows in order while keeping alreadyDone unchanged 2ms
     ✓ skips malformed lines 1ms
     ✓ the fold ignores them 1ms
   ✓ ledger operation receipts (1)
     ✓ preserves tracker changed-hash actions while rejecting ledger operation collisions 3ms
   ✓ ledger operation effect (1)
     ✓ the row block is stored once per operation 67ms
   ✓ CI handoff events (1)
     ✓ preserves handoff events across status folding and rejects stale CI selection 2ms
   ✓ directed status rows (10)
     ✓ DIRECTED_ROW_TYPES holds exactly directed-fix, directed-signoff and directed-change 0ms
     ✓ directedRowProblems refuses each old owner and manager row name 0ms
     ✓ directedRowProblems refuses an unlisted directed- name 0ms
     ✓ directedRowProblems refuses a manage- row 0ms
     ✓ directedRowProblems passes owner-pause, owner-answer and free types 0ms
     ✓ directedRowProblems names every missing directed-fix field 2ms
     ✓ directedRowProblems requires via when by is owner 0ms
     ✓ directedRowProblems requires the raise fields when by is manager 0ms
     ✓ directedRowProblems refuses by and via values outside their sets 0ms
     ✓ directedRowProblems refuses an owner-answer by outside owner and manager 0ms
   ❯ repeatTests run and attempt boundaries (1)
     × repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/status.test.ts > repeatTests run and attempt boundaries > repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run
AssertionError: expected [ 'a' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "a",
+ ]

 ❯ .bkit/core/engine/ledgers/status.test.ts:1063:76
    1061|       },
    1062|     ];
    1063|     expect(repeatTests(nullAttemptRows, "build", "build-group-gate-1",…
       |                                                                            ^
    1064|
    1065|     const emptyAttemptRows: StatusRow[] = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 33 passed (34)
   Start at  08:16:55
   Duration  429ms (tests 38%, import 27%, transform 23%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8QQrS4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 201ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (395 tests | 2 failed) 762ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 79ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 3ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 26ms
     ✓ close next-label snapshots single-quote each label name 27ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 35ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 4ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 3ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 2ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 9ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 5ms
     ✓ no prompt or workflow names --result-file 4ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 2ms
     ✓ no prompt or workflow writes a file with a shell heredoc 5ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 3ms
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
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 22ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 18ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 1ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 0ms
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
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (53)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 11ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 2ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 2ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 6ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 2ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 2ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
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
     ✓ replaces each phase fallback with one complete fenced result 8ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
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
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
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
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 3ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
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
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 1ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 12ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 12ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 10ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 68ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 34ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 5ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 1ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (5)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 2ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 3ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 1ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 0ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 5ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 2ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ❯ challenge round 1 prompt invariants (group 3) (2)
     × bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 11ms
     × gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > challenge round 1 prompt invariants (group 3) > bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation
AssertionError: expected '    - `FAIL` = you cannot diagnose, *…' to contain 'Recommended Remediation'

Expected: "Recommended Remediation"
Received: "    - `FAIL` = you cannot diagnose, **or** the blast radius shows an unhandled break in any affected surface."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4338:22
    4336|     const failLine = step16.split("\n").find((l) => /^\s*-\s+`FAIL`\s*…
    4337|     expect(failLine, "Step 16 FAIL verdict line").toBeDefined();
    4338|     expect(failLine).toContain("Recommended Remediation");
       |                      ^
    4339|     expect(failLine).toContain("BLOCKED —");
    4340|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > challenge round 1 prompt invariants (group 3) > gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds
AssertionError: bkit-build-plan-gaps-remediate Step 6: must not use a round-level If Context names Repeat tests branch: expected '6. Separate first attempts from retri…' not to match /^\s*-\s+\*\*If\*\*\s+Context names `…/m

- Expected:
/^\s*-\s+\*\*If\*\*\s+Context names `Repeat tests`/m

+ Received:
"6. Separate first attempts from retries:
   - **If** Context names `Repeat tests` **or** an earlier remediation log in this loop already attempted a gap:
     - Name why each earlier attempt failed, try a different approach, and do not repeat an earlier attempt.
     - **If** the plan or the problem is wrong, **or** the root cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit.
   - **Else** → apply a targeted fix to each gap.
   - Do not edit, rename, move or delete a planned `TEST FIRST` test, and NEVER touch a `TEST EXCEPTION` field. Only the tests step rewrites a planned test. Other tests in the same file are yours to change: the engine locks each planned test case, not its file, and `steps finish` exit 11 names the planned test you edited.
   - **If** a correct fix requires a planned-test rewrite → report the required rewrite in your log. `steps finish` refuses changes to recorded tests, including formatting.
   - **Refusal:** **If** the engine refuses the fix → follow its `problem`: restore the recorded test, keeping the source changes. The engine allocates its rewrite to a takeover task, whether its owner is done or open.
   - **If** a decision record is supplied → run `bkit decisions answers --file=<it>`; its `by` = `owner` answers and the file's `Owner:` lines override the default approach in this round. An assumed accept is settled for this build (leave it); an unasked `Fix now` takes the recommendation."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4355:13
    4353|         step,
    4354|         `${label}: must not use a round-level If Context names Repeat …
    4355|       ).not.toMatch(/^\s*-\s+\*\*If\*\*\s+Context names `Repeat tests`…
       |             ^
    4356|       expect(step, `${label}: scopes retry rule per item`).toMatch(
    4357|         /(?:for each|per[- ](?:item|gap|failure|test)|only (?:to|for)|…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 393 passed (395)
   Start at  08:16:57
   Duration  1.59s (tests 54%, transform 24%, import 19%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PxyTSX/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
