Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/885-necessity-simplicity-across-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--from-grill refuses an assumed answer that only repeats the default's option letter" | red | failure: the design assumes A: expected +0 to be 2 // Object.is equality |
| 20 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill's smaller-change question never offers a cut of a safeguard, test or observability part" | red | failure: expected 'a smaller change than the issue as wr…' to match /safeguard/i |
| 20 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change line that offers a smaller option keeps safeguards, tests and observability" | red | failure: [smallest-change] **If** a smaller change than the issue as written would give t: no safeguard exemption: expected '[smallest-change] **If** a smaller ch…' to match /safeguard/i |
| 21 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "the challenger LOW clause keeps a finding with no input at its severity" | red | failure: expected 'challenge-low-no-real-path\n\n- promp…' to match /committed secret\|secret/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (165 tests | 1 failed) 12970ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 91ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 52ms
     ✓ refuses a file without Gate: FAIL or not OPEN 32ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 29ms
     ✓ refuses a loop file with an undecided item question 58ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 27ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 26ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 23ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 23ms
     ✓ decisions skip exits 1 when the Source changed header is missing 25ms
     ✓ decisions skip exits 1 when an item is not Accept 28ms
     ✓ decisions skip exits 1 when the loop question is not Decide 25ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 25ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 58ms
     ✓ decisions skip exits 2 for a missing file 23ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 62ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 72ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 58ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 65ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 41ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 147ms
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
     ✓ pending lists each assumed Accept nobody confirmed 89ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 212ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 132ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 187ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 183ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 155ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 360ms
     ✓ pending --defer keeps the answer and marks it needs-decision 581ms
     ✓ --defer letters the options in the deferral row 357ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 176ms
     ✓ refuses a malformed --month 79ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 50ms
     ✓ refuses Q1 when the engine file holds the loop question 46ms
     ✓ refuses a question line written with an en dash, naming the line 40ms
     ✓ refuses a question whose bold closes before the colon, naming the line 43ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 36ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 42ms
     ✓ accepts a correctly written question numbered Q10 45ms
     ✓ refuses a file with no question when the engine file holds no loop question 38ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 119ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 33ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 36ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 122ms
   ✓ bkit decisions counts (38)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 77ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 74ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 41ms
     ✓ check returns no loop display for a bare counts row 52ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 84ms
     ✓ counts appends a separate row when the last status line has no final newline 98ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 89ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 295ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 398ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 148ms
     ✓ counts does not promise a fix when no failing test fails on the base 105ms
     ✓ counts does not claim progress on a first round 101ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 80ms
     ✓ carries the attempt, max and progress numbers in the row's loop 71ms
     ✓ recommends Decide when the last round changed no source 84ms
     ✓ recommends Try again when the last round made progress 70ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 76ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 86ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 88ms
     ✓ prints the attempt, progress, base and loop question lines in show 88ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 71ms
     ✓ holistic limit pause prints the rounds run, never above max 72ms
     ✓ prints the group gate's failing tests per round for the verify loop 72ms
     ✓ --loop on an unknown trend says the limit is used up 66ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 70ms
     ✓ base check all in adopt mode adds the merge sentence 132ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 64ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 62ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 74ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 64ms
     ✓ base check all says a gate still red after resume comes from this branch 62ms
     ✓ base check some names the split 60ms
     ✓ base check none keeps the trend and names the branch 84ms
     ✓ base check unknown keeps the trend and says why 91ms
     ✓ Try again is offered for every base verdict 554ms
     ✓ base check prints how many failing tests are also red on base 147ms
     ✓ a missing or malformed base check is a usage error that names the problem 64ms
     ✓ --loop needs --file 33ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 114ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 144ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 68ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 74ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 70ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 136ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 110ms
     ✓ refuses an --answer that is not Q{n} and an option letter 67ms
     ✓ refuses --reason as an unknown flag 89ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 214ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 43ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 40ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 38ms
     ✓ prints an old single-file decision's in-file answers 37ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 80ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 71ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 75ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 76ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 75ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 87ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 90ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 99ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 35ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 37ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 86ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 39ms
     ✓ headless apply writes no row when the loop question was built for a different question count 45ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 124ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 45ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 39ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 39ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 35ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 38ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 42ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 43ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 49ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 44ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 43ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 41ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 43ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 91ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 86ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 75ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 92ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 73ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 74ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 66ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 79ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 79ms
     ✓ sets why to headless under GITHUB_ACTION 108ms
     ✓ refuses a point of another workflow or an unknown point 38ms
     ✓ refuses an empty or multi-line field and writes nothing 110ms
     ✓ exits 3 and writes nothing when the status file is missing 65ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 125ms
   ❯ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 101ms
     ✓ writes nothing and exits 0 for None. 84ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 64ms
     ✓ refuses a malformed assumed line and writes no row at all 66ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 29ms
     × --from-grill refuses an assumed answer that only repeats the default's option letter 77ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 88ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 94ms
     ✓ writes the loop answer alone on Try again 76ms
     ✓ writes no row for a hard blocker 73ms
     ✓ refuses a missing --point and writes nothing 29ms
     ✓ refuses a point outside build 29ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 28ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --from-grill > --from-grill refuses an assumed answer that only repeats the default's option letter
AssertionError: the design assumes A: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3441:30
    3439|         root,
    3440|       );
    3441|       expect(r.code, answer).toBe(2);
       |                              ^
    3442|       const text = `${JSON.stringify(r.json)}${r.err}`;
    3443|       expect(text).toContain(line);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 164 passed (165)
   Start at  11:52:33
   Duration  13.67s (tests 97%, import 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lghyE3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/question-option-format.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/question-option-format.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (68 tests | 1 failed) 406ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 222ms
     ✓ the canonical layout letters every option and recommendation 2ms
     ✓ every option line in the workflows letters every entry 7ms
     ✓ every option line in the prompts, the templates and the authoring docs letters every entry 37ms
     ✓ every recommendation line in the workflows names a letter 4ms
     ✓ every recommendation line in the templates and the prompts names a letter 21ms
     ✓ every answer branch after a lettered question accepts the option letter 6ms
     ✓ every answer-routing step maps a lettered reply to its option name 4ms
     ✓ every open-question rule in the prompts names the lettered option form 8ms
     ✓ every open-question rule in the prompts index names the lettered option form 3ms
     ✓ the design review names every part the design prompts require 6ms
     ✓ the plan template letters every option of its Open Questions placeholder 1ms
   ✓ question option format: the rules fire on a synthetic list (10)
     ✓ RED-PROOF: a synthetic `Options: A / B` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule 0ms
     ✓ RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule 0ms
     ✓ RED-PROOF: a second letterless Recommended: on one line fires 0ms
     ✓ RED-PROOF: an answer branch with no lettered-reply clause in its step fires 0ms
     ✓ RED-PROOF: an owner-confirm step defaulting to --confirm fires 0ms
     ✓ RED-PROOF: a second Options: list on one line still fires the option rule 0ms
     ✓ an option list whose entries span code spans letters every entry 0ms
     ✓ a lettered list of named options passes both rules 0ms
   ✓ question option format: the shared shape in § Human questions (7)
     ✓ the canonical shape puts each option on its own line with its effect 1ms
     ✓ the canonical shape carries a Default if unanswered line from the fixed set 1ms
     ✓ the canonical shape gives a hard blocker Recommended: none 0ms
     ✓ the canonical shape ends a message with the reply line and the one-by-one offer 0ms
     ✓ the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason 1ms
     ✓ the Question layout bullet points to § Human questions 2ms
     ✓ RED-PROOF: an option line with no effect fires the option-line rule 0ms
   ✓ question option format: the reply-line clauses reach the workflows (3)
     ✓ no workflow carries the retired reply wording 2ms
     ✓ bkit-build: the Decision Pause yes line uses the shared reply wording 0ms
     ✓ every workflow that asks the owner states the question, each option and the recommendation's reason in plain English 2ms
   ✓ question option format: the build Decision Pause in the shared shape (4)
     ✓ bkit-build: every decision item option carries an effect 1ms
     ✓ bkit-build: the pause message shows the default line and Recommended: none 1ms
     ✓ bkit-build: a one-by-one reply asks the questions one at a time 1ms
     ✓ bkit-build: the one-by-one offer follows the asked count 1ms
   ✓ question option format: the debug questions in the shared shape (8)
     ✓ bkit-debug: the loop question gives each option its effect and the recommendation a reason 1ms
     ✓ bkit-debug: the loop question's recommendation reason matches its trigger 1ms
     ✓ bkit-debug: the branch check asks a formatted question 1ms
     ✓ bkit-debug: the CI-run stop asks a formatted question 1ms
     ✓ bkit-debug: the branch check and CI-run question show a Default if unanswered line 1ms
     ✓ bkit-debug: the CI-run question releases the lock only on Stop 1ms
     ✓ bkit-debug: the foreign-path stop shows the Action needed line 0ms
     ✓ bkit-debug: every question message ends with the reply line its point uses 2ms
   ✓ question option format: the ship questions in the shared shape (5)
     ✓ bkit-ship: the assumed-item question gives each option its effect 1ms
     ✓ bkit-ship: only the owner can accept an assumed item 1ms
     ✓ bkit-ship: the owner confirms assumed items in their own section 1ms
     ✓ bkit-ship: the merge question gives each option its effect 1ms
     ✓ bkit-ship: every question message ends with the reply line its point uses 1ms
   ❯ question option format: the design questions in the shared shape (9)
     ✓ bkit-design: the grill question gives each option its effect 1ms
     ✓ the Grill's smaller-change question defaults to the issue as written 1ms
     × the Grill's smaller-change question never offers a cut of a safeguard, test or observability part 6ms
     ✓ the Grill records an unanswered question with its Default if unanswered 1ms
     ✓ bkit-design: the draft-scenario question gives each option its effect 0ms
     ✓ bkit-design: every question shows a Default if unanswered line 0ms
     ✓ bkit-design: the grill message ends with the reply line and the one-by-one offer 0ms
     ✓ bkit-design: a one-by-one grill round counts as one grill turn 1ms
     ✓ the one-by-one open-questions pass forbids the host question tool in design and plan 1ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 2ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 2ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 5ms
     ✓ the Step 1 issue question re-runs fids parse on the owner's answer file 3ms
   ✓ question option format: open questions one option per line, in plain English (6)
     ✓ the plan template puts each open-question option on its own line 1ms
     ✓ every open-question rule in the prompts asks for one option per line 6ms
     ✓ the design review flags an open question whose options share one line 0ms
     ✓ the prompts index describes one option per line 1ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 27ms
     ✓ every open-question writer asks for plain English 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: the design questions in the shared shape > the Grill's smaller-change question never offers a cut of a safeguard, test or observability part
AssertionError: expected 'a smaller change than the issue as wr…' to match /safeguard/i

- Expected:
/safeguard/i

+ Received:
"a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop.
   - "

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:840:20
    838|     const end = text.indexOf("For each question:", start);
    839|     const bullet = text.slice(start, end);
    840|     expect(bullet).toMatch(/safeguard/i);
       |                    ^
    841|     expect(bullet).toMatch(/\btest\b/i);
    842|     expect(bullet).toMatch(/observability/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 67 passed (68)
   Start at  11:52:49
   Duration  781ms (tests 84%, setup 11%, transform 2%, import 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oHjBrf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions-coverage.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions-coverage.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts (37 tests | 2 failed) 1023ms
   ✓ checkCoverage (11)
     ✓ the fixture passes 9ms
     ✓ a standing line no entry matches fails and prints the entry to add 1ms
     ✓ a local entry whose text left its file fails 1ms
     ✓ a listed verbatim carrier without the text fails 2ms
     ✓ a condensed carrier without a tagged local line fails 1ms
     ✓ a clause tagged with the rule backs a condensed carrier 0ms
     ✓ a tag naming no rule fails instead of pointing at another rule 2ms
     ✓ a clause rule or tag naming no rule fails 1ms
     ✓ a fit tag naming no rule or clause fails 2ms
     ✓ two entries 80% alike are flagged 1ms
     ✓ a drift excerpt not on its cited line fails 1ms
   ✓ refreshLocal (4)
     ✓ rewrites the copy of a line reworded in place, keeping its tags 1ms
     ✓ leaves a deleted line and an unrelated new line in its place for a person to decide 1ms
     ✓ pairs a reworded line only with a line between the same unchanged neighbours 0ms
     ✓ changes nothing when every copy still matches 0ms
   ✓ checkCarry (5)
     ✓ a carry line naming each prompt that holds the whole rule passes 1ms
     ✓ a carry line naming a prompt without the whole rule fails 0ms
     ✓ a prompt holding a bkit rule its carry line does not name fails 0ms
     ✓ sync rewrites a copy of the rule's retired text in a carrying prompt's block 1ms
     ✓ a prompt that carries no rule is listed 0ms
   ✓ open review items (2)
     ✓ a fit tag without a keep reason is open 0ms
     ✓ a drift item without a kept reason is open 1ms
   ✓ the repo (7)
     ✓ has no coverage findings 796ms
     ✓ has no unreviewed near-alike entries 64ms
     ✓ every fit tag matches its target or records why it stays 6ms
     ✓ every prompt carries verbatim each rule its carry line names 31ms
     ✓ no prompt carries a bkit rule its carry line does not name 29ms
     ✓ every prompt carries at least one rule 30ms
     ✓ every drift item is fixed or carries a kept reason 4ms
   ❯ smallest-change review lines and the build challenger (8)
     ✓ every smallest-change CRITICAL line routes the choice to an owner question 5ms
     ✓ a smallest-change review caveat reaches the owner as a question, never as an applied edit 5ms
     ✓ every smallest-change CRITICAL line exempts a safeguard, test or observability part 4ms
     ✓ every smallest-change owner question defaults to the work as written 5ms
     ✓ bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause 1ms
     × every smallest-change line that offers a smaller option keeps safeguards, tests and observability 9ms
     × the challenger LOW clause keeps a finding with no input at its severity 2ms
     ✓ the challenger LOW clause counts a shipped entry point as a real path 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > smallest-change review lines and the build challenger > every smallest-change line that offers a smaller option keeps safeguards, tests and observability
AssertionError: [smallest-change] **If** a smaller change than the issue as written would give t: no safeguard exemption: expected '[smallest-change] **If** a smaller ch…' to match /safeguard/i

- Expected:
/safeguard/i

+ Received:
"[smallest-change] **If** a smaller change than the issue as written would give the Outcome → ask as `Q1` of turn 1, each option naming what it leaves out; `Default if unanswered: the issue as written`, headless or at stop."

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:480:55
    478|     for (const line of lines) {
    479|       const head = line.slice(0, 80);
    480|       expect(line, `${head}: no safeguard exemption`).toMatch(/safegua…
       |                                                       ^
    481|       expect(line, `${head}: no test exemption`).toMatch(/\btest\b/i);
    482|       expect(line, `${head}: no observability exemption`).toMatch(/obs…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > smallest-change review lines and the build challenger > the challenger LOW clause keeps a finding with no input at its severity
AssertionError: expected 'challenge-low-no-real-path\n\n- promp…' to match /committed secret|secret/i

- Expected:
/committed secret|secret/i

+ Received:
"challenge-low-no-real-path

- prompt: where-used
- carriers: prompt `bkit-build-challenge-*`

```text
Rate a finding `LOW` when no real path produces its input in the code the diff leaves; an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`; a shipped public export is an entry point, callers outside the repo included.
```

"

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:491:22
    489|     );
    490|     expect(section, "no challenge-low-no-real-path clause").toBeDefine…
    491|     expect(section!).toMatch(/committed secret|secret/i);
       |                      ^
    492|     expect(section!).toMatch(/install script/i);
    493|     expect(section!).toMatch(/no input/i);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 35 passed (37)
   Start at  11:52:52
   Duration  1.49s (tests 85%, import 7%, setup 4%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-pjC7mR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
