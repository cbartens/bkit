Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate-holistic CONCERNS

Plan tasks: 10 of 10 ticked in `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.holistic Q1 — Task 3: taken as A) Fix now — the change is one line, and without it the outside-repository case is unproven on the CI machines that run the suite (ask:false, LOCAL). (`docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-1.md`)
- build.holistic Q1 — Holistic verify: taken as A) Try again — cause unknown: 1 case(s) with no resolvable file. there is no earlier round to compare with (ask:false, LOCAL). (`docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-4.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 5 | - |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-holistic-1-4-log.md` |
| build-decision | - | - | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-4.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-1.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-3-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-1.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-4-2.md` |
| build-plan-gaps-remediate (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-4-1-log.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/core/hooks/guardrails-shell.js:58, resolved by build-plan-verify (group 3, task 7)
- build-challenge round 2: MEDIUM .bkit/core/hooks/guardrails-shell.js:46, resolved by build-plan-verify (group 4, task 10)
- build-challenge round 2: LOW .bkit/core/hooks/guardrails-shell.js:48, resolved by closed deferral
- build-challenge round 2: LOW .bkit/core/hooks/guardrails-cmd.js:294, resolved by closed deferral
- build-challenge round 2: LOW .bkit/core/hooks/gateguard-engine.js:446, resolved by closed deferral

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | FAIL | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-1.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-1.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | PASS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-3-2.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-1.md`, `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-challenge-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-3.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | CONCERNS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-4-1.md` |
| build-plan-gaps-remediate (group 4) | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-4-1-log.md` |
| build-plan-verify (group 4) | PASS | 2 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-4-2.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | FAIL | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-holistic-gate-1-4.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-plan-gaps-remediate-holistic-1-4-log.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/build-decision-1-4.md` |
| build-holistic-gate | PASS | 4 | - |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1173-skip-gateguard-checklists/run-tests-1.md` |

## Challenge

- Task 7 — MEDIUM — ticked (`docs/plans/202612/1173-skip-gateguard-checklists-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1173-skip-gateguard-checklists-plan.md`)

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 3 → TASK 6: `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` changed hands, not proven failing
- TASK 7 → TASK 10: `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` recorded failing
- TASK 6 → TASK 10: `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout` changed hands, not proven failing
- TASK 1 → TASK 10: `scratch › isScratchPath is true for a path outside the repository` changed hands, not proven failing

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1173
```
