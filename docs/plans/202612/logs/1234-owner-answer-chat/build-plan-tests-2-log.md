Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: ask globs listed after deny globs, last-match order from .bkit/core/engine/install/shell-permissions.test.ts:665
WROTE — TASK 6: `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner`
SOURCE — TASK 7: Codex own rules shape from .codex/rules/bkit.rules:118
SOURCE — TASK 7: Claude-style `Bash(*decisions apply --by=owner...)` ask rows from .bkit/core/engine/install/shell-permissions.test.ts:181
WROTE — TASK 7: `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory`
WROTE — TASK 7: `.bkit/core/engine/checks/after/host-permissions.test.ts` `another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted`
WROTE — TASK 7: `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory`
