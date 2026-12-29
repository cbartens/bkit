Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "keeps stronger confidence on same-key merge and reports matchedBySeverity pairs" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "assigns S-round-n ids in deterministic merge order and preserves cited Prior id" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "reads legacy snapshot entries without id or confidence as likely with position id" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives round-2 match with cited and key as cameBack and text-only matches as matchedByText" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open prints open findings with status basis and writes artifact" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check records finding-check row with scrubbed capped why and normalised evidence files" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check replays identical retry with replayed true and refuses different result for checked finding" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/status.test.ts` "status row refuses finding-check and points to review check" | red | passed |

## Gaps

None.
