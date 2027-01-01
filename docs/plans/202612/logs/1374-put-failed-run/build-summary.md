Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-verify-holistic CONCERNS
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/workflows.ts:3785
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/workflows.ts:3845
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3838
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3869
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/workflows.ts:3856
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/workflows.ts:1481
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/workflows.ts:3882
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/workflows.ts:3814
- 2 item(s) accepted at the Decision Pause
- 5 deferral(s) from this run remain open

Plan tasks: 19 of 19 ticked in `docs/plans/202612/1374-put-failed-run-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.holistic Q1 — Task 17: taken as A) Two settings — Both calls keep the answers they give on dev, and neither can start a configured command (manager, managed-run, LOCAL). Decided by step 2. (`docs/plans/202612/logs/1374-put-failed-run/build-decision-1-3.md`)

## Manager Unsticks

Episodes: 3 (3 commit rows).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-30T06:58:02Z` | build-worktree-setup | medium → medium | claude-opus-5-6 → claude-opus-5-6 | `bb7c3dcc6` | `.bkit/version,DETAILS.md,docs/capabilities.md,scripts/gate/bkit-text-ceiling.json,.bkit/friction.jsonl` | The resume rebase stopped on scripts/gate/bkit-text-ceiling.json |
| `2026-12-30T22:45:50Z` | build-plan-verify-holistic | medium → medium | claude-opus-5-6 → claude-opus-5-6 | `952ba3ef1` | `.bkit/core/engine/commands/workflow/workflows.ts,.bkit/core/engine/commands/workflow/workflows.test.ts,.bkit/core/.bkit/workflows.md,.bkit/workflows.md,dist/commands/workflow/workflows.js,docs/deferrals.jsonl,docs/plans/202612/1374-put-failed-run-plan.md` | The manager's review of group 4 found that any later pause hides the failed run's handover, also a pause that wrote none |
| `2026-12-31T12:44:09Z` | build-worktree-setup | medium → medium | claude-opus-5-6 → claude-opus-5-6 | `fa1829c18` | `.bkit/core/engine/commands/workflow/workflows.ts,dist/commands/workflow/workflows.js,dist/commands/workflow/ledgers.js,.bkit/version,DETAILS.md,docs/capabilities.md,scripts/gate/bkit-text-ceiling.json` | The resume rebase replayed an old hand-resolved merge of dev and stopped |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 5 | - |
| build-worktree-setup | - | - | 5 | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1374-put-failed-run-plan.md`, `docs/plans/202612/logs/1374-put-failed-run/build-plan-check.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-decision-1-2.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-1-3.md` |
| build-plan-gaps-remediate (group 1) | FAIL | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-1-1-log.md` |
| build-group-gate (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-group-gate-1-3.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | CONCERNS | 1 | 8 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-8.md` |
| build-holistic-gate | PASS | - | 8 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-8.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-holistic-1-8-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-3-3.md` |
| build-plan-gaps-remediate (group 3) | PASS | - | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-3-2-log.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-4-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tests (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-5-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-6-1.md` |
| build-group-start (group 7) | - | - | 1 | - |
| build-plan-tests (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | PASS | 0 | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-7-2.md` |
| build-plan-gaps-remediate (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-7-1-log.md` |
| build-takeover | - | - | 1 | `docs/plans/202612/1374-put-failed-run-plan.md` |
| build-group-start (group 8) | - | - | 1 | - |
| build-plan-tests (group 8) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-8-1.md` |
| build-run-tests | PASS | 0 | 3 | `docs/plans/202612/logs/1374-put-failed-run/run-tests-3.md` |
| build-test-proof | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-test-proof-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-unproven-evidence-1.md` |
| build-group-start (group 9) | - | - | 1 | - |
| build-plan-tests (group 9) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-9-log.md` |
| build-tests-red (group 9) | - | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-9-1.md` |
| build-plan-tasks (group 9) | PASS | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-9-log.md` |
| build-plan-verify (group 9) | PASS | 0 | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-9-1.md` |

## Resolved Findings

- build-plan-gaps-remediate (group 1) FAIL, resolved by build-plan-verify
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3868, resolved by build-plan-verify (group 3, task 4)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3841, resolved by build-plan-verify (group 3, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3820, resolved by build-plan-verify (group 3, task 6)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3848, resolved by build-plan-verify (group 5, task 12)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:1477, resolved by build-plan-verify (group 5, task 13)
- build-challenge round 3: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3845, resolved by build-plan-verify (group 6, task 15)
- build-challenge round 3: MEDIUM .bkit/core/engine/commands/workflow/workflows.ts:3812, resolved by build-plan-verify (group 6, task 16)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1374-put-failed-run-plan.md`, `docs/plans/202612/logs/1374-put-failed-run/build-plan-check.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-decision-1-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-1-log.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | FAIL | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-1-2.md` |
| build-group-gate (group 1) | FAIL | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-group-gate-1-2.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-plan-verify (group 1) | PASS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-1-3.md` |
| build-group-gate (group 1) | PASS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-group-gate-1-3.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-2-1.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | FAIL | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | CONCERNS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate (group 3) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-3-1-log.md` |
| build-plan-verify (group 3) | CONCERNS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-3-2.md` |
| build-plan-gaps-remediate (group 3) | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-3-2-log.md` |
| build-plan-verify (group 3) | PASS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-3-3.md` |
| build-plan-verify-holistic | CONCERNS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-3.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-4.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 5) | - | - | - |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-5-1.md` |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-5-1.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-5.md` |
| build-challenge | CONCERNS | 3 | `docs/plans/202612/logs/1374-put-failed-run/build-challenge-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-challenge-2.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-6-1.md` |
| build-group-start (group 7) | - | - | - |
| build-plan-tests (group 7) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | CONCERNS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-7-1.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1374-put-failed-run/build-input-1.md` |
| build-plan-gaps-remediate (group 7) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-7-1-log.md` |
| build-plan-verify (group 7) | PASS | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-7-2.md` |
| build-plan-verify-holistic | CONCERNS | 6 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-6.md` |
| build-holistic-gate | FAIL | 6 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-6.md` |
| build-takeover | - | - | `docs/plans/202612/1374-put-failed-run-plan.md` |
| build-plan-gaps-remediate-holistic | FAIL | 6 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-holistic-1-6-log.md` |
| build-group-start (group 8) | - | - | - |
| build-plan-tests (group 8) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-8-1.md` |
| build-plan-verify-holistic | PASS | 7 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-7.md` |
| build-holistic-gate | PASS | 7 | - |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/run-tests-1.md` |
| build-test-proof | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-test-proof-1.md`, `docs/plans/202612/logs/1374-put-failed-run/build-unproven-evidence-1.md` |
| build-group-start (group 9) | - | - | - |
| build-plan-tests (group 9) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tests-9-log.md` |
| build-tests-red (group 9) | - | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-tests-red-9-1.md` |
| build-plan-tasks (group 9) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-tasks-9-log.md` |
| build-plan-verify (group 9) | PASS | 1 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-9-1.md` |
| build-plan-verify-holistic | CONCERNS | 8 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-verify-holistic-1-8.md` |
| build-holistic-gate | PASS | 8 | `docs/plans/202612/logs/1374-put-failed-run/build-holistic-gate-1-8.md` |
| build-plan-gaps-remediate-holistic | PASS | 8 | `docs/plans/202612/logs/1374-put-failed-run/build-plan-gaps-remediate-holistic-1-8-log.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1374-put-failed-run/build-decision-1-4.md` |
| build-run-tests | FAIL | 2 | `docs/plans/202612/logs/1374-put-failed-run/run-tests-2.md` |
| build-run-tests | PASS | 3 | `docs/plans/202612/logs/1374-put-failed-run/run-tests-3.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1374-put-failed-run/build-decision-1-2.md` |

## Challenge

- Task 4 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 13 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 15 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202612/1374-put-failed-run-plan.md`)
- LOW, deferred: 1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3845-a7982c9f — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3845: A union merge repeats a build's `workflow-started` row, the engine then looks for the moved handover in `build-run-2/` instead of `build-run-1/`, and the next run gets no handover and no log line. Done when: the folder number comes from the same run count that `workflows start` uses, so a repeated `workflow-started` row does not change it
- LOW, deferred: 1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3856-a49eb5c3 — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3856: A debug run fails, the project's commit hook reformats its handover, the next debug run stops at a question without a new handover, and the next input drops the failed run's handover. Done when: a later stop that left the failed run's committed handover unchanged does not hide it, also when a commit hook reformatted that file (for example, `question-handover` names a handover only when Git shows the file as new or changed, as `recordFailureHandover` does); a stop that recorded another text, and a row with `handover` but no `blob`, still hide it
- LOW, deferred: 1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1481-d2a65b4e — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:1481: A ship failed before the upgrade to this version, the next ship fails without a new handover, and `workflows handover` records the first ship's text as the second ship's. Done when: a handover whose text `origin/dev` already holds at the same path, with no row that names it, gets no `failure-handover` row; a new text gets one as before; no date is read
- LOW, deferred: 1374-put-failed-run-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-3814-c2f04807 — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:3814: In a clone without file contents (`git clone --filter=blob:none`) that loses its connection, `origin/dev` holds a failed ship, Git cannot load its `status.jsonl`, and the debug input leaves the handover out without the promised log line. Done when: when `origin/dev` names `status.jsonl` or the handover but Git cannot load its text, `workflows input` writes the file with exit 0 and logs one line that says what is left out; a file that `origin/dev` does not hold still logs nothing

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:changed (88 changed files)`
- Attempt 2: FAIL, failures 3, ran `pnpm bkit:gate:changed (91 changed files)`
- Attempt 3: PASS, failures 0, ran `pnpm bkit:gate:changed (91 changed files)`

## Tests that changed hands

- TASK 1 → TASK 8: `the next input holds the failed run's handover word for word under a dated heading` recorded failing
- TASK 1 → TASK 8: `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` recorded failing
- TASK 1 → TASK 8: `the next input takes a ship handover that is only on origin/dev` recorded failing
- TASK 4 → TASK 8: `the next input leaves out the handover of a stop that the failed run resumed from` recorded failing
- TASK 5 → TASK 8: `the next input leaves out an earlier run's handover that was committed during the failed run` recorded failing
- TASK 6 → TASK 8: `the next input leaves out a handover when the failed run has no start row of its own` recorded failing
- TASK 8 → TASK 12: `the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one` recorded failing
- TASK 12 → TASK 15: `the next input holds the handover of a run that failed before its start row` recorded failing
- TASK 8 → TASK 15: `the next input leaves out a handover when the failed run has no start row of its own` recorded failing
- TASK 7 → TASK 18: `the push and the flush save the failure-handover row` changed hands, not proven failing
- TASK 18 added by the build: takes over `the push and the flush save the failure-handover row` in `.bkit/core/engine/commands/workflow/workflows.test.ts` from TASK 7 — build-plan-gaps-remediate-holistic changed the recorded planned test from TASK 7 at blob 984b7bebb084de85f97f4792098529492fc6ba13

## Risks and Action Items

- Accepted: docs/plans/202612/logs/1374-put-failed-run/build-decision-1-4.md: Decision: Accept — the owner's choice (owner, 2026-12-31)
- Accepted: docs/plans/202612/logs/1374-put-failed-run/build-decision-1-2.md: Decision: Accept — the owner's choice (owner, 2027-01-01)
- TEST EXCEPTION, task 8: `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input keeps the failed run's handover after a later stop that wrote none` fails on the section being missing, for a build started again and for a plan started again — because the test fails without the fix and passes with it (owner, 2026-12-31) (`docs/plans/202612/1374-put-failed-run-plan.md`)

## Skills

<!-- prettier-ignore -->
| Group | Given | Read |
| --- | --- | --- |
| 1 | `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` | `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` |

## Recommended Next Step

```text
/bkit-ship #1374
```
