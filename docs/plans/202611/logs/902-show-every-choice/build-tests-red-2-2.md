Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 2

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists the feature's earlier design, build and debug rows" | red | failure: expected '' to contain 'design.grill' |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship gives each rolled-up assumed accept its state at ship" | red | failure: expected '' to contain 'Confirmed by you at ship.' |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship lists unconfirmed items in the section with no separate heading" | red | failure: expected 'Verdict: CONCERNS\nFailures: 0\n<!-- …' not to contain '## Ship Completed with Assumed Items' |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS" | red | failure: expected '' to contain 'the design assumes' |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone" | red | failure: expected '' to contain 'state unknown (docs/plans/202611/logs…' |

## Gaps

None.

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
     ✓ resolves challenge findings only through their matching round's verified tasks 3ms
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
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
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
       ✓ a holistic or challenge decision file clears no group rows 1ms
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
     × makes a design CONCERNS for assumed grill answers 0ms
     × lists build's assumed accepts once, not under Risks and Action Items 1ms
     × lists legacy assumed accepts when no row covers them 0ms
     × lists a union-merged duplicate row once 0ms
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

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > ship lists the feature's earlier design, build and debug rows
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

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > ship gives each rolled-up assumed accept its state at ship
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

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > ship lists unconfirmed items in the section with no separate heading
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

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > lists a rolled-up grill row and keeps a PASS ship at PASS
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

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > ship renders state unknown for a rolled-up build row whose decision file is gone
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
    2993|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/15]⎯


 Test Files  1 failed (1)
      Tests  15 failed | 95 passed (110)
   Start at  15:38:51
   Duration  292ms (import 41%, transform 29%, tests 20%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZiXb8h/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
