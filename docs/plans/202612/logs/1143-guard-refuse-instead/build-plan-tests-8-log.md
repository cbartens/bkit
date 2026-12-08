Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 26: readBkitConfig().guard and invalidGuardConfig behaviour already implemented (group 4, TASK 12) in .bkit/core/engine/shared/settings.ts; assertions kept unchanged
PASSES — TASK 26: `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig › reads bkit.guard and reports a malformed value`: takeover of a TASK 12 test whose code landed in group 4, so it is green already; only the it() title was changed to carry the literal `›`, every assertion kept. Verbose line: ` ✓ .bkit/core/engine/shared/settings.test.ts > readBkitConfig > readBkitConfig › reads bkit.guard and reports a malformed value 4ms`
SOURCE — TASK 27: detectInvalidGuardConfig finding shape (id bkit-guard-invalid, advisory) already implemented (group 4, TASK 12) in .bkit/core/engine/checks/before/repo.ts; assertions kept unchanged
PASSES — TASK 27: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidGuardConfig › reports bkit-guard-invalid with its fix`: takeover of a TASK 12 test whose code landed in group 4, so it is green already; only the it() title was changed to carry the literal `›`, every assertion kept. Verbose line: ` ✓ .bkit/core/engine/checks/before/repo.test.ts > detectInvalidGuardConfig > detectInvalidGuardConfig › reports bkit-guard-invalid with its fix 1ms`
SOURCE — TASK 23: RESTORE_ONE and CHECKOUT_ONE probes from tests/fixtures/guard-tiers/lost-work.json (lostWork list), wired in .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:404-411
PASSES — TASK 23: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › single-file restore of a modified path is a hard deny`: its fixture wiring (RESTORE_ONE and CHECKOUT_ONE read from lost-work.json) already stands in the file and the test is green, 28 of 28 pass
PASSES — TASK 24: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › a forced git clean -x or -X counts as at risk on a clean tree`: its probes for git clean -fdx and -fX already come from lost-work.json in the file and the test is green
PASSES — TASK 25: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once`: its switch and checkout probes already come from the mainCheckout list in lost-work.json and the test is green
