Verdict: FAIL
Strategy: STANDARD
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it` — source edits in `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/.bkit/prompts.md` (Scope rows at lines 345 and 357) already satisfy all Task 4 acceptance criteria, but the recorded red test at `.bkit/core/engine/audits/workflows/question-option-format.test.ts:1462-1465` uses `.filter((l) => l.startsWith(`| \`${name}\` |`)).at(-1)`, which matches the trailing 4-column model-fallback rows (lines 638 and 644) instead of the 2-column Scope rows (lines 345 and 357); requires a planned-test rewrite in the tests step (e.g., matching the 2-column Scope row or filtering under the Design/Plan Phase tables) because recorded red tests cannot be edited by remediation
