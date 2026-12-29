Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/decisions.ts:1664
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/decisions.ts:1783
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/decisions.ts:1664
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:1676
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:1795
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:1795
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/decisions.ts:1676
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/decisions.ts:1676
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/decisions.ts:1795
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/decisions.ts:1795
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/decisions.ts:1676
- 10 deferral(s) from this run remain open

Plan tasks: 12 of 12 ticked in `docs/plans/202612/1370-managed-run-history-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Task 2: taken as B) Fix now — completeness requires passing Task 2's planned test rather than accepting a broken fixture (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1370-managed-run-history/build-decision-1-2.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1370-managed-run-history-plan.md`, `docs/plans/202612/logs/1370-managed-run-history/build-plan-check.md` |
| build-decision | - | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-decision-1-2.md` |
| build-plan-current | CONCERNS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | FAIL | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202612/logs/1370-managed-run-history/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-2-2.md` |
| build-group-gate (group 2) | PASS | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-group-gate-2-2.md` |
| build-plan-gaps-remediate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-2-1-log.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-3-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-4-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1370-managed-run-history/run-tests-1.md` |
| build-test-proof | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-test-proof-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-unproven-evidence-1.md` |

## Resolved Findings

- build-plan-current CONCERNS, resolved by build-plan-verify
- build-plan-tasks (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1370-managed-run-history/build-decision-1-2.md`), task 4 verified
- build-plan-gaps-remediate (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1370-managed-run-history/build-decision-1-2.md`), task 4 verified
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:330, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:332, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/summary.ts:491, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1084, resolved by build-plan-verify (group 2, task 8)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/decisions.ts:1878, resolved by build-plan-verify (group 2, task 9)
- build-challenge round 1: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1082, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077, resolved by build-plan-verify (group 4, task 11)
- build-challenge round 2: MEDIUM .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077, resolved by build-plan-verify (group 4, task 12)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1370-managed-run-history/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1370-managed-run-history-plan.md`, `docs/plans/202612/logs/1370-managed-run-history/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-decision-1-1.md` |
| build-plan-current | CONCERNS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | FAIL | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-1-1-log.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-decision-1-2.md` |
| build-plan-tests (group 1) | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-1-2.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-2-1.md` |
| build-group-gate (group 2) | FAIL | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-group-gate-2-1.md` |
| build-plan-gaps-remediate (group 2) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-2-2.md` |
| build-group-gate (group 2) | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-group-gate-2-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1370-managed-run-history/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1370-managed-run-history/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 3 | `docs/plans/202612/logs/1370-managed-run-history/build-challenge-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/run-tests-1.md` |
| build-test-proof | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/build-test-proof-1.md`, `docs/plans/202612/logs/1370-managed-run-history/build-unproven-evidence-1.md` |

## Challenge

- Task 5 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- Task 12 — MEDIUM — ticked (`docs/plans/202612/1370-managed-run-history-plan.md`)
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-e1f416bf — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function`. Done when: `decisions.ts` and `open-decision.ts` guard `OWNER_ONLY_QUESTIONS` lookups with `Object.hasOwn(OWNER_ONLY_QUESTIONS, questionHeader)` so prototype keys resolve as `undefined` / unclassified instead of throwing `TypeError`
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1783-817f9801 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1783: `decisions apply --by=manager` validates active managed-run binding against `ctx.cwd` instead of the decision file's repository, allowing an active managed run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number. Done when: `decisions apply --by=manager` and `decisions answers` check `managedRunFor(path.dirname(file), fid)` (matching `whoMayAnswerParts` at line 375), preserving linked-worktree invocations within the same git common directory while rejecting `--file` targets belonging to a separate unbound standalone repository with exit `2` and zero rows written
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-a86e11eb — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` property lookup on `OWNER_ONLY_QUESTIONS` in `decisions apply --by=worker` crashes with an unhandled `TypeError` (and returns a function in `whoMayAnswer`) when a decision file carries a prototype-key `Question:` header. Done when: `decisions.ts:1664` and `open-decision.ts:1419,1431` guard lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` with `Object.hasOwn(...)` so prototype-named `Question:` headers never resolve inherited `Object.prototype` methods, never throw `TypeError` in `decisions apply --by=worker`, and return `{ by: "owner", point: "unclassified" }` from `whoMayAnswer`
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-efc81a0b — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function` and leaks prototype functions in `whoMayAnswer`. Done when: `decisions.ts:1676` and `open-decision.ts:1433,1444,1447` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` with `Object.hasOwn(...)` so prototype keys resolve as `undefined` / `{ by: "owner", point: "unclassified" }` instead of throwing `TypeError` or returning functions
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-afe56dc6 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1795: `decisions apply --by=manager` and `decisions answers` check active managed-run binding against `ctx.cwd` instead of `path.dirname(file)`, allowing a bound managed run in one repo to authorize permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number. Done when: `decisions apply --by=manager` (`:1795`) and `decisions answers` (`:2117`) call `managedRunFor(path.dirname(file), fid)` matching `whoMayAnswerParts`, preserving linked-worktree invocations sharing one git common directory while rejecting `--file` targets in a separate unbound standalone repository with exit `2` and zero rows written
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-f46e5ab9 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1795: Active managed-run check in `decisions apply --by=manager` and `decisions answers` uses `ctx.cwd` instead of the decision file's repository, allowing cross-repo permanent verified manager closures in a separate standalone repo sharing a FID or issue number. Done when: `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1795`) and `decisions answers` (`:2117`) check `managedRunFor(path.dirname(file), fid)` (matching `whoMayAnswerParts` at `:387`), preserving linked-worktree invocations within the same git common directory while rejecting `--file` targets inside a separate unbound standalone repository with exit `2` and zero rows written (and flagging manager rows in `decisions answers`)
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-07558f8b — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` and grant manager authority on prototype-key headers in `whoMayAnswer`. Done when: `.bkit/core/engine/commands/workflow/decisions.ts:1676` and `.bkit/core/engine/commands/workflow/open-decision.ts:1433,1445-1448` guard property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype-named `Question:` or `From:` headers never resolve inherited `Object.prototype` methods, never throw `TypeError` in attended `decisions apply --by=worker`, and return `{ by: "owner", point: "unclassified" }` from `whoMayAnswer`
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-1f03857b — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function` and grant manager authority or leak prototype functions in `whoMayAnswer`. Done when: `decisions.ts:1676` and `open-decision.ts:1433,1445-1448` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype keys resolve as `undefined` / `{ by: "owner", point: "unclassified" }` instead of throwing `TypeError`, returning functions, or granting manager authority
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-653a4fb3 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1795: Active managed-run binding in `decisions apply --by=manager` and `decisions answers` checks `ctx.cwd` instead of `path.dirname(file)`, allowing a bound run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing a FID or issue number. Done when: `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1795`) and `decisions answers` (`.bkit/core/engine/commands/workflow/decisions.ts:2117`) resolve active managed-run binding via `managedRunFor(path.dirname(file), fid)` matching `whoMayAnswerParts`, keeping linked-worktree invocations inside the same git common directory working while refusing `--file` targets in a separate unbound standalone repository with exit `2` and zero rows written (and emitting the unbound manager `flag` in `decisions answers`)
- LOW, deferred: 1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-8798cfb8 — LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` with `TypeError` and return prototype functions or manager authority in `whoMayAnswer` for prototype-named headers. Done when: `.bkit/core/engine/commands/workflow/decisions.ts:1676` and `.bkit/core/engine/commands/workflow/open-decision.ts:1433,1445-1448` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype-key `Question:` or `From:` headers never throw `TypeError: ownerPoint.startsWith is not a function` in attended `decisions apply --by=worker` and always fail closed to `{ by: "owner", point: "unclassified" }` in `whoMayAnswer`

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 2 → TASK 4: `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` changed hands, not proven failing

## Test Proofs

<!-- prettier-ignore -->
| Task | Test | Original Red | Proof Path | Pre-Fix SHA | Failing Assertion | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| TASK 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` :: `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` | `vacuous` | `red-replayed` | `6bda544` | AssertionError: expected +0 to be 4 // Object.is equality at .bkit/core/engine/commands/workflow/decisions.test.ts:8584:39 (expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS)) | `REPLAY_PROVEN` |

## Risks and Action Items

- BLOCKED — Gap 1: TASK 2 planned test `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` — requires planned-test rewrite (locked TEST FIRST test cannot be edited in remediation): test calls `checkout()` without writing `package.json` with `{"bkit":{"workflows":{"build":{"plan":{"ask":false}}}}}` before running attended `decisions apply --by=worker --point=build.plan`, so `decisions.ts` rightly exits 2 under default `build.plan.ask: true` (reproduced via targeted vitest run: expected 2 to be 0 at `decisions.test.ts:8623`); allocate rewrite to tests takeover task to seed `bkit.workflows.build.plan.ask: false` in `root/package.json` (`docs/plans/202612/logs/1370-managed-run-history/build-plan-gaps-remediate-1-1-log.md`)
- `docs/plans/202612/1370-managed-run-history-plan.md`: 5. The owner answers Q2 via `bkit decisions apply --by=owner --answer=Q2=A` → Decision Pause step 5 writes no `TEST EXCEPTION` for Q1 (`Accept (verified)`), writes `- **TEST EXCEPTION:**` only for Q2, and commits the plan alone.

## Skills

<!-- prettier-ignore -->
| Group | Given | Read |
| --- | --- | --- |
| 1 | `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` | `.agents/skills/node/SKILL.md`, `.agents/skills/typescript-advanced-types/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` |

## Recommended Next Step

```text
/bkit-ship #1370
```
