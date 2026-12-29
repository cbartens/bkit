Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 20: spelling list (--by=owner, --by owner, --by="owner" covered; 4 dropped) from build-brief-tests-8-1.md:85
SOURCE — TASK 20: 864 row count from build-brief-tests-8-1.md:85
WROTE — TASK 20: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value`
WROTE — TASK 20: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows number 864 on Claude and on OpenCode`
SOURCE — TASK 20: standard-form <BKIT> path from .bkit/core/engine/commands/workflow/repo.ts:69 (resolveBkitBinary: pinned node_modules/.bin/bkit, else first executable bkit on PATH)
SOURCE — TASK 20: owner-answer ask id decisions-apply-owner from .bkit/core/hooks/guardrails-tiers.js:207
SOURCE — TASK 20: per-host lone verdicts (Cursor managed refusal, MANAGED_OWNER_ASK_HOSTS) from .bkit/core/hooks/guardrails-tiers.js:1298
SOURCE — TASK 20: chained-command fix wording (of its own) from .bkit/core/hooks/guardrails-tiers.js:1373
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree`
SOURCE — TASK 20: hard-deny reason carries the verdict's fix from .bkit/core/hooks/guardrails-advice.js:47
SOURCE — TASK 20: owner-answer ask reason text (as the owner / Only the owner, what=bkit decisions apply --by=owner) from .bkit/core/hooks/guardrails-advice.js:53 and .bkit/core/hooks/guardrails-tiers.js:216
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md`
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command`
SOURCE — TASK 21: current ask program forms incl "/*/bkit" from .bkit/core/engine/install/shell-permissions.ts:267
SOURCE — TASK 21: parity finding text (no row/glob asks for "cmd") from .bkit/core/engine/install/shell-permissions.ts:1494
SOURCE — TASK 22: hook payload shapes (Claude/Codex tool_input, Cursor command+cwd, Antigravity run_command) from .bkit/core/engine/install/modules/index.integration.test.ts:995 and :1141 and :1188
WROTE — TASK 20: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `decisions apply --by=owner asks in a managed run on Claude`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms`
WROTE — TASK 21: `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows name only the standard form on Claude and on OpenCode`
WROTE — TASK 22: `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner`
WROTE — TASK 22: `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict`
WROTE — TASK 22: `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json`
