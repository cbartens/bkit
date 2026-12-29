Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 22: Bounded bracket and brace scans in advanceGlob — bounded bracket/brace lookups to [start, end), passed noBrace=true into comma-separated brace alternatives, switched NFA state to allocation-free bitmask with precomputed sample charMasks, regenerated host mirrors and .bkit/version via pnpm bkit:generate; guardrails-tiers.test.ts (66ms < 200ms) and readguard-parity.integration.test.ts (54ms < 200ms) pass (.bkit/core/hooks/shell-lex.js)
DONE — TASK 23: Case-insensitive .ssh/ matching in mayNameKeyFile — updated .ssh/ directory regex to /(?:^|\/)\.ssh\//i while preserving .ssh/*.pub exclusion, regenerated host mirrors and .bkit/version; guardrails-tiers.test.ts and guardrails-antigravity.integration.test.ts pass (.bkit/core/hooks/shell-lex.js)
BLOCKED — TASK 24: test `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny` — source fix is complete (secretFileKind < 100ms, readguard-parity.integration.test.ts passes in 35ms < 100ms, and classifyShell with FETCH_PARTS returns { tier: "deny", table: "hard", id: "live-file-write" } in ~139ms), but the recorded planned test loads TIER_PARTS instead of FETCH_PARTS (omitting guardrails-shell.js / shellEditTargets), causing classifyShell to return null even on `echo x > .claude/settings.json`; requires planned-test takeover to load FETCH_PARTS
DONE — TASK 25: Case-insensitive .ssh/ directory check in mayNameKeyFile — /(?:^|\/)\.ssh\//i matches POSIX and Windows uppercase/mixed-case .ssh wildcards while keeping *.pub non-secret, regenerated host mirrors and .bkit/version; guardrails-tiers.test.ts and guardrails-antigravity.integration.test.ts pass (.bkit/core/hooks/shell-lex.js)
DONE — TASK 26: Fail-closed os.homedir() handling in isAntigravityPlanFile and isHostPlanFile — wrapped os.homedir() lookups in try/catch returning false, regenerated host mirrors and .bkit/version; gateguard-parity.integration.test.ts passes (.bkit/core/hooks/gateguard-engine.js)
