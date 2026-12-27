Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" | red | failure: expected '4' to be '2' // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-answered item keeps the verdict at CONCERNS" | red | failure: expected 'PASS' to be 'CONCERNS' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (27 tests | 1 failed) 232ms
   ❯ managed-run ask-point authority (27)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 11ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 13ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 23ms
     × plan review is owner-only only when saved ask is enabled 17ms
     ✓ ship and local landing report assumptions without another question 5ms
     ✓ local landing claims a deferral only where a command writes it 5ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 6ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 10ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 18ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 19ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 3ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 14ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 23ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 4ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 15ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 1ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 1ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 6ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 1ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 6ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 19ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 3ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 1ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 0ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 4ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > plan review is owner-only only when saved ask is enabled
AssertionError: expected '4' to be '2' // Object.is equality

Expected: "2"
Received: "4"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1333:26
    1331|       expect(row, "missing ask:build.plan row").toBeDefined();
    1332|       // An enabled plan review is answered by the manager, not held f…
    1333|       expect(row!.group).toBe("2");
       |                          ^
    1334|       expect(stripBackticks(row!.attribution)).toBe("manager");
    1335|       const prose = `${row!.trigger} ${row!.why}`;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 26 passed (27)
   Start at  20:24:12
   Duration  737ms (tests 62%, import 14%, setup 11%, transform 11%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HxEeUR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (133 tests | 1 failed) 789ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 3ms
     ✓ gives the uppercase key for a prefixed issue segment 1ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (90)
     ✓ writes the header every reader expects, and the next step with the ref 5ms
     ✓ the summary lists tests that changed hands 2ms
     ✓ writes Publish: held when publish is false 1ms
     ✓ writes Publish: pr by default 1ms
     ✓ writes Docs: not synced on a held summary 1ms
     ✓ keeps the verdict and next step unchanged by publish 1ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 1ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 2ms
     ✓ design clears only the review covered by a passing update 1ms
     ✓ plan clears only the review covered by a passing update 1ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 1ms
     ✓ retains unrelated concerns after resolving a review 1ms
     ✓ an update that applies critical review findings leaves only its optional concerns 1ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 0ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 5ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 14ms
     ✓ a later verification covering the complete plan resolves its currency findings 1ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 0ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (9)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 10ms
       ✓ a gate-only Try again by headless clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 16ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 2ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 3ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 3ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 2ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 2ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 1ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 2ms
       ✓ a holistic pause with a Fix now item settles nothing 1ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 6ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 2ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 1ms
     ✓ a later passing test run resolves a failed test-failure fix 1ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 1ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 1ms
     ✓ a build-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL resolved by a later passing test run on the same scope is historical 0ms
     ✓ a debug-failure-diagnose FAIL answered by a later same-scope pass still holds the debug summary at FAIL 1ms
     ✓ a diagnose FAIL with no later passing same-scope test run is still a FAIL 1ms
     ✓ a diagnose FAIL followed by a passing run on a different scope still counts 1ms
     ✓ a diagnose FAIL followed by a passing run with no scope still counts 0ms
     ✓ a debug-failure-soak FAIL followed by a passing same-scope run still counts 0ms
     ✓ a debug fix FAIL after a CI-sourced round is not resolved by a local pass 1ms
     ✓ the Challenge section says when challenge-1 was skipped for a small change 0ms
     ✓ the Challenge section lists out-of-goal deferrals apart from LOW ones 0ms
     ✓ debug with Reproduced: NO recommends a repro re-run, not FAIL 0ms
     ✓ ship PASS says no further command; FAIL goes back to /bkit-ship 1ms
     ✓ prints plans with covered workstreams 1ms
     ✓ a one-workstream design shows one plan and /bkit-plan on its own ref 0ms
     ✓ two plans ask to file plan issues first 0ms
     ✓ copies the organised design's Risks & Open Questions under ## Open Questions 0ms
     ✓ a design with no organised design says None under ## Open Questions 0ms
     ✓ copies the plan's Acceptance Scenario and Open Questions word for word 1ms
     ✓ a build with no plan file fails, even when every step passed 0ms
     ✓ a missing plan file fails only the build summary 0ms
     ✓ a build's last unanswered verify FAIL fails it 0ms
     ✓ lists open BLOCKED lines, accepted gaps, undecided pauses and TEST EXCEPTION fields 2ms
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
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 3ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 3ms
       ✓ a verify pause clears only the group its Group header names 2ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 3ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 1ms
       ✓ a holistic or challenge decision file clears no group rows 4ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 2ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 1ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 1ms
     ✓ renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 1ms
     ✓ groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 1ms
   ❯ buildSummary (40)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ renders a settled-question row with its evidence and keeps a PASS run at PASS 0ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 1ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 0ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 1ms
     ✓ unreviewed and legacy assumed summaries retain concerns without promising ship questions 1ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 1ms
     ✓ ship gives each rolled-up assumed accept its state at ship 3ms
     ✓ ship lists unconfirmed items in the section with no separate heading 1ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ❯ plan review verdict and Decisions Taken Without You (11)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 2ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 1ms
       × a manager-answered item keeps the verdict at CONCERNS 13ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 13ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 1ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 1ms
       ✓ stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 2ms
       ✓ ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       ✓ build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 2ms
       ✓ stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause 1ms
     ✓ buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain 2ms
     ✓ buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test 1ms
     ✓ buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists 1ms
     ✓ plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL 45ms
     ✓ design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions 40ms
     ✓ plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step 100ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 399ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > plan review verdict and Decisions Taken Without You > a manager-answered item keeps the verdict at CONCERNS
AssertionError: expected 'PASS' to be 'CONCERNS' // Object.is equality

Expected: "CONCERNS"
Received: "PASS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:3293:31
    3291|         );
    3292|       const manager = run("manager");
    3293|       expect(manager.verdict).toBe("CONCERNS");
       |                               ^
    3294|       const listed = `${manager.reasons.join("\n")}\n${manager.markdow…
    3295|       expect(listed).toContain(PLAN_DEC);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 132 passed (133)
   Start at  20:24:15
   Duration  1.75s (tests 58%, import 22%, transform 16%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-MrADqn/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
