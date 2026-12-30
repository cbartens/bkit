Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps named env files, key files and the other CI and deployment files" | red | failure: config/prod.env: expected 'manager' to be 'owner' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "host permission and hook registration files stay with the owner" | red | failure: .bkit/shared/.claude/settings.json: expected 'manager' to be 'owner' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses a host permission or hook registration file" | red | failure: .bkit/shared/.claude/settings.json: : expected +0 to be 7 // Object.is equality |
| 17 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "CI, deployment and secret files of other common hosts stay with the owner" | red | failure: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the owner keeps the CI, secret and script files that the landing review of group 2 listed" | red | failure: .travis.yml: expected 'manager' to be 'owner' // Object.is equality |
| 19 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise" | red | failure: .bkit/core/.bkit/workflows.md: Fix now group: expected '4' to be '2' // Object.is equality |
| 19 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "a failed word check names the manager's share of a raise" | red | failure: expected '[bkit:text:ceiling] FAIL\nworkflows: …' to match /the manager may/ |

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

 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts (131 tests | 4 failed) 900ms
   ✓ openDecision parses Holistic attempt from a holistic pause header for gateRerun resume 6ms
   ✓ openDecision preserves same-attempt holistic pauses and same-second headerless pauses 5ms
   ✓ decision file readers (5)
     ✓ an existing CHANGED_TESTS pause remains readable after the summary stops creating it 2ms
     ✓ decisionHeader reads the header block only, first value winning 0ms
     ✓ parseDecisionItems reads each item's number, title and answer 1ms
     ✓ optionAnswer turns a letter reply into the option it names 0ms
     ✓ undecidedBesidesLoop leaves the loop question out of the undecided list 1ms
   ✓ decision file readers (7)
     ✓ decisionItems reads the loop question and progress from the engine file 1ms
     ✓ a counted file holding its own Status and Decision lines reads no answer, a row's included, until they are gone 2ms
     ✓ an owner's Fix now in the decision file wins over an engine Accept (assumed) 1ms
     ✓ an owner's answer in the decision file wins over an engine line applied without asking 1ms
     ✓ decisionItems reads an old single-file layout like parseDecisionItems 1ms
     ✓ openDecision reads Gate and Source changed from the engine file's header 1ms
     ✓ a pause whose loop answer is Try again reads DECIDED 2ms
   ✓ gateRerun (8)
     ✓ re-runs a red-gate pause laid out in two files 2ms
     ✓ is true for an open red-gate pause whose only undecided question is the loop question 0ms
     ✓ is false for a gate that is not red 0ms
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
     ✓ an orchestrator question answered Try again leaves the pause open while another question waits 1ms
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
     ✓ an agent-written file no decision row names, in a run the engine marked, settles nothing 5ms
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
     ✓ settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks 4ms
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 76ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 56ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 40ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 52ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 126ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 96ms
     ✓ sourceChangedSinceVerify reads unknown when no commit holds the verify row 34ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 144ms
   ✓ hasOwnerPlanReview (5)
     ✓ hasOwnerPlanReview returns false for ticked plan boxes with no owner decision-answer row and tolerates malformed status.jsonl 4ms
     ✓ hasOwnerPlanReview returns true after owner records a decision-answer row from build or ship even if an earlier headless row was assumed 1ms
     ✓ hasOwnerPlanReview returns false when owner picks a non-Accept option on Q1 1ms
     ✓ hasOwnerPlanReview returns false for mismatched headers such as From verify with Question PLAN_REVIEW 1ms
     ✓ suppressedPlanReviewFiles and hasOwnerPlanReview do not call read with empty string when statusRel is empty 2ms
   ❯ whoMayAnswer (23)
     ✓ a verify loop question is the manager's for every option 5ms
     ✓ a verify gap is the manager's to fix and the owner's to accept 1ms
     ✓ a challenge Accept is the manager's for MEDIUM and the owner's for HIGH 4ms
     ✓ whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example 1ms
     ✓ a challenge finding with no readable severity is the owner's to accept 2ms
     ✓ an item with no recommended option is the owner's for every option 1ms
     ✓ a Sensitive files item is the owner's for every option 1ms
     ✓ a plan review's Accept is the manager's and names ask:build.plan 1ms
     ✓ a protected-file fix that no earlier decision covers goes to the manager 1ms
     ✓ a plan review that lists protected changes goes to the manager 7ms
     ✓ CI, environment, serious findings and verify gaps stay with the owner 2ms
     ✓ release, deployment, infrastructure and repository-access files stay with the owner 15ms
     ✓ the owner keeps every release, deployment, infrastructure, CI and secret file the landing review listed 20ms
     × the owner keeps named env files, key files and the other CI and deployment files 30ms
     × host permission and hook registration files stay with the owner 18ms
     × CI, deployment and secret files of other common hosts stay with the owner 16ms
     × the owner keeps the CI, secret and script files that the landing review of group 2 listed 20ms
     ✓ an unknown pause question is the owner's and reads unclassified 1ms
     ✓ each owner-only pause question names its table point 2ms
     ✓ whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files 1ms
     ✓ whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only 4ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only 1ms
     ✓ whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only 2ms
   ✓ UNPROVEN canonical titles and history-equivalent test proofs (8)
     ✓ newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName 1ms
     ✓ checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers 1ms
     ✓ whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof 2ms
     ✓ whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits 2ms
     ✓ whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none 4ms
     ✓ whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only 1ms
     ✓ unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal 2ms
     ✓ whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only 1ms
   ✓ planReviewSensitiveChanges (10)
     ✓ keeps continuation lines when Sensitive-file changes starts inline on the label line 0ms
     ✓ stops before inline closing notes, Accept approves notes, and blank lines, and returns null for None 0ms
     ✓ planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes 0ms
     ✓ approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions 2ms
     ✓ approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line 1ms
     ✓ approvedPlanReviewSensitiveChanges and planUntickedSensitiveChanges resolve Plan: against the decision checkout root and fall back to flat plan.md 2ms
     ✓ checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels 2ms
     ✓ planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative 1ms
     ✓ PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references 1ms
     ✓ checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative 0ms
   ✓ planReviewSensitiveChanges lists a None that names an exception 1ms
   ✓ planReviewSensitiveChanges lists a None that goes on to limit itself 0ms
   ✓ planReviewSensitiveChanges reads only and but later in an explanation as none 0ms
   ✓ sensitive-file list shown whole (3)
     ✓ shows and approves a fenced diff, and refuses a cut question 2ms
     ✓ shows and approves a bold subheading, and refuses a cut question 1ms
     ✓ shows and approves an explained None followed by a comment, and refuses a cut question 1ms
   ✓ the questionHash of a plan review answer (8)
     ✓ openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list 2ms
     ✓ a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows 3ms
     ✓ the newest plan review answer decides when the question returns to an earlier accepted list 1ms
     ✓ a question returning to the first of two accepted lists reads as unanswered 1ms
     ✓ an answer without a questionHash counts only for a plan review with no Sensitive-file changes label 2ms
     ✓ a Sensitive-file changes label after the first option line is refused and never approved 1ms
     ✓ an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone 2ms
     ✓ checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: config/prod.env: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: config/prod.env: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .aws/credentials: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .aws/credentials: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .travis.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .travis.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .buildkite/pipeline.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: .buildkite/pipeline.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: cloudbuild.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: cloudbuild.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: config/master.key: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: config/master.key: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: certs/server.pem: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: certs/server.pem: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: id_rsa: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[19/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: id_rsa: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[20/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: service-account.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[21/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: service-account.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[22/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: bin/deploy: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[23/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: bin/deploy: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[24/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: Procfile: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[25/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: Procfile: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[26/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: render.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[27/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: render.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[28/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: Pulumi.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[29/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps named env files, key files and the other CI and deployment files
AssertionError: Pulumi.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1803:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[30/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.claude/settings.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[31/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.claude/settings.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[32/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.cursor/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[33/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.cursor/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[34/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.cursor/cli.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[35/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.cursor/cli.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[36/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.codex/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[37/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.codex/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[38/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.codex/rules/bkit.rules: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[39/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.codex/rules/bkit.rules: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[40/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.opencode/opencode.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[41/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.opencode/opencode.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[42/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.agents/plugins/bkit/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[43/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .bkit/shared/.agents/plugins/bkit/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[44/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .claude/settings.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[45/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .claude/settings.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[46/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .cursor/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[47/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .cursor/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[48/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .cursor/cli.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[49/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .cursor/cli.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[50/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .codex/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[51/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .codex/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[52/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .codex/rules/bkit.rules: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[53/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .codex/rules/bkit.rules: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[54/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .opencode/opencode.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[55/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .opencode/opencode.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[56/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .agents/plugins/bkit/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[57/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > host permission and hook registration files stay with the owner
AssertionError: .agents/plugins/bkit/hooks.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1835:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[58/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[59/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[60/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: .drone.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[61/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: .drone.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[62/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: buildspec.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[63/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: buildspec.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[64/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: railway.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[65/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: railway.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[66/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: firebase.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[67/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: firebase.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[68/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: cdk.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[69/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: cdk.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[70/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: charts/app/values.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[71/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: charts/app/values.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[72/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: config/deploy.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[73/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: config/deploy.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[74/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: tools/deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[75/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: tools/deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[76/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: config/secret.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[77/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: config/secret.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[78/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: .sops.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[79/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > CI, deployment and secret files of other common hosts stay with the owner
AssertionError: .sops.yaml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1840:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[80/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .travis.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[81/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .travis.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[82/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[83/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bitbucket-pipelines.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[84/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .buildkite/: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[85/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .buildkite/: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[86/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .drone.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[87/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .drone.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[88/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: secret.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[89/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: secret.json: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[90/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: config/secret.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[91/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: config/secret.yml: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[92/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .secrets: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[93/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: .secrets: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[94/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: certs/server.pem: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[95/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: certs/server.pem: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[96/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: config/master.key: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[97/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: config/master.key: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[98/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: id_rsa: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[99/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: id_rsa: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[100/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: id_ed25519: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[101/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: id_ed25519: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[102/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[103/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[104/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bin/deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[105/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bin/deploy.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[106/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: release.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[107/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: release.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[108/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bin/release.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1794:79
    1792|         items: [protectedItem(2, file)],
    1793|       });
    1794|       expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by…
       |                                                                               ^
    1795|       const review = listingReview(`\`${file}\` — change it`);
    1796|       expect
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[109/110]⎯

 FAIL  .bkit/core/engine/commands/workflow/open-decision.test.ts > whoMayAnswer > the owner keeps the CI, secret and script files that the landing review of group 2 listed
AssertionError: bin/release.sh: expected 'manager' to be 'owner' // Object.is equality

Expected: "owner"
Received: "manager"

 ❯ expectOwnerOnly .bkit/core/engine/commands/workflow/open-decision.test.ts:1798:10
    1796|       expect
    1797|         .soft(whoMayAnswer(review.read, review.rel, review.item(1), "A…
    1798|         .toBe("owner");
       |          ^
    1799|     }
    1800|   };
 ❯ .bkit/core/engine/commands/workflow/open-decision.test.ts:1867:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[110/110]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 127 passed (131)
   Start at  04:21:10
   Duration  1.10s (tests 90%, import 4%, transform 4%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-lkVopV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (343 tests | 1 failed) 15055ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 45ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 6ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 28ms
     ✓ decisions skip exits 1 when the Source changed header is missing 27ms
     ✓ decisions skip exits 1 when an item is not Accept 36ms
     ✓ decisions skip exits 1 when the loop question is not Decide 37ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 26ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 73ms
     ✓ decisions skip exits 2 for a missing file 6ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 29ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 29ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 27ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 30ms
     ✓ apply --by=worker leaves a Recommended: none item for the owner 20ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 40ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ apply --by=worker records by worker with why ask:false at an ask:false point 26ms
     ✓ apply --by=worker records why headless in a headless run 27ms
     ✓ apply --by=worker refuses an ask:true point in an attended run 11ms
     ✓ apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner 13ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 5ms
     ✓ apply refuses a retired --by value and names owner, manager and worker 5ms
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
     ✓ pending lists each assumed Accept nobody confirmed 30ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 56ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 21ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 32ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 21ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 29ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 45ms
     ✓ pending --defer keeps the answer and marks it needs-decision 45ms
     ✓ --defer letters the options in the deferral row 41ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 34ms
     ✓ refuses a malformed --month 7ms
   ✓ bkit decisions check (13)
     ✓ refuses a question without lettered options, naming it 5ms
     ✓ refuses Q1 when the engine file holds the loop question 5ms
     ✓ refuses a question line written with an en dash, naming the line 5ms
     ✓ refuses a question whose bold closes before the colon, naming the line 5ms
     ✓ decisions check refuses a verify or holistic pause without its attempt line 15ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 6ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 5ms
     ✓ accepts a correctly written question numbered Q10 9ms
     ✓ refuses a file with no question when the engine file holds no loop question 6ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 15ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 5ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 8ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 19ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 22ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 21ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 8ms
     ✓ check returns no loop display for a bare counts row 8ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 5ms
     ✓ counts appends a separate row when the last status line has no final newline 14ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 17ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 169ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 88ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 28ms
     ✓ counts does not promise a fix when no failing test fails on the base 17ms
     ✓ counts does not claim progress on a first round 17ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 61ms
     ✓ carries the attempt, max and progress numbers in the row's loop 17ms
     ✓ recommends Decide when the last round changed no source 60ms
     ✓ recommends Try again when the last round made progress 72ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 16ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 17ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 59ms
     ✓ prints the attempt, progress, base and loop question lines in show 18ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 17ms
     ✓ holistic limit pause prints the rounds run, never above max 17ms
     ✓ prints the group gate's failing tests per round for the verify loop 17ms
     ✓ --loop on an unknown trend says the limit is used up 18ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 17ms
     ✓ base check all in adopt mode adds the merge sentence 34ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 17ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 17ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 17ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 18ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 34ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 28ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 14ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 14ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 16ms
     ✓ base check all says a gate still red after resume comes from this branch 16ms
     ✓ base check some names the split 17ms
     ✓ base check none keeps the trend and names the branch 17ms
     ✓ base check unknown keeps the trend and says why 16ms
     ✓ Try again is offered for every base verdict 127ms
     ✓ base check prints how many failing tests are also red on base 32ms
     ✓ a missing or malformed base check is a usage error that names the problem 11ms
     ✓ --loop needs --file 5ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 28ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 20ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 10ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 12ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 11ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 32ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 32ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 31ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 28ms
     ✓ --answer with --fix-task still requires --by=owner 10ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 29ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 5ms
     ✓ refuses an --answer that is not Q{n} and an option letter 12ms
     ✓ refuses --reason as an unknown flag 26ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 40ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ exits non-zero on a decision file with no readable question 10ms
   ✓ bkit decisions apply --by=worker (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 11ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 6ms
     ✓ prints an old single-file decision's in-file answers 6ms
   ✓ a pause file and its decision-counts row (31)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 15ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 17ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 23ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 21ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 21ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 40ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 26ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and a worker never answers its hard blocker 26ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 6ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 6ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, with no loop 23ms
     ✓ worker apply writes no row for a recommendation decisions check refuses, on a loop pause 14ms
     ✓ worker apply writes no row when the loop question was built for a different question count 12ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 36ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 5ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 5ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 5ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 5ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 6ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 6ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 6ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 6ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 10ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 15ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 19ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 15ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 22ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 14ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 23ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 18ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 17ms
   ✓ bkit decisions record (16)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 12ms
     ✓ sets why to headless under GITHUB_ACTION 11ms
     ✓ refuses a point of another workflow or an unknown point 10ms
     ✓ refuses an empty or multi-line field and writes nothing 15ms
     ✓ exits 3 and writes nothing when the status file is missing 9ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 15ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 34ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 34ms
     ✓ accepts goal: evidence only for a goal under Project Goals 21ms
     ✓ records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 23ms
     ✓ refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 28ms
     ✓ refuses settled-questions files with subheadings or an empty section instead of silently exiting 0 31ms
     ✓ refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding 21ms
     ✓ redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo 17ms
     ✓ refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR 20ms
     ✓ refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors 23ms
   ✓ bkit decisions record --from-grill (8)
     ✓ writes one row per assumed grill answer, each needing confirmation 12ms
     ✓ record writes by worker on every row 11ms
     ✓ writes nothing and exits 0 for None. 9ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 10ms
     ✓ refuses a malformed assumed line and writes no row at all 10ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 15ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 32ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 11ms
   ✓ bkit decisions apply --by=worker (6)
     ✓ writes one auto-decision row per item it settles 28ms
     ✓ writes the loop answer alone on Try again 24ms
     ✓ writes no row for a hard blocker 24ms
     ✓ refuses a missing --point and writes nothing 5ms
     ✓ refuses a point outside build 6ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 5ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 17ms
     ✓ strict new recommendation checks preserve both historical pause layouts 78ms
     ✓ headless apply and record carry the step 46ms
     ✓ assumed grill rows keep each question's reason 11ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 62ms
     ✓ generated loop recommendations carry a deciding step 20ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 38ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 38ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 40ms
     ✓ a live-session apply --by=worker on a pause whose loop already took an automatic Stop asks instead of stopping again 48ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 126ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 68ms
   ✓ bkit decisions route (29)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 263ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 127ms
     ✓ route --rerun records Try again by owner with why rerun 46ms
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 48ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 72ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 61ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 67ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 59ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 61ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 39ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 48ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 61ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 62ms
     ✓ route --rerun refuses with exit 6 a red pause that gained a Source changed: header line after the check 60ms
     ✓ route --rerun refuses with exit 6 a pause no decision-counts row names 39ms
     ✓ a manager Try again at a used-up verify loop grants one more fix round 63ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 584ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 231ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 111ms
     ✓ decisions counts does not promise a raised round that counters progress would run at normal 72ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 785ms
     ✓ decisions route grants a verify allowance for rounds that only restored loosened tests, and Try again gives exactly one more round 58ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 314ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 379ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 250ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 295ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 163ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 107ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 333ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 98ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (4)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 51ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 13ms
     ✓ decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 27ms
     ✓ decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round 37ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (10)
     ✓ decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED 24ms
     ✓ decisions route routes to stop on UNSETTLED Stop and grants nothing headless 48ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 71ms
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 subStep 5 49ms
     ✓ decisions route follows the owner's recorded answer in a headless run 98ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 106ms
     ✓ decisions route stays idempotent and keeps route challenge when retried on an UNSETTLED pause after allowance-granted 28ms
     ✓ decisions route stops UNSETTLED when the routed pause lacks owner approval even if another pause matches continuedByOwner 34ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 40ms
     ✓ apply --by=manager refuses an owner-only pause and route still waits for the owner 44ms
   ✓ From: plan Decision Pause routing and deferral (9)
     ✓ routes a settled From: plan pause to build-plan-current 37ms
     ✓ decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision 50ms
     ✓ refuses to route a From: plan pause answered Stop 21ms
     ✓ decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause 50ms
     ✓ decisions apply --by=owner from main checkout on an external worktree decision file records a worktree-relative file path in status.jsonl 38ms
     ✓ decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop 52ms
     ✓ refuses to route a From: plan pause answered Reject or marked rejected 63ms
     ✓ owner --answer=Fix now over an assumed Accept clears assumed without setting rejected: true 36ms
     ✓ refuses and redacts SPA hash-route credentials and fragment credentials before a question mark 10ms
   ✓ bkit decisions apply --by=manager (42)
     ✓ apply --by=manager answers a verify loop question in a bound managed run 21ms
     ✓ apply --by=manager in a bound managed run refuses with exit 6 a pause no decision-counts row names 13ms
     ✓ apply --by=manager refuses when no active marker lists the FID 21ms
     ✓ apply --by=manager needs --step and --goal at step 6 36ms
     ✓ apply --by=manager records Accept as Accept (assumed) 23ms
     ✓ apply --by=manager records a plan review's Accept and names ask:build.plan 21ms
     ✓ apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH 21ms
     ✓ apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding 28ms
     ✓ apply --by=manager refuses a question the owner already answered 22ms
     ✓ apply --by=manager writes no row when one answer in the call is owner only 14ms
     ✓ apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause 35ms
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 28ms
     ✓ apply --by=manager refuses a question whose recorded answer already carries a fix task 35ms
     ✓ apply --by=manager refuses a pause a build-decision row already routed 13ms
     ✓ apply --by=manager records a protected edit that carries out an owner decision 25ms
     ✓ apply --by=manager takes a protected edit with both the owner's words and the link or neither 42ms
     ✓ apply --by=manager refuses a carried-out decision outside a bound managed run 20ms
     ✓ apply --by=manager refuses a CI workflow or environment file even with a decision 26ms
     ✓ apply --by=manager takes a review finding held only by the protected file 18ms
     ✓ a carried-out decision never unlocks Accept or another owner-only question 26ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 87ms
     ✓ apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence 29ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 39ms
     ✓ apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file 26ms
     ✓ apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files 153ms
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 42ms
     ✓ apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause 31ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 54ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 50ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 198ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 304ms
     ✓ apply --by=manager refuses an answer with no runner-up 27ms
     ✓ apply --by=manager refuses a ruling-out step while another option is left 81ms
     ✓ apply --by=manager refuses an answer that does not say what it overturns 27ms
     ✓ apply --by=manager sends an answer that overturns a decision to the owner 13ms
     ✓ apply --by=manager records a protected fix that no earlier decision covers 20ms
     ✓ apply --by=manager refuses a guard fix when a must-block case changed or went 164ms
     ✓ apply --by=manager accepts a guard fix that only adds must-block cases 62ms
     ✓ namesGuardFile finds a guard file named by a glob or brace pattern 0ms
     ✓ apply --by=manager refuses a guard fix with no must-block cases to compare 39ms
     ✓ apply --by=manager compares the cases when the question names only a case file or the hook folder 510ms
     ✓ apply --by=manager refuses a guard fix when a line of shell-permissions.test.ts went 58ms
   ✓ bkit decisions answers for a manager answer (2)
     ✓ answers nulls a manager answer outside an active managed run and flags it 16ms
     ✓ answers prints a manager answer inside a bound managed run 10ms
   ✓ bkit decisions counts in a bound managed run (12)
     ✓ counts shows who may answer each option in a bound managed run 25ms
     ✓ counts show is unchanged outside a managed run 17ms
     ✓ counts shows an unclassified pause as owner only 19ms
     ✓ counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items 37ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 19ms
     ✓ counts shows the manager command and both owner command forms with the absolute decision file path 18ms
     ✓ counts handover show holds no absolute checkout path in a bound managed run 33ms
     ✓ counts shows only the owner command form for the host the run's host file names 19ms
     ✓ counts shows only the owner command form for the host the run's host file names 19ms
     ✓ check shows the same who-may-answer lines on resume 27ms
     ✓ check prints the same handover show on resume 41ms
     ✓ counts and check write no absolute checkout path to the decision file or the status log in a bound managed run 27ms
   ✓ bkit decisions counts in a linked worktree (1)
     ✓ counts in a linked worktree prints the owner command with the main checkout's bkit path 32ms
   ❯ bkit decisions record --workflow=debug --by=manager (11)
     ✓ enforces active managed run, owner-only evidence, and CI/env/secrets refusal before recording 38ms
     × record --by=manager refuses a host permission or hook registration file 136ms
     ✓ decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions 56ms
     ✓ decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal 32ms
     ✓ decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout 36ms
     ✓ decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose 33ms
     ✓ decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose 57ms
     ✓ apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows 68ms
     ✓ decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf 21ms
     ✓ record --by=manager needs a runner-up and what it overturns 34ms
     ✓ record --by=manager approves a debug edit without an owner's words 14ms
   ✓ UNPROVEN attended worker guard and verified manager closures (12)
     ✓ apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 84ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 36ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 155ms
     ✓ decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items 20ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 55ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 72ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 49ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 48ms
     ✓ verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check 38ms
     ✓ apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk 29ms
     ✓ apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes 33ms
     ✓ apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks 73ms
   ✓ PLAN_REVIEW sensitive-file authorization (5)
     ✓ owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits 113ms
     ✓ whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions 20ms
     ✓ whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes 40ms
     ✓ decisions answers, check, apply --by=worker and route resolve Plan: against the decision checkout root when build.plan.ask is false 52ms
     ✓ decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses 123ms
   ✓ sensitive-file list in decisions check and apply (2)
     ✓ lets a worker accept a plan whose list is an explained None 41ms
     ✓ refuses a question that omits a fenced diff 21ms
   ✓ the questionHash of a plan review answer (7)
     ✓ an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question 49ms
     ✓ an owner Accept does not approve a PLAN_REVIEW list written after it 62ms
     ✓ decisions apply stores the questionHash of a plan review for owner, manager and worker answers 97ms
     ✓ an owner Stop on a plan review stands after the question is reworded and a headless worker answers it 39ms
     ✓ an owner rejection at ship stands after the plan review question is reworded 42ms
     ✓ line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are 20ms
     ✓ decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list 17ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.claude/settings.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.cursor/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.cursor/cli.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.codex/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.codex/rules/bkit.rules: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.opencode/opencode.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .bkit/shared/.agents/plugins/bkit/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .claude/settings.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .cursor/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .cursor/cli.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .codex/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .codex/rules/bkit.rules: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .opencode/opencode.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: .agents/plugins/bkit/hooks.json: : expected +0 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10645:60
    10643|     for (const target of [...hostFiles.map((file) => `.bkit/shared/${f…
    10644|       const denied = await approve(target);
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
       |                                                            ^
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/15]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record --workflow=debug --by=manager > record --by=manager refuses a host permission or hook registration file
AssertionError: expected [ …(14) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.claude/settings.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.cursor/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.cursor/cli.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.codex/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.codex/rules/bkit.rules",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.opencode/opencode.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .bkit/shared/.agents/plugins/bkit/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .claude/settings.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .cursor/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .cursor/cli.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .codex/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .codex/rules/bkit.rules",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .opencode/opencode.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+   {
+     "assumed": false,
+     "at": "2026-12-30T04:21:26Z",
+     "by": "manager",
+     "chose": "A) Approve",
+     "overturns": "none",
+     "point": "debug.sensitive-file",
+     "question": "Q1 — Sensitive file: .agents/plugins/bkit/hooks.json",
+     "reason": "the edit is inside the approved issue",
+     "runnerUp": "the other option: it loses",
+     "runtime": "LOCAL",
+     "step": 5,
+     "type": "decision-answer",
+     "why": "managed-run",
+     "workflow": "debug",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:10647:32
    10645|       expect.soft(denied.code, `${target}: ${denied.err}`).toBe(EXIT_O…
    10646|     }
    10647|     expect(answerRows(status)).toEqual([]);
       |                                ^
    10648|
    10649|     // The control: the same approval of another protected file is rec…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/15]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 342 passed (343)
   Start at  04:21:12
   Duration  15.51s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-Rl3vm3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (38 tests | 1 failed) 161ms
   ❯ managed-run ask-point authority (29)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 8ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 6ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 13ms
     ✓ the table and the engine agree on every point the manager decides 8ms
     × the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise 16ms
     ✓ plan review is owner-only only when saved ask is enabled 4ms
     ✓ ship and local landing report assumptions without another question 3ms
     ✓ local landing claims a deferral only where a command writes it 2ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 4ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 5ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 10ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 11ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 2ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 5ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 14ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 3ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 9ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 0ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 4ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 0ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 3ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 12ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 2ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 1ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 0ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 2ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 0ms
   ✓ who-may-answer points (9)
     ✓ the engine's who-may-answer points match the authority table groups 2ms
     ✓ protected-file rows name the manager's limit and no other delegation 2ms
     ✓ workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4 3ms
     ✓ bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers 1ms
     ✓ Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION 0ms
     ✓ Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines 0ms
     ✓ Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines 0ms
     ✓ Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines 0ms
     ✓ Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: Fix now group: expected '4' to be '2' // Object.is equality

Expected: "2"
Received: "4"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1447:59
    1445|       expect(blocked, `${doc}: missing prompt:sensitive-file-blocked r…
    1446|       expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now ro…
    1447|       expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
       |                                                           ^
    1448|       expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(…
    1449|       // The last column stays as it was.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: Fix now record: expected '`owner`' to be '`decision-answer` with `by: manager`,…' // Object.is equality

Expected: "`decision-answer` with `by: manager`, `step`, and `goal`"
Received: "`owner`"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1448:66
    1446|       expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now ro…
    1447|       expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
    1448|       expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(…
       |                                                                  ^
    1449|       // The last column stays as it was.
    1450|       expect

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: workflow:build.sensitive-file: expected 'The manager may answer `Fix now`, or …' to match /recogni[sz]es by name/

- Expected:
/recogni[sz]es by name/

+ Received:
"The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1457:46
    1455|       for (const point of ["workflow:build.sensitive-file", "workflow:…
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
       |                                              ^
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
    1459|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: workflow:build.sensitive-file: expected 'The manager may answer `Fix now`, or …' to match /asks the owner about any other/

- Expected:
/asks the owner about any other/

+ Received:
"The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1458:46
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
       |                                              ^
    1459|       }
    1460|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: workflow:debug.sensitive-file: expected 'The manager may approve the edit; the…' to match /recogni[sz]es by name/

- Expected:
/recogni[sz]es by name/

+ Received:
"The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1457:46
    1455|       for (const point of ["workflow:build.sensitive-file", "workflow:…
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
       |                                              ^
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
    1459|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/core/.bkit/workflows.md: workflow:debug.sensitive-file: expected 'The manager may approve the edit; the…' to match /asks the owner about any other/

- Expected:
/asks the owner about any other/

+ Received:
"The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1458:46
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
       |                                              ^
    1459|       }
    1460|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: Fix now group: expected '4' to be '2' // Object.is equality

Expected: "2"
Received: "4"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1447:59
    1445|       expect(blocked, `${doc}: missing prompt:sensitive-file-blocked r…
    1446|       expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now ro…
    1447|       expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
       |                                                           ^
    1448|       expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(…
    1449|       // The last column stays as it was.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: Fix now record: expected '`owner`' to be '`decision-answer` with `by: manager`,…' // Object.is equality

Expected: "`decision-answer` with `by: manager`, `step`, and `goal`"
Received: "`owner`"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1448:66
    1446|       expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now ro…
    1447|       expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
    1448|       expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(…
       |                                                                  ^
    1449|       // The last column stays as it was.
    1450|       expect

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: workflow:build.sensitive-file: expected 'The manager may answer `Fix now`, or …' to match /recogni[sz]es by name/

- Expected:
/recogni[sz]es by name/

+ Received:
"The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1457:46
    1455|       for (const point of ["workflow:build.sensitive-file", "workflow:…
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
       |                                              ^
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
    1459|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: workflow:build.sensitive-file: expected 'The manager may answer `Fix now`, or …' to match /asks the owner about any other/

- Expected:
/asks the owner about any other/

+ Received:
"The manager may answer `Fix now`, or `Accept` the plan review; the engine refuses a manager answer on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1458:46
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
       |                                              ^
    1459|       }
    1460|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: workflow:debug.sensitive-file: expected 'The manager may approve the edit; the…' to match /recogni[sz]es by name/

- Expected:
/recogni[sz]es by name/

+ Received:
"The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1457:46
    1455|       for (const point of ["workflow:build.sensitive-file", "workflow:…
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
       |                                              ^
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
    1459|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise
AssertionError: .bkit/workflows.md: workflow:debug.sensitive-file: expected 'The manager may approve the edit; the…' to match /asks the owner about any other/

- Expected:
/asks the owner about any other/

+ Received:
"The manager may approve the edit; the engine refuses it on a file only the owner approves (CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection) and on a guard fix that changed a must-block case."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1458:46
    1456|         const why = byPoint.get(point)?.why;
    1457|         expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by…
    1458|         expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner a…
       |                                              ^
    1459|       }
    1460|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/12]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 37 passed (38)
   Start at  04:21:29
   Duration  358ms (tests 60%, transform 18%, import 16%, setup 5%, worker 1%)

JUNIT report written to /tmp/bkit-test-report-Rhv3hh/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts


 RUN  v5.1.2 /home/user/bkit

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (69 tests | 1 failed) 9660ms
   ❯ bkit-text-ceiling check (6)
     ✓ fails above the ceiling and names total, ceiling, grown files and the update command 39ms
     × a failed word check names the manager's share of a raise 34ms
     ✓ passes when a total equals its ceiling 30ms
     ✓ fails below the ceiling and names the lower command 30ms
     ✓ names only the files that grew since the record's last commit 51ms
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 66ms
   ✓ bkit-text-ceiling lower and update (14)
     ✓ update without a reason refuses and leaves the record unchanged 16ms
     ✓ update with a reason rewrites both ceilings and stores the reason on the folder that grew 40ms
     ✓ update with nothing to raise (every total at its ceiling) refuses and leaves the record unchanged 11ms
     ✓ update with nothing to raise (a total below its ceiling) refuses and leaves the record unchanged 10ms
     ✓ update with a total below its ceiling and none above names the lower command 8ms
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 73ms
     ✓ the first update refuses with the counts for the owner, and the printed command then writes the record 87ms
     ✓ update refuses when the text changed after the approval, and prints the new counts 30ms
     ✓ update without a reason on the command line exits 1 and leaves the record unchanged 29ms
     ✓ check run through a symlinked script path still starts and exits 1 above the ceiling 27ms
     ✓ check run with --preserve-symlinks-main through a symlinked script path exits 1 above the ceiling 54ms
     ✓ lower rewrites both ceilings and keeps each reason 55ms
     ✓ lower refuses when a total is above its ceiling 32ms
     ✓ lower's refusal says the owner approves a raise and holds no ready-to-paste raise line 32ms
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 53ms
     ✓ worktree lower preserves staged defaults and refuses increases 171ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 137ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 93ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 90ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 81ms
     ✓ lower names every counted file whose staged change is not yet committed 92ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 87ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 86ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 106ms
     ✓ update leaves out an unstaged edit and names it as not counted 70ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 40ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 73ms
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 145ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 167ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 77ms
     ✓ the not-valid-JSON line names the --record path the script read 27ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 321ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 319ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 302ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 309ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 329ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 356ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 351ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 290ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 327ms
     ✓ lower refuses while a text file is still unmerged 230ms
     ✓ check and update on a record in a merge conflict name the lower command 223ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 265ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 282ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 298ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 298ms
     ✓ lower refuses a cherry-pick of a raise that already landed 311ms
     ✓ lower refuses a revert run while a rebase is paused 276ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 310ms
     ✓ lower refuses git am -3 of a raise patch that already landed 305ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails above the rules ceiling and names the rules file 30ms
     ✓ check passes at the rules ceiling and reports the rules total 26ms
     ✓ check fails and lower refuses when the rules file is missing, naming it 57ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 66ms
     ✓ lower counts a staged edit to the rules file 85ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 128ms
     ✓ lower settles a rebase between a record without a rules ceiling and one with it 131ms
   ✓ bkit-text-ceiling on the real repo (2)
     ✓ bkit's own workflow, prompt and rules text sits exactly at the committed ceilings 45ms
     ✓ the update refusal names the owner, and the manager for wording that carries out a decision 29ms
   ✓ bkit-text-ceiling manager raises per issue (4)
     ✓ a manager raise past 250 words on one issue is refused 90ms
     ✓ raises on one issue add up through lower and a merge 833ms
     ✓ the update refusal names the manager's cap per issue 32ms
     ✓ update refuses the manager-issue flag with an equals sign 53ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling check > a failed word check names the manager's share of a raise
AssertionError: expected '[bkit:text:ceiling] FAIL\nworkflows: …' to match /the manager may/

- Expected:
/the manager may/

+ Received:
"[bkit:text:ceiling] FAIL
workflows: 10 words is above the ceiling of 8, over the ceiling by 2 words. Files that grew most:
    .bkit/core/workflows/a.md (+10, 10 words)
  Shorten the text, or ask for a raise. Only the owner approves a raise. For the counts to show the owner, and the command to run after the owner's yes in chat, run: pnpm bkit:text:ceiling update --reason
Check that each edited workflow, prompt or rules file follows the applicable rules in .bkit/authoring.md.
"

 ❯ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:218:19
    216|     expect(r.status).toBe(1);
    217|     expect(r.out).toContain("Only the owner approves a raise");
    218|     expect(r.out).toMatch(/the manager may/);
       |                   ^
    219|     expect(r.out).toContain("250 words per issue");
    220|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 68 passed (69)
   Start at  04:21:31
   Duration  9.78s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-zauwzc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
