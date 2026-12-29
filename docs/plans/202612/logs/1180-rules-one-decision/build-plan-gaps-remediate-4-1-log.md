Verdict: PASS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: TASK 13 plan Edge Case row now describes the owner-directed resume (live session asks, headless stops again) (docs/plans/202612/1180-rules-one-decision-plan.md:80)
DONE — Gap 2: TASK 13 new test covers counters grant at ask:false debug.soak and ship.merge after owner-pause + owner-answer (counters.test.ts, 92 passed)
DONE — Gap 3: TASK 17 jsonl.md and telemetry.ts comment now say a direct-chat decision issues a --standalone=utility invocation, by.step utility:{name}, not manual (.bkit/core/.bkit/jsonl.md, .bkit/core/engine/ledgers/telemetry.ts; dist rebuilt, telemetry.test.ts 316 passed, upgrade re-rendered .bkit/jsonl.md)
DONE — Text ceiling: pnpm bkit:text:ceiling check ok (no workflow or prompt words added)
