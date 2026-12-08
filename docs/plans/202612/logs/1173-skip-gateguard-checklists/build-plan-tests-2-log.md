Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: outside target `/opt/bkit-scratch/notes.ts` (literal from the plan) from .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:1005
PASSES — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`: the `scratchTarget` check in `addEvidenceTarget` already landed in group 1 TASK 3, so the rewritten test (outside target now the fixed path `/opt/bkit-scratch/notes.ts`) passes; 48 of 48 tests in the file pass
