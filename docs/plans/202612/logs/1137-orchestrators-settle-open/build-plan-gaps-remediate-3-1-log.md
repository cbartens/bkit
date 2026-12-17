Verdict: FAIL
Strategy: STANDARD
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 10 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` Group 2 planned tests (Task 5 `design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary` at lines 4250-4252 and Task 6 `plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary` at lines 4299-4301) — source edits in `.bkit/core/workflows/bkit-design.md:533`, `.bkit/core/workflows/bkit-plan.md:479`, `.bkit/core/engine/commands/workflow/decisions.ts`, docs, mirrors, and `dist/` already implement `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/{phase}-settled-{RUN}.md"`, but both locked Group 2 recorded tests still assert `--reason=`, `--evidence=`, and `--artifact=` on the `decisions record` line; requires a planned-test rewrite via a takeover task in the tests step to assert `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md"` (lines 4250-4252) and `--from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md"` (lines 4299-4301) because remediation cannot edit recorded planned tests
