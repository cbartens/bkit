Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Fix now takeover group with no build-takeover row is pending until its red is recorded" | red | failure: expected [] to deeply equal [ { group: 2, tasks: [ 2 ] } ] |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "only the Fix now takeover is pending when a later group plans its own takeover" | red | failure: expected [] to deeply equal [ { group: 2, tasks: [ 2 ] } ] |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify sends a wrong planned test back to the tests step" | red | failure: no first-time test-wrong log line: expected 'undefined' to contain '`Loosened`' |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the fixer skips a wrong planned test" | red | failure: expected ' - Skip each gap logged `test-loose…' to contain '`test-wrong`' |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost a success criterion" | red | failure: [bkit-tests] unknown flag --input : expected 2 to be 1 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check refuses a converted plan that lost an owner decision" | red | failure: [bkit-tests] unknown flag --input : expected 2 to be 1 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check accepts a condition with other markers or quoted under Dropped" | red | failure: [bkit-tests] unknown flag --input : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 4 compares a converted plan with its input" | red | failure: Step 4 passes no --input: expected 0 to be greater than 0 |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate red only on a later group's tests goes on to that group" | red | failure: expected { next: 'fix', attempt: 1, …(12) } to match object { next: 'continue', …(2) } (11 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a gate also red on another test starts a fix round" | red | failure: expected 'fix' to be 'continue' // Object.is equality |

## Gaps

None.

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

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (124 tests | 2 failed) 1117ms
   ✓ openDecision parses Holistic attempt from a holistic pause header for gateRerun resume 7ms
   ✓ openDecision preserves same-attempt holistic pauses and same-second headerless pauses 7ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 2ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 1ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 2ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 3ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 2ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 1ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 2ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 2ms
     ✓ a pause whose loop answer is Try again reads DECIDED 3ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 3ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 1ms
     ✓ is false for a gate that is not red 1ms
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
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 2ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 2ms
     ✓ the row appended last wins even when its at is earlier 1ms
     ✓ a Decision line in a file with no Status header is not read as an answer 1ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 1ms
     ✓ a no-question file reads OPEN whatever Status line it carries 1ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 1ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 1ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 1ms
     ✓ an automatic Stop by worker stays automatic in a live session 1ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 2ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 2ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 2ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 1ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 1ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 1ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 1ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 1ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 2ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 1ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 1ms
     ✓ a decision file with no readable question reads OPEN with questions 0 1ms
   ✓ pause settlement and live source change (9)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 5ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 111ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 83ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 61ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 82ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 180ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 130ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 48ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 215ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 7ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 3ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 2ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 1ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 3ms
   ✓ whoMayAnswer (14)
     ✓ a verify loop question is the manager's for every option 5ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 1ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 4ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 1ms
     ✓ a challenge finding with no readable severity is the owner's to accept 2ms
     ✓ an item with no recommended option is the owner's for every option 1ms
     ✓ a Sensitive files item is the owner's for every option 1ms
     ✓ a plan review's Accept is the manager's and names ask:build.plan 1ms
     ✓ an unknown pause question is the owner's and reads unclassified 1ms
     ✓ each owner-only pause question names its table point 3ms
     ✓ whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files 2ms
     ✓ whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only 3ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only 1ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only 2ms
   ✓ UNPROVEN canonical titles and history-equivalent test proofs (8)
     ✓ newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName 1ms
     ✓ checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers 1ms
     ✓ whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof 3ms
     ✓ whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits 2ms
     ✓ whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none 6ms
     ✓ whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only 1ms
     ✓ unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal 2ms
     ✓ whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only 1ms
   ✓ planReviewSensitiveChanges (10)
     ✓ keeps continuation lines when Sensitive-file changes starts inline on the label line 1ms
     ✓ stops before inline closing notes, Accept approves notes, and blank lines, and returns null for None 1ms
     ✓ planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes 1ms
     ✓ approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions 4ms
     ✓ approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line 1ms
     ✓ approvedPlanReviewSensitiveChanges and planUntickedSensitiveChanges resolve Plan: against the decision checkout root and fall back to flat plan.md 3ms
     ✓ checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels 4ms
     ✓ planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative 1ms
     ✓ PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references 2ms
     ✓ checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative 1ms
   ✓ planReviewSensitiveChanges lists a None that names an exception 1ms
   ✓ planReviewSensitiveChanges lists a None that goes on to limit itself 0ms
   ✓ planReviewSensitiveChanges reads only and but later in an explanation as none 0ms
   ✓ sensitive-file list shown whole (3)
     ✓ shows and approves a fenced diff, and refuses a cut question 2ms
     ✓ shows and approves a bold subheading, and refuses a cut question 2ms
     ✓ shows and approves an explained None followed by a comment, and refuses a cut question 1ms
   ✓ the questionHash of a plan review answer (8)
     ✓ openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list 2ms
     ✓ a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows 4ms
     ✓ the newest plan review answer decides when the question returns to an earlier accepted list 1ms
     ✓ a question returning to the first of two accepted lists reads as unanswered 1ms
     ✓ an answer without a questionHash counts only for a plan review with no Sensitive-file changes label 2ms
     ✓ a Sensitive-file changes label after the first option line is refused and never approved 1ms
     ✓ an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone 1ms
     ✓ checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list 2ms
   ❯ takeover groups that a Fix now task adds (2)
     × a Fix now takeover group with no build-takeover row is pending until its red is recorded 14ms
     × only the Fix now takeover is pending when a later group plans its own takeover 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > takeover groups that a Fix now task adds > a Fix now takeover group with no build-takeover row is pending until its red is recorded
AssertionError: expected [] to deeply equal [ { group: 2, tasks: [ 2 ] } ]

- Expected
+ Received

- [
-   {
-     "group": 2,
-     "tasks": [
-       2,
-     ],
-   },
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3712:50
    3710|     const plan = takeoverPlan([[[1, [A]]], [[2, [A]]]]);
    3711|     const pending = statusOfRows([fixNow(2)]);
    3712|     expect(pendingTakeoverGroups(plan, pending)).toEqual([{ group: 2, …
       |                                                  ^
    3713|     expect(openTakeoverGroups(plan, pending)).toEqual(new Set([2]));
    3714|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > takeover groups that a Fix now task adds > only the Fix now takeover is pending when a later group plans its own takeover
AssertionError: expected [] to deeply equal [ { group: 2, tasks: [ 2 ] } ]

- Expected
+ Received

- [
-   {
-     "group": 2,
-     "tasks": [
-       2,
-     ],
-   },
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:3739:49
    3737|     ]);
    3738|     const status = statusOfRows([fixNow(2)]);
    3739|     expect(pendingTakeoverGroups(plan, status)).toEqual([{ group: 2, t…
       |                                                 ^
    3740|     expect(openTakeoverGroups(plan, status)).toEqual(new Set([2]));
    3741|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 122 passed (124)
   Start at  02:12:10
   Duration  1.42s (tests 87%, transform 6%, import 5%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-gECjSV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (449 tests | 3 failed) 911ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 4ms
   ✓ build writers re-read briefed skills in each fresh invocation 8ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 6ms
   ✓ checks installation and group mapping separately at Gate 6 2ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 1ms
   ✓ holistic remediation reads only engine-validated skill paths 1ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 3ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 2ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 73ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 2ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 25ms
     ✓ close next-label snapshots single-quote each label name 24ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 33ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 3ms
     ✓ bounds interrupted reviewer recovery before completion 3ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 2ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 5ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 2ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 3ms
     ✓ no prompt or workflow names --result-file 3ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 3ms
     ✓ no prompt or workflow writes a file with a shell heredoc 3ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 11ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 8ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 2ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (25)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 3ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 3ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 7ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 1ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 1ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 1ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 1ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 1ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 1ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 4ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 1ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 1ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 4ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 3ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 1ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 7ms
     ✓ plan and build hold the caps `repo info` prints 2ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 19ms
     ✓ replaces each phase fallback with one complete fenced result 9ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 3ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 4ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 13ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 11ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 7ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 17ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 31ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 5ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 2ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 3ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 1ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
     ✓ gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests 1ms
     ✓ plan review clears a stale loop before entering Decision Pause 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 0ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 9ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 10ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 4ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 11ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 7ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 6ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 6ms
   ✓ verify and challenge Fixable rules (5)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking 1ms
     ✓ plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 2ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 2ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 1ms
     ✓ ship lists and defers assumed items before unchanged merge safeguards 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 4ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 0ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 2ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 2ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 50ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 3ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 2ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 1ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 1ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 2ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 1ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms
   ❯ a planned test that is itself wrong (2)
     × verify sends a wrong planned test back to the tests step 15ms
     × the fixer skips a wrong planned test 1ms
   ❯ accepted conditions at Plan Convert (1)
     × Step 4 compares a converted plan with its input 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > a planned test that is itself wrong > verify sends a wrong planned test back to the tests step
AssertionError: no first-time test-wrong log line: expected 'undefined' to contain '`Loosened`'

Expected: "`Loosened`"
Received: "undefined"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:5944:64
    5942|     const wrong = verify.filter((line) => line.includes("test-wrong"));
    5943|     const first = wrong.find((line) => /test-wrong:[^\n]*Fixable: true…
    5944|     expect(String(first), "no first-time test-wrong log line").toConta…
       |                                                                ^
    5945|     expect(
    5946|       wrong.some((line) => /earlier[^\n]*`test-wrong`[^\n]*Fixable: fa…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > a planned test that is itself wrong > the fixer skips a wrong planned test
AssertionError: expected '   - Skip each gap logged `test-loose…' to contain '`test-wrong`'

Expected: "`test-wrong`"
Received: "   - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:5976:18
    5974|       .split("\n")
    5975|       .find((line) => line.includes("Skip each gap logged `test-loosen…
    5976|     expect(skip).toContain("`test-wrong`");
       |                  ^
    5977|   });
    5978| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > accepted conditions at Plan Convert > Step 4 compares a converted plan with its input
AssertionError: Step 4 passes no --input: expected 0 to be greater than 0
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:5991:52
    5989|       .split("\n")
    5990|       .filter((line) => line.includes(flag));
    5991|     expect(own.length, "Step 4 passes no --input").toBeGreaterThan(0);
       |                                                    ^
    5992|     for (const line of own) expect(line).toContain("`CONVERTED`");
    5993|     expect(commandLines(step4, "tests plan-check")[0]).not.toContain("…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 446 passed (449)
   Start at  02:12:13
   Duration  1.65s (tests 61%, import 19%, transform 18%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-58ofY9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (311 tests | 3 failed) 16397ms
   ✓ closed workflow runs do not supply a slop base to the full gate 152ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 136ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 677ms
   ✓ run-start slop defaults reject mutable refs even when they name an ancestor 15ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 315ms
   ✓ helper fallback accounting (4)
     ✓ helper budget excludes only the same continuously verified waiter 9ms
     ✓ helper budget charges held places running work and unknown observations 10ms
     ✓ helper budget does not bridge repeated invocations or reused process identities 9ms
     ✓ helper budget rejects mismatched snapshots and invalid clock continuity 10ms
   ✓ helper progress charges an unknown holder matching its verified waiter 21ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 69ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 114ms
     ✓ expires a persisted helper when the Darwin boot session changes 116ms
     ✓ expires conservatively for unreadable Darwin identity null 122ms
     ✓ expires conservatively for unreadable Darwin identity "" 123ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 114ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 18ms
     ✓ records the selected run's failed job count 17ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 15ms
     ✓ runs local gates only after current-generation remediation or soak 175ms
     ✓ rejects CI rounds without active matching debug selection 34ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 7ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 16ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 14ms
     ✓ no package.json, no scripts, or unparseable -> null 30ms
     ✓ debug's live-first chain stops at the deepest declared tier 16ms
     ✓ with no e2e gate, debug runs the integration gate build runs 16ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 36ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 38ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 9ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 38ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 41ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 39ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 38ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 39ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 40ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 22ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 33ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 28ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 76ms
     ✓ --gate and --log are required 9ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 45ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 40ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 39ms
     ✓ PASS is 0 failures with or without reports 71ms
     ✓ clears a previous attempt's reports before the gate runs 39ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 40ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 119ms
     ✓ a log under the outbox is named main-checkout relative in the record 100ms
     ✓ a log small enough is copied whole: not clamped, raw null 72ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 66ms
     ✓ --artifact needs --fid and --step 9ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 195ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 64ms
     ✓ numbers runs within the workflow's active run and per step 189ms
     ✓ tests run --file records the tested snapshot on its test-run row 83ms
     ✓ a FAIL test-run row records each failing case as file and name 83ms
     ✓ a PASS test-run row records no failed tests 208ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 78ms
     ✓ without --file no row is written and the output carries row null 35ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 13ms
     ✓ preserves the formal result when local evidence capture is unavailable 238ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 122ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 281ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 94ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 76ms
     ✓ the nothing-to-run row records the tested snapshot 87ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 82ms
     ✓ an empty selection whose raw log cannot be written records no PASS 83ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 225ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 183ms
     ✓ --since-pass-of skips failing runs and steps it does not name 265ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 185ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 118ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 37ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 116ms
     ✓ changed-since refuses a sha that names no commit 51ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 128ms
     ✓ a deleted file that no file mentions passes and the log says so 110ms
     ✓ a failed importer search runs the whole check 126ms
     ✓ --changed-since=feature-base starts at the feature's start commit 140ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 47ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 113ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 185ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 86ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 84ms
     ✓ a failing required push gate leaves the failed marker 68ms
     ✓ uncommitted code blocks the receipt until it is committed 141ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 84ms
     ✓ only the required push gate records a receipt 97ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 114ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 8ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 8ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 8ms
     ✓ keeps each case's classname and file attribute 8ms
     ✓ no testcase elements -> empty 7ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 9ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (13)
     ✓ a red is the named test failing or erroring 8ms
     ✓ state: no report (misspelled path) 8ms
     ✓ state: load error named after the file 7ms
     ✓ state: zero tests 8ms
     ✓ state: the named test passed (code written first) 8ms
     ✓ state: the named test skipped (filter matched nothing) 7ms
     ✓ state: other tests only 8ms
     ✓ a name only matches whole trailing segments 8ms
     ✓ a failing case named after the file (4)
       ✓ is missing when the run printed a planned test name: the file ran 8ms
       ✓ stays red-not-loaded when the output names no planned test: a load error 8ms
       ✓ an error element is judged the same way 9ms
       ✓ a report with no cases stays red-not-loaded whatever the run printed 8ms
     ✓ green needs every case of the named test to pass 8ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 13ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 9ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 8ms
     ✓ narrows to one group's tasks 9ms
     ✓ reads no task from old-format task lines 9ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 10ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 9ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 7ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 7ms
   ✓ lockBaselines and takeovers (6)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 10ms
     ✓ lockBaselines reads a changedTests value that is not a list as no recorded change 8ms
     ✓ lockBaselines follows a takeover chain to the newest lines 8ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 6ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 7ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 10ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 8ms
   ✓ checkPlanText (7)
     ✓ sizes each group and task, and lists each problem with its line 10ms
     ✓ refuses a task that depends on itself 10ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 10ms
     ✓ reads a CRLF plan's Reuse Inventory 12ms
     ✓ flags adjacent unticked groups that fit in one group 10ms
     ✓ allows adjacent groups whose merged tasks or tests exceed caps 11ms
     ✓ ignores packing when an adjacent group has completed tasks 10ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 12ms
     ✓ the change-shape example in trackers.md parses 9ms
     ✓ change issue form example passes plan-check 22ms
     ✓ trackers.md change example shows every task field 14ms
     ✓ the shipped task form shows every plan cap with its settings default 9ms
     ✓ this repo's task form shows every plan cap with its settings default 8ms
     ✓ trackers.md shows each plan cap it names with its settings default 10ms
     ✓ README.md shows each plan cap it names with its settings default 10ms
     ✓ this repo's task form shows the caps this repo's package.json sets 9ms
   ❯ bkit tests plan-check (44)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 36ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 23ms
     ✓ states the caps the template and workflows doc name 11ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 20ms
     × plan-check refuses a converted plan that lost a success criterion 36ms
     × plan-check refuses a converted plan that lost an owner decision 11ms
     × plan-check accepts a condition with other markers or quoted under Dropped 10ms
     ✓ plan-check refuses a task without DONE WHEN 23ms
     ✓ plan-check refuses DEPENDS ON a later group 35ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 33ms
     ✓ plan-check matches a Markdown heading symbol 35ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 23ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 25ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 22ms
     ✓ plan-check skips existence on ticked tasks 22ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 35ms
     ✓ plan-check refuses an unmapped matrix row 22ms
     ✓ plan-check refuses a delete with no supersession row 33ms
     ✓ plan-check refuses a matrix row mapped to two tasks 22ms
     ✓ plan-check refuses rows left in the old column order under the template header 21ms
     ✓ plan-check refuses rows with an extra cell under the template header 22ms
     ✓ plan-check refuses a task no matrix row maps to 24ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 34ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 21ms
     ✓ plan-check refuses a matrix header with an extra leading # column 21ms
     ✓ plan-check refuses a matrix header with Task not last 21ms
     ✓ plan-check refuses synonym matrix column names 24ms
     ✓ plan-check refuses a matrix header with no closing pipe 21ms
     ✓ plan-check accepts the template matrix header in any letter case 22ms
     ✓ plan-check refuses a Task cell naming an undefined task 22ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 36ms
     ✓ plan-check refuses a group with 6 tasks 22ms
     ✓ plan-check refuses a group with 26 planned tests 23ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 22ms
     ✓ plan-check report lists groups, not a verdict 20ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 20ms
     ✓ plan-check follows bkit.workflows.plan.tasks 35ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 35ms
     ✓ a missing plan file is a usage error 8ms
     ✓ plan-check --no-packing skips packing problems while keeping cap and format checks 51ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 26ms
       ✓ refuses a missing or unfilled Ledger rows line 42ms
       ✓ passes when the plan parses and every key has a decision or deferral row 37ms
       ✓ leaves the Ledger rows line unchecked without the flag 20ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 8ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 8ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 9ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 7ms
     ✓ starts at the call when the name sits on its own line under an open paren 7ms
     ✓ is stack-agnostic: pytest 9ms
     ✓ is stack-agnostic: go 8ms
     ✓ is stack-agnostic: rspec 7ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 8ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 7ms
     ✓ falls back to a suite line when nothing else carries the name 8ms
     ✓ is null when the name is not in the file, or there is no file 9ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 9ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 7ms
       ✓ tells two templates apart by their literal text 8ms
       ✓ finds one block for every row of the table 10ms
       ✓ reads an object-row `$name` placeholder 9ms
       ✓ matches no name with a template that holds no literal text 8ms
       ✓ prefers a test that carries the name literally over a template that matches it 8ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 9ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 10ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 8ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 14ms
       ✓ counts neighbouring placeholders as one hole 9ms
       ✓ matches a template's literal pieces only in order 9ms
       ✓ is null when neither a line nor a template matches the name 10ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 39ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 32ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 31ms
         ✓ starts a backtick table at its opening line, and locks its rows 33ms
         ✓ is null when a shallower line comes before the line that opens the table 7ms
         ✓ finds no each-title in console.log 9ms
         ✓ finds no each-title in util.format 6ms
         ✓ finds no each-title in a trailing comment 7ms
         ✓ finds no each-title in a SQL `$1` string 8ms
         ✓ finds no each-title in it("costs $5") 8ms
         ✓ matches a broad each-title only when its table holds the hole's text 7ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 26ms
         ✓ is null for a table held in a variable 8ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 10ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 9ms
         ✓ takes `%#` and `%$` as digits, without the table check 8ms
         ✓ reads Jest's `%p` placeholder 7ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 44ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 89ms
     ✓ a planned test that passes is a vacuous gap, exit 1 45ms
     ✓ a planned test absent from a loaded report is a missing gap 49ms
     ✓ a file that fails to load is a red of kind red-not-loaded 65ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 42ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 39ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 66ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 48ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 84ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 51ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 46ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 36ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 171ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 81ms
       ✓ a later unproven result never replaces a proven red of the same lines 23ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 116ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 86ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 196ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 77ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 75ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 102ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 80ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 96ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 50ms
       ✓ a resumed tests red skips a taken-over entry 77ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 93ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 128ms
     ✓ green: a passed-accepted test is already landed, not a gap 55ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 57ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 32ms
     ✓ green refuses a plan with no task markers 30ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 70ms
     ✓ green: --group audits only that group's tasks 42ms
     ✓ green: --group naming a group with no tasks is refused 29ms
     ✓ green: a code fence never closed is the reason, not missing task markers 23ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 90ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 107ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 120ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 115ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 84ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 74ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 132ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 95ms
     ✓ green: lists each gap kind, with the runner output 86ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 146ms
       ✓ green accepts an honoured exception for a never-written test file 53ms
       ✓ green keeps a missing test file with no exception as not-green 41ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 55ms
       ✓ green keeps an excepted existing test that fails as not-green 58ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 78ms
       ✓ green clears an exception-only task from a human commit 60ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 102ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 93ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 69ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 37ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 41ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 37ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 63ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 233ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 31ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 64ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 72ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 70ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 69ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 80ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 200ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 78ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 80ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 82ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 84ms
     ✓ within one run, a change after the red is touched even when it is committed 56ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 53ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 81ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 59ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 66ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 115ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 48ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 44ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 32ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 40ms
     ✓ refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing 45ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check refuses a converted plan that lost a success criterion
AssertionError: [bkit-tests] unknown flag --input
: expected 2 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3490:27
    3488|     expect((await check()).code).toBe(0);
    3489|     const r = await check("--input=input.md");
    3490|     expect(r.code, r.err).toBe(1);
       |                           ^
    3491|     expect(r.json.problems).toEqual([
    3492|       expect.objectContaining({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check refuses a converted plan that lost an owner decision
AssertionError: [bkit-tests] unknown flag --input
: expected 2 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3508:27
    3506|     converted("## Success Criteria", "", KEPT);
    3507|     const r = await check("--input=input.md");
    3508|     expect(r.code, r.err).toBe(1);
       |                           ^
    3509|     expect(r.json.problems).toEqual([
    3510|       expect.objectContaining({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > bkit tests plan-check > plan-check accepts a condition with other markers or quoted under Dropped
AssertionError: [bkit-tests] unknown flag --input
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:3532:27
    3530|     );
    3531|     const r = await check("--input=input.md");
    3532|     expect(r.code, r.err).toBe(0);
       |                           ^
    3533|     expect(r.json.problems).toEqual([]);
    3534|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 308 passed (311)
   Start at  02:12:17
   Duration  17.00s (tests 97%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-xzYfO9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts (4 tests | 2 failed) 6569ms
   ✓ same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence 2321ms
   ✓ same-attempt holistic gate rerun accepts both rows and updates the gate artifact 2455ms
   × a gate red only on a later group's tests goes on to that group 889ms
   × a gate also red on another test starts a fix round 902ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > a gate red only on a later group's tests goes on to that group
AssertionError: expected { next: 'fix', attempt: 1, …(12) } to match object { next: 'continue', …(2) }
(11 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateVerdict": "FAIL",
-   "next": "continue",
+   "next": "fix",
    "pauseQuestion": null,
  }

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:394:18
    392|     failedTests: [`${LATER.file} > ${LATER.name}`],
    393|   });
    394|   expect(next()).toMatchObject({ next: "continue", gateVerdict: "FAIL"…
       |                  ^
    395|
    396|   // The same holds for the gate run again after a pause.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > a gate also red on another test starts a fix round
AssertionError: expected 'fix' to be 'continue' // Object.is equality

Expected: "continue"
Received: "fix"

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:403:45
    401|
    402| it("a gate also red on another test starts a fix round", () => {
    403|   expect(redGroupGate([LATER]).next().next).toBe("continue");
       |                                             ^
    404|
    405|   const others: FailingCase[] = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 2 passed (4)
   Start at  02:12:36
   Duration  6.73s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-pGwZS5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
