Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1360-manager-approve-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose" | red | failure: expected +0 to be 2 // Object.is equality |
| 26 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths" | red | failure: apply Sensitive file:.env: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |
| 27 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary displays the latest amended words and evidence for debug.sensitive-file rows" | red | failure: expected 'Protected edit approved by the manage…' to contain 'https://github.com/cbartens/bkit/issu…' |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose" | red | failure: Accept: : expected +0 to be 2 // Object.is equality |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths" | red | failure: apply .github//workflows/bkit-ci.yml: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 310ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (295 tests | 4 failed) 43490ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 201ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 26ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 142ms
     ✓ decisions skip exits 1 when the Source changed header is missing 138ms
     ✓ decisions skip exits 1 when an item is not Accept 178ms
     ✓ decisions skip exits 1 when the loop question is not Decide 186ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 142ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 346ms
     ✓ decisions skip exits 2 for a missing file 26ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 86ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 105ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 100ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 99ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 62ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 162ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 87ms
     ✓ apply --by=worker records why headless in a headless run 88ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 49ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 52ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 27ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 25ms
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
     ✓ pending lists each assumed Accept nobody confirmed 117ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 215ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 106ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 147ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 97ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 108ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 184ms
     ✓ pending --defer keeps the answer and marks it needs-decision 182ms
     ✓ --defer letters the options in the deferral row 168ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 125ms
     ✓ refuses a malformed --month 33ms
   ✓ bkit decisions check (13)
     ✓ refuses a question without lettered options, naming it 23ms
     ✓ refuses Q1 when the engine file holds the loop question 25ms
     ✓ refuses a question line written with an en dash, naming the line 26ms
     ✓ refuses a question whose bold closes before the colon, naming the line 27ms
     ✓ decisions check refuses a verify or holistic pause without its attempt line 58ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 24ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 25ms
     ✓ accepts a correctly written question numbered Q10 36ms
     ✓ refuses a file with no question when the engine file holds no loop question 25ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 73ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 24ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 36ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 97ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 88ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 88ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 35ms
     ✓ check returns no loop display for a bare counts row 38ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 27ms
     ✓ counts appends a separate row when the last status line has no final newline 58ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 69ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 850ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 377ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 121ms
     ✓ counts does not promise a fix when no failing test fails on the base 73ms
     ✓ counts does not claim progress on a first round 87ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 341ms
     ✓ carries the attempt, max and progress numbers in the row's loop 82ms
     ✓ recommends Decide when the last round changed no source 323ms
     ✓ recommends Try again when the last round made progress 376ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 70ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 70ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 272ms
     ✓ prints the attempt, progress, base and loop question lines in show 73ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 70ms
     ✓ holistic limit pause prints the rounds run, never above max 65ms
     ✓ prints the group gate's failing tests per round for the verify loop 105ms
     ✓ --loop on an unknown trend says the limit is used up 68ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 78ms
     ✓ base check all in adopt mode adds the merge sentence 145ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 69ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 76ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 67ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 68ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 134ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 113ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 67ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 63ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 69ms
     ✓ base check all says a gate still red after resume comes from this branch 71ms
     ✓ base check some names the split 81ms
     ✓ base check none keeps the trend and names the branch 73ms
     ✓ base check unknown keeps the trend and says why 71ms
     ✓ Try again is offered for every base verdict 600ms
     ✓ base check prints how many failing tests are also red on base 163ms
     ✓ a missing or malformed base check is a usage error that names the problem 55ms
     ✓ --loop needs --file 30ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 124ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 107ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 55ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 50ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 46ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 134ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 124ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 126ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 114ms
     ✓ --answer with --fix-task still requires --by=owner 43ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 114ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 29ms
     ✓ refuses an --answer that is not Q{n} and an option letter 50ms
     ✓ refuses --reason as an unknown flag 104ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 174ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 56ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 54ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 31ms
     ✓ prints an old single-file decision's in-file answers 31ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 74ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 83ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 120ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 109ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 106ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 173ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 133ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 139ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 33ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 33ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 111ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 69ms
     ✓ worker apply writes no row when the loop question was built for a different question count 50ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 142ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 26ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 25ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 26ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 23ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 24ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 25ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 24ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 35ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 68ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 84ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 64ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 75ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 61ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 80ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 73ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 80ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 54ms
     ✓ sets why to headless under GITHUB_ACTION 49ms
     ✓ refuses a point of another workflow or an unknown point 49ms
     ✓ refuses an empty or multi-line field and writes nothing 66ms
     ✓ exits 3 and writes nothing when the status file is missing 46ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 66ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 151ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 135ms
     ✓ accepts goal: evidence only for a goal under Project Goals 91ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 92ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 125ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 140ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 103ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 84ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 83ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 109ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 53ms
     ✓ record writes by worker on every row 51ms
     ✓ writes nothing and exits 0 for None. 47ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 49ms
     ✓ refuses a malformed assumed line and writes no row at all 44ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 60ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 139ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 50ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 114ms
     ✓ writes the loop answer alone on Try again 103ms
     ✓ writes no row for a hard blocker 116ms
     ✓ refuses a missing --point and writes nothing 27ms
     ✓ refuses a point outside build 27ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 30ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 85ms
     ✓ strict new recommendation checks preserve both historical pause layouts 324ms
     ✓ headless apply and record carry the step 202ms
     ✓ assumed grill rows keep each question's reason 51ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 293ms
     ✓ generated loop recommendations carry a deciding step 82ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 143ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 155ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 176ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 185ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 702ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 397ms
   ✓ bkit decisions route (24)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 1418ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 728ms
     ✓ route --rerun records Try again by owner with why rerun 256ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 255ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 354ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 324ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 339ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 290ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 305ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 192ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 244ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 321ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 335ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 343ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 221ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 311ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3221ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1694ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1763ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 913ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1156ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 619ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 312ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1109ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 340ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 173ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 39ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 96ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 131ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 107ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 165ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 251ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 165ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 352ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 111ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 113ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 113ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 113ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 90ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 126ms
     ✓ refuses to route a From: plan pause answered Stop 56ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 133ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 123ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 139ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 174ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 100ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 28ms
   ❯ bkit decisions apply --by=manager (31)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 49ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 30ms
     ✓ apply --by=manager refuses when no active marker lists the FID 43ms
     ✓ apply --by=manager needs --step and --goal at step 6 77ms
     ✓ apply --by=manager records Accept as Accept (assumed) 50ms
     ✓ apply --by=manager records a plan review's Accept and names ask:build.plan 48ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 44ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 61ms
     ✓ apply --by=manager refuses a question the owner already answered 58ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 33ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 100ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 92ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 83ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 31ms
     ✓ apply --by=manager records a protected edit that carries out an owner decision 55ms
     ✓ apply --by=manager refuses a protected edit without the owner's words or the link 71ms
     ✓ apply --by=manager refuses a carried-out decision outside a bound managed run 42ms
     ✓ apply --by=manager refuses a CI workflow or environment file even with a decision 61ms
     ✓ apply --by=manager takes a review finding held only by the protected file 52ms
     ✓ a carried-out decision never unlocks Accept or another owner-only question 62ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 215ms
     ✓ apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence 61ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 93ms
     ✓ apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file 61ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 356ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 96ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 77ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 130ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 127ms
     × apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 57ms
     × apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 55ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 35ms
     ✓ answers prints a manager answer inside a bound managed run 26ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows who may answer each option in a bound managed run 58ms
     ✓ counts show is unchanged outside a managed run 43ms
     ✓ counts shows an unclassified pause as owner only 58ms
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 122ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 59ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 58ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 93ms
     ✓ counts shows only the owner command form for the host the run's host file names 60ms
     ✓ counts shows only the owner command form for the host the run's host file names 55ms
     ✓ check shows the same who-may-answer lines on resume 76ms
     ✓ check prints the same handover show on resume 113ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 75ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 109ms
   ❯ bkit decisions record --workflow=debug --by=manager (6)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 107ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 166ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 93ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 115ms
     × decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 41ms
     × decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 44ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths
AssertionError: apply Sensitive file:.env: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:9149:65
    9147|         `--evidence=${OWNER_EVIDENCE}`,
    9148|       );
    9149|       expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(E…
       |                                                                 ^
    9150|       expect(answerRows(file), `apply ${target}`).toEqual([]);
    9151|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions apply --by=manager > apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths
AssertionError: apply .github//workflows/bkit-ci.yml: {"status":"DECIDED","decisionKey":null}: expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:9249:65
    9247|         `--evidence=${OWNER_EVIDENCE}`,
    9248|       );
    9249|       expect(applied.code, `apply ${target}: ${said(applied)}`).toBe(E…
       |                                                                 ^
    9250|       expect(answerRows(file), `apply ${target}`).toEqual([]);
    9251|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10148:45
    10146|
    10147|     const stopChoice = await run([...base, "--chose=B) Stop"], root);
    10148|     expect(stopChoice.code, stopChoice.err).toBe(2);
       |                                             ^
    10149|     expect(fs.readFileSync(status, "utf-8")).not.toContain('"decision-…
    10150|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose
AssertionError: Accept: : expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10188:48
    10186|     for (const badChoice of ["Accept", "A) Accept", "B) Stop"]) {
    10187|       const r = await run([...base, `--chose=${badChoice}`], root);
    10188|       expect(r.code, `${badChoice}: ${r.err}`).toBe(2);
       |                                                ^
    10189|       expect(fs.readFileSync(status, "utf-8"), badChoice).not.toContai…
    10190|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 291 passed (295)
   Start at  21:27:14
   Duration  44.29s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-M1DM5x/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 123ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (153 tests | 1 failed) 423ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 1ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (102)
     ✓ renders build Skills section with per-group given and deduplicated read SKILL.md paths 5ms
     ✓ omits build Skills when ordinary build logs contain no skill evidence 0ms
     ✓ renders ship Pruned Skills section from ship-prune-skills.md 0ms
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
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 0ms
     ✓ a spike FAIL before a design update that is not a PASS (5)
       ✓ a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns 0ms
       ✓ a CONCERNS update with no unsettled claims leaves only its own concern 0ms
       ✓ a FAIL update leaves the spike failure 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is missing 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is empty 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 3ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 3ms
     ✓ resolves challenge findings only through their matching round's verified tasks 6ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (12)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly 2ms
       ✓ a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ a gate re-run answered by owner with why rerun resolves the failed gate 1ms
       ✓ a gate re-run answered by manager with why rerun resolves the failed gate 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 10ms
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
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 0ms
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
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 0ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 1ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 2ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
     ✓ renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 1ms
     ✓ groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 0ms
   ❯ buildSummary (48)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ a choice line names who decided before how 0ms
     ✓ a manager answer in a managed run reaches the build summary 0ms
     ✓ a manager-approved protected edit is listed and gives CONCERNS 1ms
     ✓ a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval 0ms
     × buildSummary displays the latest amended words and evidence for debug.sensitive-file rows 8ms
     ✓ buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence 1ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ renders a settled-question row with its evidence and keeps a PASS run at PASS 0ms
     ✓ decisions taken without you print the step 0ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ unreviewed and legacy assumed summaries retain concerns without promising ship questions 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 0ms
     ✓ a manager Accept is listed as assumed, not confirmed by you, at ship 0ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ✓ plan review verdict and Decisions Taken Without You (11)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 1ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 1ms
       ✓ a manager-answered item keeps the verdict at CONCERNS 1ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 8ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 1ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 1ms
       ✓ stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 1ms
       ✓ ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       ✓ build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 1ms
       ✓ stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause 1ms
     ✓ buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain 1ms
     ✓ buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test 0ms
     ✓ buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists 1ms
     ✓ plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL 22ms
     ✓ design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions 22ms
     ✓ plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step 40ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 214ms
     ✓ renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > buildSummary displays the latest amended words and evidence for debug.sensitive-file rows
AssertionError: expected 'Protected edit approved by the manage…' to contain 'https://github.com/cbartens/bkit/issu…'

Expected: "https://github.com/cbartens/bkit/issues/1360#issuecomment-8116248218"
Received: "Protected edit approved by the manager, not the owner: Q1 — Sensitive file: scripts/gate/bkit-text-ceiling.mjs (https://github.com/cbartens/bkit/issues/1360#issuecomment-1111111111)"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3194:34
    3192|     );
    3193|     expect(s.verdict).toBe("CONCERNS");
    3194|     expect(s.reasons.join("\n")).toContain(latestEvidence);
       |                                  ^
    3195|     expect(s.reasons.join("\n")).not.toContain(staleEvidence);
    3196|     const section = sectionOf(s.markdown);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 152 passed (153)
   Start at  21:28:00
   Duration  962ms (tests 62%, import 21%, transform 13%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1kaBNx/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
