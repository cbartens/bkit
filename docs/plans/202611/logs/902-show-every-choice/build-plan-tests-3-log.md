Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: decision-answer row shapes from .bkit/core/engine/commands/workflow/summary.test.ts:2679
SOURCE — TASK 8: ship rollup keeps only rows with at < the ship run start from .bkit/core/engine/commands/workflow/workflows.ts:2269
SOURCE — TASK 8: unconfirmed build items written as needs-decision from .bkit/core/engine/commands/workflow/summary.ts:866
PASSES — TASK 8: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > the build, debug and design lines end in summaries listing every choice`: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section
PASSES — TASK 8: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > the comment body and the final message carry the same section`: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section
PASSES — TASK 8: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > ship rolls up a design grill assumption and a build assumed accept`: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section
PASSES — TASK 8: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `choices taken without the owner reach the summary (headless, built CLI) > a status file written before the change still produces a summary`: dist/ was already rebuilt from the Groups 1-2 engine edits (dist/commands/workflow/summary.js and workflows.js hold the section and featureRows code), so the lines already end in the section
