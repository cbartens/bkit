build holistic: attempt 1 of 2

## Progress

Problems after each round: 1
Holistic gate failures after each round: 1
Code changed: unknown
Strategy: none → next STANDARD
Minutes per round: unknown
Trend: first-round
Also red on base 17767ebdc1164c0ab7657f1b6c0d4449d3377dab: 0 of 1 (local run)

**Q1 — Holistic verify:** another fix round? This was the first round, so there is no trend yet.
A) Try again — one more fix round runs
B) Stop — the run ends here with a handover; the next run resumes here
Recommended: A) Try again — the failures come from this branch, so a round can fix them. the last round made progress
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Question: VERIFY_GAPS
From: holistic
Pause step: 10
Holistic attempt: 1
Plan: docs/plans/202611/1057-ledger-commit-leftovers-plan.md

Stopped by the owner (LOCAL); run stays IN_PROGRESS. /bkit-build #1057 resumes at this pause.

The manager selected the held handover for a quiet-window gate retry. The five tasks passed both static reviews, and all seven feature tests passed on the fixed code.

The earlier changed-files gate timed out in the ship-close PR reuse case. That unchanged test passed in isolation in 27.80 seconds. See `build-changed-checks.md` and `build-workflows-timeout-retry.md`.

The first formal holistic gate timed out in a different handover case when temporary-worktree cleanup had 30 milliseconds remaining. The same case passed in the local base comparison. See `build-holistic-gate-1-1-initial.md`.

## Reserved gate retry

The authorized Step 10 gate-only retry ran on 25 November 2026 from 15:13:50 to 15:41:56 AEST. PID 3190 started at a one-minute load of 5.714 and exited 1. The related stage passed 6,364 tests and skipped three. The named stage passed 8,254 tests, skipped three and failed one.

In `ci/bkit-test-awake.test.mjs passes when run on its own`, the nested case `shell cancellation waits for SIGHUP cleanup` failed with `AssertionError [ERR_ASSERTION]: timed out waiting for worker cancellation`. The parent at `ci-scripts.test.ts:138` expected process status 0 and received 1.

The local base comparison at `17767ebdc1164c0ab7657f1b6c0d4449d3377dab` passed the same parent case. The audit, nested test and shipped wrapper match the base commit. The cause of the differing runs is unconfirmed.

The retry report is `build-holistic-gate-1-1.md`. The common Git directory holds the full 3,820,664-byte output at `bkit-outbox/1057-ledger-commit-leftovers/build-holistic-gate-1-quiet-retry.log`, SHA-256 `a1596cc1517c329669c7f9f4aee40534fb90af4bf15cfaef39025fb274c050ed`, its JUnit reports alongside it, and `bkit-outbox/1057-ledger-commit-leftovers/base-check-quiet-retry.json`. The single quiet retry is exhausted. The build is held for the manager.
