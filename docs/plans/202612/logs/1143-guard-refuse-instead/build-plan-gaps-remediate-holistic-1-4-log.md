Verdict: PASS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: shell-permissions parity check read `git checkout feature-branch` as lost-work deny — the parity ctx now carries `namesTracked: () => false`, so a branch checkout reads allow; assertions unchanged, 8/8 pass (.bkit/core/engine/install/shell-permissions.ts)
DONE — Gap 2: `codex-setup` advisory reworded to the refused-once `.env` behaviour (first call refused, identical retry runs and is logged); the install integration test that quoted "advisory" now matches "refused once" (.bkit/core/engine/install/modules/codex.ts, .bkit/core/engine/commands/install/install.integration.test.ts). Rendered `.bkit/advisories.md` and `dist/` are left for the orchestrator's mirror and build step.
DONE — Gap 3: `classifyShell` now returns the `analysis-deadline` verdict before the refuse-once, consumer refuse-once and secret-read returns; failing-first cases added (`git push origin feat; ` and `cat .env; ` prefixes + 400 x `true; ` + force push, clock cut after 2, 3 and 4 reads) and now pass (.bkit/core/hooks/guardrails-tiers.js, .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts)
NOTE — Test runs by file: shell-permissions 8/8, guardrails-tiers.test 41/41, guardrails-tiers.integration 49/49, guardrails-parity.integration 104/104, gateguard-parity.integration 377/377, install.integration 72/72. guardrails-cursor.integration has 5 T6 failures ("installed mirror is stale"): the host mirrors of `bkit-guardrails.cjs` need the orchestrator's re-render after the `guardrails-tiers.js` edit. Not run: separate codex module test files and the instructions tests (no instructions or Hook Text edit was needed; `.bkit/instructions.md` guardrails-analysis-deadline already describes the deadline as refused on every call).
