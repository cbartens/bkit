Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "defaults missing confidence to unmarked likely and emits all-unmarked warning" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for design-review handles findings with omitted location and exposes needsValidation items" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL" | red | passed |

## Gaps

None.
