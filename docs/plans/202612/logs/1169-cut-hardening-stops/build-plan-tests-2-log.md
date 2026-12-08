Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: lexShell items (kind cmd, words) from .bkit/core/hooks/shell-lex.js:148
SOURCE — TASK 7: tierAt/verdictAt/fill/RUNS helpers from .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts:366-374,586
SOURCE — TASK 8: scopedMcpCiFixture facts shape from .bkit/core/engine/commands/workflow/runs.test.ts:1190-1240
SOURCE — TASK 9: sealedFiles, setDiagRunner, runFailedGate from .bkit/core/engine/commands/workflow/tests-base.integration.test.ts:435
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `shell-lex reads $'...' as one quoted word and does not decode its escapes`
WROTE — TASK 7: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/runs.test.ts` `accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/status.test.ts` `issues an invocation for a status file that is a link inside the checkout, and the invocation resolves`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims`
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps source verified after a prior checkout-relative diagnostic output is removed`
