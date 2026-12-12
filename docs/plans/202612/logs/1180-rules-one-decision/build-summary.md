Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- build-plan-gaps-remediate-holistic CONCERNS
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/ledgers.ts:2248
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/ledgers.ts:2002
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/counters.ts:309
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/workflows.ts:2262
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/summary.ts:900
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/ledgers.ts:1786
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/ledgers.ts:2002
- build-challenge round 2: MEDIUM .bkit/core/engine/commands/workflow/ledgers.ts:1996, accepted limitation
- 1 item(s) accepted at the Decision Pause
- 3 item(s) accepted without the owner (assumed; ship asks to confirm)
- 6 deferral(s) from this run remain open

Plan tasks: 28 of 28 ticked in `docs/plans/202612/1180-rules-one-decision-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- build.holistic Q1 — Task 25: taken as A) Accept — the plan now carries the row (line 139), fixed in 7178348a (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-1.md`)
- build.holistic Q2 — Task 24: taken as A) Accept — the plan now carries the row (line 137), fixed in 7178348a (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-1.md`)
- build.verify Q1 — Task 28 `an agent revision unioned in after an owner decision on the same key never becomes the winner`: taken as A) Accept — the test belongs to a task you already accepted unbuilt, so there is no code for it to prove (ask:false, LOCAL). Needs your confirmation: ship asks. (`docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-3.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-input-2.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | - |
| build-plan-current | - | - | 1 | - |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-install-skills.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-2-3.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | - | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-2.md` |
| build-group-start (group 8) | - | - | 1 | - |
| build-plan-tests (group 8) | PASS | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | FAIL | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 0 | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-8-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1180-rules-one-decision/run-tests-1.md` |

## Resolved Findings

- build-plan-tasks (group 8) FAIL, resolved by build-plan-verify-holistic
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/ledgers.ts:2013, resolved by build-plan-verify (group 8, task 26)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1180-rules-one-decision/build-input-2.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | - |
| build-plan-current | - | 1 | - |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-install-skills.md` |
| build-plan-verify-holistic | CONCERNS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-holistic-2-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-2-1.md` |
| build-plan-gaps-remediate-holistic | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-gaps-remediate-holistic-2-1-log.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-2.md` |
| build-group-start (group 8) | - | - | - |
| build-plan-tests (group 8) | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-tests-8-log.md` |
| build-tests-red (group 8) | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-tests-red-8-1.md` |
| build-plan-tasks (group 8) | FAIL | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-tasks-8-log.md` |
| build-plan-verify (group 8) | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-8-1.md` |
| build-plan-verify-holistic | CONCERNS | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-holistic-2-2.md` |
| build-holistic-gate | FAIL | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-2-2.md` |
| build-plan-gaps-remediate-holistic | CONCERNS | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-gaps-remediate-holistic-2-2-log.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-plan-verify-holistic-2-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-holistic-gate-2-3.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/build-challenge-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/run-tests-1.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-3.md` |

## Challenge

- Task 13 — HIGH — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 14 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 15 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 16 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 17 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 22 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 23 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 24 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 25 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 26 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 27 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- Task 28 — MEDIUM — ticked (`docs/plans/202612/1180-rules-one-decision-plan.md`)
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2248-76c86d04 — LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2248: An agent that revises a decision A → B → A inside one invocation gets exit 0 "already appended; nothing written" on the third append: the auto-issued operation id (a hash of ledger, rows and invocation id) replays the first revision, so the ledger keeps B as the key's newest revision while the agent believes A is on disk. Done when: An in-run decision append with no `--operation`, whose recorded block is no longer the newest revision of each key it holds, is written as a new revision (or refused with a message naming `--operation`). It is never replayed as "already appended". A retry of a lost response with no later revision of the key still replays, so plan Task 22's journal-link retry test (`ledgers.test.ts:4164`) stays green. `.bkit/core/.bkit/jsonl.md:63` says "a new id on an existing `key` is a deliberate later update", but the auto-issued id is derived from the rows (`appendOperationId`, `ledgers.ts:1786`), so an identical later update gets the old id. This applies to `bkit-plan-update.md` step 13, `bkit-debug-failure-remediate.md` step 11 and the build Decision Pause accept, which append without `--operation`. It is LOW because it needs a byte-identical revert row.
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb — LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:309: At an `ask: false` debug soak or ship merge limit, `counters grant` takes the owner's reply to any earlier pause of the run as consent, so an orchestrator that misroutes the automatic `Stop` into `Try again` after the owner answered the ship assumed-accept pause (or debug's foreign-path or decision pause) gets one more full allowance of paid attempts the owner never gave. Done when: For debug and ship, `continuedByOwner` counts only an `owner-answer` that follows an `owner-pause` of the loop's own question (`reason` `loop` for `debug.soak`, `bkit-debug.md:179` and `:194`; `reason` `merge` for `ship.merge`, `bkit-ship.md:834` and `:858`) and follows the loop's last `allowance-granted` row; a reply to a `reason=assumed` (`bkit-ship.md:396-401`), `foreign-path` (`bkit-debug.md:63-65`) or `decision` (`bkit-debug.md:397-398`) pause leaves `grant` refusing `ask-off`. Plan line 756: "`counters grant` accepts that answer", the owner's answer at the used-up pause. Today `continuedByOwner` (`counters.ts:303-311`) compares only the positions of any `owner-answer` and any `owner-pause`, so the `ask-off` refusal that catches an honest misroute is skipped whenever the run already holds an unrelated owner reply. The build branch (`counters.ts:313-332`) already ties the answer to the loop's own pause file and Q1. Cross-ref: `docs/security.md:293` (attempt caps are a cost control), `.agents/rules.md:229` (`Checks over instructions`).
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2262-0f2c7f24 — LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:2262: Agent decisions that land in `docs/decisions.jsonl` during a run without that run's link (a parallel run's, the runless corrector's, or an append whose link was never retried) vanish from the owner's `## Decisions Taken Without You`: the promised "linkage unavailable" line never prints, because `workflows.ts:2262` compares `Date.parse(String(r.ts))` (`NaN` for the epoch-millisecond `ts` every row carries) with the run start. Done when: `unlinkedAgentDecisions` compares the row's numeric `ts` (`Number(r.ts)`, as `isRunsOwnRow` does at `workflows.ts:774`) with `startMs`, so `bkit workflows summary` prints the one `... no run link ...` line (`summary.ts:902-908`) whenever winning `decided.by: agent` rows written since the run began carry no link of this run. Today `Date.parse("1796951199316")` is `NaN`, every comparison is false and the count is always 0; the only test of the line (`summary.test.ts:2963`) injects the count into `buildSummary` directly, and `ledgers.test.ts:4179` appends run A's agent rows after run B began yet never asserts that run B's summary reports them. Plan line 286 ("report linkage unavailable for that legacy coverage"); `docs/observability.md:103` ("the summary prints one line saying linkage is unavailable and how many rows it skipped"); `docs/security.md:129` (detection is a human reviewing the agent's output, and this section is that review surface).
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-summary-ts-900-7c4fea1a — LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:900: A decision `key` holding a line break (steered by untrusted text an agent quotes into a key) is printed raw into the owner's `## Decisions Taken Without You`, so a key such as `pick\n## Owner approved` forges a heading or a fake list line in the run summary. Done when: Every `agentDecisions` entry renders as exactly one summary line whatever its `key` holds (line breaks escaped, or the key shown through `JSON.stringify`). Today `validate` accepts any non-empty string as a decision `key` (`"k\n## Forged"` validates `ok: true`, with no `[\r\n]` check like the one `summary` gets at `telemetry.ts:2070`), `appendLedgerRows` adds none, and `summary.ts:900` interpolates the key unescaped. The same line's `goal` is already deferred (`docs/deferrals.jsonl:641`, `:645`); this task covers the key the new line also prints. Plan § Security & Privacy ("Validate new recommendation provenance and CLI inputs in the receiving parser/append handler"); `docs/security.md` § Untrusted Content & Prompt Injection.
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1786-7f668914 — LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:1786: An in-run decision re-appended under the same invocation with a corrected `--step` / `--goal` (same rows) is replayed as "already appended; nothing written" with exit 0, so the ledger keeps the first, wrong `decided.step` / `decided.goal` while the agent's retry reports success. Done when: The request identity of a decisions append covers every flag that changes the written bytes: `appendOperationId` (`ledgers.ts:1786`) and the request `hash` (`ledgers.ts:1894`) include `step` and `goal` (absent when not given, so a row appended without them keeps today's id and hash and plan Task 22's journal-link retry `ledgers.test.ts:4164` stays green). An auto-issued in-run append whose `--step` / `--goal` differ from the recorded one then writes a new revision, and an explicit `--operation` reused with a different `--step` / `--goal` is refused as "already used for a different request; nothing written" (exit `EXIT_ROW_REFUSED`), never replayed. Today both ignore `options.step` / `options.goal` although `appendLedgerRows` writes them into `decided` (`ledgers.ts:1990-1994`), so the replay returns the recorded block with the old provenance. Distinct from the deferred A→B→A replay row (`...-ledgers-ts-2248-76c86d04`): here the recorded block is still the key's newest revision, so that row's fix still replays it. Realistic trigger: a `@bkit-plan-update` fix rerun gets the same `{UPDATE_INVOCATION}` (`bkit-plan.md:549`) and re-appends the same row with a corrected step. Cross-ref: `.bkit/core/.bkit/jsonl.md:63` ("the same id with other rows is refused"), `docs/data-schema.md:42` (`decided` `{by, step, goal?}`), `docs/architecture.md:105`.
- LOW, deferred: 1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2002-c09f1c51 — LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2002: In the plan's owner-answer round, `@bkit-plan-update` follows step 13 ("If a decision changed → write a new row with the same `key`") for the answer the orchestrator just recorded as `decided.by: owner`, and the new owner-row refusal rejects it as "an owner decision: an agent never revises it; the departure goes to the owner", so the owner is told his own answer is a departure or stays unapplied. Done when: An answer that carries `Decision: {key}` is applied to the plan with no `docs/decisions.jsonl` append by `@bkit-plan-update`: `bkit-plan-update.md` step 16 says the orchestrator already wrote that key as the owner's row, so the agent writes no row for it and only adds the key to `**Ledger rows:**`, and step 13 skips it. The refusal at `ledgers.ts:1996-2005` (plan Task 24) then fires only on a real agent departure. Today `bkit-plan.md:532` appends the owner's answer through the orchestrator invocation (`decided.by: owner`), then dispatches `@bkit-plan-update` with `--agent=bkit-plan-update` (`bkit-plan.md:536-538`), whose step 16 makes each answer a `CRITICAL` item and whose step 13 tells it to append a same-key row for a changed decision; that row would be stamped `decided.by: agent` over an owner winner and refused (`EXIT_ROW_REFUSED`). With `Verdict` = FAIL the orchestrator then reports the answer as unapplied (`bkit-plan.md:541`). Nothing is lost, because the refusal fails closed, but an honest literal reading produces a false departure or unapplied answer in front of the owner (`Runs finish unattended`). The prompt lines sit outside the partial diff shown; the refusal they hit is in it. Cross-ref: `docs/data-schema.md:42`, `docs/security.md:64` (the writer is validated before append).

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:static-unit-integration`

## Risks and Action Items

- BLOCKED — Holistic gate: not run — the coordinator's time window closed while 'bkit tests changed --fallback=bkit:gate:static-unit' (running pnpm bkit:gate:changed) was still in progress with no result; the holistic gate command was never started (`docs/plans/202612/logs/1180-rules-one-decision/build-plan-gaps-remediate-holistic-2-2-log.md`)
- Accepted: docs/plans/202612/logs/1180-rules-one-decision/build-decision-2-2.md: Decision: Accept — the owner's choice (owner, 2026-12-12)
- TEST EXCEPTION, task 27: No engine behaviour changes, so no planned test applies; legacy rows stay protected by the corrector instructions only (owner, 2026-12-12) (`docs/plans/202612/1180-rules-one-decision-plan.md`)

## Recommended Next Step

```text
/bkit-ship #1180
```
