Verdict: FAIL
Strategy: STANDARD
Fixed: 5

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 6: Task 3 `.bkit/instructions.md` pre-push entry renamed to `deny-no-verify`, stale drift item deleted; `instructions.ts` report empty, `pnpm instructions:sync` ran with no other file changed (.bkit/instructions.md)
DONE — Gap 1: Task 1 `guardLockLive` skips a candidate whose `.worktrees/{candidate}` folder exists when `fid` is null; test `context › a live lock whose FID has a worktree leaves the main checkout a chat` added (.bkit/core/hooks/guardrails-context.js, .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts)
DONE — Gap 3: Task 2 `tests/fixtures/guard-tiers/refuse-once.json` created with the retry and redaction probes from `guardrails-tiers.test.ts`, no default-branch push (tests/fixtures/guard-tiers/refuse-once.json)
DONE — Gap 5: Task 3 `tests/fixtures/guard-tiers/hard.json` created with the six hard-tier probe groups and their rule ids (tests/fixtures/guard-tiers/hard.json)
DONE — Gap 7: Task 3 `pnpm build` then `pnpm tsx .bkit/core/engine/cli.ts upgrade` ran (exit 0); mirrors re-rendered, T6, settings-ask-rules, permissions-parity and curl/wget tests no longer fail in the group gate (.claude/, .codex/, .cursor/, .opencode/, .agents/plugins/, .bkit/version)
DONE — Gate failure: opencode and index integration tests stale after the hard-deny move (lease, `sudo`, `gh repo delete` now deny); expectations updated, two lint conditionals replaced with per-command maps (.bkit/core/engine/install/modules/opencode.integration.test.ts, .bkit/core/engine/install/modules/index.integration.test.ts)
DONE — Gate failure: `dogfood-templates.test.ts` `slop-scan.config.json`: the new `defensive.empty-catch` override moved into the bkit-only tail of the root config (after the `slop-type-suppression` block); content unchanged (slop-scan.config.json)
BLOCKED — Gap 2 and Gap 4 (`pnpm bkit:slop:delta`): exits 1 with 7 added findings. Five are `defensive.error-obscuring` in `.bkit/core/hooks/guardrails-context.js` (lines 34, 57, 68, 90) and `.bkit/core/hooks/guardrails-retry.js` (line 48); the plan's override lists only `defensive.empty-catch`. Clearing them needs a `defensive.error-obscuring` opt-out for those two files in `slop-scan.config.json`, a gate-config change that needs owner sign-off, which this workflow cannot get. One finding (`defensive.empty-catch`, `guardrails-tiers.integration.test.ts` afterEach) is fixed by removing the try/catch. `no-node-modules-symlink.test.ts:176` `structure.pass-through-wrappers` is in no group-1 file. The `antigravity deny-once delivery — retry folder` tests in `gateguard-parity.integration.test.ts` ran inside the gate and passed.
BLOCKED — Group gate: last run exit 1, one failure left: `.bkit/core/engine/render/parts.test.ts` `every part is used by at least two hosts` fails on `guardrails-context.js` (and `guardrails-retry.js`) being spliced into no host template. Splicing is Task 5 and Task 6 in group 2 (plan lines 649, 664, 669), so a group-1-only fix would mean wiring the parts into the host drivers early. Log: tmp/build-plan-gaps-remediate-1-1-gate.log
