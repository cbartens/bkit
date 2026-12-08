Verdict: PASS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: Group 1 (Task 4) ↔ Group 3 (Task 12) `chatByRunValid` in `.bkit/core/engine/commands/analysis.ts` rejected non-array `usage.byRun` on harvested `chat` rows — added `chatByRunEntryValid` and updated `chatByRunValid` to accept `undefined`, `null`, plain object maps (`{}` and `{ "<runKey>": { main, agents } }`), and arrays while rejecting primitives and invalid nested compaction fields; rebuilt `dist/commands/analysis.js` and added regression coverage in `.bkit/core/engine/commands/analysis.test.ts` (39/39 unit tests, oxlint, prettier, and typecheck passed) (.bkit/core/engine/commands/analysis.ts, dist/commands/analysis.js, .bkit/core/engine/commands/analysis.test.ts)
