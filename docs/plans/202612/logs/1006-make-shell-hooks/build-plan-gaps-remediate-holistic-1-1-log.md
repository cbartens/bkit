Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Graphify capability-map drift and holistic gate lint error — refreshed generated sections in docs/capabilities.md and DETAILS.md via bkit:graph:clean / bkit:graph:refresh (verified clean with bkit:graph:check) and removed the nullish-coalescing conditional in the non-planned Claude settings allow check so oxlint vitest/no-conditional-in-test passes (docs/capabilities.md, DETAILS.md, .bkit/core/engine/install/modules/index.integration.test.ts)
DONE — Holistic gate: exit 0 (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1006-make-shell-hooks/build-plan-gaps-remediate-holistic-1-1-gate.log)
