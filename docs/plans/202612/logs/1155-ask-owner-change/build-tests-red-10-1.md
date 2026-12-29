Enforced: true
Red: 15
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 2

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question" | red | failure: expected '`.github/workflows/ci.yml` — add cach…' to be null |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Accept does not approve a PLAN_REVIEW list written after it" | red | failure: `.github/workflows/ci.yml` — add cache step: expected '`.github/workflows/release.yml` — bum…' to be null |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply stores the questionHash of a plan review for owner, manager and worker answers" | red | failure: expected { workflow: 'build', …(6) } to match object { by: 'owner', …(1) } (6 matching properties omitted from actual) |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are" | red | failure: expected { workflow: 'build', …(6) } to match object { Object (questionHash) } (7 matching properties omitted from actual) |
| 29 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes" | red | failure: the earlier question's hash: expected { …(6) } to match object { reviewed: false } (5 matching properties omitted from actual) |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list" | red | failure: expected null to match object { …(3) } |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows" | red | failure: owner: expected 'Accept — owner approved' to be null |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an answer without a questionHash counts only for a plan review with no Sensitive-file changes label" | red | failure: owner None: expected 'Accept — owner approved' to be null |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Sensitive-file changes label after the first option line is refused and never approved" | red | failure: .toMatch() expects to receive a string, but got object |
| 30 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked" | red | failure: expected [ '1155-accepted', '1155-waiting' ] to deeply equal [ '1155-waiting' ] |
| 30 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list" | red | failure: expected +0 to be 1 // Object.is equality |
| 30 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone" | red | failure: .toMatch() expects to receive a string, but got object |
| 30 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Stop on a plan review stands after the question is reworded and a headless worker answers it" | red | failure: expected { workflow: 'build', …(6) } to match object { by: 'owner', …(1) } (6 matching properties omitted from actual) |
| 30 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the newest plan review answer decides when the question returns to an earlier accepted list" | red | failure: expected 'Accept — owner approved' to be null |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" | taken-over | taken over from TASK 10 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" | taken-over | taken over from TASK 13 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" | taken-over | taken over from TASK 19 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" | taken-over | taken over from TASK 24 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" | taken-over | taken over from TASK 28 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" | taken-over | taken over from TASK 24 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" | taken-over | taken over from TASK 14 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" | taken-over | taken over from TASK 15 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" | taken-over | taken over from TASK 21 and passing after its rewrite: changed hands, not proven failing |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" | taken-over | taken over from TASK 26 and passing after its rewrite: changed hands, not proven failing |
| 32 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list" | red | failure: a Note: line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to contain 'Note: Accept approves them.' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (322 tests | 6 failed) 32482ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 115ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 13ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 79ms
     ✓ decisions skip exits 1 when the Source changed header is missing 79ms
     ✓ decisions skip exits 1 when an item is not Accept 105ms
     ✓ decisions skip exits 1 when the loop question is not Decide 104ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 78ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 189ms
     ✓ decisions skip exits 2 for a missing file 13ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 59ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 74ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 62ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 71ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 45ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 104ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 61ms
     ✓ apply --by=worker records why headless in a headless run 63ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 28ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 32ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 13ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 13ms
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
     ✓ pending lists each assumed Accept nobody confirmed 81ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 140ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 54ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 92ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 58ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 74ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 121ms
     ✓ pending --defer keeps the answer and marks it needs-decision 124ms
     ✓ --defer letters the options in the deferral row 117ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 87ms
     ✓ refuses a malformed --month 18ms
   ✓ bkit decisions check (13)
     ✓ refuses a question without lettered options, naming it 13ms
     ✓ refuses Q1 when the engine file holds the loop question 13ms
     ✓ refuses a question line written with an en dash, naming the line 12ms
     ✓ refuses a question whose bold closes before the colon, naming the line 13ms
     ✓ decisions check refuses a verify or holistic pause without its attempt line 35ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 13ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 13ms
     ✓ accepts a correctly written question numbered Q10 20ms
     ✓ refuses a file with no question when the engine file holds no loop question 13ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 37ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 12ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 21ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 50ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 51ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 49ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 19ms
     ✓ check returns no loop display for a bare counts row 19ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 13ms
     ✓ counts appends a separate row when the last status line has no final newline 38ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 42ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 466ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 219ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 72ms
     ✓ counts does not promise a fix when no failing test fails on the base 44ms
     ✓ counts does not claim progress on a first round 43ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 191ms
     ✓ carries the attempt, max and progress numbers in the row's loop 43ms
     ✓ recommends Decide when the last round changed no source 172ms
     ✓ recommends Try again when the last round made progress 207ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 45ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 41ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 160ms
     ✓ prints the attempt, progress, base and loop question lines in show 44ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 44ms
     ✓ holistic limit pause prints the rounds run, never above max 43ms
     ✓ prints the group gate's failing tests per round for the verify loop 43ms
     ✓ --loop on an unknown trend says the limit is used up 43ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 43ms
     ✓ base check all in adopt mode adds the merge sentence 86ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 42ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 43ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 41ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 43ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 85ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 72ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 37ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 37ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 40ms
     ✓ base check all says a gate still red after resume comes from this branch 44ms
     ✓ base check some names the split 42ms
     ✓ base check none keeps the trend and names the branch 46ms
     ✓ base check unknown keeps the trend and says why 45ms
     ✓ Try again is offered for every base verdict 341ms
     ✓ base check prints how many failing tests are also red on base 83ms
     ✓ a missing or malformed base check is a usage error that names the problem 25ms
     ✓ --loop needs --file 13ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 72ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 55ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 25ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 26ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 26ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 86ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 84ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 83ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 71ms
     ✓ --answer with --fix-task still requires --by=owner 26ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 74ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 12ms
     ✓ refuses an --answer that is not Q{n} and an option letter 29ms
     ✓ refuses --reason as an unknown flag 63ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 125ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 25ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 25ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 13ms
     ✓ prints an old single-file decision's in-file answers 12ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 37ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 43ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 56ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 50ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 50ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 92ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 63ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 62ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 13ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 13ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 69ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 33ms
     ✓ worker apply writes no row when the loop question was built for a different question count 25ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 89ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 14ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 15ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 15ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 20ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 45ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 49ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 38ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 47ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 35ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 43ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 43ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 45ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 31ms
     ✓ sets why to headless under GITHUB_ACTION 27ms
     ✓ refuses a point of another workflow or an unknown point 24ms
     ✓ refuses an empty or multi-line field and writes nothing 36ms
     ✓ exits 3 and writes nothing when the status file is missing 25ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 36ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 99ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 79ms
     ✓ accepts goal: evidence only for a goal under Project Goals 54ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 53ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 73ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 80ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 62ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 43ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 52ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 80ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 34ms
     ✓ record writes by worker on every row 39ms
     ✓ writes nothing and exits 0 for None. 27ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 25ms
     ✓ refuses a malformed assumed line and writes no row at all 25ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 37ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 74ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 31ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 72ms
     ✓ writes the loop answer alone on Try again 61ms
     ✓ writes no row for a hard blocker 59ms
     ✓ refuses a missing --point and writes nothing 13ms
     ✓ refuses a point outside build 13ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 12ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 41ms
     ✓ strict new recommendation checks preserve both historical pause layouts 194ms
     ✓ headless apply and record carry the step 124ms
     ✓ assumed grill rows keep each question's reason 30ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 157ms
     ✓ generated loop recommendations carry a deciding step 48ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 91ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 93ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 103ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 120ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 348ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 184ms
   ✓ bkit decisions route (24)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 734ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 356ms
     ✓ route --rerun records Try again by owner with why rerun 128ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 128ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 193ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 181ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 177ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 163ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 166ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 107ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 126ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 164ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 168ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 163ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 108ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 164ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1684ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 896ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1078ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 716ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 860ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 481ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 296ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 937ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 280ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 143ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 33ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 81ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 110ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 80ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 145ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 215ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 146ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 303ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 100ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 96ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 103ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 104ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 93ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 130ms
     ✓ refuses to route a From: plan pause answered Stop 56ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 137ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 104ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 133ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 164ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 93ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 23ms
   ✓ bkit decisions apply --by=manager (31)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 50ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 31ms
     ✓ apply --by=manager refuses when no active marker lists the FID 49ms
     ✓ apply --by=manager needs --step and --goal at step 6 85ms
     ✓ apply --by=manager records Accept as Accept (assumed) 49ms
     ✓ apply --by=manager records a plan review's Accept and names ask:build.plan 48ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 49ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 68ms
     ✓ apply --by=manager refuses a question the owner already answered 55ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 33ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 92ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 72ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 94ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 31ms
     ✓ apply --by=manager records a protected edit that carries out an owner decision 63ms
     ✓ apply --by=manager refuses a protected edit without the owner's words or the link 87ms
     ✓ apply --by=manager refuses a carried-out decision outside a bound managed run 50ms
     ✓ apply --by=manager refuses a CI workflow or environment file even with a decision 64ms
     ✓ apply --by=manager takes a review finding held only by the protected file 49ms
     ✓ a carried-out decision never unlocks Accept or another owner-only question 63ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 221ms
     ✓ apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence 68ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 95ms
     ✓ apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file 64ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 346ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 103ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 84ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 135ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 127ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 488ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 699ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 36ms
     ✓ answers prints a manager answer inside a bound managed run 23ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows who may answer each option in a bound managed run 48ms
     ✓ counts show is unchanged outside a managed run 37ms
     ✓ counts shows an unclassified pause as owner only 48ms
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 98ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 49ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 50ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 83ms
     ✓ counts shows only the owner command form for the host the run's host file names 49ms
     ✓ counts shows only the owner command form for the host the run's host file names 48ms
     ✓ check shows the same who-may-answer lines on resume 67ms
     ✓ check prints the same handover show on resume 101ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 68ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 89ms
   ✓ bkit decisions record --workflow=debug --by=manager (8)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 96ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 143ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 81ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 100ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 84ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 141ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 163ms
     ✓ decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf 52ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 209ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 84ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 366ms
     ✓ decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items 49ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 120ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 172ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 118ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 127ms
     ✓ verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check 87ms
     ✓ apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk 67ms
     ✓ apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes 83ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 173ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 261ms
     ✓ whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions 47ms
     ✓ whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes 91ms
     ✓ decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false 131ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 303ms
   ✓ sensitive-file list in decisions check and apply (2)
     ✓ lets a worker accept a plan whose list is an explained None 96ms
     ✓ refuses a question that omits a fenced diff 47ms
   ❯ the questionHash of a plan review answer (6)
     × an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question 85ms
     × an owner Accept does not approve a PLAN_REVIEW list written after it 161ms
     × decisions apply stores the questionHash of a plan review for owner, manager and worker answers 48ms
     × an owner Stop on a plan review stands after the question is reworded and a headless worker answers it 51ms
     × line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are 49ms
     × decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list 43ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question
AssertionError: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12171:39
    12169|     const { root, pause } = await acceptThenRewrite(null, ciChange);
    12170|     const answers = await answersOf(root, pause);
    12171|     expect(answers.approvedSensitive).toBeNull();
       |                                       ^
    12172|     expect(answers.status).toBe("OPEN");
    12173|     expect(answers.items[0].answer).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Accept does not approve a PLAN_REVIEW list written after it
AssertionError: `.github/workflows/ci.yml` — add cache step: expected '`.github/workflows/release.yml` — bum…' to be null

- Expected:
null

+ Received:
"`.github/workflows/release.yml` — bump node"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12186:61
    12184|       const { root, pause } = await acceptThenRewrite(shown, releaseCh…
    12185|       const answers = await answersOf(root, pause);
    12186|       expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
       |                                                             ^
    12187|       expect.soft(answers.items[0].answer, String(shown)).toBeNull();
    12188|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Accept does not approve a PLAN_REVIEW list written after it
AssertionError: `.github/workflows/ci.yml` — add cache step: expected 'Accept — the owner\'s choice (owner, …' to be null

- Expected:
null

+ Received:
"Accept — the owner's choice (owner, 2026-12-29)"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12187:59
    12185|       const answers = await answersOf(root, pause);
    12186|       expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
    12187|       expect.soft(answers.items[0].answer, String(shown)).toBeNull();
       |                                                           ^
    12188|     }
    12189|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Accept does not approve a PLAN_REVIEW list written after it
AssertionError: null: expected '`.github/workflows/release.yml` — bum…' to be null

- Expected:
null

+ Received:
"`.github/workflows/release.yml` — bump node"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12186:61
    12184|       const { root, pause } = await acceptThenRewrite(shown, releaseCh…
    12185|       const answers = await answersOf(root, pause);
    12186|       expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
       |                                                             ^
    12187|       expect.soft(answers.items[0].answer, String(shown)).toBeNull();
    12188|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Accept does not approve a PLAN_REVIEW list written after it
AssertionError: null: expected 'Accept — the owner\'s choice (owner, …' to be null

- Expected:
null

+ Received:
"Accept — the owner's choice (owner, 2026-12-29)"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12187:59
    12185|       const answers = await answersOf(root, pause);
    12186|       expect.soft(answers.approvedSensitive, String(shown)).toBeNull();
    12187|       expect.soft(answers.items[0].answer, String(shown)).toBeNull();
       |                                                           ^
    12188|     }
    12189|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > decisions apply stores the questionHash of a plan review for owner, manager and worker answers
AssertionError: expected { workflow: 'build', …(6) } to match object { by: 'owner', …(1) }
(6 matching properties omitted from actual)

- Expected
+ Received

  {
    "by": "owner",
-   "questionHash": "9c645432af89b957e23b3bbcc38c79ea611e2570d9c175422ad04d50a1bb8e91",
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12196:38
    12194|     await count(owner.root, owner.pause);
    12195|     await ownerAccept(owner.root, owner.pause);
    12196|     expect(answerRowOf(owner.pause)).toMatchObject({
       |                                      ^
    12197|       by: "owner",
    12198|       questionHash: planReviewHash(review(ciChange)),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > an owner Stop on a plan review stands after the question is reworded and a headless worker answers it
AssertionError: expected { workflow: 'build', …(6) } to match object { by: 'owner', …(1) }
(6 matching properties omitted from actual)

- Expected
+ Received

  {
    "by": "owner",
-   "questionHash": "91cc1365d7c9fbdd1762b884e692f350de0bb91267aa9843a97e533be7faaafd",
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12259:21
    12257|     const reworded = review(null).replace("Is the plan ready?", "Is th…
    12258|     expect(planReviewHash(reworded)).not.toBe(planReviewHash(review(nu…
    12259|     expect(stopRow).toMatchObject({ by: "owner", questionHash: planRev…
       |                     ^
    12260|
    12261|     fs.writeFileSync(pause, reworded);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are
AssertionError: expected { workflow: 'build', …(6) } to match object { Object (questionHash) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
-   "questionHash": "9c645432af89b957e23b3bbcc38c79ea611e2570d9c175422ad04d50a1bb8e91",
+   "answer": "Accept — the owner's choice (owner, 2026-12-29)",
+   "at": "2026-12-29T05:15:08Z",
+   "by": "owner",
+   "file": "docs/plans/202610/logs/7-x/build-decision-1-1.md",
+   "q": 1,
+   "type": "decision-answer",
+   "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12276:32
    12274|     await count(root, pause);
    12275|     await ownerAccept(root, pause);
    12276|     expect(answerRowOf(pause)).toMatchObject({ questionHash: planRevie…
       |                                ^
    12277|
    12278|     const rewritten = `${review(ciChange)

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > the questionHash of a plan review answer > decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:12308:32
    12306|     const pending = await run(["decisions", "pending", "--fid=7-x", "-…
    12307|     expect(pending.code, pending.err).toBe(0);
    12308|     expect(pending.json.count).toBe(1);
       |                                ^
    12309|     expect(pending.json.items[0]).toMatchObject({ q: 1, state: "pendin…
    12310|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 316 passed (322)
   Start at  15:14:35
   Duration  33.00s (tests 99%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bfxJum/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts (36 tests | 2 failed) 722ms
   ✓ parseWorkstreams (5)
     ✓ reads every WS block under the Suggested Workstreams heading, with its Requires 1ms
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
     ✓ emits the plans and the workstreams 1ms
     ✓ zero workstreams exits 3 (the workflow's Failure Path) 0ms
   ✓ bkit plans comment (3)
     ✓ comment lists plans and their covered workstreams 8ms
     ✓ one plan is planned on this issue, with no filing line 8ms
     ✓ needs --owner-repo 0ms
   ✓ plan review summary and unreviewed listing (20)
     ✓ extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command 1ms
     ✓ extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked 0ms
     ✓ pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs 76ms
     ✓ bkit plans unreviewed prints count and per-plan owner-runnable review commands 8ms
     ✓ pendingPlanReviews tolerates malformed status.jsonl lines without throwing 15ms
     ✓ pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 85ms
     ✓ extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile 4ms
     ✓ extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings 0ms
     ✓ bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment 22ms
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 148ms
     ✓ pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout 80ms
     ✓ bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths 110ms
     ✓ plans summary extracts non-empty Sensitive-file changes and confirmed state 28ms
     ✓ plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels 0ms
     ✓ plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes 27ms
     ✓ plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW 25ms
     ✓ plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants 0ms
     ✓ plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None 0ms
     ✓ plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd 9ms
     ✓ plans summary resolves Plan headers against the target worktree checkout rather than cwd 19ms
   ❯ plan review answers and the question they were given to (2)
     × plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes 23ms
     × plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked 21ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review answers and the question they were given to > plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes
AssertionError: the earlier question's hash: expected { …(6) } to match object { reviewed: false }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "reviewed": false,
+   "reviewed": true,
  }

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:1972:51
    1970|       );
    1971|       expect(code, err.join("")).toBe(EXIT.OK);
    1972|       expect.soft(JSON.parse(out.join("")), name).toMatchObject({ revi…
       |                                                   ^
    1973|     }
    1974|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review answers and the question they were given to > plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes
AssertionError: no hash: expected { …(6) } to match object { reviewed: false }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "reviewed": false,
+   "reviewed": true,
  }

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:1972:51
    1970|       );
    1971|       expect(code, err.join("")).toBe(EXIT.OK);
    1972|       expect.soft(JSON.parse(out.join("")), name).toMatchObject({ revi…
       |                                                   ^
    1973|     }
    1974|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review answers and the question they were given to > plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked
AssertionError: expected [ '1155-accepted', '1155-waiting' ] to deeply equal [ '1155-waiting' ]

- Expected
+ Received

  [
+   "1155-accepted",
    "1155-waiting",
  ]

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:1987:56
    1985|       questionHash,
    1986|     });
    1987|     expect(pendingPlanReviews(repo).map((p) => p.fid)).toEqual(["1155-…
       |                                                        ^
    1988|   });
    1989| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 34 passed (36)
   Start at  15:15:09
   Duration  957ms (tests 86%, import 7%, transform 5%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-j7j2nJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (121 tests | 7 failed) 1887ms
   ✓ openDecision parses Holistic attempt from a holistic pause header for gateRerun resume 3ms
   ✓ openDecision preserves same-attempt holistic pauses and same-second headerless pauses 4ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 1ms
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
     ✓ a pause whose loop answer is Try again reads DECIDED 2ms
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
   ✓ decision rows (29)
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 1ms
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
     ✓ an automatic Stop by worker stays automatic in a live session 1ms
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
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 6ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 210ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 163ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 117ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 154ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 370ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 256ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 92ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 403ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 3ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 1ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 1ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 1ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 2ms
   ✓ whoMayAnswer (14)
     ✓ a verify loop question is the manager's for every option 3ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 1ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 2ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 1ms
     ✓ a challenge finding with no readable severity is the owner's to accept 3ms
     ✓ an item with no recommended option is the owner's for every option 1ms
     ✓ a Sensitive files item is the owner's for every option 1ms
     ✓ a plan review's Accept is the manager's and names ask:build.plan 1ms
     ✓ an unknown pause question is the owner's and reads unclassified 1ms
     ✓ each owner-only pause question names its table point 3ms
     ✓ whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only 3ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only 2ms
   ✓ UNPROVEN canonical titles and history-equivalent test proofs (8)
     ✓ newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName 0ms
     ✓ checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers 1ms
     ✓ whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof 2ms
     ✓ whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits 2ms
     ✓ whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none 6ms
     ✓ whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only 1ms
     ✓ unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal 2ms
     ✓ whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only 1ms
   ✓ planReviewSensitiveChanges (10)
     ✓ keeps continuation lines when Sensitive-file changes starts inline on the label line 0ms
     ✓ stops before inline closing notes, Accept approves notes, and blank lines, and returns null for None 0ms
     ✓ planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes 0ms
     ✓ approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions 1ms
     ✓ approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line 0ms
     ✓ approvedPlanReviewSensitiveChanges and planUntickedSensitiveChanges resolve Plan: against the decision checkout root and fall back to flat plan.md 2ms
     ✓ checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels 1ms
     ✓ planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative 0ms
     ✓ PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references 1ms
     ✓ checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative 0ms
   ✓ planReviewSensitiveChanges lists a None that names an exception 0ms
   ✓ planReviewSensitiveChanges lists a None that goes on to limit itself 0ms
   ✓ planReviewSensitiveChanges reads only and but later in an explanation as none 0ms
   ✓ sensitive-file list shown whole (3)
     ✓ shows and approves a fenced diff, and refuses a cut question 1ms
     ✓ shows and approves a bold subheading, and refuses a cut question 0ms
     ✓ shows and approves an explained None followed by a comment, and refuses a cut question 0ms
   ❯ the questionHash of a plan review answer (7)
     × openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list 5ms
     × a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows 2ms
     × the newest plan review answer decides when the question returns to an earlier accepted list 0ms
     × an answer without a questionHash counts only for a plan review with no Sensitive-file changes label 1ms
     × a Sensitive-file changes label after the first option line is refused and never approved 2ms
     × an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone 1ms
     × checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list
AssertionError: expected null to match object { …(3) }

- Expected:
{
  "file": "logs/build-decision-1-1.md",
  "questions": 1,
  "status": "OPEN",
}

+ Received:
null

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3491:65
    3489|     fs.writeFileSync(path.join(f.tree, "plan.md"), planWith(releaseCha…
    3490|     fs.writeFileSync(path.join(f.logDir, "build-decision-1-1.md"), dec…
    3491|     expect(openDecision(f.logDir, f.tree, "build", 1, [f.rel])).toMatc…
       |                                                                 ^
    3492|       file: f.rel,
    3493|       status: "OPEN",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: owner: expected 'Accept — owner approved' to be null

- Expected:
null

+ Received:
"Accept — owner approved"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3512:55
    3510|       ).not.toBeNull();
    3511|       const read = readerOf(planWith(ciChange), widened, row);
    3512|       expect.soft(answerOf(read).decision, writer.by).toBeNull();
       |                                                       ^
    3513|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3514|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: owner: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3513:80
    3511|       const read = readerOf(planWith(ciChange), widened, row);
    3512|       expect.soft(answerOf(read).decision, writer.by).toBeNull();
    3513|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
       |                                                                                ^
    3514|     }
    3515|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: manager: expected 'Accept — ready' to be null

- Expected:
null

+ Received:
"Accept — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3512:55
    3510|       ).not.toBeNull();
    3511|       const read = readerOf(planWith(ciChange), widened, row);
    3512|       expect.soft(answerOf(read).decision, writer.by).toBeNull();
       |                                                       ^
    3513|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3514|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: worker: expected 'Accept (assumed) — ready' to be null

- Expected:
null

+ Received:
"Accept (assumed) — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3512:55
    3510|       ).not.toBeNull();
    3511|       const read = readerOf(planWith(ciChange), widened, row);
    3512|       expect.soft(answerOf(read).decision, writer.by).toBeNull();
       |                                                       ^
    3513|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3514|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: owner indented: expected 'Accept — owner approved' to be null

- Expected:
null

+ Received:
"Accept — owner approved"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3525:69
    3523|       expect(answerOf(readerOf(planWith(ciChange), shown, row)).decisi…
    3524|       const read = readerOf(planWith(ciChange), changed, row);
    3525|       expect.soft(answerOf(read).decision, `${writer.by} indented`).to…
       |                                                                     ^
    3526|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3527|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: owner: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3526:80
    3524|       const read = readerOf(planWith(ciChange), changed, row);
    3525|       expect.soft(answerOf(read).decision, `${writer.by} indented`).to…
    3526|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
       |                                                                                ^
    3527|     }
    3528|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: manager indented: expected 'Accept — ready' to be null

- Expected:
null

+ Received:
"Accept — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3525:69
    3523|       expect(answerOf(readerOf(planWith(ciChange), shown, row)).decisi…
    3524|       const read = readerOf(planWith(ciChange), changed, row);
    3525|       expect.soft(answerOf(read).decision, `${writer.by} indented`).to…
       |                                                                     ^
    3526|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3527|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows
AssertionError: worker indented: expected 'Accept (assumed) — ready' to be null

- Expected:
null

+ Received:
"Accept (assumed) — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3525:69
    3523|       expect(answerOf(readerOf(planWith(ciChange), shown, row)).decisi…
    3524|       const read = readerOf(planWith(ciChange), changed, row);
    3525|       expect.soft(answerOf(read).decision, `${writer.by} indented`).to…
       |                                                                     ^
    3526|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), wr…
    3527|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > the newest plan review answer decides when the question returns to an earlier accepted list
AssertionError: expected 'Accept — owner approved' to be null

- Expected:
null

+ Received:
"Accept — owner approved"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3544:47
    3542|
    3543|     const rewritten = readerOf(planWith(widerChange), second, accepted…
    3544|     expect.soft(answerOf(rewritten).decision).toBeNull();
       |                                               ^
    3545|
    3546|     const reverted = readerOf(planWith(ciChange), first, accepted, sto…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: owner None: expected 'Accept — owner approved' to be null

- Expected:
null

+ Received:
"Accept — owner approved"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3560:65
    3558|       expect(planReviewSensitiveChanges(explainedNone)).toBeNull();
    3559|       const none = readerOf(planWith("None."), explainedNone, writer);
    3560|       expect.soft(answerOf(none).decision, `${writer.by} None`).toBeNu…
       |                                                                 ^
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: owner list: expected 'Accept — owner approved' to be null

- Expected:
null

+ Received:
"Accept — owner approved"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3563:67
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);
    3563|       expect.soft(answerOf(listed).decision, `${writer.by} list`).toBe…
       |                                                                   ^
    3564|       expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), …
    3565|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: owner: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3564:82
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);
    3563|       expect.soft(answerOf(listed).decision, `${writer.by} list`).toBe…
    3564|       expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), …
       |                                                                                  ^
    3565|     }
    3566|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: manager None: expected 'Accept — ready' to be null

- Expected:
null

+ Received:
"Accept — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3560:65
    3558|       expect(planReviewSensitiveChanges(explainedNone)).toBeNull();
    3559|       const none = readerOf(planWith("None."), explainedNone, writer);
    3560|       expect.soft(answerOf(none).decision, `${writer.by} None`).toBeNu…
       |                                                                 ^
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: manager list: expected 'Accept — ready' to be null

- Expected:
null

+ Received:
"Accept — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3563:67
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);
    3563|       expect.soft(answerOf(listed).decision, `${writer.by} list`).toBe…
       |                                                                   ^
    3564|       expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), …
    3565|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: worker None: expected 'Accept (assumed) — ready' to be null

- Expected:
null

+ Received:
"Accept (assumed) — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3560:65
    3558|       expect(planReviewSensitiveChanges(explainedNone)).toBeNull();
    3559|       const none = readerOf(planWith("None."), explainedNone, writer);
    3560|       expect.soft(answerOf(none).decision, `${writer.by} None`).toBeNu…
       |                                                                 ^
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an answer without a questionHash counts only for a plan review with no Sensitive-file changes label
AssertionError: worker list: expected 'Accept (assumed) — ready' to be null

- Expected:
null

+ Received:
"Accept (assumed) — ready"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3563:67
    3561|
    3562|       const listed = readerOf(planWith(ciChange), listing, writer);
    3563|       expect.soft(answerOf(listed).decision, `${writer.by} list`).toBe…
       |                                                                   ^
    3564|       expect.soft(approvedPlanReviewSensitiveChanges(listed, decRel), …
    3565|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a Sensitive-file changes label after the first option line is refused and never approved (3 times)
TypeError: .toMatch() expects to receive a string, but got object
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3578:53
    3576|       const row = { ...writers[0]!, questionHash: planReviewHash(decis…
    3577|       const read = readerOf(planWith(entry), decision, row);
    3578|       expect.soft(checkProblem(read, decRel), name).toMatch(/Sensitive…
       |                                                     ^
    3579|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), na…
    3580|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a Sensitive-file changes label after the first option line is refused and never approved
AssertionError: a list below the options only: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3579:75
    3577|       const read = readerOf(planWith(entry), decision, row);
    3578|       expect.soft(checkProblem(read, decRel), name).toMatch(/Sensitive…
    3579|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), na…
       |                                                                           ^
    3580|     }
    3581|     // The owner's reply appended to the end of the file stays allowed.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > a Sensitive-file changes label after the first option line is refused and never approved
AssertionError: a second label below the options: expected '`.github/workflows/ci.yml` — add cach…' to be null

- Expected:
null

+ Received:
"`.github/workflows/ci.yml` — add cache step"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3579:75
    3577|       const read = readerOf(planWith(entry), decision, row);
    3578|       expect.soft(checkProblem(read, decRel), name).toMatch(/Sensitive…
    3579|       expect.soft(approvedPlanReviewSensitiveChanges(read, decRel), na…
       |                                                                           ^
    3580|     }
    3581|     // The owner's reply appended to the end of the file stays allowed.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone
TypeError: .toMatch() expects to receive a string, but got object
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3591:44
    3589|
    3590|     const gained = readerOf(planWith(ciChange), generic, row);
    3591|     expect.soft(answerOf(gained).decision).toMatch(/^Accept/);
       |                                            ^
    3592|     expect.soft(hasOwnerPlanReview(gained, statusRel, [decRel])).toBe(…
    3593|     // The live plan is still compared where the question is checked a…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3592:66
    3590|     const gained = readerOf(planWith(ciChange), generic, row);
    3591|     expect.soft(answerOf(gained).decision).toMatch(/^Accept/);
    3592|     expect.soft(hasOwnerPlanReview(gained, statusRel, [decRel])).toBe(…
       |                                                                  ^
    3593|     // The live plan is still compared where the question is checked a…
    3594|     expect.soft(checkProblem(gained, decRel)).toMatch(/Sensitive-file …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone
TypeError: .toMatch() expects to receive a string, but got object
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3598:42
    3596|
    3597|     const gone = readerOf(null, generic, row);
    3598|     expect.soft(answerOf(gone).decision).toMatch(/^Accept/);
       |                                          ^
    3599|     expect.soft(hasOwnerPlanReview(gone, statusRel, [decRel])).toBe(tr…
    3600|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3599:64
    3597|     const gone = readerOf(null, generic, row);
    3598|     expect.soft(answerOf(gone).decision).toMatch(/^Accept/);
    3599|     expect.soft(hasOwnerPlanReview(gone, statusRel, [decRel])).toBe(tr…
       |                                                                ^
    3600|   });
    3601|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a Note: line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to contain 'Note: Accept approves them.'

Expected: "Note: Accept approves them."
Received: "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3645:34
    3643|       const problem = problemOf(plan, refused);
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
       |                                  ^
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a Note: line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to match /own paragraph/i

- Expected:
/own paragraph/i

+ Received:
"Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3646:34
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
       |                                  ^
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a Note: line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to match /blank line/i

- Expected:
/blank line/i

+ Received:
"Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3647:34
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
       |                                  ^
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();
    3649|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: an Accepting line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to contain 'Accepting approves these edits.'

Expected: "Accepting approves these edits."
Received: "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3645:34
    3643|       const problem = problemOf(plan, refused);
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
       |                                  ^
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[28/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: an Accepting line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to match /own paragraph/i

- Expected:
/own paragraph/i

+ Received:
"Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3646:34
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
       |                                  ^
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[29/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: an Accepting line: expected 'Q1: PLAN_REVIEW lists Sensitive-file …' to match /blank line/i

- Expected:
/blank line/i

+ Received:
"Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3647:34
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
       |                                  ^
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();
    3649|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on a one-line list: expected 'Q1: PLAN_REVIEW omits one or more unt…' to contain '`.github/workflows/ci.yml` — add cach…'

Expected: "`.github/workflows/ci.yml` — add cache step (Accept approves them)"
Received: "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3645:34
    3643|       const problem = problemOf(plan, refused);
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
       |                                  ^
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on a one-line list: expected 'Q1: PLAN_REVIEW omits one or more unt…' to match /own paragraph/i

- Expected:
/own paragraph/i

+ Received:
"Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3646:34
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
       |                                  ^
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on a one-line list: expected 'Q1: PLAN_REVIEW omits one or more unt…' to match /blank line/i

- Expected:
/blank line/i

+ Received:
"Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3647:34
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
       |                                  ^
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();
    3649|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[33/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on the last of several entries: expected 'Q1: PLAN_REVIEW omits one or more unt…' to contain '`.husky/pre-push` — enforce gate orde…'

Expected: "`.husky/pre-push` — enforce gate order (Accept approves them)"
Received: "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3645:34
    3643|       const problem = problemOf(plan, refused);
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
       |                                  ^
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[34/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on the last of several entries: expected 'Q1: PLAN_REVIEW omits one or more unt…' to match /own paragraph/i

- Expected:
/own paragraph/i

+ Received:
"Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3646:34
    3644|       expect.soft(problem, name).not.toBeNull();
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
       |                                  ^
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/36]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > the questionHash of a plan review answer > checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list
AssertionError: a bracketed note on the last of several entries: expected 'Q1: PLAN_REVIEW omits one or more unt…' to match /blank line/i

- Expected:
/blank line/i

+ Received:
"Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3647:34
    3645|       expect.soft(problem, name).toContain(atFault);
    3646|       expect.soft(problem, name).toMatch(/own paragraph/i);
    3647|       expect.soft(problem, name).toMatch(/blank line/i);
       |                                  ^
    3648|       expect.soft(problemOf(plan, advised), name).toBeNull();
    3649|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/36]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 114 passed (121)
   Start at  15:15:11
   Duration  2.11s (tests 95%, transform 3%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RQtASa/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
