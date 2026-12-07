Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of the plan's 5 groups (tasks 1-3, 4-6, 7-11, 12-15 and 16-17).

## Integration Gaps

1 integration gap, `Fixable: true`:

1. The owner-directed fix of the attempt 6 gap (`34f2ea96c`, task 16 in group 5) exports `TASK_HEAD` from `plan-blocks.ts` and imports it in `challenge.ts`. That adds one symbol and one import edge to the module register, but `docs/capabilities.md` was last rebuilt by task 10 (group 3, `a406e8253`). `bash scripts/graphify/bkit-graphify.sh check-at HEAD`, the clean-checkout check that `.husky/pre-push`:485 and `.github/workflows/bkit-ci.yml`:572 run, exits 1 on exactly that drift. Task 10's DONE WHEN "`pnpm bkit:graph:check` passes" no longer holds, and the push would be refused.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 2 integration gaps, closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 1 integration gap (`roundTrend` baseline row), closed by `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: `PASS`, tasks 1-11, before challenge round 1 added group 4.
- `build-plan-verify-holistic-1-4.md`: `CONCERNS`, 1 integration gap (task 5 / task 12 `trend` description), closed by the owner-directed commit `5e82f1c2c`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, tasks 1-15, before challenge round 2 added group 5.
- `build-plan-verify-holistic-1-6.md`: `CONCERNS`, 1 integration gap (task 16 / task 7: `metaFields` fixed two-line offset missed the blank line after the start marker), closed by the owner-directed commit `34f2ea96c` (`status.jsonl` `owner-directed-fix` row at `2026-12-07T04:40:43Z`, recorded in `5795bbab9`).

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` (written 14:40, it carries the `34f2ea96c` hunks at lines 1470, 1509, 2016, 3892, 3915 and 4288) and the worktree at `5795bbab9`, plus the uncommitted `status.jsonl`. `git diff --stat 111ad1ab7 HEAD` outside `docs/plans` lists only `34f2ea96c`'s five files: `challenge.ts`, `challenge.test.ts`, `plan-blocks.ts` and their two `dist/` builds. I read every hunk.
- Attempt 6 gap: closed. `metaFields` (`challenge.ts`:116-121, `dist/commands/workflow/challenge.js`:68-72) now starts after the first line matching `TASK_HEAD`, so a blank line after the start marker no longer moves the scan onto the title. `TASK_HEAD` has no `g` flag, so `.test` keeps no state between lines. `parsePlanBlocks` requires the TASK line in every block, so `findIndex` never returns -1 for a parsed block. The attempt 6 repro `h6-blank-repro.mjs` against the rebuilt `dist/` now gives `MEDIUM` / `in` for all four cases (blank line or not, title with or without a quoted Goal token). The new test `a goal token in a finding's TASK title does not refuse the report when a blank line follows the start marker` passes. The same `parseFindings` serves `steps finish` (task 2) and `challengeResolution` (task 6), and their test files pass.
- Task 16: satisfied. Task 10: not satisfied, because of the register drift (Integration Gaps 1). Tasks 1-9, 11-15 and 17: satisfied, as attempts 1-6 recorded. No prompt, workflow, ledger, instructions or text-ceiling input changed since attempt 5, so those checks stand.
- The run's real round-2 reports (`build-challenge-1.md`, `build-challenge-2.md`) parse through the rebuilt `dist/` with 2 and 1 findings and no `goal` field. The reviewers that wrote them used the installed prompts, which do not yet carry the mark, so this is the Q1 A unmarked path working as planned, not a gap.
- Task 14: satisfied through decision record `build-decision-1-2.md` (Q1 `Accept`, by `owner`, `assumed: false`; `docs/decisions.jsonl` row `1177-challenge-unnamed-attacker-medium-deferral-details-accepted`). The record also covers its TEST FIRST and `Derived Test Matrix` test, which is absent from `challenge.test.ts`. Decision record `build-decision-1-1.md` (Q1 `Fix now`, by `headless`) added task 11 and accepts no gap.
- Unproven (group 4 test-first audit): task 14's test above, which the owner answers at the end of the build. No holistic test-first audit report was supplied, so step 8 does not apply. The owner-directed fix ran outside the tests step; its commit message and `status.jsonl` row say the new test was red (exit 22) before the fix.
- Derived Test Matrix: every row maps to a test in its task's `TEST FIRST` / `DONE WHEN`. Documentation Updates and observability: as attempts 1-6 recorded.
- Ledger rows still OPEN, not a DONE WHEN requirement: `docs/failures.jsonl` `challenge-meta-fields-last-line-wins` and the `LOW` deferral `1177-build-challenge-judge-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-217` both describe the defect `34f2ea96c` now fixes, and each can take a same-key `CLOSED` row. The in-tree `pnpm bkit:graph:check` also shows drift lines this branch did not cause (`commands` → `shared` 457 vs 446, a lost `ledgers` → `shared_json` edge; `ledgers.ts` imported no `shared/json` at `a406e8253` either). That is the known in-tree cache defect under `docs/failures.jsonl` key `graph-check-in-tree-incremental-cache-drift`, so I wrote no new row. The clean-checkout `check-at HEAD` shows only the gap's three lines.
- Runs in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge`. Logs are in `/private/tmp/claude-501/s/878575011575/scratchpad/h7-*.log`:
  - `node h6-blank-repro.mjs` and `node h7-real-reports.mjs` against `dist/`: results as above.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/plan-blocks.test.ts`: load 9.64, started 14:51:11, exit 0, 110 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/summary-findings.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts`: started 14:51:26, exit 0, 661 passed. The 1-minute load was 11.24 at the start, above the limit of 10 in my brief; I started it without waiting, which broke that instruction.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.integration.test.ts`: load 7.56, started 14:52:56, exit 0, 2 passed.
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur". `node dist/cli.js help`: exit 0.
  - `pnpm bkit:graph:check` (in-tree): exit 1. `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (clean checkout): started 14:54:03, exit 1, the gap above.
  - Not re-run: `instructions*.test.ts`, `ledgers.test.ts` and `pnpm bkit:text:ceiling check`. Their inputs are unchanged since attempts 5 and 6.

## Identified Gaps Log

INTEGRATION: group 3 task 10 and group 5 task 16 (owner-directed fix `34f2ea96c`) — the fix exports `TASK_HEAD` from `.bkit/core/engine/commands/workflow/plan-blocks.ts`:305 and imports it in `challenge.ts`:40, which changes the module register, but `docs/capabilities.md` was last rebuilt in task 10 (`a406e8253`) and not again; `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (the clean-checkout form pre-push and CI run) exits 1 with exactly that drift: `plan-blocks` 47 → 48 symbols, `commands` 2214 → 2215 symbols, and the `challenge` → `plan_blocks` edge 17 → 18 (log `/private/tmp/claude-501/s/878575011575/scratchpad/h7-graph-checkat.log`), so task 10's DONE WHEN "`pnpm bkit:graph:check` passes" no longer holds and the push would be refused. Fix: rebuild the register from the tree (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, or `pnpm bkit:graph:refresh` once the code is committed), commit `docs/capabilities.md`, then confirm `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exits 0 — Fixable: true
