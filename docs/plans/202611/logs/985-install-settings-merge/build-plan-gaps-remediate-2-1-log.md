Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 moved-hook event key printed raw in the retired-entry report — folded e.path through oneLine in the advisory text and the removed line, added an event-key line-break test, rebuilt dist (.bkit/core/engine/install/write.ts, write.test.ts, dist/install/write.js)
DONE — Holistic gate: exit 0 (bkit tests changed --fallback=bkit:gate:static-unit, bkit:gate:changed PASS)
