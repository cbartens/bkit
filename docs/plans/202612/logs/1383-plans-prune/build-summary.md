Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plans.ts:1094
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plans.ts:1068
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:1311, accepted limitation
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:930
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:1278
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:1256
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:1297
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:1247
- build-challenge round 2: LOW .bkit/core/engine/commands/ci/ci.ts:103
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:772
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:963
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:972
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:1314
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:1294
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:1335
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:1285
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:1316
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/plans.ts:737
- build-failure-diagnose CONCERNS
- build-failure-remediate CONCERNS
- 2 item(s) accepted at the Decision Pause
- 1 item(s) accepted without the owner (assumed)
- 14 deferral(s) from this run remain open

Plan tasks: 13 of 13 ticked in `docs/plans/202612/1383-plans-prune-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.challenge Q1 — Task 12 C2-1 [.bkit/core/engine/commands/workflow/plans.ts:1311]: taken as A) Accept — it keeps the manager's recorded decision, and the review found no fact that the decision did not already name (worker, ask:false, CLOUD_CLAUDE). Decided by step 7. Not confirmed: ship reports it and defers it. (`docs/plans/202612/logs/1383-plans-prune/build-decision-1-2.md`)

## Manager Unsticks

Episodes: 3 (3 commit rows).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-29T22:30:00Z` | build-challenge | unchanged → unchanged | unchanged → unchanged | `b4e6f1b9e2f5e6f08cc4c24deaf7bb3fb8ffd14c` | `docs/plans/202612/1383-plans-prune-plan.md` | The manager's landing review of 128dc4bcd..67bca6680 failed on one MEDIUM finding; the round 1 reviewers confirmed it |
| `2026-12-30T00:37:48Z` | build-plan-verify-holistic | unchanged → unchanged | unchanged → unchanged | `3e4bdec3b1c82dd4fd29c254570c5dfbfe76962a` | `docs/plans/202612/1383-plans-prune-plan.md` | The second landing review of 67bca6680..514499962 found one MEDIUM fault: a Ctrl-C while files are put back leaves a file empty |
| `2026-12-30T01:43:09Z` | build-challenge | unchanged → unchanged | unchanged → unchanged | `56c528e94b7d435fe685fb0315617583282b1735` | `docs/plans/202612/1383-plans-prune-plan.md` | The third landing review of 514499962..02926d3d6 found one MEDIUM fault: text that another process adds to a run file during the prune is lost |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 3 | - |
| build-worktree-setup | - | - | 3 | `docs/plans/202612/logs/1383-plans-prune/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1383-plans-prune-plan.md`, `docs/plans/202612/logs/1383-plans-prune/build-plan-check.md` |
| build-decision | - | - | 4 | `docs/plans/202612/logs/1383-plans-prune/build-decision-1-4.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | FAIL | 1 | 4 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202612/logs/1383-plans-prune/build-holistic-gate-1-4.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 3 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-2-3.md` |
| build-plan-gaps-remediate (group 2) | PASS | - | 2 | `docs/plans/202612/logs/1383-plans-prune/build-plan-gaps-remediate-2-2-log.md` |
| build-group-gate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-group-gate-2-3.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-3-1.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-4-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-6-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 3 | `docs/plans/202612/logs/1383-plans-prune/run-tests-3.md` |
| build-failure-diagnose | CONCERNS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-failure-diagnose-1.md` |
| build-failure-remediate | CONCERNS | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-failure-remediate-1-log.md` |
| build-test-proof | - | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-test-proof-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-unproven-evidence-1.md` |

## Resolved Findings

- build-plan-verify-holistic FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1383-plans-prune/build-decision-1-3.md`), every item accepted
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:803, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:1092, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:1078, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plans.ts:1079, resolved by closed deferral
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:724, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:800, resolved by build-plan-verify (group 2, task 8)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:1076, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/plans.ts:777, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plans.ts:795, resolved by closed deferral
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/plans.ts:1079, resolved by closed deferral
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/plans.ts:936, resolved by closed deferral

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1383-plans-prune/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1383-plans-prune-plan.md`, `docs/plans/202612/logs/1383-plans-prune/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-decision-1-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate (group 2) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | CONCERNS | 2 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-2-2.md` |
| build-plan-gaps-remediate (group 2) | PASS | 2 | `docs/plans/202612/logs/1383-plans-prune/build-plan-gaps-remediate-2-2-log.md` |
| build-plan-verify (group 2) | PASS | 3 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-2-3.md` |
| build-group-gate (group 2) | PASS | 3 | `docs/plans/202612/logs/1383-plans-prune/build-group-gate-2-3.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1383-plans-prune/build-holistic-gate-1-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1383-plans-prune/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-group-start (group 5) | - | - | - |
| build-decision | - | 2 | `docs/plans/202612/logs/1383-plans-prune/build-decision-1-2.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-6-1.md` |
| build-plan-verify-holistic | FAIL | 4 | `docs/plans/202612/logs/1383-plans-prune/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1383-plans-prune/build-holistic-gate-1-4.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1383-plans-prune/build-input-1.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1383-plans-prune/build-decision-1-3.md` |
| build-challenge | CONCERNS | 3 | `docs/plans/202612/logs/1383-plans-prune/build-challenge-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-challenge-2.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1383-plans-prune/run-tests-1.md` |
| build-failure-diagnose | CONCERNS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-failure-diagnose-1.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1383-plans-prune/build-input-1.md` |
| build-failure-remediate | CONCERNS | 1 | `docs/plans/202612/logs/1383-plans-prune/build-failure-remediate-1-log.md` |
| build-run-tests | FAIL | 2 | `docs/plans/202612/logs/1383-plans-prune/run-tests-2.md` |
| build-run-tests | PASS | 3 | `docs/plans/202612/logs/1383-plans-prune/run-tests-3.md` |
| build-test-proof | - | 1 | `docs/plans/202612/logs/1383-plans-prune/build-test-proof-1.md`, `docs/plans/202612/logs/1383-plans-prune/build-unproven-evidence-1.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1383-plans-prune/build-decision-1-4.md` |

## Challenge

- Task 4 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- Task 13 — MEDIUM — ticked (`docs/plans/202612/1383-plans-prune-plan.md`)
- LOW, closed: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-2273dd84 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it. Done when: the lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason. Fixed in 2b1475d20: The lock and worktree check runs again for each feature right before its files are deleted, and a feature in use is listed under skipped. Test: prune --all skips a feature whose lock is taken while the issues are read.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1094-7a35a799 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1094: One feature whose files cannot be deleted ends `prune --all`: later features are never pruned, and the commit already made is not reported. Done when: a feature that cannot be listed or deleted is left whole and named under `skipped` with the reason. The other features are still pruned. The report with the commit sha is always printed, and the exit code is not 0.
- LOW, closed: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-795-26e0bd6c — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:795: An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore. Done when: a folder that cannot be removed does not stop the commit of the deletions, or every deleted file is back Fixed in 2b1475d20: A folder that cannot be removed is logged and the deletions are still committed. Test: a folder that cannot be removed leaves no uncommitted deletion.
- LOW, closed: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-da3da9cc — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A workflow lock taken while the tracker is asked does not protect the feature from the prune. Done when: the lock and worktree check runs again right before a feature's files are deleted, and a feature found in use is listed in `skipped` with its reason Fixed in 2b1475d20: The lock and worktree check runs again for each feature right before its files are deleted, and a feature in use is listed under skipped. Test: prune --all skips a feature whose lock is taken while the issues are read.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-930-ffbee0b7 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:930: Another agent's commit takes in the moved files while `prune --all` still works, and the prune then puts them back as untracked files that no later prune deletes. Done when: a moved file that `HEAD` no longer holds counts as deleted. It is not passed to `git commit` and not moved back, and the output names the commit that took it in. The other moved files are still committed.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1278-68a65da5 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1278: A prune that starts while another one is committing calls that run's files "deleted earlier and not committed", and its printed command brings them back under the first run. Done when: a prune that meets the folder of a prune still running says that another prune is running, and prints no restore command for that run's files. The folder of a killed prune is still named and left in place, as the test `prune names the folder of an earlier killed run and leaves it` requires.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1256-44e5a59f — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1256: One log file that cannot be read ends `prune --all`, also with `--dry-run`, before any feature is pruned or listed. Done when: a feature whose files cannot be listed is named under `skipped` with the reason, the other features are still pruned or listed, the report is printed, and the exit code is not 0. A file that cannot be moved still puts every file back, as plan TASK 11 directs.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1297-f87d9fb7 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1297: A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned. Done when: `files` and `bytes` of each feature count only the files that the commit deleted, and the report names each path that was left out. Confirmed by the third landing review of #1383 and left as LOW by the manager of run #1147.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1247-39bc8d54 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1247: A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned. Done when: a `--fid` without a log folder is named under `skipped` with that reason, or the open deferral row stays as the record.
- LOW, closed: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-936-e38e43b4 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:936: Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it. Done when: a file whose size or modification time differs from what it was before the listing is not deleted: one that changed before the commit goes back to its path and is left out of the commit, and one that changed during the commit stays in the prune folder and is named with it. Closed: fixed in db3f2e145 as the manager directed. A file that changed during the prune stays in the prune folder and is named with it; it is not moved back. Tests in plans.integration.test.ts: "prune keeps and names a file that gets new text between the listing and the move" and "prune keeps and names a file written through an open handle after the move". A write after the last check is still lost, as docs/testing.md says
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-ci-ci-ts-103-7db8f4f5 — LOW build challenge finding at .bkit/core/engine/commands/ci/ci.ts:103: A closed terminal or dropped SSH session during the commit hook ends prune with the files deleted, uncommitted and nothing printed. Done when: SIGHUP during the stretch ends like SIGINT and SIGTERM, with the files committed or back in place. The cause is the shared helper: `CLEANUP_SIGNALS` in `.bkit/core/engine/commands/ci/ci.ts` lists SIGINT and SIGTERM only, so its other callers (the slop check and the base test runs) have the same gap. In `plans prune` no content is lost: the next prune names the missing files and the command that brings them back.
- LOW, deferred: 1383-plans-prune-file-written-during-move-back-is-overwritten — `putBack` checks that a path is free and then calls `fs.renameSync`, which replaces an existing file. A file written between the two calls is lost. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.
- LOW, deferred: 1383-plans-prune-printed-command-does-nothing-for-taken-path — The recovery command writes only missing files. When another file still stands at a path, the command leaves it alone, and the message does not say to move that file away first. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.
- LOW, deferred: 1383-plans-prune-left-in-place-line-has-no-advice — The line names every other `bkit-prune-…` folder in the Git folder. It does not say when it is safe to delete, and it also names the folder of a prune that is still running. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.
- LOW, deferred: 1383-plans-prune-linked-worktree-on-other-disk-has-no-plain-reason — The Git folder of a linked worktree lies in the main checkout. When the worktree is on another disk, the first move fails. The run changes nothing and says so, but gives only the system's error text as the reason. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-772-ae3abd20 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:772: A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message. Done when: a prune folder that stays because a file changed lies in the Git folder that all worktrees share, the log names that place, and the next prune from any checkout names it. The moves themselves stay as plan TASK 11 directs. `dist/` is rebuilt.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-963-e5a5a6ac — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:963: In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there. Done when: the project's hooks see the same environment for path patterns in the prune's commit as in a plain `git commit`, and a log file with `[`, `*` or a leading `:` in its name still matches only itself. `dist/` is rebuilt.
- LOW, deferred: 1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1316-13c57054 — LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1316: A tracked file name that holds line breaks prints its own "Bring them back with:" line and command in the output of `plans prune`, above the real one. Done when: every path in the log lines and error texts of `plans prune` stands on one line with its control characters escaped or replaced, and the JSON report still holds the exact path

## Tests

- Attempt 1: FAIL, failures 1, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: FAIL, failures 6, ran `pnpm bkit:gate:changed (18 changed files)`
- Attempt 3: PASS, failures 0, ran `pnpm bkit:gate:changed (18 changed files)`

## Tests that changed hands

- TASK 4 → TASK 11: `prune prints the command that brings the files back when it cannot restore them` recorded failing

## Test Proofs

<!-- prettier-ignore -->
| Task | Test | Original Red | Proof Path | Pre-Fix SHA | Failing Assertion | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| TASK 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` :: `a stop during the commit hook leaves no uncommitted deletion` | `red` — expected [ …(4) ] to deeply equal [] | `red-replayed` | `b4e6f1b` | AssertionError: expected [ …(4) ] to deeply equal [] (four ` D docs/plans/202612/logs/11-done/…` lines, `plans.integration.test.ts:810:52`) | `REPLAY_PROVEN` |
| TASK 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` :: `a stop while the files are put back leaves every file complete` | `red` — [bkit-plans] git commit failed, nothing was pruned: git ended without a message The other deleted files are restored. Left alone, because something else is there now: docs/plans/202612/logs/11-done/big/0.log : expected [ Array(1) ] to deeply equal [] | `red-replayed` | `3e4bdec` | AssertionError: expected [ Array(1) ] to deeply equal [] (`docs/plans/202612/logs/11-done/big/0.log`, `plans.integration.test.ts:1103:47`) | `REPLAY_PROVEN` |

## Risks and Action Items

- Accepted: docs/plans/202612/logs/1383-plans-prune/build-decision-1-3.md: Decision: Accept — the owner's choice (owner, 2026-12-30)
- Accepted: docs/plans/202612/logs/1383-plans-prune/build-decision-1-4.md: Decision: Accept — the owner's choice (owner, 2026-12-30)
- TEST EXCEPTION, task 12: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` — Git keeps every file, and the next prune names the missing files and the command that restores them. (owner, 2026-12-30) (`docs/plans/202612/1383-plans-prune-plan.md`)

## Skills

<!-- prettier-ignore -->
| Group | Given | Read |
| --- | --- | --- |
| 1 | `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` | `.agents/skills/node/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` |

## Recommended Next Step

```text
/bkit-ship #1383
```
