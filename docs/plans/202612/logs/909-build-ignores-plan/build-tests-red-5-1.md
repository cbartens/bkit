Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/909-build-ignores-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/summary.test.ts` "stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW" | red | failure: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Confirmed by you.' |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop" | red | failure: expected +0 to be 1 // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/summary.test.ts` "ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed" | red | failure: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Not confirmed at ship.' |
| 19 | `.bkit/core/engine/commands/workflow/summary.test.ts` "build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed" | red | failure: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Needs your confirmation: ship asks.' |
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty" | red | failure: expected [Function] to not throw an error but 'Error: EISDIR: illegal operation on a…' was thrown |
| 21 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative" | red | failure: expected '### Plan Summary\n- **What it does:**…' to contain '--file="docs/plans/202612/logs/909-ex…' |
| 22 | `.bkit/core/engine/commands/workflow/plans.test.ts` "pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout" | red | failure: expected { month: '202612', …(5) } to match object { month: '202612', …(3) } (2 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 108ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (120 tests | 3 failed) 63ms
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
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 1ms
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
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 0ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 0ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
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
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 1ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 1ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 1ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
   ❯ buildSummary (29)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ decisions taken without you print the step 0ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 0ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ❯ plan review verdict and Decisions Taken Without You (9)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 0ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 0ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 6ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 0ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 0ms
       × stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 6ms
       × ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       × build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > plan review verdict and Decisions Taken Without You > stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW
AssertionError: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Confirmed by you.'

- Expected
+ Received

- Confirmed by you.
+
+ - build.plan Q1 — Plan review: taken as A) Accept — build never blocks on a plan review (headless, GITHUB_ACTION). Confirmed by you. (`docs/plans/202612/logs/909-demo/build-decision-1-1.md`)
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3332:32
    3330|       expect(buildRes.reasons[0]).toContain("Built from a plan you hav…
    3331|       const buildSection = decisionsSection(buildRes.markdown);
    3332|       expect(buildSection).not.toContain("Confirmed by you.");
       |                                ^
    3333|
    3334|       const shipRes = buildSummary(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > plan review verdict and Decisions Taken Without You > ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed
AssertionError: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Not confirmed at ship.'

- Expected
+ Received

- Not confirmed at ship.
+
+ - build.plan Q1 — Plan review: taken as A) Accept — build never blocks on a plan review (headless, GITHUB_ACTION). Not confirmed at ship. (`docs/plans/202612/logs/909-demo/build-decision-1-1.md`)
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3414:27
    3412|       expect(s.reasons).toEqual([]);
    3413|       const section = decisionsSection(s.markdown);
    3414|       expect(section).not.toContain("Not confirmed at ship.");
       |                           ^
    3415|     });
    3416|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > plan review verdict and Decisions Taken Without You > build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed
AssertionError: expected '\n- build.plan Q1 — Plan review: take…' not to contain 'Needs your confirmation: ship asks.'

- Expected
+ Received

- Needs your confirmation: ship asks.
+
+ - build.plan Q1 — Plan review: taken as A) Accept — build never blocks on a plan review (headless, GITHUB_ACTION). Needs your confirmation: ship asks. (`docs/plans/202612/logs/909-demo/build-decision-1-1.md`)
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3484:27
    3482|       expect(s.verdict).toBe("PASS");
    3483|       const section = decisionsSection(s.markdown);
    3484|       expect(section).not.toContain("Needs your confirmation: ship ask…
       |                           ^
    3485|     });
    3486|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 117 passed (120)
   Start at  19:15:55
   Duration  405ms (import 44%, transform 27%, tests 21%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-n5zdAl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 118ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (204 tests | 1 failed) 15838ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 62ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 28ms
     ✓ refuses a file without Gate: FAIL or not OPEN 19ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 16ms
     ✓ refuses a loop file with an undecided item question 40ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 14ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 119ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 16ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 90ms
     ✓ decisions skip exits 1 when the Source changed header is missing 86ms
     ✓ decisions skip exits 1 when an item is not Accept 113ms
     ✓ decisions skip exits 1 when the loop question is not Decide 111ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 87ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 188ms
     ✓ decisions skip exits 2 for a missing file 14ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 40ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 49ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 39ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 37ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 27ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 84ms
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
     ✓ pending lists each assumed Accept nobody confirmed 55ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 110ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 53ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 93ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 58ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 48ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 92ms
     ✓ pending --defer keeps the answer and marks it needs-decision 96ms
     ✓ --defer letters the options in the deferral row 88ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 62ms
     ✓ refuses a malformed --month 20ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 14ms
     ✓ refuses Q1 when the engine file holds the loop question 14ms
     ✓ refuses a question line written with an en dash, naming the line 15ms
     ✓ refuses a question whose bold closes before the colon, naming the line 15ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 14ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 15ms
     ✓ accepts a correctly written question numbered Q10 20ms
     ✓ refuses a file with no question when the engine file holds no loop question 16ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 64ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 19ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 21ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 78ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 54ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 52ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 21ms
     ✓ check returns no loop display for a bare counts row 20ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 20ms
     ✓ counts appends a separate row when the last status line has no final newline 42ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 76ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 241ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 321ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 102ms
     ✓ counts does not promise a fix when no failing test fails on the base 62ms
     ✓ counts does not claim progress on a first round 59ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 259ms
     ✓ carries the attempt, max and progress numbers in the row's loop 51ms
     ✓ recommends Decide when the last round changed no source 213ms
     ✓ recommends Try again when the last round made progress 249ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 41ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 40ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 166ms
     ✓ prints the attempt, progress, base and loop question lines in show 39ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 41ms
     ✓ holistic limit pause prints the rounds run, never above max 36ms
     ✓ prints the group gate's failing tests per round for the verify loop 38ms
     ✓ --loop on an unknown trend says the limit is used up 37ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 39ms
     ✓ base check all in adopt mode adds the merge sentence 73ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 39ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 34ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 38ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 38ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 71ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 68ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 31ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 38ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 37ms
     ✓ base check all says a gate still red after resume comes from this branch 36ms
     ✓ base check some names the split 37ms
     ✓ base check none keeps the trend and names the branch 34ms
     ✓ base check unknown keeps the trend and says why 38ms
     ✓ Try again is offered for every base verdict 293ms
     ✓ base check prints how many failing tests are also red on base 69ms
     ✓ a missing or malformed base check is a usage error that names the problem 27ms
     ✓ --loop needs --file 15ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 51ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 56ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 24ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 25ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 26ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 59ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 55ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 61ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 54ms
     ✓ --answer with --fix-task still requires --by=owner 36ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 66ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 16ms
     ✓ refuses an --answer that is not Q{n} and an option letter 47ms
     ✓ refuses --reason as an unknown flag 50ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 79ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 15ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 15ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 16ms
     ✓ prints an old single-file decision's in-file answers 16ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 36ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 34ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 34ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 34ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 34ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 47ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 53ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 54ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 19ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 19ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 41ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 19ms
     ✓ headless apply writes no row when the loop question was built for a different question count 20ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 67ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 18ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 19ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 18ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 18ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 19ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 19ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 17ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 39ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 39ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 34ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 44ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 30ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 32ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 32ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 31ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 31ms
     ✓ sets why to headless under GITHUB_ACTION 30ms
     ✓ refuses a point of another workflow or an unknown point 13ms
     ✓ refuses an empty or multi-line field and writes nothing 35ms
     ✓ exits 3 and writes nothing when the status file is missing 23ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 33ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 29ms
     ✓ writes nothing and exits 0 for None. 23ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 21ms
     ✓ refuses a malformed assumed line and writes no row at all 21ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 13ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 68ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 29ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 45ms
     ✓ writes the loop answer alone on Try again 32ms
     ✓ writes no row for a hard blocker 32ms
     ✓ refuses a missing --point and writes nothing 12ms
     ✓ refuses a point outside build 12ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 12ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 30ms
     ✓ strict new recommendation checks preserve both historical pause layouts 116ms
     ✓ headless apply and record carry the step 83ms
     ✓ assumed grill rows keep each question's reason 29ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 117ms
     ✓ generated loop recommendations carry a deciding step 32ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 62ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 56ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 69ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 60ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 264ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 152ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1391ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 760ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 931ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 642ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 742ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 452ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 245ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 805ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 238ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 127ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 28ms
   ❯ From: plan Decision Pause routing and deferral (6)
     ✓ routes a settled From: plan pause to build-plan-current 54ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 86ms
     ✓ refuses to route a From: plan pause answered Stop 42ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 79ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 89ms
     × decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 62ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > From: plan Decision Pause routing and deferral > decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5743:32
    5741|     const pending = await run(["decisions", "pending", "--fid=7-x", "-…
    5742|     expect(pending.code).toBe(0);
    5743|     expect(pending.json.count).toBe(1);
       |                                ^
    5744|     expect(pending.json.items[0]).toMatchObject({
    5745|       q: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 203 passed (204)
   Start at  19:15:56
   Duration  16.18s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nhcYhx/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

Found 0 warnings and 0 errors.
Finished in 85ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (73 tests | 1 failed) 1598ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 3ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 0ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 0ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 1ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 2ms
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
   ✓ decision rows (28)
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
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 3ms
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
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 7ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 174ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 137ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 102ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 136ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 319ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 227ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 88ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 357ms
   ❯ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 2ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 1ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 1ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 1ms
     × suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > hasOwnerPlanReview > suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty
AssertionError: expected [Function] to not throw an error but 'Error: EISDIR: illegal operation on a…' was thrown

- Expected:
undefined

+ Received:
"Error: EISDIR: illegal operation on a directory, read"

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1182:63
    1180|     const diskRead = makeDiskReader(tree, calls);
    1181|
    1182|     expect(() => hasOwnerPlanReview(diskRead, "", [rel])).not.toThrow(…
       |                                                               ^
    1183|     expect(hasOwnerPlanReview(diskRead, "", [rel])).toBe(true);
    1184|     expect(() => suppressedPlanReviewFiles(diskRead, "", [rel])).not.t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 72 passed (73)
   Start at  19:16:13
   Duration  1.76s (tests 95%, transform 2%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Jmo1Mj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.test.ts

Found 0 warnings and 0 errors.
Finished in 90ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts (25 tests | 2 failed) 403ms
   ✓ parseWorkstreams (5)
     ✓ reads every WS block under the Suggested Workstreams heading, with its Requires 2ms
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
     ✓ emits the plans and the workstreams 2ms
     ✓ zero workstreams exits 3 (the workflow's Failure Path) 1ms
   ✓ bkit plans comment (3)
     ✓ comment lists plans and their covered workstreams 8ms
     ✓ one plan is planned on this issue, with no filing line 7ms
     ✓ needs --owner-repo 1ms
   ❯ plan review summary and unreviewed listing (11)
     ✓ extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command 1ms
     ✓ extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked 0ms
     ✓ pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs 87ms
     ✓ bkit plans unreviewed prints count and per-plan owner-runnable review commands 8ms
     ✓ pendingPlanReviews tolerates malformed status.jsonl lines without throwing 13ms
     ✓ pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 84ms
     ✓ extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile 5ms
     ✓ extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings 0ms
     ✓ bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment 14ms
     × plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 84ms
     × pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout 83ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review summary and unreviewed listing > plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative
AssertionError: expected '### Plan Summary\n- **What it does:**…' to contain '--file="docs/plans/202612/logs/909-ex…'

- Expected
+ Received

- --file="docs/plans/202612/logs/909-ext/build-decision-1-1.md"
+ ### Plan Summary
+ - **What it does:** Normalize decision file paths.
+ - **Done means:** not in this plan
+ - **Breaking changes & renames:** not in this plan
+ - **Assumptions & open questions:** not in this plan
+ **Check this first:**
+ - None marked (no risky assumptions tagged `[check this first]` in this plan).
+ **Record your review:** `bkit decisions apply --by=owner --file="/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-plans-norm-KmfAbT/ext-wt/docs/plans/202612/logs/909-ext/build-decision-1-1.md" --answer=Q1=A`

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:770:28
    768|       `--decision-file=${wtAbsDecision}`,
    769|     ]);
    770|     expect(extRes.comment).toContain(`--file="${wtRelDecision}"`);
       |                            ^
    771|     expect(extRes.comment).not.toContain(wt);
    772|     expect(extRes.comment).not.toContain(base);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > plan review summary and unreviewed listing > pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout
AssertionError: expected { month: '202612', …(5) } to match object { month: '202612', …(3) }
(2 matching properties omitted from actual)

- Expected
+ Received

  {
-   "decisionFile": "docs/plans/202612/logs/909-shared/build-decision-2-1.md",
+   "decisionFile": "docs/plans/202612/logs/909-shared/build-decision-1-1.md",
    "fid": "909-shared",
    "month": "202612",
-   "worktree": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-plans-newer-QT43jm/wt-newer",
+   "worktree": null,
  }

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:873:24
    871|     const pending = pendingPlanReviews(repo);
    872|     expect(pending).toHaveLength(1);
    873|     expect(pending[0]).toMatchObject({
       |                        ^
    874|       month: "202612",
    875|       fid: "909-shared",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 23 passed (25)
   Start at  19:16:16
   Duration  579ms (tests 82%, import 8%, transform 5%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OBOE4a/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
