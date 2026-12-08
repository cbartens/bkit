Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 19: verdictByHost ("deny" | "ask" | "allow") and secretKey ({ ...ALL("ask"), codex: "deny", opencode: "deny" }) from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:470
SOURCE — TASK 19: VALUE_OPTIONS, stripCommandPrefix, and judge env -S / eval from .bkit/core/hooks/guardrails-cmd.js:24
WROTE — TASK 19: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts`
SOURCE — TASK 20: expansion (${...}) and subshell recursion from .bkit/core/hooks/shell-lex.js:149
SOURCE — TASK 20: classifyShell deny, ask, and Codex/OpenCode privateKeyContentRead deny from .bkit/core/hooks/guardrails-tiers.js:449
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers`
SOURCE — TASK 21: globSource and mayNameKeyFile character-class RegExp construction from .bkit/core/hooks/guardrails-tiers.js:305
SOURCE — TASK 21: secretEnv ({ ...ALL("ask"), codex: "allow" }) and secretKey ({ ...ALL("ask"), codex: "deny", opencode: "deny" }) from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:534
WROTE — TASK 21: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses`
SOURCE — TASK 22: lexShell expansion ($'...' and $"..." tokenizing) from .bkit/core/hooks/shell-lex.js:137
SOURCE — TASK 22: PRIVATE_KEY_RE and secretFileKind ("key" | "env") from .bkit/core/hooks/guardrails-tiers.js:214
WROTE — TASK 22: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers`
SOURCE — TASK 23: VALUE_OPTIONS wrapper specs and judge env split-string extraction from .bkit/core/hooks/guardrails-cmd.js:68
SOURCE — TASK 23: verdictByHost five-host verdict mapping from .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:470
WROTE — TASK 23: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers`
