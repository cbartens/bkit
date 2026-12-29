Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "writes a settled row with its evidence for plan.questions and design.questions" | red | failure: [bkit-decisions] unknown flag --evidence : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing" | red | failure: expected 'undefined[bkit-decisions] unknown poi…' not to contain 'unknown point' |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "accepts goal: evidence only for a goal under Project Goals" | red | failure: expected 'undefined[bkit-decisions] unknown fla…' not to match /unknown (flag\|verb\|command)\|no such …/i |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders a settled-question row with its evidence and keeps a PASS run at PASS" | red | failure: expected '- plan.questions Which format?: taken…' to contain '- plan.questions Which format?: settl…' |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "ship rolls up the settled-question rows of an earlier plan run" | red | failure: expected '\nNone\n' to contain 'plan.questions' |
| 3 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the shared shape runs open questions through Decision order, and the four writer prompts carry the rule" | red | failure: expected '- **Human questions:** Only the orche…' to match /source/i |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" | red | failure: .bkit/core/prompts/bkit-design-update.md missing Process step for ## Settled questions: expected undefined to be defined |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 325ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (200 tests | 3 failed) 14789ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 53ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 22ms
     ✓ refuses a file without Gate: FAIL or not OPEN 13ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 13ms
     ✓ refuses a loop file with an undecided item question 32ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 11ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 89ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 11ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 69ms
     ✓ decisions skip exits 1 when the Source changed header is missing 63ms
     ✓ decisions skip exits 1 when an item is not Accept 81ms
     ✓ decisions skip exits 1 when the loop question is not Decide 86ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 66ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 141ms
     ✓ decisions skip exits 2 for a missing file 10ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 35ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 43ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 34ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 32ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 22ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 68ms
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
     ✓ pending lists each assumed Accept nobody confirmed 45ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 92ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 44ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 72ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 96ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 59ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 113ms
     ✓ pending --defer keeps the answer and marks it needs-decision 88ms
     ✓ --defer letters the options in the deferral row 86ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 51ms
     ✓ refuses a malformed --month 16ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 12ms
     ✓ refuses Q1 when the engine file holds the loop question 12ms
     ✓ refuses a question line written with an en dash, naming the line 12ms
     ✓ refuses a question whose bold closes before the colon, naming the line 12ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 12ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 11ms
     ✓ accepts a correctly written question numbered Q10 12ms
     ✓ refuses a file with no question when the engine file holds no loop question 11ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 34ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 11ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 12ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 45ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 33ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 29ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 11ms
     ✓ check returns no loop display for a bare counts row 11ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 11ms
     ✓ counts appends a separate row when the last status line has no final newline 26ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 33ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 110ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 173ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 54ms
     ✓ counts does not promise a fix when no failing test fails on the base 36ms
     ✓ counts does not claim progress on a first round 35ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 147ms
     ✓ carries the attempt, max and progress numbers in the row's loop 31ms
     ✓ recommends Decide when the last round changed no source 128ms
     ✓ recommends Try again when the last round made progress 156ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 28ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 28ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 136ms
     ✓ prints the attempt, progress, base and loop question lines in show 33ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 27ms
     ✓ holistic limit pause prints the rounds run, never above max 36ms
     ✓ prints the group gate's failing tests per round for the verify loop 34ms
     ✓ --loop on an unknown trend says the limit is used up 38ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 63ms
     ✓ base check all in adopt mode adds the merge sentence 177ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 73ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 62ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 63ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 44ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 86ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 79ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 54ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 33ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 39ms
     ✓ base check all says a gate still red after resume comes from this branch 28ms
     ✓ base check some names the split 40ms
     ✓ base check none keeps the trend and names the branch 51ms
     ✓ base check unknown keeps the trend and says why 36ms
     ✓ Try again is offered for every base verdict 285ms
     ✓ base check prints how many failing tests are also red on base 68ms
     ✓ a missing or malformed base check is a usage error that names the problem 24ms
     ✓ --loop needs --file 13ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 42ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 45ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 27ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 22ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 22ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 50ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 51ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 52ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 40ms
     ✓ --answer with --fix-task still requires --by=owner 20ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 44ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 13ms
     ✓ refuses an --answer that is not Q{n} and an option letter 24ms
     ✓ refuses --reason as an unknown flag 29ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 71ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 14ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 14ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 14ms
     ✓ prints an old single-file decision's in-file answers 13ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 31ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 28ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 30ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 32ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 29ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 42ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 40ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 37ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 14ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 15ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 31ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 13ms
     ✓ headless apply writes no row when the loop question was built for a different question count 13ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 43ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 11ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 16ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 12ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 12ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 14ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 29ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 33ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 29ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 34ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 26ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 27ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 26ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 27ms
   ❯ bkit decisions record (9)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 28ms
     ✓ sets why to headless under GITHUB_ACTION 25ms
     ✓ refuses a point of another workflow or an unknown point 12ms
     ✓ refuses an empty or multi-line field and writes nothing 38ms
     ✓ exits 3 and writes nothing when the status file is missing 22ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 33ms
     × writes a settled row with its evidence for plan.questions and design.questions 21ms
     × refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 15ms
     × accepts goal: evidence only for a goal under Project Goals 14ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 29ms
     ✓ writes nothing and exits 0 for None. 29ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 31ms
     ✓ refuses a malformed assumed line and writes no row at all 24ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 21ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 83ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 27ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 50ms
     ✓ writes the loop answer alone on Try again 34ms
     ✓ writes no row for a hard blocker 33ms
     ✓ refuses a missing --point and writes nothing 13ms
     ✓ refuses a point outside build 13ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 13ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 26ms
     ✓ strict new recommendation checks preserve both historical pause layouts 118ms
     ✓ headless apply and record carry the step 83ms
     ✓ assumed grill rows keep each question's reason 24ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 117ms
     ✓ generated loop recommendations carry a deciding step 33ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 60ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 62ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 73ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 62ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 271ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 163ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1628ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1044ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1034ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 612ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 787ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 471ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 945ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 349ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 142ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 34ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > writes a settled row with its evidence for plan.questions and design.questions
AssertionError: [bkit-decisions] unknown flag --evidence
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3619:29
    3617|         root,
    3618|       );
    3619|       expect(r.code, r.err).toBe(0);
       |                             ^
    3620|     }
    3621|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing
AssertionError: expected 'undefined[bkit-decisions] unknown poi…' not to contain 'unknown point'

- Expected
+ Received

- unknown point
+ undefined[bkit-decisions] unknown point plan.questions; known: design.grill, build.verify, build.holistic, build.challenge, build.tests, debug.fix, debug.soak, ship.merge
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3690:24
    3688|       const text = `${JSON.stringify(r.json)}${r.err}`;
    3689|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
    3690|       expect(text).not.toContain("unknown point");
       |                        ^
    3691|       expect(text).toMatch(/evidence/i);
    3692|       expect(fs.readFileSync(status, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > accepts goal: evidence only for a goal under Project Goals
AssertionError: expected 'undefined[bkit-decisions] unknown fla…' not to match /unknown (flag|verb|command)|no such …/i

- Expected:
/unknown (flag|verb|command)|no such verb/i

+ Received:
"undefined[bkit-decisions] unknown flag --evidence
"

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3742:24
    3740|       expect(r.code, `expected exit 2 for ${bad}`).toBe(2);
    3741|       const text = `${JSON.stringify(r.json)}${r.err}`;
    3742|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
       |                        ^
    3743|       expect(text).not.toContain("unknown point");
    3744|       expect(fs.readFileSync(status, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 197 passed (200)
   Start at  20:33:37
   Duration  15.18s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3C5kwo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 206ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (112 tests | 1 failed) 57ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 1ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (88)
     ✓ writes the header every reader expects, and the next step with the ref 2ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 0ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 0ms
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 1ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 1ms
     ✓ resolves challenge findings only through their matching round's verified tasks 3ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 0ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 0ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 2ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 7ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 0ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 0ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 0ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 0ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 0ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 1ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 0ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 0ms
     ✓ a later passing test run resolves a failed test-failure fix 0ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 0ms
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
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 0ms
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
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 1ms
       ✓ a verify pause clears only the group its Group header names 0ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 0ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
   ❯ buildSummary (21)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     × renders a settled-question row with its evidence and keeps a PASS run at PASS 5ms
     ✓ decisions taken without you print the step 0ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 1ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > renders a settled-question row with its evidence and keeps a PASS run at PASS
AssertionError: expected '- plan.questions Which format?: taken…' to contain '- plan.questions Which format?: settl…'

Expected: "- plan.questions Which format?: settled as A) CSV — matches existing tools; evidence src/a.ts:2 (settled, LOCAL)."
Received: "- plan.questions Which format?: taken as A) CSV — matches existing tools (settled, LOCAL)."

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2656:25
    2654|     expect(planSummary.verdict).toBe("PASS");
    2655|     const planSection = sectionOf(planSummary.markdown);
    2656|     expect(planSection).toContain(
       |                         ^
    2657|       "- plan.questions Which format?: settled as A) CSV — matches exi…
    2658|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 111 passed (112)
   Start at  20:33:53
   Duration  399ms (import 41%, transform 32%, tests 19%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aH1szS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 116ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (267 tests | 1 failed) 192656ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 156ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 674ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 127ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 242ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 109ms
     ✓ writes no limits for a workflow with no ask point 107ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 98ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 116ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 334ms
       ✓ a new run in the same chat gets its own session row 129ms
       ✓ names the host with no session field when the host sets no chat-id variable 110ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 345ms
       ✓ workflows start writes a session row with platform unknown when no host is found 326ms
       ✓ a run resumed in another host gets a second session row naming that host 590ms
     ✓ opens the next run after a finished one, and after another workflow's run 149ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 145ms
     ✓ design / plan / build / debug book in the current worktree 158ms
     ✓ refuses when the lock is live, writing no row 69ms
     ✓ --lock-held checks the lock is ours 139ms
     ✓ rejects an unknown workflow 52ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 122ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 195ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 103ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 103ms
     ✓ an OPEN decision of an earlier run never resurfaces 129ms
     ✓ an OPEN decision mid-build prints its header fields 110ms
     ✓ openDecision carries the Gate header 116ms
     ✓ openDecision carries the Source changed header 101ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 100ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 302ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 193ms
     ✓ openDecision gate is null without the header 134ms
     ✓ openDecision gate ignores a Gate line below the header 118ms
     ✓ reads Test attempt from a tests pause 114ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 530ms
     ✓ workflows fail before the lock keeps the waiting next label 62ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 116ms
     ✓ merged ship failure preserves label order while replacing stale next labels 102ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 172ms
     ✓ writes no row when status.jsonl does not exist 102ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 108ms
     ✓ aborts a rebase only when one is in progress 244ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 197ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 232ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 142ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 595ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 157ms
     ✓ --max-exceeded says a handover is due without any sentinel 125ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 146ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 138ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 149ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 82ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 79ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 83ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 73ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 83ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 131ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 129ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 124ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 124ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 131ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 105ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 138ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 143ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 461ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 483ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 240ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 209ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 215ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 225ms
     ✓ skips an error file in the log folder that is a directory 237ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 220ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 229ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 234ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 107ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 123ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 122ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 114ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 95ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 103ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 91ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 122ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 173ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 131ms
     ✓ bkit workflows fail treats an empty --next-step as absent 101ms
     ✓ a debug run in SOAK mode always needs a handover 112ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 303ms
       ✓ counts subagents of an earlier chat the run's session rows name 340ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 317ms
       ✓ records no context block, and still closes, outside a Claude Code session 270ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 280ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 252ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 358ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 249ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 311ms
     ✓ records ending held and publish false on the workflow-done row 317ms
     ✓ defaults the close row to ending done 325ms
     ✓ refuses an unknown ending 115ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 337ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 457ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 333ms
     ✓ always writes the telemetry, whatever the runtime 272ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 262ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 305ms
     ✓ an unwritable stats path is logged and never fails the close 263ms
     ✓ appends the completeness row before the workflow-done row 330ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 344ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 304ms
     ✓ writes one completeness row per close 584ms
     ✓ leaves out the previous run's rows that share a second with this run's start 301ms
     ✓ still closes when the completeness check throws 290ms
     ✓ still closes when the completeness row write throws 398ms
     ✓ refuses without status.jsonl and writes nothing 95ms
     ✓ ship: run.pr, size of the squash commit, and coverage 506ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 623ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 394ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 380ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 422ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 514ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 458ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 384ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 458ms
     ✓ --record-step writes the close step's row before workflow-done 356ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 304ms
     ✓ --number without --outbox is a usage error 260ms
     ✓ --flush is ship only 106ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 275ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 293ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 316ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 285ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 209ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 100ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 88ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 761ms
     ✓ --flush with nothing to record commits and pushes nothing 378ms
     ✓ --flush carries the named worktree's logs into the dev commit 789ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1021ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1452ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1217ms
     ✓ closePr titles the PR by the record it carries 1063ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12180ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2635ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2717ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1524ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1258ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1232ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1381ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1209ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2331ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12306ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2257ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2271ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2581ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1457ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1640ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1874ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2563ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2058ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1842ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2082ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2013ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2351ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2794ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3105ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1307ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2335ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2475ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1235ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1451ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 380ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 393ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 513ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 409ms
       ✓ --ref, no push → route stop, no message 221ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 347ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1270ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1672ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1216ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1273ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1020ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1245ms
     ✓ --push on dev never carries a row whose references name another feature 1341ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1118ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2117ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1059ms
     ✓ --push commits in the named worktree, not the checkout it runs from 598ms
     ✓ rejects --push with --flush, and --flush outside ship 138ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1623ms
     ✓ preserves unlanded file deletions and ledger additions on close 2818ms
     ✓ preserves dirty work and uncertain branch evidence during close 2562ms
     ✓ preserves a local feature ref changed after its cleanup proof 3560ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2211ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1624ms
     ✓ a close that landed releases the lock 2018ms
     ✓ removes the worktree before it releases the lock 1537ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1689ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11874ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3661ms
       ✓ closePr refuses when the PR base is unknown 3501ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1459ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 102ms
     ✓ exits 12 when there is no versioned draft 97ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 88ms
     ✓ stamps the anchor from the runtime-resolved base commit 120ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 181ms
     ✓ promote copies the plan only 100ms
     ✓ rejects a workflow other than design or plan 96ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 167ms
     ✓ names the branch, not the remote-tracking ref, in each URL 208ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 431ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 201ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 178ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 178ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 778ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 478ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 805ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 282ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 266ms
     ✓ a second run's record does not let this FID's close commit 311ms
     ✓ record is present after workflows close and before the push 636ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1250ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1204ms
       ✓ a run closed by workflow-failed keeps no parked copy 1062ms
       ✓ a run closed by workflow-done keeps no parked copy 1435ms
       ✓ a FAILED run gets no row 1323ms
       ✓ a DONE run gets no row 1291ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1526ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 170ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 162ms
     ✓ a run with no issue holds the prompt alone 174ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 356ms
     ✓ --plan is appended when the file exists and skipped when it does not 177ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 369ms
     ✓ a missing prompt file exits 13 129ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 180ms
     ✓ a grill file that was never appended is appended once, after a blank line 132ms
     ✓ a workflow with no grill file writes exactly the sections 171ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 613ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 491ms
     ✓ puts each --line after the summary, in flag order 379ms
     ✓ refuses --final-return without --summary-file 105ms
     ✓ --summary prints the file and keeps a copy in --outbox 446ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 486ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 115ms
     ✓ a missing summary file exits 13 before anything is written 119ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 151ms
     ✓ a folder outside the outbox sessions folder is kept 142ms
     ✓ without --session-dir prints no sessionRemoved 131ms
   ❯ bkit workflows summary (16)
     ✓ passes publish into the summary input 44ms
     ✓ lists ship-failure rows from a run started before their removal 15ms
     ✓ counts an assumed item in an engine file once 34ms
     ✓ summary is FAIL when a plan task is not done 15ms
     ✓ summary is CONCERNS when a deferral was written 15ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 14ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 13ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 17ms
     ✓ summary recommends /bkit-debug on FAIL 25ms
     ✓ summary reports the last attempt 14ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 14ms
     ✓ a design summary carries the organised design's open questions 14ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 13ms
     ✓ ship rolls up choice rows written after a resumed ship run started 14ms
     × ship rolls up the settled-question rows of an earlier plan run 23ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 208ms
     ✓ a resumed start with another session keeps the run's first link 290ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 208ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows summary > ship rolls up the settled-question rows of an earlier plan run
AssertionError: expected '\nNone\n' to contain 'plan.questions'

- Expected
+ Received

- plan.questions
+
+ None
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:6099:21
    6097|     expect(section).toContain("plan.questions");
    6098|     expect(section).toContain("Which format?");
    6099|     expect(section).toContain("settled as A) CSV");
       |                     ^
    6100|     expect(section).toContain("src/a.ts:2");
    6101|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 266 passed (267)
   Start at  20:33:54
   Duration  192.97s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-gSYz0O/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/question-option-format.test.ts

Found 0 warnings and 0 errors.
Finished in 171ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/question-option-format.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests | 2 failed) 263ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 137ms
     ✓ the canonical layout letters every option and recommendation 1ms
     ✓ every option line in the workflows letters every entry 5ms
     ✓ every option line in the prompts, the templates and the authoring docs letters every entry 23ms
     ✓ every recommendation line in the workflows names a letter 4ms
     ✓ every recommendation line in the templates and the prompts names a letter 12ms
     ✓ every answer branch after a lettered question accepts the option letter 4ms
     ✓ every answer-routing step maps a lettered reply to its option name 2ms
     ✓ every open-question rule in the prompts names the lettered option form 5ms
     ✓ every open-question rule in the prompts index names the lettered option form 2ms
     ✓ the design review names every part the design prompts require 3ms
     ✓ the plan template letters every option of its Open Questions placeholder 0ms
   ✓ question option format: the rules fire on a synthetic list (10)
     ✓ RED-PROOF: a synthetic `Options: A / B` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule 0ms
     ✓ RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule 0ms
     ✓ RED-PROOF: a second letterless Recommended: on one line fires 0ms
     ✓ RED-PROOF: an answer branch with no lettered-reply clause in its step fires 1ms
     ✓ RED-PROOF: an owner-confirm step defaulting to --confirm fires 0ms
     ✓ RED-PROOF: a second Options: list on one line still fires the option rule 0ms
     ✓ an option list whose entries span code spans letters every entry 0ms
     ✓ a lettered list of named options passes both rules 0ms
   ✓ question option format: the shared shape in § Human questions (7)
     ✓ the canonical shape puts each option on its own line with its effect 0ms
     ✓ the canonical shape carries a Default if unanswered line from the fixed set 0ms
     ✓ the canonical shape gives a hard blocker Recommended: none 0ms
     ✓ the canonical shape ends a message with the reply line and the one-by-one offer 0ms
     ✓ the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason 0ms
     ✓ the Question layout bullet points to § Human questions 2ms
     ✓ RED-PROOF: an option line with no effect fires the option-line rule 0ms
   ✓ question option format: the reply-line clauses reach the workflows (3)
     ✓ no workflow carries the retired reply wording 1ms
     ✓ bkit-build: the Decision Pause yes line uses the shared reply wording 0ms
     ✓ every workflow that asks the owner states the question, each option and the recommendation's reason in plain English 1ms
   ✓ question option format: the build Decision Pause in the shared shape (4)
     ✓ bkit-build: every decision item option carries an effect 0ms
     ✓ bkit-build: the pause message shows the default line and Recommended: none 0ms
     ✓ bkit-build: a one-by-one reply asks the questions one at a time 0ms
     ✓ bkit-build: the one-by-one offer follows the asked count 0ms
   ✓ question option format: the debug questions in the shared shape (8)
     ✓ bkit-debug: the loop question gives each option its effect and the recommendation a reason 2ms
     ✓ bkit-debug: the loop question's recommendation reason matches its trigger 1ms
     ✓ bkit-debug: the branch check asks a formatted question 0ms
     ✓ bkit-debug: the CI-run stop asks a formatted question 0ms
     ✓ bkit-debug: the branch check and CI-run question show a Default if unanswered line 0ms
     ✓ bkit-debug: the CI-run question releases the lock only on Stop 0ms
     ✓ bkit-debug: the foreign-path stop shows the Action needed line 0ms
     ✓ bkit-debug: every question message ends with the reply line its point uses 1ms
   ✓ question option format: the ship questions in the shared shape (5)
     ✓ bkit-ship: the assumed-item question gives each option its effect 0ms
     ✓ bkit-ship: only the owner can accept an assumed item 0ms
     ✓ bkit-ship: the owner confirms assumed items in their own section 1ms
     ✓ bkit-ship: the merge question gives each option its effect 0ms
     ✓ bkit-ship: every question message ends with the reply line its point uses 0ms
   ✓ question option format: the design questions in the shared shape (9)
     ✓ bkit-design: the grill question gives each option its effect 0ms
     ✓ the Grill's smaller-change question defaults to the issue as written 0ms
     ✓ the Grill's smaller-change question never offers a cut of a safeguard, test or observability part 0ms
     ✓ the Grill records an unanswered question with its Default if unanswered 0ms
     ✓ bkit-design: the draft-scenario question gives each option its effect 0ms
     ✓ bkit-design: every question shows a Default if unanswered line 0ms
     ✓ bkit-design: the grill message ends with the reply line and the one-by-one offer 0ms
     ✓ bkit-design: a one-by-one grill round counts as one grill turn 0ms
     ✓ one-by-one owner questions preserve the options recommendation default and wait on either surface 1ms
   ✓ question option format: tool-first presentation, fallback and overflow rules (2)
     ✓ all owner question points use the available host tool and preserve the plain-text fallback 8ms
     ✓ question rounds split between whole questions and an oversized question keeps all options in text 5ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 1ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 1ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 2ms
     ✓ the Step 1 issue question re-runs fids parse on the owner's answer file 2ms
   ✓ question option format: open questions one option per line, in plain English (6)
     ✓ the plan template puts each open-question option on its own line 0ms
     ✓ every open-question rule in the prompts asks for one option per line 3ms
     ✓ the design review flags an open question whose options share one line 0ms
     ✓ the prompts index describes one option per line 1ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 12ms
     ✓ every open-question writer asks for plain English 0ms
   ✓ question option format: recommendations name their deciding step (3)
     ✓ build pause Recommended lines name a step 1ms
     ✓ build design and debug Recommended lines name a step 1ms
     ✓ decision context reaches design and plan readers on every dispatch 1ms
   ✓ question option format: host question-tool matrix in providers.md (2)
     ✓ the provider guide describes question-tool availability and limits on all five hosts 1ms
     ✓ RED-PROOF: a host row missing its limits or unattended behavior fails the provider check 0ms
   ❯ question option format: Decision order and settled questions in writer prompts (2)
     × the shared shape runs open questions through Decision order, and the four writer prompts carry the rule 4ms
     × the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: Decision order and settled questions in writer prompts > the shared shape runs open questions through Decision order, and the four writer prompts carry the rule
AssertionError: expected '- **Human questions:** Only the orche…' to match /source/i

- Expected:
/source/i

+ Received:
"- **Human questions:** Only the orchestrator asks the owner, in the session, never through a subagent, using the host's question tool when available and permitted in the current session, with plain text in chat as the fallback.
  - Why: The owner answers on the host's native surface when available or in chat when not, and may answer with one word, so \"yes\" must safely take the recommendations and a letter must map to exactly one option. Recording the wait and the reply lets a resumed run see where it stopped.
  - **Current-session tool and fallback:** Use the host's question tool only when the current session exposes and permits it, following the live tool schema (`.bkit/providers.md` § Owner question tools). When no usable tool is available or permitted, fall back to plain text in chat. An already unattended workflow keeps its existing no-owner route, and a required owner answer stays pending until the owner answers.
  - **Overflow:** When a multi-question round exceeds the tool's per-call question limit and each question fits individually, split rounds across calls by whole questions without consuming extra workflow rounds. When a single question exceeds the tool's option or text limits, or short option labels cannot carry the full meaning even with descriptions and surrounding question text, ask that oversized question intact in plain text with all of its options, consequences, recommendation and `Default if unanswered`, while fit surrounding questions still use the tool.
  - **Tool fidelity:** Preserve each question's wording, all alternatives and consequences, the stated recommendation (including `Recommended: none — {why}`), and `Default if unanswered` on either surface. Keep single-choice workflows single-choice, keep one-by-one flows sequential (waiting for each answer before asking the next), and treat a preselected or dismissed picker as no owner answer.
  - Each question takes this shape:
    ```markdown
    **Q{n} — {title}:** {what you are deciding, in plain English, worded so \"yes\" takes the recommendation}
    A) {option} — {what happens if you pick it}
    B) {option} — {what happens if you pick it}
    Recommended: A) {option} — step {n}: {why}
    Default if unanswered: {what happens}
    ```
  - Number questions from `Q1`, and letter options `A)`, `B)`, `C)` in order, one option per line.
  - **Plain English:** Say what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
  - `Default if unanswered:` takes one phrase from this closed set, and joins two with `; `: `the run waits for you`, `taken as A when nobody can be asked`, `the run stops when nobody can be asked`, `the plan assumes A`, `the plan stops at Gate 1 until you answer`, `the design assumes A`, `written as a needs-decision deferral`.
  - A point that never has a recommendation drops the \"yes\" half of the question and of the reply line.
  - The recommendation names the `Decision order` step that decided (`step 6 (goal: {goal}): {why}` when a goal decided). A question no step decides (a hard blocker) has `Recommended: none — no step decides: {why}` in place of a recommendation, and \"yes\" never answers it.
  - The stop option reads `Stop — the run ends here with a handover; the next run resumes here` mid-run, and `Stop — nothing changes; the run can be started again` at Step 1.
  - End each message once with the reply line, naming what \"stop\" does at that point: `Reply with a letter per question, or \"yes\" to take every recommendation. \"stop\" ends here with a handover; the next run resumes here.`
  - When a round has 3 or more questions, add `Or say \"one by one\" and I'll ask them one at a time.` The \"one by one\" route counts as the one turn or pause it replaces, and follows the count of questions asked in the message.
  - A step that needs an action, not a decision, writes `**Action needed — {title}:** {what to do}. Then say \"continue\".`
  - Before a status file exists, write no status rows. Wait with `end turn → wait for the answer; no status file yet`.
  - Look facts up in the repo, docs and tools. Ask the owner only for decisions.
  - Run each round in this order:
    1. Narrate the round.
    2. Record the wait with `bkit status row --type=owner-pause --field=reason={decision|grill|draft|loop|assumed|merge}`.
    3. End the turn.
    4. When the reply arrives, record it with `bkit status row --type=owner-answer` before doing anything else.
  - Before the branches of a step that routes on the answer, say that a reply naming a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
  - Example (`bkit-debug.md` § Loop Question): the count did not fall.
    ```markdown
    **Q1 — Fix:** The count did not fall between the first and the last round (4 → 4). Stop here instead of trying again?
    A) Stop — the run ends here with a handover; the next run resumes here
    B) Try again — another round runs with the same limit
    Recommended: A) Stop — another round is unlikely to change a count that stayed at 4
    Default if unanswered: the run waits for you
    ```
  - Example (`bkit-build.md` § Verify gap): a task fails its check.
    ```markdown
    **Q1 — Gap:** Task 3 still fails its check after the fix. Accept it as it is?
    A) Accept — the task is logged as accepted and the build continues
    B) Fix now — the fix runs again before the build continues
    Recommended: B) Fix now — the failing check is in code this plan changed
    Default if unanswered: taken as A when nobody can be asked
    ```
  - Example (`bkit-design.md` § Step 3 — Grill): the shape for a round of several questions.
"

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:1411:28
    1409|     expect(humanQuestions).toContain("Decision order");
    1410|     expect(humanQuestions).toMatch(/fact|step 3/i);
    1411|     expect(humanQuestions).toMatch(/source/i);
       |                            ^
    1412|     expect(humanQuestions).toContain("Recommended");
    1413|     expect(humanQuestions).toMatch(/orchestrator/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: Decision order and settled questions in writer prompts > the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it
AssertionError: .bkit/core/prompts/bkit-design-update.md missing Process step for ## Settled questions: expected undefined to be defined
 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:1448:84
    1446|         .find((s) => s.lines.some((l) => l.includes("## Settled questi…
    1447|         ?.lines.join("\n");
    1448|       expect(settledStep, `${file} missing Process step for ## Settled…
       |                                                                                    ^
    1449|       expect(settledStep).toContain("CRITICAL");
    1450|       expect(settledStep).toContain(heading);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 75 passed (77)
   Start at  20:37:08
   Duration  634ms (tests 50%, import 28%, transform 18%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-urzhZ6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
