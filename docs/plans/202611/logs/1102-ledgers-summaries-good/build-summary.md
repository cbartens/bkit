Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-challenge round 1: LOW scripts/harvest/bkit-harvest.mjs:1752
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/run-facts.ts:597
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/audit-report.ts:92
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/ledgers.ts:2852
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/ledgers.ts:2299
- 5 deferral(s) from this run remain open

Plan tasks: 10 of 10 ticked in `docs/plans/202611/1102-ledgers-summaries-good-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202611/1102-ledgers-summaries-good-plan.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-check.md` |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-group-gate-1-1.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 0 | 4 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | - | 4 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-holistic-gate-1-4.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-1.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-3-1.md` |
| build-plan-gaps-remediate-holistic | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-1.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-4-1.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/run-tests-1.md` |

## Resolved Findings

- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/audit-report.ts:127, resolved by build-plan-verify (group 3, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/ledgers.ts:2230, resolved by build-plan-verify (group 3, task 8)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/ledgers.ts:2276, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/comply.ts:233, resolved by build-plan-verify (group 4, task 10)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202611/1102-ledgers-summaries-good-plan.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-check.md` |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-1-1.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-1-log.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-group-gate-1-1.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-2-1.md` |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-1.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-holistic-gate-1-2.md` |
| build-plan-gaps-remediate-holistic | PASS | 2 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-gaps-remediate-holistic-1-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-1.md`, `docs/plans/202611/logs/1102-ledgers-summaries-good/build-challenge-2.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 4 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-plan-verify-holistic-1-4.md` |
| build-holistic-gate | PASS | 4 | `docs/plans/202611/logs/1102-ledgers-summaries-good/build-holistic-gate-1-4.md` |
| build-run-tests | PASS | 1 | `docs/plans/202611/logs/1102-ledgers-summaries-good/run-tests-1.md` |

## Challenge

- Task 7 — MEDIUM — ticked (`docs/plans/202611/1102-ledgers-summaries-good-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202611/1102-ledgers-summaries-good-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202611/1102-ledgers-summaries-good-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202611/1102-ledgers-summaries-good-plan.md`)
- LOW, deferred: 1102-ledgers-summaries-good-challenge-low-scripts-harvest-bkit-harvest-mjs-1752 — LOW build challenge finding at scripts/harvest/bkit-harvest.mjs:1752: Harvest `runRows` drops runs when `status.jsonl` `workflow` contains a newline, `chatSummary` emits a leading space on blank `platform`, and `writableRows` throws `TypeError` on nullish row entries. Done when: `runRows` collapses `/\s*[\r\n]+\s*/g` on `run.workflow` and falls back to `"workflow"` when missing or blank, `chatSummary` falls back to `"agent"` after trimming whitespace, and `writableRows` uses optional chaining (`r?.kind`, `r?.key`) in its rejection log lines instead of throwing on `null` or `undefined` inputs (`.bkit/core/.bkit/jsonl.md` § Summary vs Description, `docs/observability.md` § `[bkit-telemetry]` prefix)
- LOW, deferred: 1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-597 — LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:597: `restateOutcome` emits empty parentheses in `summary` when `dispatch.reason` is whitespace-only. Done when: `restateOutcome` collapses `/\s*[\r\n]+\s*/g` and trims `entry.reason` into `cleanReason` before formatting and appends ` (${cleanReason})` only when `cleanReason !== ""` (matching `comply.ts:233`), and `dist/commands/workflow/run-facts.js` is rebuilt
- LOW, deferred: 1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-audit-report-ts-92 — LOW build challenge finding at .bkit/core/engine/commands/workflow/audit-report.ts:92: `auditEntries` forks duplicate `-2` keys when a held audit row has the `"Audit finding"` fallback summary or a legacy multiline summary. Done when: `auditEntries` falls back to `"Audit finding"` (matching `auditLedgerRows` and `carriedRow`) instead of `"finding"` and compares `singleLine(row.summary) === title` alongside `row.summary === f.title` so re-runs reuse the existing `audit-<slug>-*` key without forking `-2` duplicates (`.bkit/core/.bkit/jsonl.md` § Key & References, § Updating a Row), and `dist/commands/workflow/audit-report.js` is rebuilt
- LOW, deferred: 1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2852 — LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2852: `unjustifiedRow` interpolates unsanitized multiline or whitespace-only `row.key` and `fid` into fallback `summary`, causing `bkit ledgers triage` to reject the whole batch with exit 8. Done when: `unjustifiedRow` sanitizes `row["key"]` (falling back to `"deferral"`) and `fid` through `cleanScalar` before constructing its fallback `summary` so every synthesized deferral `summary` is clean single-line text that clears `validate()` (`.bkit/core/.bkit/jsonl.md` § Write Idiom, § Summary vs Description), and `dist/commands/workflow/ledgers.js` is rebuilt
- LOW, deferred: 1102-ledgers-summaries-good-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2299 — LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2299: `briefRow` emits `key: null` on `chat` / `run` rows with a null `key` and passes non-string `summary` values verbatim instead of falling back to `description` or `statsFallbackSummary`. Done when: `briefRow` resolves `key: null` on `chat` and `run` rows through `resolvedRowKey(norm)` (matching `queryLedger` in `.bkit/core/engine/ledgers/telemetry.ts:920`) and guards `typeof stored.summary === "string" && filled(stored.summary)` so non-string legacy `summary` values fall through to `stored.description` or `statsFallbackSummary(norm)` (`.bkit/core/.bkit/jsonl.md` § Read Idiom), and `dist/commands/workflow/ledgers.js` is rebuilt

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-ship #1102
```
