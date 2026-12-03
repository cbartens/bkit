Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a headless Fix now once after its fix task is recorded" | red | failure: expected [ …(2) ] to have a length of 1 but got 2 |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship reports state unknown, not confirmed, for an assumed accept no answer row settles" | red | failure: expected '- build.challenge Q1 — Task 3 [src/a.…' not to contain 'Confirmed by you at ship.' |
| 16 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path" | red | failure: expected ' Clear `LOOP_ROUTINE`. Hold newest …' to contain 'docs/plans/{YYYYMM}/logs/{FID}/debug-…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (112 tests | 2 failed) 73ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (92)
     ✓ writes the header every reader expects, and the next step with the ref 3ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 0ms
     ✓ design clears only the review covered by a passing update 0ms
     ✓ plan clears only the review covered by a passing update 0ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 0ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves challenge findings only through their matching round's verified tasks 5ms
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
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 8ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 1ms
     ✓ a holistic pause (4)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 1ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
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
     ✓ consolidates documentation warnings from the active run without changing its verdict 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ includes a design artifact's warning record in the design summary 0ms
     ✓ reads pretty-printed and one-line warning records from a jsonl fence 0ms
     ✓ a documentation warning with line breaks and a backtick renders as one line per field 1ms
     ✓ excludes raw tracker text in related-issues.md from documentation warnings 0ms
     ✓ excludes the debug tracker sweep context-related-N.md from documentation warnings 0ms
     ✓ ignores a warning record placed after a forged closing marker in a fenced context artifact 0ms
     ✓ ignores warning records inside an UNTRUSTED fence 0ms
     ✓ a plan built from the unfilled bkit-plan.md template yields no documentation warning 3ms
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
   ❯ buildSummary (17)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 0ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     × lists a headless Fix now once after its fix task is recorded 8ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 0ms
     ✓ lists legacy assumed accepts when no row covers them 0ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 1ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     × ship reports state unknown, not confirmed, for an assumed accept no answer row settles 2ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists a headless Fix now once after its fix task is recorded
AssertionError: expected [ …(2) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2804:19
    2802|       .split("\n")
    2803|       .filter((l) => l.startsWith("- build.challenge"));
    2804|     expect(lines).toHaveLength(1);
       |                   ^
    2805|     const other = buildRow(3, {
    2806|       chose: "B) Fix now",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > ship reports state unknown, not confirmed, for an assumed accept no answer row settles
AssertionError: expected '- build.challenge Q1 — Task 3 [src/a.…' not to contain 'Confirmed by you at ship.'

Expected: "Confirmed by you at ship."
Received: "- build.challenge Q1 — Task 3 [src/a.ts:10]: taken as A) Accept — the caller already caps it (headless, GITHUB_ACTION). Confirmed by you at ship. (`docs/plans/202611/logs/412-export-csv/build-decision-1-1.md`)"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3024:24
    3022|         .filter((l) => l.includes("Task 3 [src/a.ts:10]"))
    3023|         .join("\n");
    3024|       expect(line).not.toContain("Confirmed by you at ship.");
       |                        ^
    3025|       expect(line).toContain("state unknown (");
    3026|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 110 passed (112)
   Start at  22:09:29
   Duration  534ms (transform 40%, import 36%, tests 17%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BxCU2X/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests | 1 failed) 16ms
   ✓ every owner wait writes owner-pause and owner-answer (9)
     ✓ finds the owner waits (not vacuous) 2ms
     ✓ bkit-build.md: each wait records it before the turn ends 0ms
     ✓ bkit-build.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-debug.md: each wait records it before the turn ends 0ms
     ✓ bkit-debug.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-design.md: each wait records it before the turn ends 0ms
     ✓ bkit-design.md: writes owner-pause with a known reason and owner-answer 0ms
     ✓ bkit-ship.md: each wait records it before the turn ends 0ms
     ✓ bkit-ship.md: writes owner-pause with a known reason and owner-answer 0ms
   ✓ a wait before the run's status file exists (2)
     ✓ a pre-status wait sits before workflows start and names no owner-pause row 0ms
     ✓ every pre-status wait in every workflow sits before workflows start and names no owner-pause row 2ms
   ❯ every ask point records the choice it takes without asking (10)
     ✓ bkit-build.md passes its ask point to decisions apply --by=headless 0ms
     ✓ bkit-debug.md records an ask-off Loop Question choice before it narrates 1ms
     ✓ bkit-debug.md records on the would-have-asked branch and never on a routine continue 0ms
     ✓ bkit-debug.md records the choice when the progress read fails 0ms
     × bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path 4ms
     ✓ bkit-design.md records its assumed grill answers only when nobody was asked 0ms
     ✓ classifies every ASK_POINTS entry 0ms
     ✓ RED-PROOF: a synthetic point list with an unclassified point fires 0ms
     ✓ ship.merge goes only to the Failure Path 1ms
     ✓ finds the record line of every classified point (not vacuous) 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-debug.md holds LOOP_ARTIFACT as a docs/plans/{YYYYMM}/logs/{FID}/ path
AssertionError: expected '   Clear `LOOP_ROUTINE`. Hold newest …' to contain 'docs/plans/{YYYYMM}/logs/{FID}/debug-…'

Expected: "docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md"
Received: "   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none."

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:221:21
    219|     const held = body.filter((l) => /Hold .*as `LOOP_ARTIFACT`/.test(l…
    220|     expect(held, "one line holds LOOP_ARTIFACT").toHaveLength(1);
    221|     expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-fa…
       |                     ^
    222|     expect(held[0]).toContain("docs/plans/{YYYYMM}/logs/{FID}/debug-fa…
    223|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 20 passed (21)
   Start at  22:09:31
   Duration  143ms (setup 37%, tests 25%, import 18%, transform 16%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kuiLvr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
