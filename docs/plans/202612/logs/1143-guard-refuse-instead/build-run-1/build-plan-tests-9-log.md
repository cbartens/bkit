Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 28: npm publish is a hard deny from tests/fixtures/guard-tiers/hard.json (publishAndAdmin) and plan line 175
PASSES — TASK 28: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool`: moved `npm publish` from the refused-once list to the hard list; the generated Claude deny list already denies it, so the rewritten test passes (the old version failed on it)
