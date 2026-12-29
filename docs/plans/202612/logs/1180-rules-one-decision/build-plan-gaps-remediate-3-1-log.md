Verdict: CONCERNS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1 (TASK 11, manager-directed): restored diagnose and remediate prompts byte for byte from 22e0cc67, then re-applied only Task 11's lines; `.bkit/instructions.md` re-synced to match (.bkit/core/prompts/)
DONE — Gap 2: diagnose decisions read now `--ledger=decisions --status=ACTIVE --brief`, paging and matching like the knowledge read, evidence recorded in `Hypotheses` (.bkit/core/prompts/bkit-debug-failure-diagnose.md:85)
DONE — Gap 3: built-CLI `ledgers query --ledger=decisions --key=csv-over-json` asserts decided by agent, step 6, goal "Fewer tokens" (.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts)
BLOCKED — Ceiling: `pnpm bkit:text:ceiling check` FAIL, prompts 83518 vs ceiling 83455 (+63; owner raise needed), workflows ok (56688 at last verify)
