Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 12: `host === "codex"` `privateKeyContentRead` gate and `"private-key file"` reason from .bkit/core/hooks/guardrails-tiers.js:465
SOURCE — TASK 12: OpenCode hold retry suffix `"Repeat the same call to proceed."` from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:364
WROTE — TASK 12: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry`
SOURCE — TASK 13: raw template read in `detectTier2JsonDrift` and `tier2-json-drift` id from .bkit/core/engine/checks/before/files.ts:179
SOURCE — TASK 13: zero generated `Bash(...)` `deny`/`ask` entries in raw shared template from .bkit/shared/.claude/settings.json:17
WROTE — TASK 13: `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json`
SOURCE — TASK 14: un-delimited `rootGlobs` `["/*", "~*", "$HOME*", "${HOME}*"]` from .bkit/core/hooks/guardrails-deny.js:35
SOURCE — TASK 14: `claudeRuleMatches` and `evaluateClaudeShellVerdict` from .bkit/core/engine/install/shell-permissions.ts:458
WROTE — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup`
SOURCE — TASK 15: `shellReadTargets` single-cmd filter from .bkit/core/hooks/readguard-engine.js:41
SOURCE — TASK 15: `lexShell` quote, fd-dup redirect and trailing-operator handling from .bkit/core/hooks/shell-lex.js:99
WROTE — TASK 15: `.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts` `ignores unbalanced quotes, closed-stdout redirects, and backgrounded or trailing-pipe shell reads`
