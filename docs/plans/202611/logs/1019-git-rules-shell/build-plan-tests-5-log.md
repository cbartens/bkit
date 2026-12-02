Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 10: "git push --force*": "deny" and anywhere-force deny rows from .bkit/shared/.opencode/opencode.json:74
SOURCE — TASK 10: "git push --force-with-lease*": "ask" from .bkit/shared/.opencode/opencode.json:108
SOURCE — TASK 10: old consumer "git push --force-with-lease*": "allow" fixture from .bkit/core/engine/install/modules/opencode.integration.test.ts:584
WROTE — TASK 10: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `force-push flags combined with --force-with-lease stay denied in permission.bash`
SOURCE — TASK 11: payload tool_name "Bash", tool_input.command and session_id from .bkit/core/.codex/hooks/bkit-guardrails.cjs:99
SOURCE — TASK 11: payload.cwd via hookContext from .bkit/core/hooks/guardrails-shell.js:328
SOURCE — TASK 11: hold verdict emitted as permissionDecision "deny" with permissionDecisionReason from .bkit/core/.codex/hooks/bkit-guardrails.cjs:131
SOURCE — TASK 11: AG_RETRY_SUFFIX "Repeat the same call to proceed." from .bkit/core/hooks/antigravity-hook.js:80
SOURCE — TASK 11: allow verdict emits empty stdout from .bkit/core/.codex/hooks/bkit-guardrails.cjs:110
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex`
