Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of the plan's 5 groups verified (tasks 1-17).

## Integration Gaps

1 integration gap.

1. Resumed overflow pause writes no items (group 3 task 8 with group 1 task 3). The resume path at `.bkit/core/workflows/bkit-build.md`:63 holds `CHALLENGE_OVERFLOW_LOCATIONS` but not `CHALLENGE_OVERFLOW`, and the overflow item rule at `:217` is gated on `CHALLENGE_OVERFLOW`. A fresh session resuming an overflow pause through the `questions` = 0 rewrite therefore writes no item for the overflow locations, although the plan says holding the locations there makes a resumed overflow pause write the same items. The baseline resume path did not hold `CHALLENGE_OVERFLOW` either, so the gate itself is older; this branch rewired the item rule to `CHALLENGE_OVERFLOW_LOCATIONS` and added that hold to the resume path for this purpose, and the purpose does not hold. Fixable: a one-token workflow change with no word-count change.

## Previously Attempted

Attempts 1-7: `build-plan-verify-holistic-1-1.md` (CONCERNS, 2 gaps), `-1-2.md` (CONCERNS, 1), `-1-3.md` (PASS), `-1-4.md` (CONCERNS, 1), `-1-5.md` (PASS), `-1-6.md` (CONCERNS, 1), `-1-7.md` (CONCERNS, 1: stale `docs/capabilities.md` after `TASK_HEAD` was exported).

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` (rewritten 15:13) and the worktree at `5638b0120`. Since attempt 7 (`45424a4bf`), the only non-log change is `5cd7df7a0`: `docs/capabilities.md` and `DETAILS.md` (plan-blocks 47 → 48 symbols, commands 2214 → 2215, the `challenge` → `plan_blocks` edge 17 → 18). No engine, prompt, workflow or test file changed since attempt 7.
- Attempt 7 gap: closed. `bash scripts/graphify/bkit-graphify.sh check-at HEAD` exits 0: "docs/capabilities.md matches a rebuild at 5638b0120". Task 10 is satisfied again.
- New gap this attempt: Integration Gaps 1. I found it on a fresh pass over the Step 11 and Decision Pause hunks; attempts 1-7 did not log it. Task 8's literal DONE WHEN holds (both places hold the three values and the pause names them), so task 8 stays on the `Tasks` line, and the gap is logged as integration.
- Plan-vs-code divergence, not logged as a gap: the plan's Architecture line for `challenge.ts` says "`deferred` keeps counting every row written", but the merge prints `deferred` as `low-severity` rows only and `outOfGoal` apart (`challenge.ts`:1828/1869 in the diff; its `--help` text says so). No runbook `UPDATE` or `DONE WHEN` names it, no workflow step reads `deferred`, and the existing test `deferred counts the rows written` passes. `buildBlock` in `run-facts.ts` counts `LOW` rows only, as Out of Scope deferral `1177-oos-run-facts-out-of-goal-counts` records.
- Task 14: satisfied through decision record `build-decision-1-2.md` (`bkit decisions answers`: Q1 `Accept`, by `owner`, `assumed: false`). It also covers task 14's absent TEST FIRST and `Derived Test Matrix` test (`grep` count 0 in `challenge.test.ts`). Decision record `build-decision-1-1.md` (Q1 `Fix now`, by `headless`, fix task 11) accepts no gap.
- No test-first audit report was supplied, so step 8 does not apply. Task 14's test stays unproven, for the owner at the end of the build, as attempt 7 recorded.
- Derived Test Matrix: every row maps to a test in its task's `TEST FIRST` / `DONE WHEN`; I grep-confirmed the group 4 and 5 tests, the trend and the conversion tests exist. Documentation Updates rows: done, as attempts 1-7 recorded; `CHANGELOG.md` `## [Unreleased]` names the change. Observability: the merge logs each `unknown` trend's cause (`challenge.ts` `roundTrend`).
- Checks run in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge`, logs in `/private/tmp/claude-501/s/878575011575/scratchpad/h8-*.log`:
  - `bash scripts/graphify/bkit-graphify.sh check-at HEAD`: load 6.75, started 15:14:18, exit 0.
  - `pnpm bkit:test:file` `challenge.test.ts`, `challenge.integration.test.ts`, `ledgers.test.ts`, `telemetry.test.ts`: load 9.11 (waited one 30 s round from 12.45), started 15:16:30, exit 0, 547 passed.
  - `pnpm bkit:test:file` `steps.test.ts`, `summary-findings.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`: load 6.45, started 15:17:04, exit 0, 934 passed.
  - `pnpm bkit:test:file` `counters.test.ts`, `decisions.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`: load 4.92, started 15:18:43, exit 0, 306 passed.
  - `pnpm bkit:text:ceiling check`: ok (prompts 79615, workflows 56709); `scripts/gate/bkit-text-ceiling.json` unchanged since `d117ae4f5`.
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur". `node dist/cli.js help`: exit 0. `dist/commands/workflow/challenge.js` holds `findingGoal`.
  - `pnpm instructions:sync` twice and `pnpm cli:sync` once: no tracked file changed (these write files only on drift, and wrote none).

## Identified Gaps Log

INTEGRATION: group 3 task 8 (resume path) and group 1 task 3 (overflow merge) — the resume path's "Open decision" step 3 (`.bkit/core/workflows/bkit-build.md`:63) re-runs the merge and holds `fixTasks`, `trend`, `inGoalCounts` and `overflowLocations`, but not `overflow` as `CHALLENGE_OVERFLOW`, while the Decision Pause's overflow item rule (`bkit-build.md`:217) fires only "**If** `CHALLENGE_OVERFLOW` is set". On a resumed overflow pause whose decision file has no questions yet (the `questions` = 0 rewrite at `:66`), `CHALLENGE_OVERFLOW` is unset in a fresh session, the overflow merge prints `fixTasks` empty, so the rewrite writes no overflow item and no task item, although the plan (Architecture § Workflow: "so a resumed trend or overflow pause writes the same items"; Contract-change trace) says holding `CHALLENGE_OVERFLOW_LOCATIONS` there makes a resumed overflow pause write the same items. Fix: key the item rule on `CHALLENGE_OVERFLOW_LOCATIONS` instead of `CHALLENGE_OVERFLOW` (same word count, so `scripts/gate/bkit-text-ceiling.json` stays unchanged), or hold `overflow` as `CHALLENGE_OVERFLOW` at `:63` with an equal word cut; update the `#### bkit-build` entry in `.bkit/instructions.md`, run `pnpm instructions:sync`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `bkit check` stays clean — Fixable: true
