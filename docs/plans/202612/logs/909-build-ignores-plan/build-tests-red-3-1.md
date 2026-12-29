Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/909-build-ignores-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses to route a From: plan pause answered Stop" | red | failure: expected +0 to be 6 // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause" | red | failure: expected 1 to be +0 // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/summary.test.ts` "ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed" | red | failure: expected 'CONCERNS' to be 'PASS' // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths" | red | failure: expected [ '909-$(echo PWN)', '909-valid-wt' ] to deeply equal [ '909-valid-wt' ] |
| 11 | `.bkit/core/engine/commands/workflow/plans.test.ts` "extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile" | red | failure: expected null not to be null |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1" | red | failure: expected true to be false // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW" | red | failure: expected true to be false // Object.is equality |
| 13 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl" | red | failure: expected { workflow: 'build', …(6) } to match object { type: 'decision-answer', …(2) } (4 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 299ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (202 tests | 2 failed) 31512ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 90ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 44ms
     ✓ refuses a file without Gate: FAIL or not OPEN 28ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 27ms
     ✓ refuses a loop file with an undecided item question 74ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 27ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 196ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 25ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 152ms
     ✓ decisions skip exits 1 when the Source changed header is missing 156ms
     ✓ decisions skip exits 1 when an item is not Accept 204ms
     ✓ decisions skip exits 1 when the loop question is not Decide 187ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 162ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 348ms
     ✓ decisions skip exits 2 for a missing file 25ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 66ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 71ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 57ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 59ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 43ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 136ms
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
     ✓ pending lists each assumed Accept nobody confirmed 92ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 166ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 85ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 145ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 94ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 75ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 153ms
     ✓ pending --defer keeps the answer and marks it needs-decision 145ms
     ✓ --defer letters the options in the deferral row 132ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 88ms
     ✓ refuses a malformed --month 31ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 21ms
     ✓ refuses Q1 when the engine file holds the loop question 23ms
     ✓ refuses a question line written with an en dash, naming the line 26ms
     ✓ refuses a question whose bold closes before the colon, naming the line 22ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 23ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 24ms
     ✓ accepts a correctly written question numbered Q10 25ms
     ✓ refuses a file with no question when the engine file holds no loop question 24ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 82ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 26ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 28ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 100ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 78ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 67ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 27ms
     ✓ check returns no loop display for a bare counts row 27ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 32ms
     ✓ counts appends a separate row when the last status line has no final newline 65ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 82ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 335ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 355ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 108ms
     ✓ counts does not promise a fix when no failing test fails on the base 65ms
     ✓ counts does not claim progress on a first round 62ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 303ms
     ✓ carries the attempt, max and progress numbers in the row's loop 69ms
     ✓ recommends Decide when the last round changed no source 297ms
     ✓ recommends Try again when the last round made progress 347ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 68ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 66ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 273ms
     ✓ prints the attempt, progress, base and loop question lines in show 57ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 54ms
     ✓ holistic limit pause prints the rounds run, never above max 59ms
     ✓ prints the group gate's failing tests per round for the verify loop 63ms
     ✓ --loop on an unknown trend says the limit is used up 63ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 63ms
     ✓ base check all in adopt mode adds the merge sentence 131ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 65ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 81ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 80ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 81ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 156ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 133ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 55ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 80ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 115ms
     ✓ base check all says a gate still red after resume comes from this branch 125ms
     ✓ base check some names the split 77ms
     ✓ base check none keeps the trend and names the branch 75ms
     ✓ base check unknown keeps the trend and says why 78ms
     ✓ Try again is offered for every base verdict 530ms
     ✓ base check prints how many failing tests are also red on base 129ms
     ✓ a missing or malformed base check is a usage error that names the problem 54ms
     ✓ --loop needs --file 27ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 84ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 91ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 43ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 41ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 42ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 94ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 89ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 87ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 75ms
     ✓ --answer with --fix-task still requires --by=owner 46ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 74ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 25ms
     ✓ refuses an --answer that is not Q{n} and an option letter 49ms
     ✓ refuses --reason as an unknown flag 61ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 137ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 29ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 29ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 26ms
     ✓ prints an old single-file decision's in-file answers 29ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 52ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 55ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 60ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 50ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 49ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 67ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 66ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 71ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 27ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 28ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 71ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 29ms
     ✓ headless apply writes no row when the loop question was built for a different question count 26ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 92ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 29ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 25ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 26ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 27ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 26ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 27ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 27ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 32ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 28ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 59ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 59ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 52ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 71ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 55ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 54ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 54ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 48ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 46ms
     ✓ sets why to headless under GITHUB_ACTION 53ms
     ✓ refuses a point of another workflow or an unknown point 25ms
     ✓ refuses an empty or multi-line field and writes nothing 67ms
     ✓ exits 3 and writes nothing when the status file is missing 43ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 68ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 58ms
     ✓ writes nothing and exits 0 for None. 50ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 48ms
     ✓ refuses a malformed assumed line and writes no row at all 50ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 25ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 137ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 50ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 69ms
     ✓ writes the loop answer alone on Try again 63ms
     ✓ writes no row for a hard blocker 61ms
     ✓ refuses a missing --point and writes nothing 26ms
     ✓ refuses a point outside build 26ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 26ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 52ms
     ✓ strict new recommendation checks preserve both historical pause layouts 220ms
     ✓ headless apply and record carry the step 158ms
     ✓ assumed grill rows keep each question's reason 53ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 244ms
     ✓ generated loop recommendations carry a deciding step 69ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 184ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 148ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 163ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 125ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 534ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 330ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3969ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2264ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2404ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1448ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1696ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1022ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 520ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1832ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 562ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 287ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 61ms
   ❯ From: plan Decision Pause routing and deferral (4)
     ✓ routes a settled From: plan pause to build-plan-current 111ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 168ms
     × refuses to route a From: plan pause answered Stop 87ms
     × decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 145ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > From: plan Decision Pause routing and deferral > refuses to route a From: plan pause answered Stop
AssertionError: expected +0 to be 6 // Object.is equality

- Expected
+ Received

- 6
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5620:25
    5618|
    5619|     const routed = await run(["decisions", "route", `--file=${out}`], …
    5620|     expect(routed.code).toBe(6);
       |                         ^
    5621|     expect(routed.json.route).toBeNull();
    5622|     expect(routed.json.problem).toMatch(/stop/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > From: plan Decision Pause routing and deferral > decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause
AssertionError: expected 1 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 1

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5651:32
    5649|     const pending = await run(["decisions", "pending", "--fid=7-x", "-…
    5650|     expect(pending.code).toBe(0);
    5651|     expect(pending.json.count).toBe(0);
       |                                ^
    5652|     expect(pending.json.items).toEqual([]);
    5653|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 200 passed (202)
   Start at  11:49:34
   Duration  32.16s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-L2yBsa/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 217ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (115 tests | 1 failed) 108ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 3ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (88)
     ✓ writes the header every reader expects, and the next step with the ref 4ms
     ✓ the summary lists tests that changed hands 2ms
     ✓ writes Publish: held when publish is false 1ms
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
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 1ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 2ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 7ms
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
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 1ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 1ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 1ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 0ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 0ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 1ms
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
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 1ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 2ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 2ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 1ms
       ✓ a holistic or challenge decision file clears no group rows 2ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
   ❯ buildSummary (24)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 1ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 2ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ❯ plan review verdict and Decisions Taken Without You (4)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 0ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 0ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       × ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > plan review verdict and Decisions Taken Without You > ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed
AssertionError: expected 'CONCERNS' to be 'PASS' // Object.is equality

Expected: "PASS"
Received: "CONCERNS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3142:25
    3140|         }),
    3141|       );
    3142|       expect(s.verdict).toBe("PASS");
       |                         ^
    3143|       expect(s.reasons).toEqual([]);
    3144|       expect(s.markdown).not.toContain("assumed item(s) the owner did …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 114 passed (115)
   Start at  11:50:33
   Duration  703ms (import 45%, transform 26%, tests 21%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QbwXS4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.test.ts

Found 0 warnings and 0 errors.
Finished in 186ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts (21 tests | 2 failed) 375ms
   ✓ parseWorkstreams (5)
     ✓ reads every WS block under the Suggested Workstreams heading, with its Requires 3ms
     ✓ stops at the next level-2 heading 0ms
     ✓ uses the last Suggested Workstreams section 0ms
     ✓ reads an inline Requires line directly under the heading 0ms
     ✓ no section, or no blocks in it, is an empty list 0ms
   ✓ parsePlans (4)
     ✓ reads Covers and Requires per plan 0ms
     ✓ reads inline Covers and Requires lines directly under the heading 0ms
     ✓ falls back to one plan per workstream 0ms
     ✓ stops at the next level-2 heading 0ms
   ✓ bkit plans parse (2)
     ✓ emits the plans and the workstreams 3ms
     ✓ zero workstreams exits 3 (the workflow's Failure Path) 1ms
   ✓ bkit plans comment (3)
     ✓ comment lists plans and their covered workstreams 14ms
     ✓ one plan is planned on this issue, with no filing line 10ms
     ✓ needs --owner-repo 1ms
   ❯ plan review summary and unreviewed listing (7)
     ✓ extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command 1ms
     ✓ extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked 0ms
     ✓ pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs 140ms
     ✓ bkit plans unreviewed prints count and per-plan owner-runnable review commands 13ms
     ✓ pendingPlanReviews tolerates malformed status.jsonl lines without throwing 24ms
     × pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 158ms
     × extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review summary and unreviewed listing > pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths
AssertionError: expected [ '909-$(echo PWN)', '909-valid-wt' ] to deeply equal [ '909-valid-wt' ]

- Expected
+ Received

  [
+   "909-$(echo PWN)",
    "909-valid-wt",
  ]

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:599:39
    597|
    598|     const pending = pendingPlanReviews(repo);
    599|     expect(pending.map((p) => p.fid)).toEqual(["909-valid-wt"]);
       |                                       ^
    600|
    601|     const parsed = spawnSync("sh", ["-c", `set -- ${pending[0]!.comman…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review summary and unreviewed listing > extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile
AssertionError: expected null not to be null
 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:625:28
    623|
    624|     const fenceMatch = /^\*\*Record your review:\*\* (`{2,})(.+)\1$/.e…
    625|     expect(fenceMatch).not.toBeNull();
       |                            ^
    626|     const cmd = fenceMatch![2]!.trim();
    627|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 19 passed (21)
   Start at  11:50:36
   Duration  720ms (tests 67%, import 15%, transform 11%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Hiq7Ks/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

Found 0 warnings and 0 errors.
Finished in 168ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (72 tests | 2 failed) 3090ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 9ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 2ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 4ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 2ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 1ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 2ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 3ms
     ✓ a pause whose loop answer is Try again reads DECIDED 4ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 2ms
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
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 2ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 0ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 2ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 3ms
     ✓ the row appended last wins even when its at is earlier 2ms
     ✓ a Decision line in a file with no Status header is not read as an answer 1ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 2ms
     ✓ a no-question file reads OPEN whatever Status line it carries 3ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 3ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 2ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 1ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 5ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 3ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 8ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 3ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 3ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 3ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 2ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 3ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 2ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 2ms
     ✓ a decision file with no readable question reads OPEN with questions 0 2ms
   ✓ pause settlement and live source change (9)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 16ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 332ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 267ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 188ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 252ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 626ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 432ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 147ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 704ms
   ❯ hasOwnerPlanReview (4)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 5ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 3ms
     × hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 7ms
     × hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > hasOwnerPlanReview > hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1123:66
    1121|       answerRow(1, "B", { workflow: "build", by: "owner", assumed: fal…
    1122|     ]);
    1123|     expect(hasOwnerPlanReview(read, "logs/status.jsonl", [rel])).toBe(…
       |                                                                  ^
    1124|   });
    1125|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > hasOwnerPlanReview > hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1143:78
    1141|       answerRow(1, "A", { workflow: "build", by: "owner", assumed: fal…
    1142|     ]);
    1143|     expect(hasOwnerPlanReview(first.read, "logs/status.jsonl", [first.…
       |                                                                              ^
    1144|
    1145|     const questionMismatch = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 70 passed (72)
   Start at  11:50:38
   Duration  3.38s (tests 96%, import 2%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-G778l5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 140ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (7 tests | 1 failed) 13211ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 710ms
   ✓ workflows summary documentation warnings (1)
     ✓ workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore 101ms
   ❯ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 631ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 3619ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 538ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4432ms
     × running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 3178ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > plan review reminders real-CLI integration > running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl
AssertionError: expected { workflow: 'build', …(6) } to match object { type: 'decision-answer', …(2) }
(4 matching properties omitted from actual)

- Expected
+ Received

  {
    "by": "owner",
-   "file": "docs/plans/202612/logs/909-wt/build-decision-1-1.md",
+   "file": ".worktrees/909-wt/docs/plans/202612/logs/909-wt/build-decision-1-1.md",
    "type": "decision-answer",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:625:25
    623|       .split("\n")
    624|       .map((line) => JSON.parse(line) as { type?: string; by?: string;…
    625|     expect(rows.at(-1)).toMatchObject({
       |                         ^
    626|       type: "decision-answer",
    627|       by: "owner",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  11:50:43
   Duration  14.00s (tests 96%, import 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TGp1TY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
