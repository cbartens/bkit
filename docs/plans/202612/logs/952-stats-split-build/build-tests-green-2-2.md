Enforced: true
Verdict: null
Gaps: 6
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "partitions run and step windows into five parts and removes owner-pause from build-decision work" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "keeps long test and lock-wait spans out of idle and sets idle null when unmeasured" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "reads Claude main and subagent chat timestamps for idle and records null on other hosts" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows" | red | passed |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module" | red | passed |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs" | red | passed |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice" | red | passed |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs" | red | passed |
| 6 | `.bkit/core/engine/commands/stats.test.ts` "renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md" | red | passed |

## Gaps

- Task 5 `delete-still-referenced` — DELETE `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:228`, `.bkit/core/engine/commands/workflow/run-facts.ts:236`, `.bkit/core/engine/commands/workflow/run-facts.ts:51`, `.bkit/core/engine/commands/workflow/run-facts.ts:58`, `.bkit/core/engine/commands/workflow/time-split.test.ts:30`, and 90 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `IDLE_GAP_MS` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/time-split.test.ts:29`, `.bkit/core/engine/commands/workflow/time-split.test.ts:4`, `.bkit/core/engine/commands/workflow/time-split.ts:51`, `.bkit/core/engine/commands/workflow/time-split.ts:86`, `.bkit/core/engine/commands/workflow/time-split.ts:92`, and 6 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:228`, `.bkit/core/engine/commands/workflow/run-facts.ts:236`, `.bkit/core/engine/commands/workflow/run-facts.ts:51`, `.bkit/core/engine/commands/workflow/run-facts.ts:58`, `.bkit/core/engine/commands/workflow/time-split.test.ts:30`, and 90 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `activeSpans` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/analysis.test.ts:1228`, `.bkit/core/engine/commands/analysis.test.ts:1265`, `.bkit/core/engine/commands/analysis.ts:860`, `.bkit/core/engine/commands/analysis.ts:861`, `.bkit/core/engine/commands/stats.test.ts:414`, and 53 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `mergeSpans` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/analysis.ts:37`, `.bkit/core/engine/commands/analysis.ts:865`, `.bkit/core/engine/commands/analysis.ts:871`, `.bkit/core/engine/commands/workflow/time-split.test.ts:200`, `.bkit/core/engine/commands/workflow/time-split.test.ts:7`, and 29 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `overlapMs` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/time-split.test.ts:205`, `.bkit/core/engine/commands/workflow/time-split.test.ts:8`, `.bkit/core/engine/commands/workflow/time-split.ts:137`, `dist/commands/workflow/time-split.js:95` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
