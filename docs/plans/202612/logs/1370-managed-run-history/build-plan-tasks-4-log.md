Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 11: `isAllowedAcceptVerifiedLine` and `ownerOverrideOrWaiverRe` in `ask-point-authority.test.ts` still let manager delegation of `TEST EXCEPTION` writes or plural `waivers` bypass the Group 4 non-delegation audit — updated `ownerOverrideOrWaiverRe` to match `\bwaivers?\b` and tightened `isAllowedAcceptVerifiedLine` via `hasSingleNegatedTestException` to require a single `TEST EXCEPTION` inside `write no` with no semicolon or positive write/add/record/apply verb (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`)
DONE — TASK 12: Blocklist-based `collectGroup4WorkflowSurfaces` exemptions in `ask-point-authority.test.ts` still let manager delegation of unproven tests and `TEST EXCEPTION` writes bypass the Group 4 audit — stopped dropping `PAUSE_QUESTION = UNPROVEN` / `TEST EXCEPTION` lines in `collectGroup4WorkflowSurfaces` and instead scrubbed only the narrow live-verified-proof manager clauses via `scrubVerifiedProofClause` while keeping the rest of every line subject to `GROUP4_DELEGATION_RE` (`.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`)
