Enforced: true
Red: 18
Accepted: 0
Updated: 0
Gaps: 5

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow" | red | failure: plan: expected [ '## Verdict', '## Steps', …(1) ] to deeply equal [ '## Verdict', …(2) ] |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > reads None when the run took no choice without the owner" | red | failure: plan: expected '' to be 'None' // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a build row with its point, choice, reason, why, runtime and file" | red | failure: expected '' to contain 'build.challenge' |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > marks a build row that needs confirmation" | red | failure: expected '' to contain 'Needs your confirmation: ship asks.' |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > renders a grill row as the design assumes" | red | failure: expected '' to be '- design.grill Q2 Storage: the design…' // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS" | red | failure: expected '' to contain 'taken as B) Fix now' |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > makes a design CONCERNS for assumed grill answers" | red | failure: expected 'PASS' to be 'CONCERNS' // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists build's assumed accepts once, not under Risks and Action Items" | red | failure: expected [] to have a length of 1 but got +0 |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists legacy assumed accepts when no row covers them" | red | failure: expected '' to contain 'Other gap' |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a union-merged duplicate row once" | red | failure: expected [] to have a length of 1 but got +0 |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists the feature's earlier design, build and debug rows" | missing | "buildSummary > ship lists the feature's earlier design, build and debug rows" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", … |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship gives each rolled-up assumed accept its state at ship" | missing | "buildSummary > ship gives each rolled-up assumed accept its state at ship" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", … |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists unconfirmed items in the section with no separate heading" | missing | "buildSummary > ship lists unconfirmed items in the section with no separate heading" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", … |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" | missing | "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", … |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" | missing | "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", … |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file" | red | failure: Cannot read properties of undefined (reading 'split') |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless" | red | failure: expected ' "{BKIT}" decisions apply --by=head…' to contain '--point={PAUSE_POINT}' |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates" | red | failure: no `decisions record --point=debug.{LOOP_POINT}` line: expected -1 to be greater than or equal to 0 |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue" | red | failure: no record line in the Loop Question: expected -1 to be greater than or equal to 0 |
| 6 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails" | red | failure: no exit non-zero, LOOP_ASK = false arm: expected [] to have a length of 1 but got +0 |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked" | red | failure: no `--from-grill` line after the bullet: expected -1 to be greater than or equal to 0 |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)" | red | failure: design.grill: no record line matching /decisions record .*--from-grill=/ in bkit-design.md: expected false to be true // Object.is equality |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "source derivation > puts the design grill record call on a branch arm" | red | failure: expected 0 to be greater than 0 |

## Gaps

- TASK 5 `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists the feature's earlier design, build and debug rows" `missing` — "buildSummary > ship lists the feature's earlier design, build and debug rows" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", …
- TASK 5 `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship gives each rolled-up assumed accept its state at ship" `missing` — "buildSummary > ship gives each rolled-up assumed accept its state at ship" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", …
- TASK 5 `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists unconfirmed items in the section with no separate heading" `missing` — "buildSummary > ship lists unconfirmed items in the section with no separate heading" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", …
- TASK 5 `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" `missing` — "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", …
- TASK 5 `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" `missing` — "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" did not run; the report holds "refOf > gives #N for a numeric issue segment", "refOf > gives the uppercase key for a prefixed issue segment", "refOf > gives no ref for a FID with no issue segment, or under no tracker", "buildSummary > writes the header every reader expects, and the next step with the ref", "buildSummary > the summary lists tests that changed hands", …

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

````

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (110 tests | 15 failed) 39ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 1ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (92)
     ✓ writes the header every reader expects, and the next step with the ref 1ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 0ms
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
     ✓ resolves challenge findings only through their matching round's verified tasks 2ms
     ✓ a later verification covering the complete plan resolves its currency findings 0ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 0ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 0ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 3ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 2ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 0ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 0ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 1ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 0ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 0ms
     ✓ a holistic pause (4)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 0ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 0ms
       ✓ a holistic pause with a Fix now item settles nothing 0ms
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
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 0ms
     ✓ keeps a repaired Task blocker in history rather than current action items 0ms
     ✓ keeps a repaired Step blocker in history rather than current action items 0ms
     ✓ keeps a repaired Gap blocker in history rather than current action items 0ms
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 0ms
     ✓ consolidates documentation warnings from the active run without changing its verdict 0ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ includes a design artifact's warning record in the design summary 0ms
     ✓ reads pretty-printed and one-line warning records from a jsonl fence 0ms
     ✓ a documentation warning with line breaks and a backtick renders as one line per field 0ms
     ✓ excludes raw tracker text in related-issues.md from documentation warnings 0ms
     ✓ excludes the debug tracker sweep context-related-N.md from documentation warnings 0ms
     ✓ ignores a warning record placed after a forged closing marker in a fenced context artifact 0ms
     ✓ ignores warning records inside an UNTRUSTED fence 0ms
     ✓ a plan built from the unfilled bkit-plan.md template yields no documentation warning 1ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 1ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 0ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 0ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 1ms
       ✓ a verify pause clears only the group its Group header names 0ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 0ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 0ms
       ✓ a holistic or challenge decision file clears no group rows 0ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 0ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 0ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 0ms
   ❯ buildSummary (15)
     × puts Decisions Taken Without You right after the Verdict block in every workflow 4ms
     × reads None when the run took no choice without the owner 0ms
     × renders a build row with its point, choice, reason, why, runtime and file 0ms
     × marks a build row that needs confirmation 0ms
     × renders a grill row as the design assumes 0ms
     × lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     × makes a design CONCERNS for assumed grill answers 1ms
     × lists build's assumed accepts once, not under Risks and Action Items 1ms
     × lists legacy assumed accepts when no row covers them 0ms
     × lists a union-merged duplicate row once 0ms
     ❯ at ship (5)
       × ship lists the feature's earlier design, build and debug rows 0ms
       × ship gives each rolled-up assumed accept its state at ship 1ms
       × ship lists unconfirmed items in the section with no separate heading 1ms
       × lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
       × ship renders state unknown for a rolled-up build row whose decision file is gone 0ms

⎯⎯⎯⎯⎯⎯ Failed Tests 15 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > puts Decisions Taken Without You right after the Verdict block in every workflow
AssertionError: plan: expected [ '## Verdict', '## Steps', …(1) ] to deeply equal [ '## Verdict', …(2) ]

- Expected
+ Received

  [
    "## Verdict",
-   "## Decisions Taken Without You",
    "## Steps",
+   "## Resolved Findings",
  ]

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2726:46
    2724|       const md = buildSummary(input({ workflow })).markdown;
    2725|       const headings = [...md.matchAll(/^## .*/gm)].map((m) => m[0]);
    2726|       expect(headings.slice(0, 3), workflow).toEqual(["## Verdict", SE…
       |                                              ^
    2727|     }
    2728|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > reads None when the run took no choice without the owner
AssertionError: plan: expected '' to be 'None' // Object.is equality

- Expected
+ Received

- None

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2733:39
    2731|     for (const workflow of ["plan", "design", "build", "debug", "ship"…
    2732|       const md = buildSummary(input({ workflow })).markdown;
    2733|       expect(sectionOf(md), workflow).toBe("None");
       |                                       ^
    2734|     }
    2735|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > renders a build row with its point, choice, reason, why, runtime and file
AssertionError: expected '' to contain 'build.challenge'

- Expected
+ Received

- build.challenge

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2740:21
    2738|     const md = buildSummary(input({ rows: [buildRow(1)] })).markdown;
    2739|     const section = sectionOf(md);
    2740|     expect(section).toContain("build.challenge");
       |                     ^
    2741|     expect(section).toContain("Task 3 [src/a.ts:10]");
    2742|     expect(section).toContain("taken as A) Accept");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > marks a build row that needs confirmation
AssertionError: expected '' to contain 'Needs your confirmation: ship asks.'

- Expected
+ Received

- Needs your confirmation: ship asks.

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2750:21
    2748|   it("marks a build row that needs confirmation", () => {
    2749|     const section = sectionOf(buildSummary(input({ rows: [buildRow(1)]…
    2750|     expect(section).toContain("Needs your confirmation: ship asks.");
       |                     ^
    2751|     const fix = buildRow(2, {
    2752|       answer: "Fix now — recommended; applied without asking (GITHUB_A…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > renders a grill row as the design assumes
AssertionError: expected '' to be '- design.grill Q2 Storage: the design…' // Object.is equality

- Expected
+ Received

- - design.grill Q2 Storage: the design assumes keep one JSONL file per export (headless, GITHUB_ACTION). Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202611/logs/412-export-csv/design-grill-1.md`)

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2764:27
    2762|   it("renders a grill row as the design assumes", () => {
    2763|     const md = buildSummary(input({ workflow: "design", rows: [grillRo…
    2764|     expect(sectionOf(md)).toBe(
       |                           ^
    2765|       `- design.grill Q2 Storage: the design assumes keep one JSONL fi…
    2766|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists automatic Fix now and Try again rows and keeps the verdict PASS
AssertionError: expected '' to contain 'taken as B) Fix now'

- Expected
+ Received

- taken as B) Fix now

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2786:35
    2784|     });
    2785|     const s = buildSummary(input({ rows: [fix, again] }));
    2786|     expect(sectionOf(s.markdown)).toContain("taken as B) Fix now");
       |                                   ^
    2787|     expect(sectionOf(s.markdown)).toContain("taken as B) Try again");
    2788|     expect(s.verdict).toBe("PASS");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > makes a design CONCERNS for assumed grill answers
AssertionError: expected 'PASS' to be 'CONCERNS' // Object.is equality

Expected: "CONCERNS"
Received: "PASS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2793:23
    2791|   it("makes a design CONCERNS for assumed grill answers", () => {
    2792|     const s = buildSummary(input({ workflow: "design", rows: [grillRow…
    2793|     expect(s.verdict).toBe("CONCERNS");
       |                       ^
    2794|     expect(s.reasons.join("\n")).toContain("grill answer(s) assumed wi…
    2795|     expect(s.nextStep).toContain("/bkit-plan");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists build's assumed accepts once, not under Risks and Action Items
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2825:19
    2823|       .split("\n")
    2824|       .filter((l) => l.includes("Other gap"));
    2825|     expect(lines).toHaveLength(1);
       |                   ^
    2826|     expect(md).not.toContain("Assumed, not confirmed:");
    2827|     expect(md.split("## Risks and Action Items")[1]).not.toContain("Ot…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists legacy assumed accepts when no row covers them
AssertionError: expected '' to contain 'Other gap'

- Expected
+ Received

- Other gap

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2840:21
    2838|     const section = sectionOf(md);
    2839|     expect(section).not.toBe("None");
    2840|     expect(section).toContain("Other gap");
       |                     ^
    2841|     expect(section).toContain(DEC);
    2842|     expect(section).not.toContain("Gap: ");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists a union-merged duplicate row once
AssertionError: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2850:19
    2848|       .split("\n")
    2849|       .filter((l) => l.startsWith("- build.challenge"));
    2850|     expect(lines).toHaveLength(1);
       |                   ^
    2851|   });
    2852|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > at ship > ship lists the feature's earlier design, build and debug rows
AssertionError: expected '' to contain 'design.grill'

- Expected
+ Received

- design.grill

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2933:23
    2931|       );
    2932|       const section = sectionOf(s.markdown);
    2933|       expect(section).toContain("design.grill");
       |                       ^
    2934|       expect(section).toContain("build.challenge");
    2935|       expect(section).toContain("debug.fix");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > at ship > ship gives each rolled-up assumed accept its state at ship
AssertionError: expected '' to contain 'Confirmed by you at ship.'

- Expected
+ Received

- Confirmed by you at ship.

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2956:44
    2954|           .filter((l) => l.includes(title))
    2955|           .join("\n");
    2956|       expect(line("Task 3 [src/a.ts:10]")).toContain("Confirmed by you…
       |                                            ^
    2957|       expect(line("Task 4 [src/b.ts:2]")).toContain("Rejected by you a…
    2958|       expect(line("Task 4 [src/b.ts:2]")).toContain("needs-decision de…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > at ship > ship lists unconfirmed items in the section with no separate heading
AssertionError: expected 'Verdict: CONCERNS\nFailures: 0\n<!-- …' not to contain '## Ship Completed with Assumed Items'

- Expected
+ Received

+ Verdict: CONCERNS
+ Failures: 0
+ <!-- verdict:end -->
+
+ # Ship Summary
+
+ ## Verdict
+
+ CONCERNS
+
+ - shipped with 1 assumed item(s) the owner did not confirm
+
+ ## Steps
+
+ | Step | Verdict | Failures | Attempts | Artifact |
+ | --- | --- | --- | --- | --- |
+
+ ## Resolved Findings
+
+ None
+
+ ## Assessment History
+
+ | Step | Verdict | Attempt | Artifact |
+ | --- | --- | --- | --- |
+
  ## Ship Completed with Assumed Items
+
+ Accepted without the owner and not confirmed; each is a `needs-decision` deferral.
+
+ - `docs/plans/202611/logs/412-export-csv/build-decision-1-1.md` Q1 — Other gap
+
+ ## Risks and Action Items
+
+ None
+
+ ## Recommended Next Step
+
+ ```text
+ No further bkit command — feature shipped.
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2973:30
    2971|       ].join("\n");
    2972|       const s = buildSummary(shipInput({ decisionFiles: [DEC], read: r…
    2973|       expect(s.markdown).not.toContain("## Ship Completed with Assumed…
       |                              ^
    2974|       expect(sectionOf(s.markdown)).toContain("Other gap");
    2975|       expect(sectionOf(s.markdown)).toContain(DEC);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > at ship > lists a rolled-up grill row and keeps a PASS ship at PASS
AssertionError: expected '' to contain 'the design assumes'

- Expected
+ Received

- the design assumes

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2981:37
    2979|     it("lists a rolled-up grill row and keeps a PASS ship at PASS", ()…
    2980|       const s = buildSummary(shipInput({ featureRows: [grillRow()] }));
    2981|       expect(sectionOf(s.markdown)).toContain("the design assumes");
       |                                     ^
    2982|       expect(s.verdict).toBe("PASS");
    2983|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > at ship > ship renders state unknown for a rolled-up build row whose decision file is gone
AssertionError: expected '' to contain 'state unknown (docs/plans/202611/logs…'

- Expected
+ Received

- state unknown (docs/plans/202611/logs/412-export-csv/build-decision-9-9.md not found)

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:2991:23
    2989|       );
    2990|       const section = sectionOf(s.markdown);
    2991|       expect(section).toContain(`state unknown (${gone} not found)`);
       |                       ^
    2992|     });
    2993|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/15]⎯


 Test Files  1 failed (1)
      Tests  15 failed | 95 passed (110)
   Start at  15:35:32
   Duration  281ms (import 40%, transform 30%, tests 20%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BjCsRo/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (252 tests | 1 failed) 138212ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 112ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 379ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 87ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 79ms
     ✓ writes no limits for a workflow with no ask point 77ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 75ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 88ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 108ms
       ✓ a new run in the same chat gets its own session row 104ms
       ✓ writes none outside Claude Code 92ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 114ms
     ✓ opens the next run after a finished one, and after another workflow's run 106ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 118ms
     ✓ design / plan / build / debug book in the current worktree 103ms
     ✓ refuses when the lock is live, writing no row 72ms
     ✓ --lock-held checks the lock is ours 107ms
     ✓ rejects an unknown workflow 54ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 100ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 147ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 81ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 73ms
     ✓ an OPEN decision of an earlier run never resurfaces 158ms
     ✓ an OPEN decision mid-build prints its header fields 77ms
     ✓ openDecision carries the Gate header 81ms
     ✓ openDecision carries the Source changed header 77ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 84ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 154ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 80ms
     ✓ openDecision gate is null without the header 83ms
     ✓ openDecision gate ignores a Gate line below the header 79ms
     ✓ reads Test attempt from a tests pause 81ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 162ms
     ✓ writes no row when status.jsonl does not exist 122ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 128ms
     ✓ aborts a rebase only when one is in progress 263ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 209ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 218ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 209ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 498ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 126ms
     ✓ --max-exceeded says a handover is due without any sentinel 125ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 96ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 119ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 129ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 76ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 69ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 82ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 88ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 71ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 140ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 123ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 129ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 115ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 115ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 91ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 125ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 109ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 335ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 350ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 200ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 196ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 178ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 201ms
     ✓ skips an error file in the log folder that is a directory 197ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 253ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 213ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 207ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 98ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 114ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 112ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 115ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 101ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 105ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 92ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 84ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 159ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 82ms
     ✓ bkit workflows fail treats an empty --next-step as absent 90ms
     ✓ a debug run in SOAK mode always needs a handover 119ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 231ms
       ✓ counts subagents of an earlier chat the run's session rows name 232ms
       ✓ records no context block, and still closes, outside a Claude Code session 224ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 215ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 229ms
     ✓ records ending held and publish false on the workflow-done row 233ms
     ✓ defaults the close row to ending done 222ms
     ✓ refuses an unknown ending 94ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 259ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 233ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 223ms
     ✓ always writes the telemetry, whatever the runtime 237ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 169ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 198ms
     ✓ an unwritable stats path is logged and never fails the close 186ms
     ✓ appends the completeness row before the workflow-done row 240ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 228ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 232ms
     ✓ writes one completeness row per close 349ms
     ✓ leaves out the previous run's rows that share a second with this run's start 204ms
     ✓ still closes when the completeness check throws 218ms
     ✓ still closes when the completeness row write throws 221ms
     ✓ refuses without status.jsonl and writes nothing 67ms
     ✓ ship: run.pr, size of the squash commit, and coverage 252ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 351ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 220ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 206ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 283ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 267ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 298ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 259ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 263ms
     ✓ --record-step writes the close step's row before workflow-done 194ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 206ms
     ✓ --number without --outbox is a usage error 188ms
     ✓ --flush is ship only 79ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 277ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 278ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 296ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 291ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 224ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 119ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 106ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 693ms
     ✓ --flush with nothing to record commits and pushes nothing 383ms
     ✓ --flush carries the named worktree's logs into the dev commit 684ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1131ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1617ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1283ms
     ✓ closePr titles the PR by the record it carries 1295ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12349ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1724ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1840ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1021ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1249ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1299ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1382ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1066ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1714ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11926ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1031ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1120ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1390ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1043ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1036ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1157ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1170ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1149ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1019ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1143ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1056ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1777ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1835ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1847ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1156ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1079ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1802ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1064ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1064ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 281ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 209ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 411ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 283ms
       ✓ --ref, no push → route stop, no message 160ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 581ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 774ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 886ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 739ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 876ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 828ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 780ms
     ✓ --push on dev never carries a row whose references name another feature 774ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 726ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1316ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 823ms
     ✓ --push commits in the named worktree, not the checkout it runs from 348ms
     ✓ rejects --push with --flush, and --flush outside ship 68ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 850ms
     ✓ preserves unlanded file deletions and ledger additions on close 1654ms
     ✓ preserves dirty work and uncertain branch evidence during close 1706ms
     ✓ preserves a local feature ref changed after its cleanup proof 2146ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 995ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 682ms
     ✓ a close that landed releases the lock 895ms
     ✓ removes the worktree before it releases the lock 933ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1509ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12224ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2421ms
       ✓ closePr refuses when the PR base is unknown 1280ms
     ✓ leaves a worktree no workflow created, and its branch, in place 726ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 61ms
     ✓ exits 12 when there is no versioned draft 60ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 63ms
     ✓ stamps the anchor from the runtime-resolved base commit 77ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 97ms
     ✓ promote copies the plan only 59ms
     ✓ rejects a workflow other than design or plan 50ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 110ms
     ✓ names the branch, not the remote-tracking ref, in each URL 101ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 107ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 110ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 274ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 158ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 395ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 179ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 168ms
     ✓ a second run's record does not let this FID's close commit 212ms
     ✓ record is present after workflows close and before the push 376ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 794ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1023ms
       ✓ a run closed by workflow-failed keeps no parked copy 1485ms
       ✓ a run closed by workflow-done keeps no parked copy 899ms
       ✓ a FAILED run gets no row 850ms
       ✓ a DONE run gets no row 812ms
     ✓ failed handover from dev removes the record and keeps recorded paths 772ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 81ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 83ms
     ✓ a run with no issue holds the prompt alone 83ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 181ms
     ✓ --plan is appended when the file exists and skipped when it does not 115ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 178ms
     ✓ a missing prompt file exits 13 81ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 124ms
     ✓ a grill file that was never appended is appended once, after a blank line 82ms
     ✓ a workflow with no grill file writes exactly the sections 81ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 298ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 237ms
     ✓ puts each --line after the summary, in flag order 238ms
     ✓ refuses --final-return without --summary-file 65ms
     ✓ --summary prints the file and keeps a copy in --outbox 241ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 237ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 68ms
     ✓ a missing summary file exits 13 before anything is written 65ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 91ms
     ✓ a folder outside the outbox sessions folder is kept 77ms
     ✓ without --session-dir prints no sessionRemoved 71ms
   ❯ bkit workflows summary (14)
     ✓ passes publish into the summary input 22ms
     ✓ lists ship-failure rows from a run started before their removal 8ms
     ✓ counts an assumed item in an engine file once 17ms
     ✓ summary is FAIL when a plan task is not done 8ms
     ✓ summary is CONCERNS when a deferral was written 8ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 10ms
     ✓ summary recommends /bkit-debug on FAIL 16ms
     ✓ summary reports the last attempt 8ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 8ms
     ✓ a design summary carries the organised design's open questions 8ms
     × ship reads the auto-decision rows of earlier runs in the status file 12ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 105ms
     ✓ a resumed start with another session keeps the run's first link 136ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 117ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows summary > ship reads the auto-decision rows of earlier runs in the status file
TypeError: Cannot read properties of undefined (reading 'split')
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5503:67
    5502|     expect(section).toContain("design.grill");
    5503|     expect(section).toContain("build.verify");
    5504|     expect(section).toContain("debug.fix");
       |                    ^
    5505|   });
    5506|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 251 passed (252)
   Start at  15:35:33
   Duration  138.42s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ayU23N/junit.xml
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

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (17 tests | 6 failed) 12ms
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
     ✓ every pre-status wait in every workflow sits before workflows start and names no owner-pause row 1ms
   ❯ every ask point records the choice it takes without asking (6)
     × bkit-build.md passes its ask point to decisions apply --by=headless 3ms
     × bkit-debug.md records an ask-off Loop Question choice before it narrates 0ms
     × bkit-debug.md records on the would-have-asked branch and never on a routine continue 0ms
     × bkit-debug.md records the choice when the progress read fails 1ms
     × bkit-design.md records its assumed grill answers only when nobody was asked 0ms
     × finds the record line of every classified point (not vacuous) 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-build.md passes its ask point to decisions apply --by=headless
AssertionError: expected '   "{BKIT}" decisions apply --by=head…' to contain '--point={PAUSE_POINT}'

Expected: "--point={PAUSE_POINT}"
Received: "   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md""

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:148:38
    146|     );
    147|     expect(apply.length).toBeGreaterThan(0);
    148|     for (const l of apply) expect(l).toContain("--point={PAUSE_POINT}"…
       |                                      ^
    149|   });
    150|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-debug.md records an ask-off Loop Question choice before it narrates
AssertionError: no `decisions record --point=debug.{LOOP_POINT}` line: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:160:7
    158|       recordAt,
    159|       "no `decisions record --point=debug.{LOOP_POINT}` line",
    160|     ).toBeGreaterThanOrEqual(0);
       |       ^
    161|     expect(narrateAt).toBeGreaterThanOrEqual(0);
    162|     expect(recordAt).toBeLessThan(narrateAt);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-debug.md records on the would-have-asked branch and never on a routine continue
AssertionError: no record line in the Loop Question: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:173:61
    171|     );
    172|     expect(routineAt).toBeGreaterThanOrEqual(0);
    173|     expect(recordAt, "no record line in the Loop Question").toBeGreate…
       |                                                             ^
    174|     expect(body[routineAt]).not.toContain("decisions record");
    175|     expect(recordAt).toBeGreaterThan(routineAt);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-debug.md records the choice when the progress read fails
AssertionError: no exit non-zero, LOOP_ASK = false arm: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:187:60
    185|       .filter((l) => /exit non-zero/.test(l))
    186|       .filter((l) => /`LOOP_ASK` = false/.test(l));
    187|     expect(arms, "no exit non-zero, LOOP_ASK = false arm").toHaveLengt…
       |                                                            ^
    188|     expect(arms[0]).not.toContain("Failure Path");
    189|     const records = body

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > bkit-design.md records its assumed grill answers only when nobody was asked
AssertionError: no `--from-grill` line after the bullet: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:200:62
    198|     expect(bulletAt).toBeGreaterThanOrEqual(0);
    199|     const after = all.slice(bulletAt + 1).findIndex((l) => l.includes(…
    200|     expect(after, "no `--from-grill` line after the bullet").toBeGreat…
       |                                                              ^
    201|     const recordAt = bulletAt + 1 + after;
    202|     expect(all[recordAt]).toContain("decisions record");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts > every ask point records the choice it takes without asking > finds the record line of every classified point (not vacuous)
AssertionError: design.grill: no record line matching /decisions record .*--from-grill=/ in bkit-design.md: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:217:9
    215|         lines(file).some((l) => line.test(l)),
    216|         `${point}: no record line matching ${line} in ${file}`,
    217|       ).toBe(true);
       |         ^
    218|     }
    219|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 11 passed (17)
   Start at  15:37:52
   Duration  145ms (setup 41%, tests 20%, transform 17%, import 17%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-IPha9z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/status-holes.test.ts

```

## Runner output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/status-holes.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/checks/status-holes.test.ts (80 tests | 1 failed) 786ms
   ❯ source derivation (9)
     ✓ derives the expected step universe for every workflow 94ms
     × puts the design grill record call on a branch arm 7ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 0ms
     ✓ derives a required call from each {BKIT} literal of every live step section 43ms
     ✓ parses a synthetic md with headings + literals 0ms
     ✓ leaves a fix agent's gate label out of the universe when its gate step is named 1ms
     ✓ keeps a key that ends in -fix when no step names its stem 0ms
     ✓ flags a status write that lives outside any numbered step (orphanSteps) 0ms
   ✓ classifyRun (6)
     ✓ classifies a clean Path A run (no conflict-resolve) 0ms
     ✓ classifies a Path B run (conflict-resolve present) 0ms
     ✓ classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes) 0ms
     ✓ does NOT read a double hole as MERGED_ON_ENTRY (regression) 0ms
     ✓ classifies an aborted run (workflow-failed, no close-workflow) 0ms
     ✓ classifies an in-progress run (no close-workflow, no workflow-failed) 0ms
   ✓ computeMandatoryForPath (5)
     ✓ Path A excludes conflict-resolve 0ms
     ✓ Path B includes conflict-resolve 0ms
     ✓ MERGED-on-entry excludes the entire middle 0ms
     ✓ ABORTED returns empty mandatory set 0ms
     ✓ IN_PROGRESS returns empty mandatory set 0ms
   ✓ detectHoles (7)
     ✓ reports no holes for a clean Path A run 0ms
     ✓ reports ship-regression-guard as missing when skipped in a completed Path A run 0ms
     ✓ reports conflict-resolve as missing when skipped in a completed Path B run 0ms
     ✓ surfaces invented step names as unexpected (ship-resume-human-override) 0ms
     ✓ detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing 0ms
     ✓ aborted run: flags pre-abort holes but not post-abort absences 0ms
     ✓ in-progress run: no holes reported 0ms
   ✓ auditStatusJsonl (end-to-end) (10)
     ✓ Path A: no holes against real bkit-ship.md 8ms
     ✓ Path A with engine-action rows interleaved: same report 14ms
     ✓ Path B: no holes against real bkit-ship.md 8ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 8ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 7ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 8ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 7ms
     ✓ aborted run with pre-abort hole detected 7ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 7ms
     ✓ unparseable lines skipped without crash 7ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 7ms
     ✓ includes path classification in output 7ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 7ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 59ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 38ms
     ✓ does not report a conditional step as a step hole 0ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 0ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 29ms
     ✓ checks each run of one workflow in a file on its own 47ms
   ✓ check — hole classes (27)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 1ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 0ms
     ✓ ignores stale CI context-fetch requirements after local replacement 0ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 0ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 37ms
     ✓ names an evidence hole with its missing calls 1ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 0ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 0ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 0ms
     ✓ reports a missing required step as a step hole 0ms
     ✓ reports unexercised calls without marking the run holey 0ms
     ✓ charges calls below a step's finish line to that step 88ms
     ✓ calls outside the journal window are matched but never required 0ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 71ms
     ✓ reports an untaken route arm as unexercised 43ms
     ✓ credits a repeated route-arm call to the step that names it next 0ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 43ms
     ✓ gives each group-loop repeat its own gaps 0ms
     ✓ charges a row two steps write to the step whose visit it sits in 0ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 0ms
     ✓ treats a numbered If sub-step as a route arm 0ms
     ✓ treats a named block an If line picks as a route arm 0ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 0ms
     ✓ matches a call the Contract allows at any point 71ms
     ✓ matches workflow-level calls outside any step 0ms
   ✓ check — verdict metadata (5)
     ✓ gives a pre-journal run a steps-only verdict 0ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 0ms
     ✓ takes the last completeness row and recomputes when rows follow it 0ms
     ✓ reports a hole in a long-closed run with no baseline 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > source derivation > puts the design grill record call on a branch arm
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/checks/status-holes.test.ts:158:28
    156|       .filter((c) => c.noun === "decisions")
    157|       .filter((c) => c.verb === "record");
    158|     expect(records.length).toBeGreaterThan(0);
       |                            ^
    159|     for (const call of records) expect(call.branch).toBe(true);
    160|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 79 passed (80)
   Start at  15:37:53
   Duration  1.06s (tests 79%, import 11%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-R7Sj1Y/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
