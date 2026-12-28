Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION" | red | passed |

## Gaps

- Task 2 `not-green` — "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" failure: [bkit-decisions] build.plan asks the owner in an attended run, so a worker cannot answer it; ask the owner : expected 2 to be +0 // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```
   ❯ UNPROVEN attended worker guard and verified manager closures (8)
     × apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed) 238ms
     ✓ apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified) 208ms
     ✓ apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics 778ms
     ✓ decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items 118ms
     ✓ mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures 190ms
     ✓ decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship 338ms
     ✓ decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available 224ms
     ✓ apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd 271ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > UNPROVEN attended worker guard and verified manager closures > apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)
AssertionError: [bkit-decisions] build.plan asks the owner in an attended run, so a worker cannot answer it; ask the owner
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:8623:47
    8621|       root,
    8622|     );
    8623|     expect(planApplied.code, planApplied.err).toBe(0);
       |                                               ^
    8624|     expect(
    8625|       answerRows(status).find((r) => path.basename(String(r.file)) ===…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 278 passed (279)
   Start at  12:19:56
   Duration  67.55s (tests 99%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cZqLwr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
