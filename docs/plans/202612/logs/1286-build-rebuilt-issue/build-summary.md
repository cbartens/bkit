Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/workflows.ts:1797
- 1 deferral(s) from this run remain open

Plan tasks: 3 of 3 ticked in `docs/plans/202612/1286-build-rebuilt-issue-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1286-build-rebuilt-issue-plan.md`, `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-check.md` |
| build-decision | - | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-decision-1-1.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/run-tests-1.md` |

## Resolved Findings

None

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1286-build-rebuilt-issue-plan.md`, `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-decision-1-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1286-build-rebuilt-issue/run-tests-1.md` |

## Challenge

- challenge-1 skipped: small change (276 lines, 8 files)
- LOW, deferred: 1286-build-rebuilt-issue-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1797-eaa668dc — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:1797: A committed `build-run-{n}` symbolic link in a feature's log folder makes the next build run's `workflows start` move the earlier run's step files, issue text in `build-input-*.md` included, into whatever folder the link names, outside the repository. Done when: `archiveBuildRun` refuses with a usage error naming `build-run-{n}` when that path exists and `lstatSync` reports anything other than a real directory, before any file moves; a real `build-run-{n}` folder still works as the third-run case expects.

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1286
```
