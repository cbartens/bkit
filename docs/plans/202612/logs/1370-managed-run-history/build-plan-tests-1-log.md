Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: PROVENANCE_VERSION from .bkit/core/engine/commands/workflow/open-decision.ts:244
SOURCE — TASK 1: OWNER_ONLY_QUESTIONS.UNPROVEN from .bkit/core/engine/shared/settings.ts:116
SOURCE — TASK 1: TestProofRow fields from .bkit/core/engine/commands/workflow/test-proof.ts:111-137
SOURCE — TASK 1: blockHash and safeRelative from .bkit/core/engine/commands/workflow/test-identity.ts:346,455
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal`
SOURCE — TASK 2: EXIT_HARD_BLOCKERS and EXIT_OWNER_ONLY from .bkit/core/engine/commands/workflow/decisions.ts:118,121
SOURCE — TASK 2: whoMayAnswerParts format from .bkit/core/engine/commands/workflow/decisions.ts:307-365
SOURCE — TASK 2: buildBlock managerVerifiedClosures/ownerWaivers from .bkit/core/engine/commands/workflow/run-facts.ts:685-710
SOURCE — TASK 2: stateAtShip and unconfirmedItems from .bkit/core/engine/commands/workflow/summary.ts:441-480,862-882
SOURCE — TASK 3: EXPECTED_GROUP4_COUNT and Group 2 count (19 on dev) from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:43,1155,2253
SOURCE — TASK 3: collectGroup4WorkflowSurfaces and askKey from .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077-1105,2593
SOURCE — TASK 3: Decision Pause UNPROVEN step 2/3/5 anchors from .bkit/core/workflows/bkit-build.md:247-320
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 4: default asks["build.plan"] = { ask: true } from .bkit/core/engine/shared/settings.ts:293
SOURCE — TASK 4: checkout() package.json fixture pattern from .bkit/core/engine/commands/workflow/decisions.test.ts:46,529
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)`
