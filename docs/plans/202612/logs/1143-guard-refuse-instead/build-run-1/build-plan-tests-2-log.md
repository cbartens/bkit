Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › recoverable git commands are refused once`
WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once`
WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `allow tier › git stash list and show are allowed anywhere`
WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `chained and wrapped forms keep their tier`
WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a command past the analysis limit is a hard deny with split advice`
WROTE — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a command past the parse deadline is refused once`
PASSES — TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `allow tier › a bkit [skip ci] commit is not refused`: no tier rule touches a plain git commit today, so the commit is allowed already; the test still pins the no-hook-skip contrast and guards the new table
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Claude Code refuses, then runs the identical retry`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Cursor refuses, then runs the identical retry`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — Antigravity refuses, then runs the identical retry`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `refuse once — OpenCode refuses through the shared store, then runs the identical retry`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `bkit tests jump is refused once on every host`
WROTE — TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `a command the lexer cannot fully analyse is a hard deny on every host`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `fetch tier › curl to an off-allowlist host is refused once`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › sending a .env file off the machine is a hard deny`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a shell read of a .env file is refused once`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `secret tier › a private-key content read is a hard deny on every host`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `private-key shell reads are a hard deny on all five hosts`
WROTE — TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook refuses an .env read once`
