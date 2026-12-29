Verdict: FAIL
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 10 — Required fix is a planned-test rewrite inside two Group 1 locked `it(...)` blocks in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: (1) `"canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose"` (line 971: replace `expect(byGroup["4"].length).toBeGreaterThanOrEqual(20)` with `expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT)`) and (2) `"every ASK_POINTS entry and workflow wait maps to a classified row"` (lines 1035-1048: `hasGroup4Row` is a local const inside the locked `it(...)` block; replace its `.some(...)` regex checks for `CHECK_HARM` and `UNSETTLED` with exact `byPoint.get("workflow:build.check-harm")?.group === "4"` and `byPoint.get("workflow:build.unsettled")?.group === "4"` assertions). All helpers outside locked `it(...)` blocks (`validateAuthorityTable`, `hasBuildSensitiveFileRow`, `hasSensitiveFilePromptRow`) are already hardened. Per `bkit-build-plan-gaps-remediate.md` step 6 and `.bkit/workflows.md` § Taking over a recorded test, a fix step must not edit recorded `TEST FIRST` blocks; rewrite both tests via a tests-step takeover.
