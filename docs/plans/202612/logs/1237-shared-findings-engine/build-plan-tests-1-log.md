Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: EXIT_OLD_FORMAT (22) and Finding / parseFindings / mergeFindings / snapshotFindings / findingKey from .bkit/core/engine/commands/workflow/challenge.ts:60,98-281,473-507,639
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `keeps stronger confidence on same-key merge and reports matchedBySeverity pairs`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `assigns S-round-n ids in deterministic merge order and preserves cited Prior id`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `reads legacy snapshot entries without id or confidence as likely with position id`
SOURCE — TASK 2: RedState / RedTest / RED_STEP ("build-tests-red") from .bkit/core/engine/commands/workflow/tests.ts:594-649
SOURCE — TASK 2: StatusRow from .bkit/core/engine/ledgers/status.ts:519
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives round-2 match with cited and key as cameBack and text-only matches as matchedByText`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/review-findings.test.ts` `derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget`
SOURCE — TASK 3: scrubSecrets AWS/GitHub/URL-password patterns from .bkit/core/engine/commands/workflow/workflows.ts:398-420
SOURCE — TASK 3: ENGINE_ROW_TYPES refusal (exit 2) from .bkit/core/engine/ledgers/status.ts:522-526 and .bkit/core/engine/commands/workflow/status.ts:1200-1204
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.test.ts` `review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.test.ts` `review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review open prints open findings with status basis and writes artifact`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check records finding-check row with scrubbed capped why and normalised evidence files`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check replays identical retry with replayed true and refuses different result for checked finding`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/status.test.ts` `status row refuses finding-check and points to review check`
