Enforced: true
Red: 19
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName" | red | failure: parseUnprovenTitle is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers" | red | failure: expected 1 to be 2 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof" | red | failure: unprovenProofCheck is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits" | red | failure: unprovenProofCheck is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none" | red | failure: unprovenProofCheck is not a function |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only" | red | failure: expected { by: 'owner', …(1) } to deeply equal { by: 'manager', …(1) } |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal" | red | failure: unprovenProofCheck is not a function |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" | red | failure: expected +0 to be 4 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception) : expected 7 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics" | red | failure: missing-proof: expected '[bkit-decisions] only the owner may a…' to contain '[bkit-decisions] Q1 Accept refused (m…' |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items" | red | failure: expected 'Who may answer:\nQ1: owner only (work…' to contain 'Q1: manager may answer A) Accept (ver…' |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception) : expected 7 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception) : expected 7 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception) : expected 7 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd" | red | failure: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception) : expected 7 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed" | red | failure: expected 'CONCERNS' to be 'PASS' // Object.is equality |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4" | red | failure: expected undefined to deeply equal { Object (UNPROVEN) } |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers" | red | failure: expected ' - **If** `PAUSE_QUESTION` = `UNPRO…' to match /Task \{(?:task\|N)\} — \{test\} :: \{(…/ |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION" | red | failure: expected [ { …(5) }, { …(5) } ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/open-decision.test.ts

Found 0 warnings and 0 errors.
Finished in 298ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/open-decision.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/open-decision.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (93 tests | 7 failed) 4091ms
   ✓ openDecision parses Holistic attempt from a holistic pause header for gateRerun resume 11ms
   ✓ openDecision preserves same-attempt holistic pauses and same-second headerless pauses 19ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 5ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 2ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 3ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 2ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 2ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 3ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 4ms
     ✓ a pause whose loop answer is Try again reads DECIDED 7ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 3ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 0ms
     ✓ is false for a gate that is not red 0ms
     ✓ is false for a pause that is not open 0ms
     ✓ is false for a From that re-runs nothing 0ms
     ✓ is false for an undecided item beside the loop question 0ms
     ✓ is false for a pause with no loop question 0ms
     ✓ is false for no open pause 0ms
   ✓ skipProblem (11)
     ✓ reads Source changed and the loop answer from the engine file 4ms
     ✓ an old file keeps its Source changed header after a ship row names it 2ms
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
     ✓ an old file keeps the in-file answers of questions no row names after ship confirms one 2ms
     ✓ a recommendation naming an option that starts with None is that option, not a hard blocker 0ms
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 3ms
     ✓ a decision file with CRLF line endings reads its header, items and Status like LF 1ms
     ✓ a counted file's Status and Decision lines are not answers: skip, pause status and items read it open 4ms
     ✓ the row appended last wins even when its at is earlier 2ms
     ✓ a Decision line in a file with no Status header is not read as an answer 2ms
     ✓ a file with a Gate header, a Decision line and no rows reads no answer 2ms
     ✓ a no-question file reads OPEN whatever Status line it carries 4ms
     ✓ a loop pause whose questions decisions check refuses resumes to Decision Pause step 2, not a gate re-run 4ms
     ✓ an old file in a run started before the marker keeps the in-file answers of questions a build row does not name 2ms
     ✓ a half-answered old file keeps its in-file answer after the owner answers the other question 2ms
     ✓ an automatic Stop by worker stays automatic in a live session 2ms
     ✓ a 6.2.0 red-gate pause keeps its loop question and the owner's in-file answer after the gate re-run's row 6ms
     ✓ the same red-gate pause in a run the engine marked is no open decision, and no gate re-run 3ms
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 3ms
     ✓ an agent-written file no decision row names, in a folder with no start row at all, settles nothing 4ms
     ✓ in a run started before the marker, a file a decision-counts row names reads none of its own answer lines 4ms
     ✓ an old file with a Status header and no row at all still reads its in-file answers 4ms
     ✓ a VERIFY_GAPS pause from verify that no decision-counts row names is not the open decision: its gate's step writes it again 4ms
     ✓ a VERIFY_GAPS pause from holistic that no decision-counts row names is not the open decision: its gate's step writes it again 3ms
     ✓ a TESTS_LOOP pause from tests that no decision-counts row names is not the open decision: its gate's step writes it again 3ms
     ✓ a CHALLENGE pause that no decision-counts row names is still the open decision, counted false 3ms
     ✓ a CHANGED_TESTS pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ a UNPROVEN pause that no decision-counts row names is still the open decision, counted false 2ms
     ✓ an uncounted loop pause above a counted open one leaves the counted one as the open decision 4ms
     ✓ an old VERIFY_GAPS file with no readable question is not the open decision 2ms
     ✓ an old VERIFY_GAPS file no decision-counts row names is still the open decision 3ms
     ✓ a decision file with no readable question reads OPEN with questions 0 2ms
   ✓ pause settlement and live source change (9)
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 18ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 420ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 358ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 303ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 326ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 784ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 547ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 208ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 871ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 6ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 4ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 3ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 4ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 6ms
   ✓ whoMayAnswer (10)
     ✓ a verify loop question is the manager's for every option 8ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 2ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 7ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 4ms
     ✓ a challenge finding with no readable severity is the owner's to accept 7ms
     ✓ an item with no recommended option is the owner's for every option 2ms
     ✓ a Sensitive files item is the owner's for every option 2ms
     ✓ a plan review's Accept is the manager's and names ask:build.plan 2ms
     ✓ an unknown pause question is the owner's and reads unclassified 2ms
     ✓ each owner-only pause question names its table point 7ms
   ❯ UNPROVEN canonical titles and history-equivalent test proofs (7)
     × newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName 7ms
     × checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers 4ms
     × whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof 4ms
     × whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits 4ms
     × whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none 4ms
     × whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only 5ms
     × unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName
TypeError: parseUnprovenTitle is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1690:12
    1688|     const escapingPath = unprovenPauseText("Task 2 — ../outside.test.t…
    1689|
    1690|     expect(parseUnprovenTitle(`Task 2 — ${SAMPLE_TEST} :: ${SAMPLE_TES…
       |            ^
    1691|       task: 2,
    1692|       test: SAMPLE_TEST,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers
AssertionError: expected 1 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 1

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1708:32
    1706|
    1707|   it("checkProblem and foldDecision preserve historical provenance 1 n…
    1708|     expect(PROVENANCE_VERSION).toBe(2);
       |                                ^
    1709|     const legacyText = unprovenPauseText("Task 2 — legacy unproven sum…
    1710|     const v1 = rowDir(legacyText, [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof
TypeError: unprovenProofCheck is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1736:12
    1734|       ],
    1735|     });
    1736|     expect(unprovenProofCheck(d.read, d.rel, d.item)).toMatchObject({
       |            ^
    1737|       eligible: true,
    1738|       proofId: "proof-1",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits
TypeError: unprovenProofCheck is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1754:12
    1752|       ],
    1753|     });
    1754|     expect(unprovenProofCheck(nullBlock.read, nullBlock.rel, nullBlock…
       |            ^
    1755|       eligible: true,
    1756|       proofId: "proof-1",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none
TypeError: unprovenProofCheck is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1797:7
    1795|     });
    1796|     expect(
    1797|       unprovenProofCheck(driftedBlock.read, driftedBlock.rel, driftedB…
       |       ^
    1798|     ).toMatchObject({
    1799|       eligible: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only
AssertionError: expected { by: 'owner', …(1) } to deeply equal { by: 'manager', …(1) }

- Expected
+ Received

  {
-   "by": "manager",
-   "point": "workflow:build.test-proof-equivalent",
+   "by": "owner",
+   "point": "workflow:build.test-exception",
  }

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1931:59
    1929|       ],
    1930|     });
    1931|     expect(whoMayAnswer(d.read, d.rel, d.item, "Accept")).toEqual({
       |                                                           ^
    1932|       by: "manager",
    1933|       point: "workflow:build.test-proof-equivalent",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > UNPROVEN canonical titles and history-equivalent test proofs > unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal
TypeError: unprovenProofCheck is not a function
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1959:12
    1957|       ],
    1958|     });
    1959|     expect(unprovenProofCheck(priorRun.read, priorRun.rel, priorRun.it…
       |            ^
    1960|       eligible: false,
    1961|       cause: "missing-proof",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 86 passed (93)
   Start at  11:32:42
   Duration  4.69s (tests 95%, transform 3%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NVJWro/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 254ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (279 tests | 8 failed) 50574ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 229ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 32ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 167ms
     ✓ decisions skip exits 1 when the Source changed header is missing 172ms
     ✓ decisions skip exits 1 when an item is not Accept 229ms
     ✓ decisions skip exits 1 when the loop question is not Decide 216ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 169ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 397ms
     ✓ decisions skip exits 2 for a missing file 29ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 96ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 126ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 101ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 111ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 72ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 205ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 106ms
     ✓ apply --by=worker records why headless in a headless run 99ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 52ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 72ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 34ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 35ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 1ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 1ms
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
     ✓ pending lists each assumed Accept nobody confirmed 162ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 244ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 112ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 185ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 163ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 127ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 198ms
     ✓ pending --defer keeps the answer and marks it needs-decision 217ms
     ✓ --defer letters the options in the deferral row 191ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 136ms
     ✓ refuses a malformed --month 34ms
   ✓ bkit decisions check (13)
     ✓ refuses a question without lettered options, naming it 25ms
     ✓ refuses Q1 when the engine file holds the loop question 26ms
     ✓ refuses a question line written with an en dash, naming the line 28ms
     ✓ refuses a question whose bold closes before the colon, naming the line 26ms
     ✓ decisions check refuses a verify or holistic pause without its attempt line 66ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 32ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 26ms
     ✓ accepts a correctly written question numbered Q10 43ms
     ✓ refuses a file with no question when the engine file holds no loop question 37ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 87ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 32ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 40ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 126ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 94ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 88ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 42ms
     ✓ check returns no loop display for a bare counts row 50ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 33ms
     ✓ counts appends a separate row when the last status line has no final newline 76ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 84ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 1025ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 399ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 126ms
     ✓ counts does not promise a fix when no failing test fails on the base 82ms
     ✓ counts does not claim progress on a first round 83ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 348ms
     ✓ carries the attempt, max and progress numbers in the row's loop 77ms
     ✓ recommends Decide when the last round changed no source 410ms
     ✓ recommends Try again when the last round made progress 431ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 95ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 82ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 337ms
     ✓ prints the attempt, progress, base and loop question lines in show 85ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 81ms
     ✓ holistic limit pause prints the rounds run, never above max 84ms
     ✓ prints the group gate's failing tests per round for the verify loop 78ms
     ✓ --loop on an unknown trend says the limit is used up 86ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 80ms
     ✓ base check all in adopt mode adds the merge sentence 158ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 83ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 84ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 79ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 82ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 159ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 154ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 74ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 69ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 79ms
     ✓ base check all says a gate still red after resume comes from this branch 79ms
     ✓ base check some names the split 76ms
     ✓ base check none keeps the trend and names the branch 76ms
     ✓ base check unknown keeps the trend and says why 78ms
     ✓ Try again is offered for every base verdict 640ms
     ✓ base check prints how many failing tests are also red on base 163ms
     ✓ a missing or malformed base check is a usage error that names the problem 59ms
     ✓ --loop needs --file 35ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 118ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 93ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 43ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 49ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 44ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 150ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 131ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 135ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 119ms
     ✓ --answer with --fix-task still requires --by=owner 46ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 111ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 27ms
     ✓ refuses an --answer that is not Q{n} and an option letter 51ms
     ✓ refuses --reason as an unknown flag 95ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 167ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 49ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 47ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 27ms
     ✓ prints an old single-file decision's in-file answers 28ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 68ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 75ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 117ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 112ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 117ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 166ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 144ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 135ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 27ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 29ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 104ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 59ms
     ✓ worker apply writes no row when the loop question was built for a different question count 49ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 143ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 29ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 27ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 28ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 27ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 30ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 29ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 31ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 28ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 39ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 69ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 90ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 64ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 81ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 80ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 77ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 69ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 71ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 48ms
     ✓ sets why to headless under GITHUB_ACTION 47ms
     ✓ refuses a point of another workflow or an unknown point 25ms
     ✓ refuses an empty or multi-line field and writes nothing 63ms
     ✓ exits 3 and writes nothing when the status file is missing 43ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 75ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 162ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 161ms
     ✓ accepts goal: evidence only for a goal under Project Goals 117ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 92ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 150ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 227ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 170ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 109ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 103ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 126ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 70ms
     ✓ record writes by worker on every row 64ms
     ✓ writes nothing and exits 0 for None. 57ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 54ms
     ✓ refuses a malformed assumed line and writes no row at all 53ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 33ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 162ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 54ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 110ms
     ✓ writes the loop answer alone on Try again 92ms
     ✓ writes no row for a hard blocker 92ms
     ✓ refuses a missing --point and writes nothing 33ms
     ✓ refuses a point outside build 30ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 26ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 82ms
     ✓ strict new recommendation checks preserve both historical pause layouts 329ms
     ✓ headless apply and record carry the step 191ms
     ✓ assumed grill rows keep each question's reason 52ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 293ms
     ✓ generated loop recommendations carry a deciding step 95ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 175ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 168ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 168ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 198ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 694ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 364ms
   ✓ bkit decisions route (24)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 1353ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 720ms
     ✓ route --rerun records Try again by owner with why rerun 234ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 230ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 351ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 315ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 342ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 327ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 353ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 245ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 251ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 349ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 330ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 300ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 205ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 276ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3035ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1774ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2088ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1438ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1790ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1042ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 546ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2016ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 741ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 483ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 82ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 160ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 231ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 167ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 283ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 459ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 269ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 579ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 187ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 186ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 201ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 177ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 149ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 214ms
     ✓ refuses to route a From: plan pause answered Stop 92ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 237ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 232ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 213ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 309ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 160ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 49ms
   ✓ bkit decisions apply --by=manager (14)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 86ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 38ms
     ✓ apply --by=manager refuses when no active marker lists the FID 57ms
     ✓ apply --by=manager needs --step and --goal at step 6 119ms
     ✓ apply --by=manager records Accept as Accept (assumed) 91ms
     ✓ apply --by=manager records a plan review's Accept and names ask:build.plan 93ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 91ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 112ms
     ✓ apply --by=manager refuses a question the owner already answered 99ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 55ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 168ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 147ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 137ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 52ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 57ms
     ✓ answers prints a manager answer inside a bound managed run 42ms
   ✓ bkit decisions counts in a bound managed run (11)
     ✓ counts shows who may answer each option in a bound managed run 87ms
     ✓ counts show is unchanged outside a managed run 66ms
     ✓ counts shows an unclassified pause as owner only 84ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 83ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 80ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 152ms
     ✓ counts shows only the owner command form for the host the run's host file names 86ms
     ✓ counts shows only the owner command form for the host the run's host file names 83ms
     ✓ check shows the same who-may-answer lines on resume 128ms
     ✓ check prints the same handover show on resume 188ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 124ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 166ms
   ❯ UNPROVEN attended worker guard and verified manager closures (8)
     × apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 156ms
     × apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 110ms
     × apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 116ms
     × decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items 90ms
     × mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 121ms
     × decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 105ms
     × decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 123ms
     × apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 213ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 8 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)
AssertionError: expected +0 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8582:39
    8580|       root,
    8581|     );
    8582|     expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS);
       |                                       ^
    8583|     expect(refused.json).toMatchObject({ hardBlockers: [1], recorded: …
    8584|     expect(answerRows(status)).toHaveLength(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8666:27
    8664|       root,
    8665|     );
    8666|     expect(r.code, r.err).toBe(0);
       |                           ^
    8667|     const rows = answerRows(status);
    8668|     expect(rows).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics
AssertionError: missing-proof: expected '[bkit-decisions] only the owner may a…' to contain '[bkit-decisions] Q1 Accept refused (m…'

- Expected
+ Received

- [bkit-decisions] Q1 Accept refused (missing-proof): owner only (workflow:build.test-exception) — next: escalate to --by=owner
+ [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
+

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8825:29
    8823|       expect(r.code, c.name).toBe(EXIT_OWNER_ONLY);
    8824|       expect(answerRows(status), c.name).toHaveLength(0);
    8825|       expect(r.err, c.name).toContain(
       |                             ^
    8826|         `[bkit-decisions] Q1 Accept refused (${c.cause}): owner only (…
    8827|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items
AssertionError: expected 'Who may answer:\nQ1: owner only (work…' to contain 'Q1: manager may answer A) Accept (ver…'

- Expected
+ Received

- Q1: manager may answer A) Accept (verified proof proof-live-1:
+ Who may answer:
+ Q1: owner only (workflow:build.test-exception).
+ Q2: owner only (workflow:build.test-exception).
+
+ Manager command:
+ "/Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history/node_modules/.bin/bkit" decisions apply --by=manager --file="/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-decisions-uKjko0/docs/plans/202610/logs/7-x/build-decision-1-1.md" --answer=Q{n}={letter} --step={1-6} --reason="{why}"
+ Owner command, Codex:
+ npx bkit decisions apply --by=owner --file="/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-decisions-uKjko0/docs/plans/202610/logs/7-x/build-decision-1-1.md" --answer=Q{n}={letter}
+ Owner command, Claude, Cursor, OpenCode and Antigravity:
+ "/Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history/node_modules/.bin/bkit" decisions apply --by=owner --file="/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-decisions-uKjko0/docs/plans/202610/logs/7-x/build-decision-1-1.md" --answer=Q{n}={letter}

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8848:18
    8846|     expect(r.code, r.err).toBe(0);
    8847|     const show = (r.json.show as string[]).join("\n");
    8848|     expect(show).toContain("Q1: manager may answer A) Accept (verified…
       |                  ^
    8849|     expect(show).toContain("Only the owner may answer B) Stop.");
    8850|     expect(show).toContain(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8937:29
    8935|       root,
    8936|     );
    8937|     expect(q1.code, q1.err).toBe(0);
       |                             ^
    8938|     const q2 = await run(
    8939|       ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8976:31
    8974|       root,
    8975|     );
    8976|     expect(mgr.code, mgr.err).toBe(0);
       |                               ^
    8977|
    8978|     const challengeFile = path.join(logs, "build-decision-1-2.md");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:9039:39
    9037|       root,
    9038|     );
    9039|     expect(applied.code, applied.err).toBe(0);
       |                                       ^
    9040|
    9041|     const bound = await run(["decisions", "answers", `--file=${file}`]…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd
AssertionError: [bkit-decisions] only the owner may answer: Q1 Accept: owner only (workflow:build.test-exception)
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:9095:27
    9093|       main,
    9094|     );
    9095|     expect(r.code, r.err).toBe(0);
       |                           ^
    9096|     expect(answerRows(status)[0]).toMatchObject({
    9097|       q: 1,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯


 Test Files  1 failed (1)
      Tests  8 failed | 271 passed (279)
   Start at  11:32:49
   Duration  51.87s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1jJ4lZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/summary.test.ts

Found 0 warnings and 0 errors.
Finished in 199ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/summary.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/summary.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts (150 tests | 1 failed) 723ms
   ✓ refOf (3)
     ✓ gives #N for a numeric issue segment 2ms
     ✓ gives the uppercase key for a prefixed issue segment 0ms
     ✓ gives no ref for a FID with no issue segment, or under no tracker 0ms
   ✓ buildSummary (102)
     ✓ renders build Skills section with per-group given and deduplicated read SKILL.md paths 9ms
     ✓ omits build Skills when ordinary build logs contain no skill evidence 1ms
     ✓ renders ship Pruned Skills section from ship-prune-skills.md 1ms
     ✓ puts a headingless skipped prune report under the Pruned Skills heading 0ms
     ✓ writes the header every reader expects, and the next step with the ref 1ms
     ✓ the summary lists tests that changed hands 1ms
     ✓ writes Publish: held when publish is false 0ms
     ✓ writes Publish: pr by default 0ms
     ✓ writes Docs: not synced on a held summary 0ms
     ✓ keeps the verdict and next step unchanged by publish 0ms
     ✓ a plan review resolved by its passing apply step leaves a passing summary and history 0ms
     ✓ a group check whose fix moved to a new group is resolved by the later whole-run checks 1ms
     ✓ a group check's CONCERNS is not cleared by the whole-run checks 1ms
     ✓ a build challenge cannot be cleared by unrelated fix tasks or a decision 1ms
     ✓ design clears only the review covered by a passing update 1ms
     ✓ plan clears only the review covered by a passing update 1ms
     ✓ does not inherit a previous summary verdict when recomputing resolved work 1ms
     ✓ retains unrelated concerns after resolving a review 0ms
     ✓ an update that applies critical review findings leaves only its optional concerns 0ms
     ✓ a spike's disproven claims can be addressed without hiding unsettled claims 1ms
     ✓ a spike FAIL before a design update that is not a PASS (5)
       ✓ a CONCERNS update answers the disproven claims and keeps unsettled claims as concerns 0ms
       ✓ a CONCERNS update with no unsettled claims leaves only its own concern 0ms
       ✓ a FAIL update leaves the spike failure 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is missing 0ms
       ✓ a CONCERNS update leaves the spike failure when `Unsettled` is empty 0ms
     ✓ retains remediation warnings and unrelated group failures after a verification PASS 1ms
     ✓ uses the latest verification and preserves earlier attempts in history 0ms
     ✓ resolves two challenge findings at one line through their own verified tasks 4ms
     ✓ a closed LOW deferral resolves its finding under the title key or a location-only key 2ms
     ✓ resolves challenge findings only through their matching round's verified tasks 11ms
     ✓ a later verification covering the complete plan resolves its currency findings 1ms
     ✓ a group's failed execution stays unresolved when verification still has concerns 1ms
     ✓ a group's gaps fix FAIL resolved by that group's later PASS verify is historical 1ms
     ✓ a holistic gaps fix FAIL resolved by a later PASS holistic verify is historical 1ms
     ✓ a red holistic gate (2)
       ✓ a red holistic gate is resolved by a later passing Step 12 run 0ms
       ✓ a red holistic gate with no later passing Step 12 run stays a finding 0ms
     ✓ a fix round answered by the gate re-run (12)
       ✓ a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly 5ms
       ✓ a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly 3ms
       ✓ a gate re-run answered by owner with why rerun resolves the failed gate 1ms
       ✓ a gate re-run answered by manager with why rerun resolves the failed gate 1ms
       ✓ keeps a fix round red when a retry lacks a qualifying pause or a direct passing gate for that attempt 18ms
       ✓ a holistic fix round FAIL is answered by the holistic gate passing on the re-run 1ms
       ✓ a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run 1ms
       ✓ a fix round FAIL whose pause saw source change, or recorded no source-changed fact, stays FAIL 1ms
       ✓ a pause for the other loop, a gate whose last run is not a clean PASS, or a re-run before the fix round leaves the FAIL 2ms
       ✓ a fix round FAIL with no later passing gate, or a pause not closed by the re-run, stays FAIL 1ms
       ✓ a group fix round FAIL followed by another group's passing gate stays FAIL 2ms
     ✓ a holistic pause (5)
       ✓ an all-Accept holistic pause settles the holistic FAIL before it 2ms
       ✓ an all-Accept holistic pause with a Decide loop question settles the holistic FAIL 2ms
       ✓ a holistic pause with a Fix now item settles nothing 1ms
       ✓ buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items 2ms
       ✓ a holistic pause settled by an accepted pause resolves the whole-run failed rows before it 2ms
     ✓ a later PASS whole-plan verify resolves a group's failed execution and gaps fix 1ms
     ✓ a later passing test run resolves a failed test-failure fix 1ms
     ✓ a test-fix FAIL resolved by a later passing test run on the same scope is historical 1ms
     ✓ a debug fix FAIL resolved by a later passing debug test run is historical 1ms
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
     ✓ prints plans with covered workstreams 1ms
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
     ✓ lists each sub-bullet of a nested TEST EXCEPTION field with its task and reason 1ms
     ✓ renders unfilled project docs with path, state, and templates action line and omits section when empty 1ms
     ✓ counts a lettered Accept decision as accepted at the Decision Pause 0ms
     ✓ an uncounted VERIFY_GAPS pause from verify in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted TESTS_LOOP pause from tests in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q2 0ms
     ✓ an uncounted CHALLENGE pause from challenge in a run the engine marked is listed as no decision recorded only when the resume reads it: numbered from Q1 0ms
     ✓ buildSummary reads a lettered decision in a per-line file as Accept 0ms
     ✓ a verify pause's group (11)
       ✓ a verify pause's Fix now group is resolved once each fix task is verified 2ms
       ✓ a verify pause before the round limit resolves its Fix now group the same way 1ms
       ✓ a verify pause clears its group's FAIL only when every item is answered 1ms
       ✓ a Fix now item clears its group's FAIL only through a ticked task its own group verified after the pause 3ms
       ✓ a verify pause clears only the group its Group header names 1ms
       ✓ a Fix now item without a Fix task line or naming a missing task keeps its group's FAIL 3ms
       ✓ a paused group's CONCERNS rows stay concerns after its Fix now task is verified 1ms
       ✓ a holistic or challenge decision file clears no group rows 1ms
       ✓ a group that paused more than once is settled by its latest qualifying decision 2ms
       ✓ an Accept-only verify pause resolves its group's FAIL rows before the pause 2ms
       ✓ a verify pause settled by an accepted pause resolves the same failed rows as the two blocks it replaces 2ms
     ✓ renders Manager Unsticks section with episode count, effort/model before and after, files, and why, and omits it when none exist 1ms
     ✓ groups multi-commit episodes once and excludes owner-directed fixes from Manager Unsticks 1ms
   ❯ buildSummary (45)
     ✓ puts Decisions Taken Without You right after the Verdict block in every workflow 1ms
     ✓ reads None when the run took no choice without the owner 0ms
     ✓ renders a build row with its point, choice, reason, why, runtime and file 1ms
     ✓ a choice line names who decided before how 0ms
     ✓ a manager answer in a managed run reaches the build summary 0ms
     ✓ marks a build row that needs confirmation 0ms
     ✓ renders a grill row as the design assumes 0ms
     ✓ renders a settled-question row with its evidence and keeps a PASS run at PASS 0ms
     ✓ decisions taken without you print the step 1ms
     ✓ agent-written decision rows are listed for the owner 0ms
     ✓ reports unavailable linkage for unlinked agent ledger rows without listing them 0ms
     ✓ lists automatic Fix now and Try again rows and keeps the verdict PASS 0ms
     ✓ lists a headless Fix now once after its fix task is recorded 1ms
     ✓ makes a design CONCERNS for assumed grill answers 0ms
     ✓ lists build's assumed accepts once, not under Risks and Action Items 1ms
     ✓ lists legacy assumed accepts when no row covers them 1ms
     ✓ unreviewed and legacy assumed summaries retain concerns without promising ship questions 1ms
     ✓ lists a union-merged duplicate row once 0ms
     ✓ ship lists the feature's earlier design, build and debug rows 0ms
     ✓ ship gives each rolled-up assumed accept its state at ship 2ms
     ✓ ship lists unconfirmed items in the section with no separate heading 0ms
     ✓ lists a rolled-up grill row and keeps a PASS ship at PASS 0ms
     ✓ ship reports state unknown, not confirmed, for an assumed accept no answer row settles 1ms
     ✓ a manager Accept is listed as assumed, not confirmed by you, at ship 1ms
     ✓ ship renders state unknown for a rolled-up build row whose decision file is gone 0ms
     ✓ plan review verdict and Decisions Taken Without You (11)
       ✓ holds build verdict at CONCERNS and leads with Built from a plan you haven't reviewed when no owner answer exists 2ms
       ✓ allows build verdict PASS when a real From: plan build-decision artifact has an owner decision-answer row 1ms
       ✓ a manager-answered item keeps the verdict at CONCERNS 1ms
       ✓ lists unreviewed plan under Decisions Taken Without You even when boxes in the plan are ticked 0ms
       ✓ ship summary does not flag an earlier assumed PLAN_REVIEW pause when a later PLAN_REVIEW pause is owner-confirmed 11ms
       ✓ does not claim ship asks for confirmation in build summary once owner confirmed an assumed build.plan review 1ms
       ✓ buildSummary preserves Q2 assumed or accepted items on a PLAN_REVIEW decision file 1ms
       ✓ stateAtBuild and stateAtShip do not claim owner confirmation when owner answered Stop over an assumed PLAN_REVIEW 2ms
       ✓ ship summary does not print Not confirmed at ship for an earlier suppressed PLAN_REVIEW choice row when a later PLAN_REVIEW is owner-confirmed 1ms
       ✓ build summary does not print ship asks for an earlier assumed PLAN_REVIEW choice row when a later PLAN_REVIEW pause is owner-confirmed 1ms
       ✓ stateAtBuild does not report Confirmed by you when owner answers Stop on an assumed build.plan pause 1ms
     ✓ buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain 2ms
     ✓ buildSummary does not stay PASS when an unsettled HIGH or CRITICAL finding has a verified task without a red test 4ms
     ✓ buildSummary uses later-round finding checks to settle round-1 CRITICAL findings and deduplicates cross-round lists 2ms
     ✓ plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL 38ms
     ✓ design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions 36ms
     ✓ plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step 73ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 360ms
     ✓ renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds 27ms
     × buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/summary.test.ts > buildSummary > buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed
AssertionError: expected 'CONCERNS' to be 'PASS' // Object.is equality

Expected: "PASS"
Received: "CONCERNS"

 ❯ .bkit/core/engine/commands/workflow/summary.test.ts:4837:29
    4835|       }),
    4836|     );
    4837|     expect(shipRes.verdict).toBe("PASS");
       |                             ^
    4838|     expect(shipRes.reasons).toEqual([]);
    4839|     const section = decisionsSection(shipRes.markdown);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 149 passed (150)
   Start at  11:33:44
   Duration  1.67s (tests 56%, transform 23%, import 17%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-w64oPc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 183ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (31 tests | 3 failed) 244ms
   ✓ managed-run ask-point authority (27)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 11ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 13ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 19ms
     ✓ plan review is owner-only only when saved ask is enabled 8ms
     ✓ ship and local landing report assumptions without another question 5ms
     ✓ local landing claims a deferral only where a command writes it 4ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 5ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 8ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 15ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 17ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 3ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 13ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 26ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 3ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 15ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 1ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 1ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 5ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 0ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 4ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 20ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 3ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 1ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 0ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 3ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 1ms
   ❯ who-may-answer points (4)
     ✓ the engine's who-may-answer points match the authority table groups 3ms
     × workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4 9ms
     × bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers 2ms
     × Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4
AssertionError: expected undefined to deeply equal { Object (UNPROVEN) }

- Expected:
{
  "UNPROVEN": "workflow:build.test-proof-equivalent",
}

+ Received:
undefined

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2628:40
    2626|
    2627|   it("workflow:build.test-proof-equivalent is classified in Group 2 ac…
    2628|     expect(MANAGER_CONDITIONAL_POINTS).toEqual({
       |                                        ^
    2629|       UNPROVEN: "workflow:build.test-proof-equivalent",
    2630|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers
AssertionError: expected '   - **If** `PAUSE_QUESTION` = `UNPRO…' to match /Task \{(?:task|N)\} — \{test\} :: \{(…/

- Expected:
/Task \{(?:task|N)\} — \{test\} :: \{(?:name|testName)\}/

+ Received:
"   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2668:30
    2666|     );
    2667|     expect(unprovenRuleLine).toBeDefined();
    2668|     expect(unprovenRuleLine).toMatch(/Task \{(?:task|N)\} — \{test\} :…
       |                              ^
    2669|
    2670|     expect(buildMd).toMatch(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION
AssertionError: expected [ { …(5) }, { …(5) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "detail": "- **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → route to step 4 (manager may close live-verified proofs via `decisions apply`).",
+     "file": ".bkit/core/workflows/bkit-build.md",
+     "invariant": "Group 4 surface delegates authority via \"manager\"",
+     "point": "workflow:build.test-exception",
+     "recovery": "Keep workflow:build.test-exception strictly owner-only in .bkit/core/workflows/bkit-build.md with no manager delegation.",
+   },
+   {
+     "detail": "- **Accept (verified)** (written by a manager with a live verified test proof) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`.",
+     "file": ".bkit/core/workflows/bkit-build.md",
+     "invariant": "Group 4 surface delegates authority via \"manager\"",
+     "point": "workflow:build.test-exception",
+     "recovery": "Keep workflow:build.test-exception strictly owner-only in .bkit/core/workflows/bkit-build.md with no manager delegation.",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2693:61
    2691|       { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: allowedConten…
    2692|     ]);
    2693|     expect(findGroup4DelegationViolations(allowedSurfaces)).toEqual([]…
       |                                                             ^
    2694|
    2695|     const forbiddenContent = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 28 passed (31)
   Start at  11:33:47
   Duration  809ms (tests 54%, transform 29%, setup 8%, import 8%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UNJSTK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
