Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

BLOCKED — TASK 1: Tell the verifier the ceiling file is the owner's record — bullet added to step 9 of .bkit/core/prompts/bkit-build-plan-verify.md, instructions.md synced, ceiling lowered 84102 to 84100 (net -2 words), installed copies re-rendered, bkit check 0 drift; but it names `bkit-text-ceiling.json`, not `scripts/gate/bkit-text-ceiling.json`, because .bkit/core/engine/audits/templates/template-path-refs.test.ts fails any shipped prompt line naming `scripts/`; owner/manager to choose: add an ALLOWED row for that line, or accept the bare file name
