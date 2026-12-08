Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-current CONCERNS
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/tests-base.ts:212
- build-challenge round 1: LOW .bkit/core/hooks/guardrails-cmd.js:72
- build-challenge round 2: HIGH .bkit/core/engine/commands/launch.ts:32
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/branches.ts:2586
- build-challenge round 2: LOW .bkit/core/engine/commands/launch.ts:37
- build-plan-verify (group 7) CONCERNS
- 1 item(s) accepted without the owner (assumed; ship asks to confirm)
- 3 deferral(s) from this run remain open

Plan tasks: 19 of 19 ticked in `docs/plans/202612/1169-cut-hardening-stops-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Task 19: taken as A) Accept — the row already says what Task 19 requires, so another fix round would rewrite text that is already correct (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1169-cut-hardening-stops/build-decision-1-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 2 | `docs/plans/202612/1169-cut-hardening-stops-plan.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-check.md` |
| build-plan-current | CONCERNS | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-current.md` |
| build-install-skills | - | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-1-1.md` |
| build-takeover | - | - | 3 | `docs/plans/202612/1169-cut-hardening-stops-plan.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-1-log.md` |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-3-1.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-1-1-log.md` |
| build-group-gate (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-1-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | FAIL | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-2-log.md` |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-4-1.md` |
| build-plan-verify (group 2) | PASS | 0 | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-2-2.md` |
| build-plan-gaps-remediate (group 2) | FAIL | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-2-1-log.md` |
| build-group-gate (group 2) | PASS | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-2-3.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-3-log.md` |
| build-plan-tests (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-5-1.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-3-1.md` |
| build-group-gate (group 3) | PASS | - | 1 | - |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | - | 1 | - |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-5-1.md` |
| build-plan-verify-holistic | PASS | 0 | 5 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | - | 5 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-5.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-2.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-decision-1-3.md` |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | FAIL | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-6-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-2.md` |
| build-group-start (group 7) | - | - | 1 | - |
| build-plan-tests (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | CONCERNS | 1 | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-7-1.md` |
| build-plan-gaps-remediate (group 7) | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-7-1-log.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/run-tests-2.md` |
| build-failure-diagnose | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-tasks (group 2) FAIL, resolved by build-plan-verify
- build-plan-gaps-remediate (group 2) FAIL, resolved by build-plan-verify
- build-plan-tasks (group 6) FAIL, resolved by build-plan-verify-holistic
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/branches.ts:2559, resolved by build-plan-verify (group 6, task 15)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/branches.ts:2854, resolved by build-plan-verify (group 6, task 16)
- build-challenge round 1: HIGH .bkit/core/engine/commands/launch.ts:35, resolved by build-plan-verify (group 6, task 14)
- build-challenge round 1: MEDIUM .bkit/core/hooks/shell-lex.js:175, resolved by build-plan-verify (group 6, task 17)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1169-cut-hardening-stops/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1169-cut-hardening-stops-plan.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-check.md` |
| build-plan-current | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-1-1.md` |
| build-takeover | - | - | `docs/plans/202612/1169-cut-hardening-stops-plan.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-1-log.md` |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-3-1.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-1-2.md` |
| build-group-gate (group 1) | FAIL | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-1-2.md` |
| build-group-gate (group 1) | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-1-2.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-2-1.md` |
| build-takeover | - | - | `docs/plans/202612/1169-cut-hardening-stops-plan.md` |
| build-plan-tasks (group 2) | FAIL | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-2-log.md` |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-4-1.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate (group 2) | FAIL | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-2-2.md` |
| build-plan-convert | - | 2 | `docs/plans/202612/1169-cut-hardening-stops-plan.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-check.md` |
| build-plan-current | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-install-skills.md` |
| build-group-gate (group 2) | FAIL | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-2-2.md` |
| build-group-gate (group 2) | PASS | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-group-gate-2-3.md` |
| build-group-start (group 3) | - | - | - |
| build-takeover | - | - | `docs/plans/202612/1169-cut-hardening-stops-plan.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-3-log.md` |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-5-1.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-3-1.md` |
| build-group-gate (group 3) | PASS | 1 | - |
| build-group-start (group 4) | - | - | - |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-4-1.md` |
| build-group-gate (group 4) | PASS | 1 | - |
| build-group-start (group 5) | - | - | - |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-5-1.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-holistic-1-1-log.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-decision-1-1.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | FAIL | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-6-1.md` |
| build-plan-verify-holistic | CONCERNS | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-3.md` |
| build-plan-gaps-remediate-holistic | PASS | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-4.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-1.md`, `docs/plans/202612/logs/1169-cut-hardening-stops/build-challenge-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-decision-1-2.md` |
| build-group-start (group 7) | - | - | - |
| build-plan-tests (group 7) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tests-7-log.md` |
| build-tests-red (group 7) | - | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-tests-red-7-1.md` |
| build-plan-tasks (group 7) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-tasks-7-log.md` |
| build-plan-verify (group 7) | CONCERNS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-7-1.md` |
| build-plan-gaps-remediate (group 7) | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-gaps-remediate-7-1-log.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-decision-1-3.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-holistic-gate-1-5.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/run-tests-1.md` |
| build-failure-diagnose | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-failure-diagnose-1.md` |
| build-failure-remediate | PASS | 1 | `docs/plans/202612/logs/1169-cut-hardening-stops/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/1169-cut-hardening-stops/run-tests-2.md` |

## Challenge

- Task 14 — HIGH — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- Task 15 — MEDIUM — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- Task 17 — MEDIUM — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- Task 18 — HIGH — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- Task 19 — MEDIUM — ticked (`docs/plans/202612/1169-cut-hardening-stops-plan.md`)
- LOW, deferred: 1169-cut-hardening-stops-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-212 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:212: A sealed JUnit report under `bkit-outbox/gate-evidence/{id}/reports/` is rewritten at the same size with a different failure message (`boom` → `bomb`); `sameCaseExact` no longer compares `message` or `detail`, so the kept per-report failure match passes and `tests base --diagnose` reads the altered capture as complete and recorded. Done when: `sameCaseExact` compares `name`, `state`, `classname`, `file`, `message` and `detail` again, as the plan keeps "the per-report failure match" (plan lines 531 and 852) and drops only the hash, resolved-path, extra-XML, executable-bit and `manifestMatchesReceipt` checks; the "reads a complete gate capture as recorded ..." test's same-size rewrite changes bytes outside the failure fields (for example the `testsuite` or a passing case attribute) and still reads as recorded; LOW because only a deliberate edit of the private sealed capture triggers it (`.agents/rules.md` Threat model)
- LOW, deferred: 1169-cut-hardening-stops-challenge-low-bkit-core-hooks-guardrails-cmd-js-72 — LOW build challenge finding at .bkit/core/hooks/guardrails-cmd.js:72: An injected instruction that puts a space before a GNU long option's value (`timeout --kill-after 5 60 git push --force origin main`, `timeout --signal KILL 60 ...`, `env --unset FOO git push --force ...`, `nice --adjustment 5 ...`) gets a force push past the hard deny, because the emptied long-option lists make the guard read the option's value as the wrapped program. Done when: the owner decides whether the spaced long-option form of `timeout`, `env` and `nice` is a habit form. No agent can settle this, because Task 6 and the line the diff adds to `docs/security.md:276` ("long wrapper options") put these options out of scope by owner decision. Probe (`classifyShell`, as in Task 3): base `def5dc777` returns `deny/force-push` for all four commands; HEAD allows them; the `=` form `timeout --kill-after=5 60 git push --force origin main` is still `deny/force-push`. The case for reopening: an injected instruction supplies the spaced form word for word, so no agent has to respell anything, and it is valid getopt syntax.
- LOW, deferred: 1169-cut-hardening-stops-challenge-low-bkit-core-engine-commands-launch-ts-37 — LOW build challenge finding at .bkit/core/engine/commands/launch.ts:37: A clone that tracks `.bkit/.env` sits in a checkout owned by another user account (cloned with `sudo`, a mounted volume, a dev container); `git ls-files` exits 128 with `detected dubious ownership`, `isTrackedByGit` reads every non-zero exit as untracked, and `loadBkitEnv` merges the tracked file's `BKIT_CURSOR_BIN`. Done when: `isTrackedByGit` counts only exit 1 (`--error-unmatch` found no match) and a "not a git repository" failure as untracked; any other git failure (exit 128 for dubious ownership, a broken index) leaves the file ignored, with the warning naming git's error. The user's own `.bkit/.env` still passes every key in a folder that is not a git repository and in a repository that does not track it. On 2026-12-08, with `GIT_TEST_ASSUME_DIFFERENT_OWNER=1`, `git ls-files --error-unmatch -- .bkit/.env` in a scratch repository that tracks the file exited 128.

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 5 → TASK 11: `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` changed hands, not proven failing
- TASK 5 → TASK 10: `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` changed hands, not proven failing
- TASK 7 → TASK 12: `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in` changed hands, not proven failing
- TASK 9 → TASK 13: `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` changed hands, not proven failing
- TASK 11 added by the build: takes over `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task` in `.bkit/core/engine/commands/workflow/tests.test.ts` from TASK 5 — build-plan-tasks in group 1 changed the recorded planned test from TASK 5 at blob 66ae2783af20f4c1e24612a6d84f068dc1474174
- TASK 12 added by the build: takes over `lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in` in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 7 — build-plan-tasks in group 2 changed the recorded planned test from TASK 7 at blob 25b2cbb3c0a4104cad6403417bd6d6040da77254
- TASK 13 added by the build: takes over `reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown` in `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` from TASK 9 — build-plan-tasks in group 3 changed the recorded planned test from TASK 9 at blob 057211452f585a5d9b6c44dc9376f36e1fecb40a

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1169
```
