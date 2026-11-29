Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate-holistic CONCERNS
- build-challenge round 1: LOW .bkit/core/hooks/antigravity-hook.js:77
- build-failure-diagnose CONCERNS
- 1 deferral(s) from this run remain open

Plan tasks: 9 of 9 ticked in `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-holistic-gate-1-4.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-1.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-2-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-1.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-3-1.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/run-tests-2.md` |
| build-failure-diagnose | CONCERNS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-challenge round 1: HIGH .bkit/core/hooks/antigravity-hook.js:101, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: MEDIUM .bkit/core/hooks/readguard-engine.js:108, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/hooks/antigravity-hook.js:103, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: MEDIUM .bkit/core/hooks/antigravity-hook.js:102, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 2: HIGH .bkit/core/hooks/antigravity-hook.js:162, resolved by build-plan-verify (group 3, task 8)
- build-challenge round 2: MEDIUM .bkit/core/hooks/antigravity-hook.js:266, resolved by build-plan-verify (group 3, task 9)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1118-fix-antigravity-readguard-plan.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-1-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | FAIL | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-1.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-1.md`, `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-holistic-gate-1-4.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/run-tests-1.md` |
| build-failure-diagnose | CONCERNS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202611/logs/1118-fix-antigravity-readguard/run-tests-2.md` |

## Challenge

- Task 4 — HIGH — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- Task 5 — MEDIUM — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- Task 8 — HIGH — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202611/1118-fix-antigravity-readguard-plan.md`)
- LOW, deferred: 1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77 — LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:77: Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable. Done when: `readPendingDigests` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` create `bkit-antigravity-retry-<uid>` with `mode: 0o700` and retry files with `mode: 0o600`, verify via `fs.lstatSync` that the retry directory is an owned non-symlink directory without group/world write bits (keeping existing owner `0o755` tests passing) and that any existing retry file is an owned regular non-symlink file at most 4,096 bytes with at most `AG_RETRY_MAX` digests, and fail open without reading, writing, or creating targets on a symlinked directory, symlinked file (dangling, empty, or `[]`), FIFO/special file, or oversized file (matching `docs/security.md` § Shell-Edit Inspection's non-blocking regular-file contract), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`

## Tests

- Attempt 1: FAIL, failures 3, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1118
```
