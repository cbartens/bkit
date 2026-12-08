Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/junit.ts:213
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/tests.ts:2490
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/junit.ts:434
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tests-base.ts:521
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tests-base.ts:428
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tests-base.ts:1081
- 1 item(s) accepted without the owner (assumed; ship asks to confirm)
- 6 deferral(s) from this run remain open

Plan tasks: 17 of 17 ticked in `docs/plans/202611/1052-gate-evidence-plan-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1052-gate-evidence-plan-plan.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-plan-check.md` |
| build-plan-current | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-2-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-2-4.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-1.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-2-1.md` |
| build-group-gate (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-group-gate-2-1.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-1.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-4-1.md` |
| build-run-tests | PASS | 0 | 3 | `docs/plans/202611/logs/1052-helper-timers-build/run-tests-3.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-failure-remediate-1-log.md` |
| build-decision | - | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-decision-2-2.md` |

## Resolved Findings

- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/tests.ts:315, resolved by build-plan-verify (group 2, task 4)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/tests.ts:3274, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests-base.ts:803, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests-base.ts:732, resolved by build-plan-verify (group 2, task 8)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests-base.ts:738, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests.ts:2560, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/tests.ts:3273, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/junit.ts:258, resolved by build-plan-verify (group 3, task 11)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/junit.ts:223, resolved by build-plan-verify (group 3, task 12)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests-base.ts:969, resolved by build-plan-verify (group 3, task 13)
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/tests.ts:313, resolved by build-plan-verify (group 4, task 14)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/junit.ts:116, resolved by build-plan-verify (group 4, task 16)
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/tests.ts:2937, resolved by build-plan-verify (group 4, task 15)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/tests-base.ts:1153, resolved by build-plan-verify (group 4, task 17)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1052-helper-timers-build/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1052-gate-evidence-plan-plan.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-plan-check.md` |
| build-plan-current | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | HANDOVER | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-1-log.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-2-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-2-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-1.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-2-1.md` |
| build-group-gate (group 2) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-group-gate-2-1.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | FAIL | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-2-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | 3 | - |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-1.md`, `docs/plans/202611/logs/1052-helper-timers-build/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202611/logs/1052-helper-timers-build/build-plan-verify-holistic-2-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202611/logs/1052-helper-timers-build/build-holistic-gate-2-4.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202611/logs/1052-helper-timers-build/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-failure-remediate-1-log.md` |
| build-run-tests | FAIL | 2 | `docs/plans/202611/logs/1052-helper-timers-build/run-tests-2.md` |
| build-decision | - | 1 | `docs/plans/202611/logs/1052-helper-timers-build/build-decision-2-1.md` |
| build-run-tests | PASS | 3 | `docs/plans/202611/logs/1052-helper-timers-build/run-tests-3.md` |
| build-decision | - | 2 | `docs/plans/202611/logs/1052-helper-timers-build/build-decision-2-2.md` |

## Challenge

- Task 4 — HIGH — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 5 — HIGH — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 6 — HIGH — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 13 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 14 — HIGH — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 15 — HIGH — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- Task 17 — MEDIUM — ticked (`docs/plans/202611/1052-gate-evidence-plan-plan.md`)
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-213 — LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:213: `resolvePreservingLeaf` throws an uncaught `ENOENT` when an existing ancestor directory of a target path is a dangling symlink. Done when: `resolvePreservingLeaf` in `.bkit/core/engine/commands/workflow/junit.ts` handles `ENOENT` from `fs.realpathSync(cur)` when an existing ancestor `cur` is a dangling symlink (walking up to the nearest resolvable ancestor or returning `abs`), so `bkit tests base --diagnose` exits 0 with `verdict: "unknown"` instead of throwing an uncaught error (matching `.bkit/core/.bkit/cli.md` § `tests` and `docs/security.md` § Input validation).
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2490 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:2490: `helperSnapshot` accepts pre-existing group/world-writable or foreign-owned snapshot files and creates directories before validating flags. Done when: `tests progress` validates `--who`, `--checkout`, `--invocation`, and `--budget-ms` before calling `fs.mkdirSync`, and `helperSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any pre-existing snapshot file whose POSIX mode has group/world write bits (`(stat.mode & 0o022) !== 0`) or whose `stat.uid` differs from `process.getuid()` (keeping existing owner `0o644` and `0o600` snapshot tests passing, per `docs/security.md` § Shell-Edit Inspection and `docs/data-schema.md` § Private outbox records), and rebuild `dist/commands/workflow/tests.js` to match.
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434 — LOW build challenge finding at .bkit/core/engine/commands/workflow/junit.ts:434: `runTestFile` crashes with uncaught `EISDIR` and leaks `bkit-test-report-*` temp directories when `$BKIT_TEST_REPORT` is a directory or symlink. Done when: `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts` wraps execution and report reading in `try { ... } finally { fs.rmSync(dir, { recursive: true, force: true }); }` and checks `fs.lstatSync(report, { throwIfNoEntry: false })?.isFile()` before reading `$BKIT_TEST_REPORT`, returning `cases: null` without crashing with `EISDIR`, following symlinks, or leaking `bkit-test-report-*` temp directories (matching `docs/security.md` § Input validation and `docs/testing.md` § Test reports), with `dist/commands/workflow/junit.js` rebuilt to match.
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-521 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:521: `readPriorDiagOutputs` calls `fs.lstatSync` outside its `try/catch`, crashing `tests base --diagnose` with uncaught `ENOTDIR` when an outbox diagnostic parent is a file. Done when: `readPriorDiagOutputs` in `.bkit/core/engine/commands/workflow/tests-base.ts` moves `fs.lstatSync(receiptsDir, { throwIfNoEntry: false })` inside its `try/catch` block so a non-directory `gate-diagnostics` or `gate-diagnostics/{id}` file in the private outbox logs a bounded warning and returns `{ ok: false, outputs }` (`sourceStatus: "changed"`, `verdict: "unknown"`, exit 0) instead of crashing `bkit tests base --diagnose` with an uncaught `ENOTDIR` (matching `docs/observability.md` § Correlation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-428 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:428: `verifyBoundCapture` checks `entry.sealedRel.startsWith("reports/")` before path normalization, letting `reports/../` read non-report files inside `evidenceDir` as JUnit reports. Done when: `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts` normalizes both `entry.rel` and `entry.sealedRel` via `safeRelative` and requires `safeEntryRel === entry.rel` and `safeSealedRel === "reports/" + safeEntryRel` so `reports/../` segments cannot read sibling files inside `evidenceDir` as JUnit reports (per `docs/security.md` § Input validation and `docs/data-schema.md` § Private outbox records), with `dist/commands/workflow/tests-base.js` rebuilt to match.
- LOW, deferred: 1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1081 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1081: `tests base --out` writes directly via `fs.writeFileSync(outFull)` instead of atomic stage-and-rename, overwriting hard-linked files in place and leaving a symlink-swap TOCTOU window. Done when: `tests-base.ts:1078-1081` publishes `--out` atomically via an exclusive sibling stage file (`flag: "wx"`) followed by `assertSafeOutTarget(top, outFull)` and `fs.renameSync(stage, outFull)` (cleaning up the stage file in `finally`, matching `publishSafeFile` in `tests.ts`), so hard-linked targets and concurrent symlink swaps cannot overwrite an external inode in place (per `docs/security.md` § Trust boundaries and § Input validation), with `dist/commands/workflow/tests-base.js` rebuilt to match.

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: FAIL, failures 1, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 3: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- Assumed, not confirmed: docs/plans/202611/logs/1052-helper-timers-build/build-decision-2-2.md: Decision: Accept (assumed) — the test already failed before the feature code existed, and the later edit only removed a type cast to pass the slop gate without weakening any assertion (ask:false, LOCAL, 2026-12-02)

## Recommended Next Step

```text
/bkit-ship #1052
```
