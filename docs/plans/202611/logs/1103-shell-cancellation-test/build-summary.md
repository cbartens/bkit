Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/templates/scripts/ci/bkit-test-awake.mjs:135
- build-challenge round 2: LOW .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:60
- 2 deferral(s) from this run remain open

Plan tasks: 8 of 8 ticked in `docs/plans/202611/1103-shell-cancellation-test-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 2 | - |
| build-worktree-setup | - | - | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1103-shell-cancellation-test-plan.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | - | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 5 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | - | 6 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-5.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 3 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-decision | - | - | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-decision-1-2.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-1.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-1.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-3-1-log.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/run-tests-1.md` |

## Resolved Findings

- build-plan-tasks (group 1) FAIL, resolved by build-plan-verify
- build-challenge round 1: HIGH .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:287, resolved by build-plan-verify (group 2, task 3)
- build-challenge round 1: MEDIUM .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:81, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: MEDIUM .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 2: HIGH .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:234, resolved by build-plan-verify (group 3, task 6)
- build-challenge round 2: HIGH .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:320, resolved by build-plan-verify (group 3, task 7)
- build-challenge round 2: MEDIUM .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:54, resolved by build-plan-verify (group 3, task 8)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1103-shell-cancellation-test/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1103-shell-cancellation-test-plan.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | HANDOVER | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-1-log.md` |
| build-plan-tasks (group 1) | FAIL | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | FAIL | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1103-shell-cancellation-test/build-input-1.md` |
| build-decision | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-decision-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-1.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | FAIL | 3 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-3.md` |
| build-decision | - | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-decision-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 3 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | - |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-1.md`, `docs/plans/202611/logs/1103-shell-cancellation-test/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202611/logs/1103-shell-cancellation-test/build-holistic-gate-1-5.md` |
| build-run-tests | PASS | 1 | `docs/plans/202611/logs/1103-shell-cancellation-test/run-tests-1.md` |

## Challenge

- Task 3 — HIGH — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- Task 4 — MEDIUM — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- Task 6 — HIGH — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- Task 7 — HIGH — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202611/1103-shell-cancellation-test-plan.md`)
- LOW, deferred: 1103-shell-cancellation-test-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-135 — LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.mjs:135: `cancelShell` cleanup polling loop calls `processTable()` without `onFailure`, discarding lookup status, signal, error code, and `stderr` when `ps` fails after initial enumeration succeeds. Done when: In both byte-identical wrapper files (`.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.mjs`), the polling `processTable` call in `cancelShell` passes an `onFailure` callback and includes the bounded `status`/`signal`/`error`/`stderr` failure detail once when `!inspectionReported`, preserving the existing single-emission bound per cancellation (`docs/observability.md` § Signals, `docs/testing.md` § Local test sleep prevention).
- LOW, deferred: 1103-shell-cancellation-test-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-test-mjs-60 — LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:60: `cleanupNestedFixtures` crashes on null `pgrep` `stdout` or unreadable `ready` files before killing leaked processes and deletes unvalidated `cancelDir` paths, while `runScopedTest` skips remaining cleanups and releases the fixture slot early when one cleanup throws. Done when: In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `cleanupNestedFixtures` null-guards `pgrep`'s `stdout` (also guarding `slow-nested-run.cjs`), tolerates missing or unreadable `ready` files so `wrapperPid` and remaining receipts are still cleaned up, restricts recursive removal to `awake-cancel-*` directories under `tmp/`, and `runScopedTest` isolates errors across all `store.fixtureCleanups` and `cleanupNestedFixtures` entries before running `onAfterCleanup` (`docs/testing.md` § Runner configuration).

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1103
```
