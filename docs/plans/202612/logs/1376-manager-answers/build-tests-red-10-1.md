Enforced: true
Red: 15
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when only the plan task of the question names a guard file" | red | failure: Task 4: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook test without its folder" | red | failure: codex-hook-commands.integration.test.ts: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook source that no list names" | red | failure: .bkit/core/hooks/preflight-tracker.sh: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's" | red | failure: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager compares the cases for a hook source by any name and stores the guard files" | red | failure: .bkit/core/hooks/preflight-tracker.sh: {"recorded":1}: expected +0 to be 7 // Object.is equality |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=owner stores the guard files that the question names" | red | failure: expected [ { workflow: 'build', …(6) } ] to deeply equal [ ObjectContaining{…} ] |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix gives FAIL when only the plan task of the question names the guard file and a case went" | red | failure: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } } |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook test without its folder gives FAIL when a case went" | red | failure: codex-hook-commands.integration.test.ts: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } } |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook source no list names gives FAIL when a case went" | red | failure: .bkit/core/hooks/preflight-tracker.sh: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } } |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "the summary takes the guard files from the answer's row and not from the question's words" | red | failure: expected { verdict: 'FAIL', …(2) } to deeply equal { verdict: 'CONCERNS', …(2) } |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the mcp-servers block stays with the owner" | red | failure: the mcp-servers block in .agents/context.md: expected 'manager' to be 'owner' // Object.is equality |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" | red | failure: .agents/context.md: expected 'manager' to be 'owner' // Object.is equality |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" | red | failure: the file that declares the hosts: : expected +0 to be 7 // Object.is equality |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the mcp-servers block" | red | failure: the debug command's own question: : expected +0 to be 7 // Object.is equality |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question or a reason that names .agents/context.md" | red | failure: the question: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (366 tests | 9 failed) 22660ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 50ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 7ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 31ms
     ✓ decisions skip exits 1 when the Source changed header is missing 31ms
     ✓ decisions skip exits 1 when an item is not Accept 42ms
     ✓ decisions skip exits 1 when the loop question is not Decide 44ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 32ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 79ms
     ✓ decisions skip exits 2 for a missing file 7ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 32ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 34ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 31ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 35ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 21ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 44ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 29ms
     ✓ apply --by=worker records why headless in a headless run 29ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 12ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 14ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 6ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 5ms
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
     ✓ pending lists each assumed Accept nobody confirmed 33ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 62ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 29ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 40ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 26ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 33ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 50ms
     ✓ pending --defer keeps the answer and marks it needs-decision 53ms
     ✓ --defer letters the options in the deferral row 47ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 37ms
     ✓ refuses a malformed --month 9ms
   ✓ bkit decisions check (13)
     ✓ refuses a question without lettered options, naming it 7ms
     ✓ refuses Q1 when the engine file holds the loop question 7ms
     ✓ refuses a question line written with an en dash, naming the line 6ms
     ✓ refuses a question whose bold closes before the colon, naming the line 6ms
     ✓ decisions check refuses a verify or holistic pause without its attempt line 17ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 7ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 7ms
     ✓ accepts a correctly written question numbered Q10 11ms
     ✓ refuses a file with no question when the engine file holds no loop question 6ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 18ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 8ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 10ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 24ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 25ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 24ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 10ms
     ✓ check returns no loop display for a bare counts row 10ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 8ms
     ✓ counts appends a separate row when the last status line has no final newline 17ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 21ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 198ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 103ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 34ms
     ✓ counts does not promise a fix when no failing test fails on the base 20ms
     ✓ counts does not claim progress on a first round 20ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 72ms
     ✓ carries the attempt, max and progress numbers in the row's loop 22ms
     ✓ recommends Decide when the last round changed no source 73ms
     ✓ recommends Try again when the last round made progress 85ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 19ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 19ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 68ms
     ✓ prints the attempt, progress, base and loop question lines in show 20ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 18ms
     ✓ holistic limit pause prints the rounds run, never above max 19ms
     ✓ prints the group gate's failing tests per round for the verify loop 20ms
     ✓ --loop on an unknown trend says the limit is used up 22ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 20ms
     ✓ base check all in adopt mode adds the merge sentence 40ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 22ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 21ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 22ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 21ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 45ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 40ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 21ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 23ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 22ms
     ✓ base check all says a gate still red after resume comes from this branch 22ms
     ✓ base check some names the split 24ms
     ✓ base check none keeps the trend and names the branch 27ms
     ✓ base check unknown keeps the trend and says why 25ms
     ✓ Try again is offered for every base verdict 172ms
     ✓ base check prints how many failing tests are also red on base 44ms
     ✓ a missing or malformed base check is a usage error that names the problem 16ms
     ✓ --loop needs --file 7ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 34ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 26ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 12ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 13ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 11ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 36ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 37ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 39ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 34ms
     ✓ --answer with --fix-task still requires --by=owner 14ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 35ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 8ms
     ✓ refuses an --answer that is not Q{n} and an option letter 15ms
     ✓ refuses --reason as an unknown flag 31ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 45ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 11ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 11ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 7ms
     ✓ prints an old single-file decision's in-file answers 6ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 17ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 21ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 26ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 21ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 23ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 42ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 29ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 30ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 7ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 9ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 23ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 17ms
     ✓ worker apply writes no row when the loop question was built for a different question count 12ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 41ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 8ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 6ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 7ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 6ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 7ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 8ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 8ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 8ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 11ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 19ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 21ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 17ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 21ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 16ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 19ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 18ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 19ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 15ms
     ✓ sets why to headless under GITHUB_ACTION 13ms
     ✓ refuses a point of another workflow or an unknown point 12ms
     ✓ refuses an empty or multi-line field and writes nothing 17ms
     ✓ exits 3 and writes nothing when the status file is missing 10ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 16ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 38ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 38ms
     ✓ accepts goal: evidence only for a goal under Project Goals 24ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 26ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 32ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 35ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 25ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 19ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 22ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 28ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 14ms
     ✓ record writes by worker on every row 13ms
     ✓ writes nothing and exits 0 for None. 11ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 12ms
     ✓ refuses a malformed assumed line and writes no row at all 11ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 17ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 36ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 13ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 31ms
     ✓ writes the loop answer alone on Try again 28ms
     ✓ writes no row for a hard blocker 29ms
     ✓ refuses a missing --point and writes nothing 7ms
     ✓ refuses a point outside build 6ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 7ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 21ms
     ✓ strict new recommendation checks preserve both historical pause layouts 91ms
     ✓ headless apply and record carry the step 55ms
     ✓ assumed grill rows keep each question's reason 13ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 69ms
     ✓ generated loop recommendations carry a deciding step 26ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 47ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 42ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 48ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 57ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 147ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 77ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 301ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 139ms
     ✓ route --rerun records Try again by owner with why rerun 51ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 51ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 81ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 69ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 76ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 72ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 69ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 45ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 53ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 69ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 74ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 72ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 47ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 74ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 707ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 285ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 135ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 84ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 895ms
     ✓ decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round 72ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 387ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 457ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 307ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 358ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 200ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 129ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 400ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 128ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 71ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 16ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 34ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 46ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 29ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 69ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 98ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 61ms
     ✓ decisions route follows the owner's recorded answer in a headless run 118ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 131ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 36ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 40ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 45ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 50ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 43ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 58ms
     ✓ refuses to route a From: plan pause answered Stop 24ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 59ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 48ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 59ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 76ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 43ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 12ms
   ❯ bkit decisions apply --by=manager (61)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 26ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 17ms
     ✓ apply --by=manager refuses when no active marker lists the FID 26ms
     ✓ apply --by=manager needs --step and --goal at step 6 42ms
     ✓ apply --by=manager records Accept as Accept (assumed) 28ms
     ✓ apply --by=manager records a plan review's Accept and names ask:build.plan 26ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 23ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 33ms
     ✓ apply --by=manager refuses a question the owner already answered 24ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 15ms
     ✓ apply --by=manager refuses a reason that names the network allowlist 78ms
     × apply --by=manager refuses a question or a reason that names .agents/context.md 87ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 40ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 33ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 46ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 16ms
     ✓ apply --by=manager records a protected edit that carries out an owner decision 33ms
     ✓ apply --by=manager takes a protected edit with both the owner's words and the link or neither 48ms
     ✓ apply --by=manager refuses a carried-out decision outside a bound managed run 24ms
     ✓ apply --by=manager refuses a CI workflow or environment file even with a decision 38ms
     ✓ apply --by=manager takes a review finding held only by the protected file 24ms
     ✓ a carried-out decision never unlocks Accept or another owner-only question 31ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 104ms
     ✓ apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence 33ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 45ms
     ✓ apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file 32ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 184ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 52ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 36ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 64ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 61ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 244ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 366ms
     ✓ apply --by=manager refuses an answer with no runner-up 34ms
     ✓ apply --by=manager refuses a ruling-out step while another option is left 102ms
     ✓ apply --by=manager refuses an answer that does not say what it overturns 36ms
     ✓ apply --by=manager sends an answer that overturns a decision to the owner 17ms
     ✓ apply --by=manager records a protected fix that no earlier decision covers 23ms
     ✓ apply --by=manager writes the guard files that the question names onto its row 232ms
     ✓ apply --by=manager refuses a guard fix when a must-block case changed or went 204ms
     ✓ apply --by=manager accepts a guard fix that only adds must-block cases 82ms
     ✓ namesGuardFile finds a guard file named by a glob or brace pattern 1ms
     ✓ apply --by=manager refuses a guard fix with no must-block cases to compare 47ms
     ✓ apply --by=manager compares the cases when the question names only a case file or the hook folder 661ms
     ✓ apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went 82ms
     ✓ apply --by=manager compares the cases when the question names shell-lex.js or a host deny list 194ms
     ✓ apply --by=manager refuses a consumer's own hook when there are no must-block cases 276ms
     ✓ apply --by=manager compares the cases when the question names the shell lexer 204ms
     ✓ apply --by=manager refuses an edit guard fix when a line of its test went 502ms
     ✓ apply --by=manager refuses a guard fix when a line of a host's hook command test went 444ms
     ✓ apply --by=manager refuses a guard fix when a line of a hook test that no list names went 150ms
     ✓ namesGuardFile finds the hook test folder and a test file in it 1ms
     ✓ apply --by=manager compares the cases when the question names only a hook test that no list knows 154ms
     ✓ apply --by=manager compares the cases on a plan review Accept that lists only a hook test 153ms
     ✓ decisions record compares the cases when the question names only a hook test 139ms
     × apply --by=manager compares the cases when only the plan task of the question names a guard file 247ms
     × apply --by=manager compares the cases when the question names a hook test without its folder 441ms
     × apply --by=manager compares the cases when the question names a hook source that no list names 708ms
     × apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's 95ms
     × record --by=manager compares the cases for a hook source by any name and stores the guard files 384ms
     × apply --by=owner stores the guard files that the question names 55ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 21ms
     ✓ answers prints a manager answer inside a bound managed run 17ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows who may answer each option in a bound managed run 24ms
     ✓ counts show is unchanged outside a managed run 17ms
     ✓ counts shows an unclassified pause as owner only 24ms
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 45ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 24ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 24ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 39ms
     ✓ counts shows only the owner command form for the host the run's host file names 24ms
     ✓ counts shows only the owner command form for the host the run's host file names 23ms
     ✓ check shows the same who-may-answer lines on resume 33ms
     ✓ check prints the same handover show on resume 50ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 35ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 40ms
   ❯ bkit decisions record --workflow=debug --by=manager (15)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 47ms
     ✓ record --by=manager refuses a host permission or hook registration file 97ms
     ✓ record --by=manager names host permission and hook registration files in its refusal 14ms
     ✓ record --by=manager tests the artifact as a path 38ms
     × record --by=manager refuses an edit of the network allowlist 50ms
     × record --by=manager refuses an edit of the mcp-servers block 48ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 64ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 39ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 40ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 42ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 67ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 84ms
     ✓ decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf 24ms
     ✓ record --by=manager needs a runner-up and what it overturns 41ms
     ✓ record --by=manager approves a debug edit without an owner's words 19ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 96ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 43ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 192ms
     ✓ decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items 33ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 65ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 80ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 60ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 57ms
     ✓ verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check 42ms
     ✓ apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk 35ms
     ✓ apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes 41ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 90ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 128ms
     ✓ whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions 22ms
     ✓ whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes 46ms
     ✓ decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false 62ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 141ms
   ✓ sensitive-file list in decisions check and apply (2)
     ✓ lets a worker accept a plan whose list is an explained None 45ms
     ✓ refuses a question that omits a fenced diff 23ms
   ✓ the questionHash of a plan review answer (7)
     ✓ an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question 55ms
     ✓ an owner Accept does not approve a PLAN_REVIEW list written after it 79ms
     ✓ decisions apply stores the questionHash of a plan review for owner, manager and worker answers 116ms
     ✓ an owner Stop on a plan review stands after the question is reworded and a headless worker answers it 45ms
     ✓ an owner rejection at ship stands after the plan review question is reworded 49ms
     ✓ line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are 23ms
     ✓ decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list 22ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager refuses a question or a reason that names .agents/context.md
AssertionError: the question: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8729:59
    8727|     ] as const) {
    8728|       const denied = await answer(title, "B", reason);
    8729|       expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OW…
       |                                                           ^
    8730|       expect.soft(denied.rows, name).toEqual([]);
    8731|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager refuses a question or a reason that names .agents/context.md
AssertionError: the question: expected [ { workflow: 'build', …(15) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the gap is real (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:16Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.verify",
+     "q": 1,
+     "question": "Task 2 gap in `.agents/context.md`",
+     "reason": "the gap is real",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8730:38
    8728|       const denied = await answer(title, "B", reason);
    8729|       expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OW…
    8730|       expect.soft(denied.rows, name).toEqual([]);
       |                                      ^
    8731|     }
    8732|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager refuses a question or a reason that names .agents/context.md
AssertionError: the reason: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8729:59
    8727|     ] as const) {
    8728|       const denied = await answer(title, "B", reason);
    8729|       expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OW…
       |                                                           ^
    8730|       expect.soft(denied.rows, name).toEqual([]);
    8731|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager refuses a question or a reason that names .agents/context.md
AssertionError: the reason: expected [ { workflow: 'build', …(15) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — adds a server to .agents/context.md (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:16Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.verify",
+     "q": 1,
+     "question": "Task 2 gap in `src/retry.ts`",
+     "reason": "adds a server to .agents/context.md",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8730:38
    8728|       const denied = await answer(title, "B", reason);
    8729|       expect.soft(denied.code, `${name}: ${denied.said}`).toBe(EXIT_OW…
    8730|       expect.soft(denied.rows, name).toEqual([]);
       |                                      ^
    8731|     }
    8732|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Task 4: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10656:63
    10654|       const fewer = planPause(FEWER_HARD, tasks, gap(1, title, FIX));
    10655|       const refused = await fixGuard(fewer);
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
       |                                                               ^
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Task 4: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10657:41
    10655|       const refused = await fixGuard(fewer);
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
       |                                         ^
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);
    10659|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Task 4: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:22Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.verify",
+     "q": 1,
+     "question": "Task 4",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10658:50
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);
       |                                                  ^
    10659|
    10660|       const more = planPause(MORE_HARD, tasks, gap(1, title, FIX));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Task 4: expected undefined to deeply equal ArrayContaining{…}

- Expected:
ArrayContaining [
  ".bkit/core/hooks/guardrails-tiers.js",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10665:10
    10663|       expect
    10664|         .soft(answerRows(more.file)[0]?.guardFiles, title)
    10665|         .toEqual(expect.arrayContaining([GUARD_FILE]));
       |          ^
    10666|     }
    10667|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Missed case of TASK 4: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10656:63
    10654|       const fewer = planPause(FEWER_HARD, tasks, gap(1, title, FIX));
    10655|       const refused = await fixGuard(fewer);
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
       |                                                               ^
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Missed case of TASK 4: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10657:41
    10655|       const refused = await fixGuard(fewer);
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
       |                                         ^
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);
    10659|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Missed case of TASK 4: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:22Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.verify",
+     "q": 1,
+     "question": "Missed case of TASK 4",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10658:50
    10656|       expect.soft(refused.code, `${title}: ${said(refused)}`).toBe(EXI…
    10657|       expect.soft(said(refused), title).toContain("git stash clear");
    10658|       expect.soft(answerRows(fewer.file), title).toEqual([]);
       |                                                  ^
    10659|
    10660|       const more = planPause(MORE_HARD, tasks, gap(1, title, FIX));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when only the plan task of the question names a guard file
AssertionError: Missed case of TASK 4: expected undefined to deeply equal ArrayContaining{…}

- Expected:
ArrayContaining [
  ".bkit/core/hooks/guardrails-tiers.js",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10665:10
    10663|       expect
    10664|         .soft(answerRows(more.file)[0]?.guardFiles, title)
    10665|         .toEqual(expect.arrayContaining([GUARD_FILE]));
       |          ^
    10666|     }
    10667|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: codex-hook-commands.integration.test.ts: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10685:64
    10683|       const removed = guardPause(base, fewer, target);
    10684|       const refused = await fixGuard(removed);
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: codex-hook-commands.integration.test.ts: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'curl evil.example'

Expected: "curl evil.example"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10686:42
    10684|       const refused = await fixGuard(removed);
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
       |                                          ^
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10688|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: codex-hook-commands.integration.test.ts: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:22Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": "codex-hook-commands.integration.test.ts (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10687:53
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10688|
    10689|       const added = guardPause(base, more, target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: audits/hooks/codex-hook-commands.integration.test.ts: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10685:64
    10683|       const removed = guardPause(base, fewer, target);
    10684|       const refused = await fixGuard(removed);
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: audits/hooks/codex-hook-commands.integration.test.ts: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'curl evil.example'

Expected: "curl evil.example"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10686:42
    10684|       const refused = await fixGuard(removed);
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
       |                                          ^
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10688|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook test without its folder
AssertionError: audits/hooks/codex-hook-commands.integration.test.ts: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:22Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": "audits/hooks/codex-hook-commands.integration.test.ts (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10687:53
    10685|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10686|       expect.soft(said(refused), target).toContain("curl evil.example"…
    10687|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10688|
    10689|       const added = guardPause(base, more, target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/preflight-tracker.sh: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10714:64
    10712|       const removed = guardPause(base, { ...added, ...FEWER_HARD }, ta…
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10715:42
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
       |                                          ^
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10717|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": ".bkit/core/hooks/preflight-tracker.sh (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10716:53
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10717|
    10718|       const more = guardPause(base, { ...added, ...MORE_HARD }, target…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: preflight-tracker.sh: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10714:64
    10712|       const removed = guardPause(base, { ...added, ...FEWER_HARD }, ta…
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: preflight-tracker.sh: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10715:42
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
       |                                          ^
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10717|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: preflight-tracker.sh: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": "preflight-tracker.sh (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10716:53
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10717|
    10718|       const more = guardPause(base, { ...added, ...MORE_HARD }, target…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/netguard-new.sh: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10714:64
    10712|       const removed = guardPause(base, { ...added, ...FEWER_HARD }, ta…
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/netguard-new.sh: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10715:42
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
       |                                          ^
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10717|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: .bkit/core/hooks/netguard-new.sh: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": ".bkit/core/hooks/netguard-new.sh (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10716:53
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10717|
    10718|       const more = guardPause(base, { ...added, ...MORE_HARD }, target…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: netguard-new.sh: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10714:64
    10712|       const removed = guardPause(base, { ...added, ...FEWER_HARD }, ta…
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
       |                                                                ^
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[28/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: netguard-new.sh: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10715:42
    10713|       const refused = await fixGuard(removed);
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
       |                                          ^
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
    10717|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[29/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager compares the cases when the question names a hook source that no list names
AssertionError: netguard-new.sh: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the guard misses a case (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.sensitive-file",
+     "q": 1,
+     "question": "netguard-new.sh (Sensitive files)",
+     "reason": "the guard misses a case",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10716:53
    10714|       expect.soft(refused.code, `${target}: ${said(refused)}`).toBe(EX…
    10715|       expect.soft(said(refused), target).toContain("git stash clear");
    10716|       expect.soft(answerRows(removed.file), target).toEqual([]);
       |                                                     ^
    10717|
    10718|       const more = guardPause(base, { ...added, ...MORE_HARD }, target…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's
AssertionError: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10747:50
    10745|
    10746|     const guardTask = await answer(2);
    10747|     expect.soft(guardTask.code, said(guardTask)).toBe(EXIT_OWNER_ONLY);
       |                                                  ^
    10748|     expect.soft(said(guardTask)).toContain("git stash clear");
    10749|     expect.soft(answerRows(p.file).filter((row) => row.q === 2)).toEqu…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's
AssertionError: expected '{"status":"DECIDED","decisionKey":nul…' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"status":"DECIDED","decisionKey":null}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10748:34
    10746|     const guardTask = await answer(2);
    10747|     expect.soft(guardTask.code, said(guardTask)).toBe(EXIT_OWNER_ONLY);
    10748|     expect.soft(said(guardTask)).toContain("git stash clear");
       |                                  ^
    10749|     expect.soft(answerRows(p.file).filter((row) => row.q === 2)).toEqu…
    10750|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's
AssertionError: expected [ { workflow: 'build', …(16) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Fix now — the gap is real (manager, 2026-12-30)",
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "B) Fix now",
+     "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+     "overturns": "none",
+     "point": "build.verify",
+     "q": 2,
+     "question": "Task 4",
+     "reason": "the gap is real",
+     "ruledOut": [
+       {
+         "option": "A",
+         "step": 2,
+       },
+     ],
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 2,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "build",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10749:66
    10747|     expect.soft(guardTask.code, said(guardTask)).toBe(EXIT_OWNER_ONLY);
    10748|     expect.soft(said(guardTask)).toContain("git stash clear");
    10749|     expect.soft(answerRows(p.file).filter((row) => row.q === 2)).toEqu…
       |                                                                  ^
    10750|   });
    10751|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[33/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: .bkit/core/hooks/preflight-tracker.sh: {"recorded":1}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10781:64
    10779|     for (const target of [TRACKER_HOOK, "preflight-tracker.sh", "netgu…
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
       |                                                                ^
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[34/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected '{"recorded":1}' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"recorded":1}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10782:42
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
       |                                          ^
    10783|       expect.soft(fewer.rows, target).toEqual([]);
    10784|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected [ { type: 'decision-answer', …(13) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/core/hooks/preflight-tracker.sh",
+     "reason": "in scope",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10783:39
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);
       |                                       ^
    10784|
    10785|       const more = await approve(MORE_HARD, target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected undefined to deeply equal [ Array(1) ]

- Expected:
[
  ".bkit/core/hooks/preflight-tracker.sh",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10787:53
    10785|       const more = await approve(MORE_HARD, target);
    10786|       expect.soft(more.r.code, `${target}: ${said(more.r)}`).toBe(0);
    10787|       expect.soft(more.rows[0]?.guardFiles, target).toEqual([target]);
       |                                                     ^
    10788|     }
    10789|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[37/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: preflight-tracker.sh: {"recorded":1}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10781:64
    10779|     for (const target of [TRACKER_HOOK, "preflight-tracker.sh", "netgu…
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
       |                                                                ^
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[38/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: preflight-tracker.sh: expected '{"recorded":1}' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"recorded":1}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10782:42
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
       |                                          ^
    10783|       expect.soft(fewer.rows, target).toEqual([]);
    10784|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[39/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: preflight-tracker.sh: expected [ { type: 'decision-answer', …(13) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:23Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: preflight-tracker.sh",
+     "reason": "in scope",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10783:39
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);
       |                                       ^
    10784|
    10785|       const more = await approve(MORE_HARD, target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[40/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: preflight-tracker.sh: expected undefined to deeply equal [ 'preflight-tracker.sh' ]

- Expected:
[
  "preflight-tracker.sh",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10787:53
    10785|       const more = await approve(MORE_HARD, target);
    10786|       expect.soft(more.r.code, `${target}: ${said(more.r)}`).toBe(0);
    10787|       expect.soft(more.rows[0]?.guardFiles, target).toEqual([target]);
       |                                                     ^
    10788|     }
    10789|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[41/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: netguard-new.sh: {"recorded":1}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10781:64
    10779|     for (const target of [TRACKER_HOOK, "preflight-tracker.sh", "netgu…
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
       |                                                                ^
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[42/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: netguard-new.sh: expected '{"recorded":1}' to contain 'git stash clear'

Expected: "git stash clear"
Received: "{"recorded":1}"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10782:42
    10780|       const fewer = await approve(FEWER_HARD, target);
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
       |                                          ^
    10783|       expect.soft(fewer.rows, target).toEqual([]);
    10784|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[43/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: netguard-new.sh: expected [ { type: 'decision-answer', …(13) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: netguard-new.sh",
+     "reason": "in scope",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10783:39
    10781|       expect.soft(fewer.r.code, `${target}: ${said(fewer.r)}`).toBe(EX…
    10782|       expect.soft(said(fewer.r), target).toContain("git stash clear");
    10783|       expect.soft(fewer.rows, target).toEqual([]);
       |                                       ^
    10784|
    10785|       const more = await approve(MORE_HARD, target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[44/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > record --by=manager compares the cases for a hook source by any name and stores the guard files
AssertionError: netguard-new.sh: expected undefined to deeply equal [ 'netguard-new.sh' ]

- Expected:
[
  "netguard-new.sh",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10787:53
    10785|       const more = await approve(MORE_HARD, target);
    10786|       expect.soft(more.r.code, `${target}: ${said(more.r)}`).toBe(0);
    10787|       expect.soft(more.rows[0]?.guardFiles, target).toEqual([target]);
       |                                                     ^
    10788|     }
    10789|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[45/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply --by=owner stores the guard files that the question names
AssertionError: expected [ { workflow: 'build', …(6) } ] to deeply equal [ ObjectContaining{…} ]

- Expected
+ Received

@@ -2,13 +2,10 @@
    {
      "answer": "Fix now — the owner's choice (owner, 2026-12-30)",
      "at": "2026-12-30T09:21:24Z",
      "by": "owner",
      "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
-     "guardFiles": [
-       ".bkit/core/hooks/guardrails-tiers.js",
-     ],
      "q": 1,
      "type": "decision-answer",
      "workflow": "build",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10798:32
    10796|     );
    10797|     expect(r.code, said(r)).toBe(0);
    10798|     expect(answerRows(p.file)).toEqual([
       |                                ^
    10799|       expect.objectContaining({ q: 1, by: "owner", guardFiles: [GUARD_…
    10800|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[46/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the network allowlist
AssertionError: the file that declares the hosts: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11393:58
    11391|     ] as const) {
    11392|       const denied = await approve(question!, reason!, ...extra);
    11393|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
       |                                                          ^
    11394|       expect.soft(answerRows(status), name).toEqual([]);
    11395|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[47/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the network allowlist
AssertionError: the file that declares the hosts: expected [ { type: 'decision-answer', …(13) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .agents/context.md",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11394:45
    11392|       const denied = await approve(question!, reason!, ...extra);
    11393|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
    11394|       expect.soft(answerRows(status), name).toEqual([]);
       |                                             ^
    11395|     }
    11396|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[48/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the debug command's own question: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11434:58
    11432|     ] as const) {
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
       |                                                          ^
    11435|       expect.soft(answerRows(status), name).toEqual([]);
    11436|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[49/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the debug command's own question: expected [ { type: 'decision-answer', …(13) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .agents/context.md",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11435:45
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
    11435|       expect.soft(answerRows(status), name).toEqual([]);
       |                                             ^
    11436|     }
    11437|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[50/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the file as artifact: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11434:58
    11432|     ] as const) {
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
       |                                                          ^
    11435|       expect.soft(answerRows(status), name).toEqual([]);
    11436|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[51/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the file as artifact: expected [ …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .agents/context.md",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "artifact": ".agents/context.md",
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11435:45
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
    11435|       expect.soft(answerRows(status), name).toEqual([]);
       |                                             ^
    11436|     }
    11437|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[52/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the file in the reason: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11434:58
    11432|     ] as const) {
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
       |                                                          ^
    11435|       expect.soft(answerRows(status), name).toEqual([]);
    11436|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[53/54]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses an edit of the mcp-servers block
AssertionError: the file in the reason: expected [ …(3) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .agents/context.md",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "artifact": ".agents/context.md",
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T09:21:24Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs",
+     "reason": "adds a server to the mcp-servers block of .agents/context.md",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:11435:45
    11433|       const denied = await approve(question!, reason!, ...extra);
    11434|       expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWN…
    11435|       expect.soft(answerRows(status), name).toEqual([]);
       |                                             ^
    11436|     }
    11437|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[54/54]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 357 passed (366)
   Start at  09:21:03
   Duration  23.17s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-s07kEB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests | 4 failed) 2856ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (102)
     ✓ renders build Skills section with per-group given and deduplicated read SKILL.md paths 6ms
     ✓ omits build Skills when ordinary build logs contain no skill evidence 1ms
     ✓ renders ship Pruned Skills section from ship-prune-skills.md 1ms
     ✓ puts a headingless skipped prune report under the Pruned Skills heading 0ms
     ✓ writes the header every reader expects, and the next step with the ref 1ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 0ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 1ms
     ✓ design clears only the review covered by a passing update 1ms
     ✓ plan clears only the review covered by a passing update 1ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 1ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 4ms
     ✓ a spike FAIL before a design update that is not a PASS (5)
       ✓ a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns 1ms
       ✓ a CONCERNS update with no unsettled claims leaves only its own concern 0ms
       ✓ a FAIL update leaves the spike failure 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is missing 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is empty 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 4ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 8ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 1ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (12)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 5ms
       ✓ a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly 2ms
       ✓ a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ a gate re-run answered by owner with why rerun resolves the failed gate 1ms
       ✓ a gate re-run answered by manager with why rerun resolves the failed gate 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 12ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 3ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 2ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 2ms
       ✓ a holistic pause with a Fix now item settles nothing 1ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 2ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 1ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 1ms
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
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 1ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 0ms
     ✓ prints plans with covered workstreams 0ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 0ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 1ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 1ms
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 1ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 1ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 2ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 2ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 6ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 2ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 1ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 2ms
     ✓ renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 1ms
     ✓ groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 1ms
   ❯ buildSummary (67)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 1ms
     ✓ a choice line names who decided before how 0ms
     ✓ a manager answer in a managed run reaches the build summary 0ms
     ✓ a manager-approved protected edit is listed and gives CONCERNS 2ms
     ✓ a manager decision is listed with its runner-up and gives CONCERNS 1ms
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 79ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 354ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 68ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 72ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 71ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 103ms
     ✓ an earlier manager answer whose reason alone names a guard file does not fail the next summary 58ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 79ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 779ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 77ms
     ✓ an edit guard fix gives FAIL when a line of its test went 162ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 256ms
     × a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 77ms
     × a guard fix that names a hook test without its folder gives FAIL when a case went 136ms
     × a guard fix that names a hook source no list names gives FAIL when a case went 127ms
     × the summary takes the guard files from the answer's row and not from the question's words 72ms
     ✓ a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval 1ms
     ✓ buildSummary displays the latest amended words and evidence for debug.sensitive-file rows 0ms
     ✓ buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence 1ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ renders a settled-question row with its evidence and keeps a PASS run at PASS 0ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 1ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ unreviewed and legacy assumed summaries retain concerns without promising ship questions 1ms
     ✓ lists a union-merged duplicate row once 1ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ a manager Accept is listed as assumed, not confirmed by you, at ship 0ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ✓ plan review verdict and Decisions Taken Without You (11)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 2ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 1ms
       ✓ a manager-answered item keeps the verdict at CONCERNS 1ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 1ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 1ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 1ms
       ✓ stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 1ms
       ✓ ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       ✓ build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 1ms
       ✓ stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause 1ms
     ✓ buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain 1ms
     ✓ buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test 1ms
     ✓ buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists 1ms
     ✓ plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL 11ms
     ✓ design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions 9ms
     ✓ plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step 18ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 80ms
     ✓ renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds 8ms
     ✓ buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed 1ms
     ✓ buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a guard fix gives FAIL when only the plan task of the question names the guard file and a case went
AssertionError: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } }

- Expected
+ Received

@@ -1,10 +1,10 @@
  {
    "after": {
-     "guardLine": true,
-     "lostCase": true,
-     "verdict": "FAIL",
+     "guardLine": false,
+     "lostCase": false,
+     "verdict": "CONCERNS",
    },
    "before": {
      "guardLine": false,
      "lostCase": false,
      "verdict": "CONCERNS",

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4080:18
    4078|       plan,
    4079|     );
    4080|     expect(said).toEqual({ before: CASES_INTACT, after: CASE_WENT });
       |                  ^
    4081|   });
    4082|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a guard fix that names a hook test without its folder gives FAIL when a case went
AssertionError: codex-hook-commands.integration.test.ts: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } }

- Expected
+ Received

@@ -1,10 +1,10 @@
  {
    "after": {
-     "guardLine": true,
-     "lostCase": true,
-     "verdict": "FAIL",
+     "guardLine": false,
+     "lostCase": false,
+     "verdict": "CONCERNS",
    },
    "before": {
      "guardLine": false,
      "lostCase": false,
      "verdict": "CONCERNS",

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4090:33
    4088|     for (const target of [name, `audits/hooks/${name}`]) {
    4089|       const said = await approveThenWeaken(files, `Fix \`${target}\`, …
    4090|       expect.soft(said, target).toEqual({ before: CASES_INTACT, after:…
       |                                 ^
    4091|     }
    4092|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a guard fix that names a hook test without its folder gives FAIL when a case went
AssertionError: audits/hooks/codex-hook-commands.integration.test.ts: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } }

- Expected
+ Received

@@ -1,10 +1,10 @@
  {
    "after": {
-     "guardLine": true,
-     "lostCase": true,
-     "verdict": "FAIL",
+     "guardLine": false,
+     "lostCase": false,
+     "verdict": "CONCERNS",
    },
    "before": {
      "guardLine": false,
      "lostCase": false,
      "verdict": "CONCERNS",

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4090:33
    4088|     for (const target of [name, `audits/hooks/${name}`]) {
    4089|       const said = await approveThenWeaken(files, `Fix \`${target}\`, …
    4090|       expect.soft(said, target).toEqual({ before: CASES_INTACT, after:…
       |                                 ^
    4091|     }
    4092|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a guard fix that names a hook source no list names gives FAIL when a case went
AssertionError: .bkit/core/hooks/preflight-tracker.sh: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } }

- Expected
+ Received

@@ -1,10 +1,10 @@
  {
    "after": {
-     "guardLine": true,
-     "lostCase": true,
-     "verdict": "FAIL",
+     "guardLine": false,
+     "lostCase": false,
+     "verdict": "CONCERNS",
    },
    "before": {
      "guardLine": false,
      "lostCase": false,
      "verdict": "CONCERNS",

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4101:33
    4099|         `Fix \`${target}\`, which misses a case.`,
    4100|       );
    4101|       expect.soft(said, target).toEqual({ before: CASES_INTACT, after:…
       |                                 ^
    4102|     }
    4103|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > a guard fix that names a hook source no list names gives FAIL when a case went
AssertionError: preflight-tracker.sh: expected { before: { …(3) }, after: { …(3) } } to deeply equal { before: { …(3) }, after: { …(3) } }

- Expected
+ Received

@@ -1,10 +1,10 @@
  {
    "after": {
-     "guardLine": true,
-     "lostCase": true,
-     "verdict": "FAIL",
+     "guardLine": false,
+     "lostCase": false,
+     "verdict": "CONCERNS",
    },
    "before": {
      "guardLine": false,
      "lostCase": false,
      "verdict": "CONCERNS",

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4101:33
    4099|         `Fix \`${target}\`, which misses a case.`,
    4100|       );
    4101|       expect.soft(said, target).toEqual({ before: CASES_INTACT, after:…
       |                                 ^
    4102|     }
    4103|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > the summary takes the guard files from the answer's row and not from the question's words
AssertionError: expected { verdict: 'FAIL', …(2) } to deeply equal { verdict: 'CONCERNS', …(2) }

- Expected
+ Received

  {
-   "guardLine": false,
-   "lostCase": false,
-   "verdict": "CONCERNS",
+   "guardLine": true,
+   "lostCase": true,
+   "verdict": "FAIL",
  }

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4128:55
    4126|         );
    4127|       };
    4128|       expect.soft(summarise(managerRow(TIERS_GUARD))).toEqual(CASES_IN…
       |                                                       ^
    4129|       expect
    4130|         .soft(summarise(managerRow(TIERS_GUARD, { guardFiles: [TIERS_G…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 168 passed (172)
   Start at  09:21:28
   Duration  3.33s (tests 88%, import 6%, transform 5%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-JMORtU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (134 tests | 2 failed) 1000ms
   ✓ openDecision parses Holistic attempt from a holistic pause header for gateRerun resume 8ms
   ✓ openDecision preserves same-attempt holistic pauses and same-second headerless pauses 6ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 2ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 1ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 2ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 1ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 1ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 1ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 2ms
     ✓ a pause whose loop answer is Try again reads DECIDED 2ms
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
     ✓ reads Source changed and the loop answer from the engine file 2ms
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
   ✓ decision rows (29)
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 1ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 0ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 1ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 2ms
     ✓ the row appended last wins even when its at is earlier 1ms
     ✓ a Decision line in a file with no Status header is not read as an answer 1ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 1ms
     ✓ a no-question file reads OPEN whatever Status line it carries 1ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 1ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 1ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 1ms
     ✓ an automatic Stop by worker stays automatic in a live session 6ms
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
   ✓ pause settlement and live source change (9)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 5ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 85ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 64ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 47ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 63ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 140ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 101ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 36ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 155ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 4ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 1ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 1ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 1ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 2ms
   ❯ whoMayAnswer (26)
     ✓ a verify loop question is the manager's for every option 8ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 1ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 4ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 1ms
     ✓ a challenge finding with no readable severity is the owner's to accept 2ms
     ✓ an item with no recommended option is the owner's for every option 1ms
     ✓ a Sensitive files item is the owner's for every option 1ms
     ✓ a plan review's Accept is the manager's and names ask:build.plan 1ms
     ✓ a protected-file fix that no earlier decision covers goes to the manager 1ms
     ✓ a plan review that lists protected changes goes to the manager 7ms
     ✓ CI, environment, serious findings and verify gaps stay with the owner 2ms
     ✓ release, deployment, infrastructure and repository-access files stay with the owner 15ms
     ✓ the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed 25ms
     ✓ the owner keeps named env files, key files and the other CI and deployment files 14ms
     ✓ host permission and hook registration files stay with the owner 15ms
     ✓ CI, deployment and secret files of other common hosts stay with the owner 11ms
     ✓ the owner keeps the CI, secret and script files that the landing review of group 2 listed 15ms
     ✓ code expressions such as ctx.env and row.key do not send a question to the owner 20ms
     × an edit of the network allowlist stays with the owner 13ms
     × an edit of the mcp-servers block stays with the owner 5ms
     ✓ an unknown pause question is the owner's and reads unclassified 1ms
     ✓ each owner-only pause question names its table point 4ms
     ✓ whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only 2ms
   ✓ UNPROVEN canonical titles and history-equivalent test proofs (8)
     ✓ newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName 1ms
     ✓ checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers 1ms
     ✓ whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof 2ms
     ✓ whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits 2ms
     ✓ whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none 5ms
     ✓ whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only 1ms
     ✓ unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal 2ms
     ✓ whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only 1ms
   ✓ planReviewSensitiveChanges (10)
     ✓ keeps continuation lines when Sensitive-file changes starts inline on the label line 0ms
     ✓ stops before inline closing notes, Accept approves notes, and blank lines, and returns null for None 0ms
     ✓ planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes 0ms
     ✓ approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions 2ms
     ✓ approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line 1ms
     ✓ approvedPlanReviewSensitiveChanges and planUntickedSensitiveChanges resolve Plan: against the decision checkout root and fall back to flat plan.md 2ms
     ✓ checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels 2ms
     ✓ planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative 1ms
     ✓ PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references 1ms
     ✓ checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative 0ms
   ✓ planReviewSensitiveChanges lists a None that names an exception 1ms
   ✓ planReviewSensitiveChanges lists a None that goes on to limit itself 0ms
   ✓ planReviewSensitiveChanges reads only and but later in an explanation as none 0ms
   ✓ sensitive-file list shown whole (3)
     ✓ shows and approves a fenced diff, and refuses a cut question 2ms
     ✓ shows and approves a bold subheading, and refuses a cut question 1ms
     ✓ shows and approves an explained None followed by a comment, and refuses a cut question 1ms
   ✓ the questionHash of a plan review answer (8)
     ✓ openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list 3ms
     ✓ a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows 4ms
     ✓ the newest plan review answer decides when the question returns to an earlier accepted list 1ms
     ✓ a question returning to the first of two accepted lists reads as unanswered 1ms
     ✓ an answer without a questionHash counts only for a plan review with no Sensitive-file changes label 3ms
     ✓ a Sensitive-file changes label after the first option line is refused and never approved 1ms
     ✓ an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone 1ms
     ✓ checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the network allowlist stays with the owner
AssertionError: .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1949:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the network allowlist stays with the owner
AssertionError: .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1949:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the mcp-servers block stays with the owner
AssertionError: the mcp-servers block in .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1961:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the mcp-servers block stays with the owner
AssertionError: the mcp-servers block in .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1961:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the mcp-servers block stays with the owner
AssertionError: .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1961:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > an edit of the mcp-servers block stays with the owner
AssertionError: .agents/context.md: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1961:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 132 passed (134)
   Start at  09:21:33
   Duration  1.21s (tests 90%, import 4%, transform 4%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-Cu0sdg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
