Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 5: get-past sentence from .bkit/core/hooks/guardrails-shell.js:469 (plan says 447; line moved)
SOURCE — TASK 5: cloud-env exemption from .bkit/core/engine/install/cloud-env.ts:1004
SOURCE — TASK 6: forged/smuggle from .bkit/core/engine/commands/lib.ts:767 and .bkit/core/engine/commands/install/install.ts:149
SOURCE — TASK 7: old phrase from .agents/plugins/bkit/hooks/bkit-guardrails.cjs:2562 (plan says 2511; line moved)
WROTE — TASK 5: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `hook and engine sources never say an agent gets around or past a check`
WROTE — TASK 6: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `engine sources never call a refused input forged or smuggled`
WROTE — TASK 7: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies in this checkout carry none of the swept phrases`
