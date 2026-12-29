Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses settled-questions files with subheadings or an empty section instead of silently exiting 0" | red | failure: expected +0 to be 2 // Object.is equality |
| 14 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding" | red | failure: expected exit 2 for SUPERSEDED key compacted-superseded: expected +0 to be 2 // Object.is equality |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo" | red | failure: error leaked secret "secret" for https:///user:secret@example.com/docs: expected 'undefined[bkit-decisions] --evidence …' not to contain 'secret' |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR" | red | failure: EISDIR: illegal operation on a directory, read |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors" | red | failure: expected exit 2 for https://example.com/docs?token=tok_secret_123: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 156ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (207 tests | 5 failed) 12729ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 53ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 22ms
     ✓ refuses a file without Gate: FAIL or not OPEN 12ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 11ms
     ✓ refuses a loop file with an undecided item question 30ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 11ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 92ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 11ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 61ms
     ✓ decisions skip exits 1 when the Source changed header is missing 62ms
     ✓ decisions skip exits 1 when an item is not Accept 82ms
     ✓ decisions skip exits 1 when the loop question is not Decide 81ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 59ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 140ms
     ✓ decisions skip exits 2 for a missing file 11ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 29ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 38ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 31ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 27ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 21ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 61ms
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
     ✓ pending lists each assumed Accept nobody confirmed 42ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 90ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 39ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 82ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 46ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 38ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 77ms
     ✓ pending --defer keeps the answer and marks it needs-decision 73ms
     ✓ --defer letters the options in the deferral row 70ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 48ms
     ✓ refuses a malformed --month 14ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 10ms
     ✓ refuses Q1 when the engine file holds the loop question 10ms
     ✓ refuses a question line written with an en dash, naming the line 10ms
     ✓ refuses a question whose bold closes before the colon, naming the line 10ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 10ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 10ms
     ✓ accepts a correctly written question numbered Q10 11ms
     ✓ refuses a file with no question when the engine file holds no loop question 10ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 29ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 10ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 10ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 41ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 28ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 26ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 10ms
     ✓ check returns no loop display for a bare counts row 10ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 10ms
     ✓ counts appends a separate row when the last status line has no final newline 23ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 26ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 168ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 157ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 48ms
     ✓ counts does not promise a fix when no failing test fails on the base 32ms
     ✓ counts does not claim progress on a first round 34ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 130ms
     ✓ carries the attempt, max and progress numbers in the row's loop 28ms
     ✓ recommends Decide when the last round changed no source 133ms
     ✓ recommends Try again when the last round made progress 153ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 30ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 28ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 124ms
     ✓ prints the attempt, progress, base and loop question lines in show 29ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 30ms
     ✓ holistic limit pause prints the rounds run, never above max 28ms
     ✓ prints the group gate's failing tests per round for the verify loop 29ms
     ✓ --loop on an unknown trend says the limit is used up 28ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 27ms
     ✓ base check all in adopt mode adds the merge sentence 67ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 29ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 29ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 28ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 27ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 55ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 49ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 24ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 29ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 26ms
     ✓ base check all says a gate still red after resume comes from this branch 27ms
     ✓ base check some names the split 30ms
     ✓ base check none keeps the trend and names the branch 29ms
     ✓ base check unknown keeps the trend and says why 26ms
     ✓ Try again is offered for every base verdict 218ms
     ✓ base check prints how many failing tests are also red on base 56ms
     ✓ a missing or malformed base check is a usage error that names the problem 23ms
     ✓ --loop needs --file 11ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 36ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 41ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 19ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 19ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 24ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 54ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 55ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 50ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 38ms
     ✓ --answer with --fix-task still requires --by=owner 21ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 59ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 11ms
     ✓ refuses an --answer that is not Q{n} and an option letter 22ms
     ✓ refuses --reason as an unknown flag 30ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 64ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 12ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 12ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 11ms
     ✓ prints an old single-file decision's in-file answers 11ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 25ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 24ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 26ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 26ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 24ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 36ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 33ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 32ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 11ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 12ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 26ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 11ms
     ✓ headless apply writes no row when the loop question was built for a different question count 10ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 41ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 10ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 10ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 10ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 11ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 11ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 11ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 11ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 11ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 27ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 30ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 24ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 57ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 26ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 26ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 25ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 24ms
   ❯ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 23ms
     ✓ sets why to headless under GITHUB_ACTION 22ms
     ✓ refuses a point of another workflow or an unknown point 11ms
     ✓ refuses an empty or multi-line field and writes nothing 30ms
     ✓ exits 3 and writes nothing when the status file is missing 20ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 28ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 78ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 57ms
     ✓ accepts goal: evidence only for a goal under Project Goals 40ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 32ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 53ms
     × refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 28ms
     × refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 26ms
     × redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 15ms
     × refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 21ms
     × refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 28ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 26ms
     ✓ writes nothing and exits 0 for None. 19ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 19ms
     ✓ refuses a malformed assumed line and writes no row at all 20ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 11ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 55ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 26ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 38ms
     ✓ writes the loop answer alone on Try again 27ms
     ✓ writes no row for a hard blocker 30ms
     ✓ refuses a missing --point and writes nothing 11ms
     ✓ refuses a point outside build 10ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 11ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 23ms
     ✓ strict new recommendation checks preserve both historical pause layouts 104ms
     ✓ headless apply and record carry the step 78ms
     ✓ assumed grill rows keep each question's reason 24ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 100ms
     ✓ generated loop recommendations carry a deciding step 30ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 53ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 56ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 62ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 53ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 238ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 152ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1466ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 746ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 836ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 557ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 659ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 451ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 702ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 201ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 103ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 24ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses settled-questions files with subheadings or an empty section instead of silently exiting 0
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3985:36
    3983|       ].join("\n"),
    3984|     );
    3985|     expect(leadingSubheading.code).toBe(2);
       |                                    ^
    3986|     expect(fs.readFileSync(status, "utf-8")).toBe(before);
    3987|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding
AssertionError: expected exit 2 for SUPERSEDED key compacted-superseded: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4120:69
    4118|     for (const stale of ["compacted-superseded", "overturned-decision"…
    4119|       const r = await run([...base, `--evidence=${stale}`], root);
    4120|       expect(r.code, `expected exit 2 for SUPERSEDED key ${stale}`).to…
       |                                                                     ^
    4121|       const text = `${JSON.stringify(r.json)}${r.err}`;
    4122|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo
AssertionError: error leaked secret "secret" for https:///user:secret@example.com/docs: expected 'undefined[bkit-decisions] --evidence …' not to contain 'secret'

- Expected
+ Received

- secret
+ undefined[bkit-decisions] --evidence https:///user:secret@example.com/docs must not contain embedded URL credentials
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4172:72
    4170|       expect(text).toMatch(/evidence/i);
    4171|       for (const secret of secrets) {
    4172|         expect(text, `error leaked secret "${secret}" for ${url}`).not…
       |                                                                        ^
    4173|       }
    4174|       expect(fs.readFileSync(status, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR
Error: EISDIR: illegal operation on a directory, read
 ❯ readText .bkit/core/engine/commands/workflow/decisions.ts:111:13
    109| const readText = (file: string) => {
    110|   if (!fs.existsSync(file)) throw new CommandError(EXIT.USAGE, `${file…
    111|   return fs.readFileSync(file, "utf-8");
       |             ^
    112| };
    113|
 ❯ Object.run .bkit/core/engine/commands/workflow/decisions.ts:1212:56
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:996:29
 ❯ run .bkit/core/engine/commands/workflow/decisions.test.ts:38:22
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4192:28

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors
AssertionError: expected exit 2 for https://example.com/docs?token=tok_secret_123: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:4272:52
    4270|     for (const { url, secrets } of credUrls) {
    4271|       const r = await run([...base, `--evidence=${url}`], root);
    4272|       expect(r.code, `expected exit 2 for ${url}`).toBe(2);
       |                                                    ^
    4273|       const text = `${JSON.stringify(r.json)}${r.err}`;
    4274|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 202 passed (207)
   Start at  07:37:18
   Duration  13.10s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4mx2bW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
