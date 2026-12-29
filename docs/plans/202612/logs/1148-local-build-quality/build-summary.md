Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

Plan tasks: 6 of 6 ticked in `docs/plans/202612/1148-local-build-quality-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1148-local-build-quality-plan.md`, `docs/plans/202612/logs/1148-local-build-quality/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202612/logs/1148-local-build-quality/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-challenge-1.md`, `docs/plans/202612/logs/1148-local-build-quality/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-challenge-1.md`, `docs/plans/202612/logs/1148-local-build-quality/build-challenge-2.md` |
| build-decision | - | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-decision-1-1.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-3-1.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1148-local-build-quality/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests-changed.ts:30, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/tests-changed.ts:28, resolved by build-plan-verify (group 3, task 5)
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/tests-changed.ts:297, resolved by build-plan-verify (group 3, task 6)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1148-local-build-quality/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1148-local-build-quality-plan.md`, `docs/plans/202612/logs/1148-local-build-quality/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-challenge-1.md`, `docs/plans/202612/logs/1148-local-build-quality/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1148-local-build-quality/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1148-local-build-quality/build-challenge-1.md`, `docs/plans/202612/logs/1148-local-build-quality/build-challenge-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-decision-1-1.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1148-local-build-quality/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1148-local-build-quality/build-holistic-gate-1-3.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1148-local-build-quality/run-tests-1.md` |

## Challenge

- Task 4 — MEDIUM — ticked (`docs/plans/202612/1148-local-build-quality-plan.md`)
- Task 5 — HIGH — ticked (`docs/plans/202612/1148-local-build-quality-plan.md`)
- Task 6 — HIGH — ticked (`docs/plans/202612/1148-local-build-quality-plan.md`)

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1148
```
