Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 23: probe strings from tests/fixtures/guard-tiers/lost-work.json:7-8
PASSES — TASK 23: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny`: probe now read from the fixture via probe(); current code already denies as asserted
SOURCE — TASK 24: probe strings from tests/fixtures/guard-tiers/lost-work.json:5-6
PASSES — TASK 24: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree`: probes read from the fixture via probe(); current code already denies as asserted
SOURCE — TASK 25: probe strings from tests/fixtures/guard-tiers/lost-work.json:11-12
PASSES — TASK 25: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once`: probes read from the fixture via probe(); current code already refuses once as asserted
