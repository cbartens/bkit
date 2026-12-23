Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 9: Cursor managed-run verdict from .bkit/core/hooks/guardrails-tiers.js:1354 and the record row in .bkit/core/.bkit/providers.md:343
SOURCE — TASK 10: program and cliScripts of the decisions-apply-owner row from .bkit/core/hooks/guardrails-tiers.js:207
SOURCE — TASK 10: own-row shape regex BKIT_OWNER_ASK_ROW from .bkit/core/engine/checks/after/host-permissions.ts:172
SOURCE — TASK 11: hook output fields (permissionDecisionReason, user_message, agent_message) from .bkit/core/hooks/guardrails-advice.js:50
SOURCE — TASK 12: deny table/fix fields of a classifyShell verdict from .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:176
SOURCE — TASK 13: verifier signature from .bkit/core/engine/install/shell-permissions.ts:1158 (the test adds an `extraAsk` option beside `extra`; the code step must add it)
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity`
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts`
WROTE — TASK 9: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md`
WROTE — TASK 10: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone`
WROTE — TASK 10: `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs`
WROTE — TASK 10: `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form`
WROTE — TASK 10: `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory`
WROTE — TASK 10: `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json`
WROTE — TASK 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command`
WROTE — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own`
WROTE — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a production command in a direct chat is refused, not asked as production alone`
WROTE — TASK 13: `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent`
WROTE — TASK 10: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift`
