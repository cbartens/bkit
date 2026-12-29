Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2) | 5 | 24 | 21.1 |
| 2 | Group 1 Planned-Test Fixture Takeovers | 2 | 2 | 2.5 |
| 3 | Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) | 5 | 13 | 16.9 |
| 4 | Holistic Lint Takeover for `analysis.test.ts` | 1 | 1 | 1.2 |
| 5 | Challenge round 1 findings | 5 | 7 | 6.8 |
| 6 | Group 5 Planned-Test Takeover for Task 16 | 1 | 1 | 1.4 |
| 7 | Challenge round 1 findings | 5 | 5 | 5.6 |
| 8 | Group 7 Planned-Test Takeover for Task 22 | 1 | 1 | 1.2 |
| 9 | Challenge round 1 findings | 3 | 3 | 3.6 |
| 10 | Challenge round 2 findings | 5 | 6 | 6.9 |
| 11 | Challenge round 2 findings | 2 | 2 | 2.9 |
| 12 | Holistic Verification Doc & Capability Graph Sync | 2 | 0 | 1.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 2 |
| 2 | 1 | 5 | 3 |
| 3 | 1 | 5 | 2 |
| 4 | 1 | 6 | 2 |
| 5 | 1 | 5 | 2 |
| 11 | 2 | 1 | 1 |
| 12 | 2 | 1 | 1 |
| 6 | 3 | 3 | 3 |
| 7 | 3 | 3 | 3 |
| 8 | 3 | 1 | 1 |
| 9 | 3 | 4 | 3 |
| 10 | 3 | 2 | 1 |
| 13 | 4 | 1 | 1 |
| 14 | 5 | 1 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 2 | 2 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 2 | 2 |
| 27 | 6 | 1 | 1 |
| 19 | 7 | 1 | 1 |
| 20 | 7 | 1 | 1 |
| 21 | 7 | 1 | 1 |
| 22 | 7 | 1 | 1 |
| 23 | 7 | 1 | 1 |
| 28 | 8 | 1 | 1 |
| 24 | 9 | 1 | 1 |
| 25 | 9 | 1 | 1 |
| 26 | 9 | 1 | 1 |
| 29 | 10 | 1 | 1 |
| 30 | 10 | 1 | 1 |
| 31 | 10 | 1 | 1 |
| 32 | 10 | 2 | 2 |
| 33 | 10 | 1 | 1 |
| 34 | 11 | 1 | 1 |
| 35 | 11 | 1 | 1 |
| 36 | 12 | 0 | 0 |
| 37 | 12 | 0 | 0 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1369-step-15-automatic-plan.md:613` TASK 11 takes over "captures scrubbed bounded failureMessage and failureDetail on tests red" in `.bkit/core/engine/commands/workflow/tests.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1369-step-15-automatic-plan.md:624` TASK 12 takes over "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" in `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` from TASK 5 — the build records it failing again
- `docs/plans/202612/1369-step-15-automatic-plan.md:747` TASK 13 takes over "aggregates and surfaces outcome.build.testProof counters in bkit stats output" in `.bkit/core/engine/commands/analysis.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1369-step-15-automatic-plan.md:817` TASK 27 takes over "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" in `.bkit/core/engine/commands/workflow/test-proof.test.ts` from TASK 16 — the build records it failing again
- `docs/plans/202612/1369-step-15-automatic-plan.md:885` TASK 28 takes over "preserves sibling file replay results when another file in the same preFixSha batch times out" in `.bkit/core/engine/commands/workflow/tests-base.test.ts` from TASK 22 — the build records it failing again
