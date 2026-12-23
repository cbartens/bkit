Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: the "opencode ask: a glob asks for ..." finding text from .bkit/core/engine/install/shell-permissions.ts:1430
SOURCE — TASK 14: the quote-only command set the parity check probes (echo, git commit -m, gh issue comment --body, printf) from .bkit/core/engine/install/shell-permissions.ts:595
SOURCE — TASK 14: the extraAsk.opencode option of verifyShellPermissionParity from .bkit/core/engine/install/shell-permissions.ts:1196
PASSES — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner`: TASK 13 is done on the branch — the quote-only check in verifyShellPermissionParity (.bkit/core/engine/install/shell-permissions.ts:1422) and the anchored OpenCode ask globs from TASK 10 already make quote-only commands allow on Codex and OpenCode and report a leading-* OpenCode ask glob
