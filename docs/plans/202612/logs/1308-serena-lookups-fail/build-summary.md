Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: MEDIUM .bkit/instructions.md:7154
- build-challenge round 1: MEDIUM .bkit/core/workflows/bkit-ship.md:932
- build-challenge round 1: MEDIUM .bkit/templates/scripts/serena/bkit-serena.context.yml:48
- build-challenge round 1: MEDIUM .bkit/core/engine/checks/tips/catalogue.ts:124, out of goal — deferred
- build-challenge round 1: LOW .bkit/templates/scripts/serena/bkit-serena.context.yml:25
- build-challenge round 1: HIGH .bkit/core/.bkit/templates.md:624
- build-challenge round 1: MEDIUM .bkit/templates/scripts/serena/bkit-serena.context.yml:12, out of goal — deferred
- build-challenge round 1: MEDIUM .bkit/templates/scripts/serena/bkit-serena.context.yml:15
- build-plan-verify (group 2) CONCERNS
- build-plan-gaps-remediate-holistic CONCERNS
- build-challenge round 2: HIGH .bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47
- build-challenge round 2: MEDIUM .bkit/core/workflows/bkit-build.md:379
- build-challenge round 2: MEDIUM .bkit/core/engine/checks/tips/catalogue.ts:124, out of goal — deferred
- build-challenge round 2: LOW .bkit/templates/scripts/serena/bkit-serena-mcp.sh:32
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/worktrees.ts:104
- build-challenge round 2: HIGH .bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47
- build-challenge round 2: HIGH .bkit/core/.bkit/templates.md:634
- build-challenge round 2: HIGH .bkit/core/engine/commands/workflow/worktrees.ts:99
- build-challenge round 2: MEDIUM .bkit/templates/scripts/serena/bkit-serena.context.yml:12, out of goal — deferred
- build-challenge round 2: MEDIUM .bkit/core/engine/checks/tips/catalogue.ts:124, out of goal — deferred
- build-challenge round 2: LOW .bkit/templates/scripts/serena/bkit-serena-mcp.sh:32
- 8 deferral(s) from this run remain open

Plan tasks: 24 of 24 ticked in `docs/plans/202612/1308-serena-lookups-fail-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.verify Q1 — Verify: taken as B) Decide — the last round made progress (headless, ask:false, LOCAL). Decided by step 3. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-4.md`)
- build.verify Q2 — Task 9: taken as B) Fix now — the required workspace name conflicts with the assertion, and the complete launch configuration must stay checked. (headless, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-4.md`)
- build.challenge Q1 — Task 12 C2-1 [`.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47`]: taken as B) Fix now — leaving `single_project: true` breaks the security boundary and re-exposes editing and shell tools on Cursor, OpenCode, and Antigravity (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q2 — Task 13 C2-8 [`.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47`]: taken as B) Fix now — an untrusted project file must not re-enable `execute_shell_command`, editing tools, or JetBrains backend overrides outside guards (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q3 — Task 14 C2-9 [`.bkit/core/.bkit/templates.md:634`]: taken as B) Fix now — telling users to keep an unrestricted global `serena` active leaves editing tools and `get_current_config` bypassing guards (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q4 — Task 15 C1-6 [`.bkit/core/engine/commands/workflow/worktrees.ts:99`]: taken as B) Fix now — approving worktree project files with command-execution keys loosens security and contradicts owner decision `1B-a` (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q5 — Task 16 C1-2 [`.bkit/core/workflows/bkit-build.md:379`]: taken as B) Fix now — omitting `{REPO_ROOT}` restoration on stop and handover exits breaks correctness for subsequent lookups in the chat (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q6 — Task 17 C2-3 [`.bkit/core/engine/checks/tips/catalogue.ts:420`]: taken as B) Fix now — firing a false-positive setup tip on the documented `serena_ws` layout is incorrect and risks clobbering the workspace plugin (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q7 — Task 18 C2-4 [`.bkit/templates/scripts/serena/bkit-serena-mcp.sh:19`]: taken as B) Fix now — failing on non-TypeScript repos or unset `HOME` breaks stack-agnostic launcher correctness (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q8 — Task 19 C2-11 [`.bkit/core/engine/commands/workflow/worktrees.ts:104`]: taken as B) Fix now — approving out-of-workspace targets and non-empty `initial_prompt` loosens workspace and prompt-injection security boundaries (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.challenge Q9 — Task 20 C2-12 [`.bkit/instructions.md:7294`]: taken as B) Fix now — quoting registered project names breaks the Consumer names rule by risking consumer repo names in tracked logs (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md`)
- build.verify Q1 — Verify: taken as B) Decide — the last round made progress (worker, ask:false, LOCAL). Decided by step 3. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`)
- build.verify Q2 — Task 12: taken as B) Fix now — leaving the older `single_project` assertion broken fails `templates-content.test.ts` (1/148) (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`)
- build.verify Q3 — Task 13: taken as B) Fix now — taking over the outdated `single_project` expectation clears the remaining Task 13 failure (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`)
- build.verify Q4 — Task 16: taken as B) Fix now — verifying `Failure Path` restoration in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` completes Task 16's requirement (worker, ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`)

## Manager Unsticks

Episodes: 2 (2 commit rows).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2026-12-22T03:15:23Z` | build-plan-tasks | medium → high | gpt-6.3-astra → gpt-6.3-astra | `b6bc1c220bcb709eb6f6e6aae63d9844fdaaaf1a` | `dist/commands/workflow/worktrees.js`, `docs/plans/202612/logs/1308-serena-lookups-fail/manager-diagnose-1.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/status.jsonl` | Pre-commit formatting changed worktrees.ts after compilation. The original staged tree passed bkit:check:dist and the formatted source with the old JavaScript failed. |
| `2026-12-22T05:55:03Z` | build-plan-verify | medium → high | gpt-6.3-astra → gpt-6.3-astra | `26b7caa70240150f93ab32819824ed4fea9b5bc8` | `docs/plans/202612/1308-serena-lookups-fail-plan.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-4.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-error.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-stderr.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-check.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/manager-diagnose-2.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/status.jsonl` | Decision Pause 4 plan validation rejected the missing colon after Task 11’s UPDATE path on line 445. |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 3 | - |
| build-worktree-setup | - | - | 3 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1308-serena-lookups-fail-plan.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-check.md` |
| build-decision | - | - | 7 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-7.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 0 | 5 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | - | 5 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-5.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-1.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-2.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-2-2.md` |
| build-plan-tasks (group 2) | FAIL | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-2-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-1.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | FAIL | 4 | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-4-2.md` |
| build-plan-gaps-remediate (group 4) | FAIL | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md` |
| build-group-start (group 5) | - | - | 1 | - |
| build-plan-tests (group 5) | PASS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-5-2.md` |
| build-plan-tasks (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 0 | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-5-1.md` |
| build-group-gate (group 5) | PASS | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-group-gate-5-1.md` |
| build-group-start (group 6) | - | - | 1 | - |
| build-plan-tests (group 6) | PASS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-6-2.md` |
| build-plan-tasks (group 6) | PASS | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 0 | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-6-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/run-tests-1.md` |

## Resolved Findings

- build-plan-tasks (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-2.md`), task 3 verified
- build-plan-verify (group 1) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-2.md`), task 3 verified
- build-plan-tasks (group 2) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-4.md`), task 11 verified
- build-plan-verify (group 4) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`), task 21, 21, 22, 23 verified
- build-plan-gaps-remediate (group 4) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md`), task 21, 21, 22, 23 verified
- build-plan-verify (group 6) FAIL, resolved by the Decision Pause (`docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-7.md`), task 24 verified
- build-challenge round 2: MEDIUM .bkit/core/engine/checks/tips/catalogue.ts:420, resolved by build-plan-verify (group 6, task 17)
- build-challenge round 2: MEDIUM .bkit/templates/scripts/serena/bkit-serena-mcp.sh:19, resolved by build-plan-verify (group 6, task 18)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/worktrees.ts:104, resolved by build-plan-verify (group 6, task 19)
- build-challenge round 2: MEDIUM .bkit/instructions.md:7294, resolved by build-plan-verify (group 6, task 20)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1308-serena-lookups-fail/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1308-serena-lookups-fail-plan.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-1.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | FAIL | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | FAIL | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-1-1.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-2.md` |
| build-plan-tasks (group 1) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-1.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-2.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1308-serena-lookups-fail/build-input-1.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-3.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | HANDOVER | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-2-log.md` |
| build-plan-tasks (group 2) | FAIL | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-2-1.md` |
| build-plan-tests (group 2) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-2-2.md` |
| build-plan-verify (group 2) | CONCERNS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-2-2.md` |
| build-decision | - | 4 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-4.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | FAIL | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-plan-verify-holistic | CONCERNS | 3 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-3.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 3 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-holistic-1-3-log.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-4.md` |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1308-serena-lookups-fail/build-input-1.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-1.md`, `docs/plans/202612/logs/1308-serena-lookups-fail/build-challenge-2.md` |
| build-decision | - | 5 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-5.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | FAIL | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-4-1.md` |
| build-plan-gaps-remediate (group 4) | FAIL | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md` |
| build-plan-verify (group 4) | FAIL | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-4-2.md` |
| build-decision | - | 6 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-6.md` |
| build-group-start (group 5) | - | - | - |
| build-plan-tests (group 5) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-5-1.md` |
| build-plan-tests (group 5) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-5-log.md` |
| build-tests-red (group 5) | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-5-2.md` |
| build-plan-tasks (group 5) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-5-log.md` |
| build-plan-verify (group 5) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-5-1.md` |
| build-group-gate (group 5) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-group-gate-5-1.md` |
| build-group-start (group 6) | - | - | - |
| build-plan-tests (group 6) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-6-1.md` |
| build-plan-tasks (group 6) | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | FAIL | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-6-1.md` |
| build-decision | - | 7 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-decision-1-7.md` |
| build-plan-tests (group 6) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tests-6-log.md` |
| build-tests-red (group 6) | - | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-tests-red-6-2.md` |
| build-plan-tasks (group 6) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-6-log.md` |
| build-plan-verify (group 6) | PASS | 2 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-6-2.md` |
| build-plan-verify-holistic | PASS | 5 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-holistic-1-5.md` |
| build-holistic-gate | PASS | 5 | `docs/plans/202612/logs/1308-serena-lookups-fail/build-holistic-gate-1-5.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1308-serena-lookups-fail/run-tests-1.md` |

## Challenge

- Task 6 — HIGH — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 12 — HIGH — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 13 — HIGH — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 14 — HIGH — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 15 — HIGH — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 17 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 18 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 19 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- Task 20 — MEDIUM — ticked (`docs/plans/202612/1308-serena-lookups-fail-plan.md`)
- LOW, deferred: 1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-context-yml-25-82a7019d — LOW build challenge finding at .bkit/templates/scripts/serena/bkit-serena.context.yml:25: With Serena's JetBrains backend selected, the JetBrains mode re-adds `jet_brains_rename`, `jet_brains_move`, `jet_brains_safe_delete`, `jet_brains_inline_symbol` and `jet_brains_debug` after the context bans them, so a Serena with no project open offers edits that bypass the Edit / Write guards. Done when: Every shipped Serena snippet and the Antigravity plugin start Serena with `--language-backend LSP` (a `start-mcp-server` option, Serena 1.7.0 `cli.py:259`), so the JetBrains mode never loads and no `jet_brains_*` editing tool is exposed.
- Out of goal, MEDIUM, deferred: 1308-serena-lookups-fail-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-124-ddc66259 — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:124: An Antigravity user who registered Serena user-level as the old docs said never sees the move-to-plugin tip, so their Serena keeps offering editing tools when no project is open. Done when: The owner revisits decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` for `serena`, now that the diff makes the workspace plugin the only supported Antigravity route. No agent can settle it, because the fix reverses that recorded decision. If the owner reverses it, the Antigravity check for `serena` counts only an enabled `.agents/plugins/*/mcp_config.json` entry, so a user-level-only registration keeps the tip firing with the copy-the-plugin and `agy mcp remove serena` advice.. Tests: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip keeps firing for Antigravity when only a user-level serena entry exists` fails on the tip going quiet for the global entry
- Out of goal, MEDIUM, deferred: 1308-serena-lookups-fail-challenge-out-of-goal-bkit-templates-scripts-serena-bkit-serena-context-yml-12-8f985c71 — Out-of-goal MEDIUM build challenge finding at .bkit/templates/scripts/serena/bkit-serena.context.yml:12: An injected or mistaken `activate_project` path lets Serena read and write any folder on the machine, past the host's workspace boundary and the Edit / Write hooks. Done when: On all five hosts, `activate_project` opens only the main checkout or a folder under its `.worktrees/`, and any other or missing path is refused before Serena runs. No agent can settle this, because Serena has no setting that limits the path. The owner decides between (a) a new guard on the tool call (`PreToolUse` on `mcp__serena__activate_project` for Claude and Cursor, the OpenCode plugin, and the Codex and Antigravity hooks) and (b) accepting the risk and recording it in `docs/security.md`.. Tests: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuses a Serena activate_project call whose path is outside the checkout and its worktrees` fails on no guard reading the `activate_project` path
- LOW, deferred: 1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-mcp-sh-32-a3de71aa — LOW build challenge finding at .bkit/templates/scripts/serena/bkit-serena-mcp.sh:32: With Serena's JetBrains backend selected, the JetBrains mode re-adds `jet_brains_rename`, `jet_brains_move`, `jet_brains_safe_delete`, `jet_brains_inline_symbol` and `jet_brains_debug` after both shipped contexts ban them, so a Serena with no project open or `read_only: false` offers edits that bypass the Edit / Write guards. Done when: `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and its copy `scripts/serena/bkit-serena-mcp.sh` pass `--language-backend LSP` to `serena start-mcp-server`, so the internal `jetbrains` mode never loads.
- LOW, deferred: 1308-serena-lookups-fail-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-104-afd74a1a — LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:104: Calling `serenaWorktreeCheck("")` silently resolves to `process.cwd()` and returns `canSwitch: true`, and `--target="   "` returns a bogus whitespace `searchRoot`. Done when: `serenaWorktreeCheck(target)` refuses empty or whitespace-only `target` values before calling `path.resolve`, returning `{ canSwitch: false, reason: "...", searchRoot: "" }`, and `dist/commands/workflow/worktrees.js` is rebuilt to match.
- LOW, deferred: 1308-serena-lookups-fail-challenge-low-bkit-templates-scripts-serena-bkit-serena-mcp-sh-32-51821181 — LOW build challenge finding at .bkit/templates/scripts/serena/bkit-serena-mcp.sh:32: With Serena's JetBrains backend selected globally, `bkit-serena-mcp.sh` omits `--language-backend LSP`, so JetBrains mode re-adds editing and debug tools after both shipped contexts ban them. Done when: `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and `scripts/serena/bkit-serena-mcp.sh` pass `--language-backend LSP` to `serena start-mcp-server` (`serena/cli.py:259`), so a global JetBrains backend setting never loads the `jetbrains` base mode or exposes `jet_brains_*` editing/debug tools.
- Out of goal, MEDIUM, deferred: 1308-serena-lookups-fail-challenge-out-of-goal-bkit-templates-scripts-serena-bkit-serena-context-yml-12-89d78d50 — Out-of-goal MEDIUM build challenge finding at .bkit/templates/scripts/serena/bkit-serena.context.yml:12: On Claude Code and Codex (including CLI, Cloud `bkit-cloud.yml` and workflow subagents via unconditional `--verified-desktop-chat`), an injected or mistaken `activate_project` path lets Serena read and write any folder on the machine past workspace boundaries and Edit / Write hooks. Done when: On Claude Code and Codex, `activate_project` cannot open any path outside `{REPO_ROOT}` and `{REPO_ROOT}/.worktrees/`, and non-desktop modes (CLI, Cloud, subagents) cannot invoke `activate_project`. No agent can settle this because Serena has no path allowlist setting and `.mcp.json` / `.codex/config.toml` are shared across execution modes: the owner decides between (a) adding a `PreToolUse` / hook guard on `mcp__serena__activate_project` that enforces `{REPO_ROOT}` / `.worktrees/` containment and blocks subagent/cloud calls, and (b) accepting the risk and recording it in `docs/security.md`.. Tests: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `refuses a Serena activate_project call whose path is outside the checkout and its worktrees` fails on no guard inspecting the `activate_project` target path
- Out of goal, MEDIUM, deferred: 1308-serena-lookups-fail-challenge-out-of-goal-bkit-core-engine-checks-tips-catalogue-ts-124-f08d878b — Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:124: An Antigravity user who registered Serena user-level under the old docs never sees the move-to-plugin tip, so their global Serena keeps offering editing tools when no project is open. Done when: The owner revisits recorded decision `1123-antigravity-mcp-detection-and-env-isolated-global-path` for `serena`. No agent can settle this because excluding `~/.gemini/config/mcp_config.json` for `serena` reverses that decision. If the owner reverses it, `missingMcpHosts(cwd, "serena")` counts only an enabled `.agents/plugins/*/mcp_config.json` entry for Antigravity, so a user-level-only registration keeps the setup tip firing.. Tests: `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip keeps firing for Antigravity when only a user-level serena entry exists` fails on the `serena` tip going quiet when only `~/.gemini/config/mcp_config.json` registers `serena`

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Tests that changed hands

- TASK 2 → TASK 9: `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` recorded failing
- TASK 2 → TASK 9: `Antigravity Serena ships as a workspace plugin` recorded failing
- TASK 3 → TASK 9: `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command` recorded failing
- TASK 3 → TASK 11: `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` existing test updated and passing; verify judged its diff
- TASK 9 → TASK 21: `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` existing test updated and passing; verify judged its diff
- TASK 16 → TASK 22: `every workflow handover and stop exit after switching restores the language server to the repo root` changed hands, not proven failing
- TASK 23 → TASK 24: `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings` recorded failing

## Risks and Action Items

- BLOCKED — bkit tests changed: machine load stayed above its limit (12 to 30 against 10) for 6 minutes, so the gate had not started; ran oxlint and prettier on the changed files instead (clean) and the affected vitest files (1974 pass, 1 fails: the live .opencode check blocked in Task 3) (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-1-log.md`)
- BLOCKED — bkit:generate: [bkit-instructions] .bkit/core/workflows/bkit-build.md (none): shared by 5 workflows but not in .bkit/instructions.md (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-2-log.md`)
- BLOCKED — TASK 9: Preserve the Antigravity workspace alias — final executed changed-file gate exited 1 with failed: related, named, prose; lint, formatting and typecheck passed; prose correction verified with bkit ci prose (0 errors); related/named details were truncated and the runner deleted its temporary out.log; recorded dogfood alias failure remains for takeover; bkit:generate retry passed with 308 render tests and graph regeneration (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-tasks-2-log.md`)
- BLOCKED — Gap 1: TASK 12 single_project test takeover in .bkit/core/engine/audits/templates/templates-content.test.ts:1180 — recorded planned red test (ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary) cannot be edited by a code remediation step; tests step must update line 1180 from expect(selectedPolicy.single_project).toBe(!isolated) to expect(selectedPolicy.single_project).toBe(false) (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md`)
- BLOCKED — Gap 4: TASK 16 missing Failure Path restoration test in .bkit/core/engine/audits/workflows/language-server-switch.test.ts — recorded red test file cannot be edited by a code remediation step; tests step must add Failure Path restoration assertions for bkit-build.md, bkit-debug.md and bkit-ship.md (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md`)
- BLOCKED — Gap 5: TASK 16 workflows text ceiling exceeded (+32 words: 59357 vs 59325) — Sensitive files: scripts/gate/bkit-text-ceiling.json not named in the plan: raising the workflows ceiling requires owner approval and genuine workflow wording must not be trimmed (`docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md`)

## Recommended Next Step

```text
/bkit-ship #1308
```
