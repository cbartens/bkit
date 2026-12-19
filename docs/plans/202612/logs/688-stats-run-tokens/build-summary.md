Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- Built from a plan you haven't reviewed
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/run-facts.ts:1061
- build-challenge round 1: LOW .bkit/core/engine/ledgers/telemetry.ts:2179
- build-challenge round 2: LOW .bkit/core/engine/commands/analysis.ts:264
- build-challenge round 2: LOW .bkit/core/engine/commands/analysis.ts:264
- build-challenge round 2: LOW .bkit/core/engine/ledgers/telemetry.ts:2179
- build-failure-diagnose CONCERNS
- build-failure-remediate CONCERNS
- 1 item(s) accepted without the owner (assumed; ship asks to confirm)
- 5 deferral(s) from this run remain open

Plan tasks: 9 of 9 ticked in `docs/plans/202612/688-stats-run-tokens-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- Plan review: Built from a plan you haven't reviewed (no owner review recorded).
- build.verify Q1 — Verify: taken as B) Decide — the last round made progress (ask:false, LOCAL). Decided by step 3. (`docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-2.md`)
- build.verify Q2 — Task 6: taken as B) Fix now — the task's finish line names Claude Code, and the missing proof is one small test (ask:false, LOCAL). Decided by step 1. (`docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-2.md`)
- build.verify Q1 — Task 8 agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins: taken as A) Accept — only the test's clean-up changed, to clear a type-escape gate finding, and the assertions that failed before the code are unchanged, so the recorded failure still describes this test (ask:false, LOCAL). Decided by step 1. Needs your confirmation: ship asks. (`docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | - |
| build-plan-current | CONCERNS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-1-2.md` |
| build-plan-gaps-remediate (group 1) | PASS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify-holistic | PASS | 0 | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-2.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-3.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-tests-red-2-2.md` |
| build-plan-tasks (group 2) | PASS | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 3 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-2-3.md` |
| build-plan-gaps-remediate (group 2) | PASS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-gaps-remediate-2-1-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 2 | `docs/plans/202612/logs/688-stats-run-tokens/run-tests-2.md` |
| build-failure-diagnose | CONCERNS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-failure-diagnose-1.md` |
| build-failure-remediate | CONCERNS | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-failure-remediate-1-log.md` |

## Resolved Findings

- build-plan-current CONCERNS, resolved by build-plan-verify
- build-challenge round 1: HIGH .bkit/core/engine/commands/workflow/run-facts.test.ts:2308, resolved by build-plan-verify (group 2, task 5)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/run-facts.ts:1086, resolved by build-plan-verify (group 2, task 6)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/run-facts.ts:1061, resolved by build-plan-verify (group 2, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/run-facts.ts:1056, resolved by build-plan-verify (group 2, task 8)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/run-facts.ts:1478, resolved by closed deferral

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/688-stats-run-tokens/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | - |
| build-plan-current | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-1-1.md` |
| build-plan-gaps-remediate (group 1) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-gaps-remediate-1-1-log.md` |
| build-plan-verify (group 1) | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-1-2.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-2.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-1.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-2-1.md` |
| build-plan-gaps-remediate (group 2) | PASS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-gaps-remediate-2-1-log.md` |
| build-plan-verify (group 2) | CONCERNS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-2-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-2.md` |
| build-plan-tests (group 2) | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-tests-red-2-2.md` |
| build-plan-tasks (group 2) | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 3 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-2-3.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-1.md`, `docs/plans/202612/logs/688-stats-run-tokens/build-challenge-2.md` |
| build-run-tests | FAIL | 1 | `docs/plans/202612/logs/688-stats-run-tokens/run-tests-1.md` |
| build-failure-diagnose | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-failure-diagnose-1.md` |
| build-failure-remediate | CONCERNS | 1 | `docs/plans/202612/logs/688-stats-run-tokens/build-failure-remediate-1-log.md` |
| build-run-tests | PASS | 2 | `docs/plans/202612/logs/688-stats-run-tokens/run-tests-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/688-stats-run-tokens/build-decision-1-3.md` |

## Challenge

- Task 5 — HIGH — ticked (`docs/plans/202612/688-stats-run-tokens-plan.md`)
- Task 6 — MEDIUM — ticked (`docs/plans/202612/688-stats-run-tokens-plan.md`)
- Task 7 — MEDIUM — ticked (`docs/plans/202612/688-stats-run-tokens-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202612/688-stats-run-tokens-plan.md`)
- LOW, deferred: 688-stats-run-tokens-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-1061-91c63f4f — LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:1061: A subagent whose host-file agent name is `orchestrator` is merged into the main chat's `byAgent.orchestrator` entry, so its peak passes as the orchestrator's and a Claude Code block holding only that subagent yields to another host. Done when: on every host branch, `byAgent.orchestrator` holds only the orchestrator chats' calls (Claude Code main chat; named or root member elsewhere), a subagent whose agent name is `orchestrator` is filed under another key (for example `unknown`), and a Claude Code block whose subagents include one named `orchestrator` counts as having a subagent entry in `hasAgents`.
- LOW, deferred: 688-stats-run-tokens-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2179-d0d3d79b — LOW build challenge finding at .bkit/core/engine/ledgers/telemetry.ts:2179: An `outcome` row whose `context.byAgent` key carries arbitrary host-file text is accepted by the stats ledger gate, because the agent-name bound lives only in the close's writer. Done when: `validate` refuses an outcome row whose `context.byAgent` holds a key that fails `MODEL_ENTRY_AGENT`, with a reason naming the field, and still accepts `orchestrator`, `unknown`, `codex-guardian` and every key the close writes today.
- LOW, deferred: 688-stats-run-tokens-challenge-low-bkit-core-engine-commands-analysis-ts-264-0b621407 — LOW build challenge finding at .bkit/core/engine/commands/analysis.ts:264: A `.bkit/stats.jsonl` outcome row whose `context.byAgent` holds a key named after an `Object.prototype` property (for example `constructor`) loses that agent's peak in `bkit stats` and sets `runs` and `subagents` on the global `Object`. Done when: `computeAgentContext` accumulates per-agent totals in a prototype-free map (a `Map` or `Object.create(null)`); a row whose `byAgent` holds `constructor` or `toString` is reported under that name with its peak, runs and over-cap count; and neither `Object.prototype` nor `Object` gains a property.
- LOW, deferred: 688-stats-run-tokens-challenge-low-bkit-core-engine-commands-analysis-ts-264-ffffa939 — LOW build challenge finding at .bkit/core/engine/commands/analysis.ts:264: A committed `.bkit/stats.jsonl` outcome row whose `context.byAgent` carries an `Object.prototype` property name as a key pollutes `Object.prototype` and `Object` in the `bkit stats` and harvest report process, and its agent disappears from the report. Done when: `computeAgentContext` reads every key of a parsed `context.byAgent` without any property being added to `Object.prototype`, `Object` or a built-in function, and a key named after an `Object.prototype` property appears in the report as its own agent row (or under `unknown`) instead of vanishing.
- LOW, deferred: 688-stats-run-tokens-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2179-f164ecd8 — LOW build challenge finding at .bkit/core/engine/ledgers/telemetry.ts:2179: An `outcome` row whose `context.byAgent` key is arbitrary host-file text or an `Object.prototype` property name still passes the stats ledger gate, because the widened agent-key bound lives only in the close's writer. Done when: `validate` refuses an outcome row whose `context.byAgent` holds a key that fails `MODEL_ENTRY_AGENT` or names an `Object.prototype` property, with a reason that names the field without echoing the raw key, and still accepts `orchestrator`, `unknown`, `codex-guardian` and every key the close writes today.

## Tests

- Attempt 1: FAIL, failures -, ran `pnpm bkit:gate:static-unit-integration`
- Attempt 2: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- BLOCKED — Capability map: `pnpm bkit:graph:check` reports drift (`run-facts` 71 -> 74 symbols in `docs/capabilities.md`). `pnpm bkit:graph:refresh` reads only staged files and I may not run `git add`, so it rebuilt nothing. The caller must stage the engine files, run `pnpm bkit:graph:refresh`, and stage `docs/capabilities.md` (and `DETAILS.md` if it changes). (`docs/plans/202612/logs/688-stats-run-tokens/build-failure-remediate-1-log.md`)

## Recommended Next Step

```text
/bkit-ship #688
```
