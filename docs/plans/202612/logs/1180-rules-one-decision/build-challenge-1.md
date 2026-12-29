Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An in-run decision re-appended under the same invocation with a corrected `--step` / `--goal` (same rows) is replayed as "already appended; nothing written" with exit 0, so the ledger keeps the first, wrong `decided.step` / `decided.goal` while the agent's retry reports success
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1786` · **Goal:** in
  - **DONE WHEN:** The request identity of a decisions append covers every flag that changes the written bytes: `appendOperationId` (`ledgers.ts:1786`) and the request `hash` (`ledgers.ts:1894`) include `step` and `goal` (absent when not given, so a row appended without them keeps today's id and hash and plan Task 22's journal-link retry `ledgers.test.ts:4164` stays green). An auto-issued in-run append whose `--step` / `--goal` differ from the recorded one then writes a new revision, and an explicit `--operation` reused with a different `--step` / `--goal` is refused as "already used for a different request; nothing written" (exit `EXIT_ROW_REFUSED`), never replayed. Today both ignore `options.step` / `options.goal` although `appendLedgerRows` writes them into `decided` (`ledgers.ts:1990-1994`), so the replay returns the recorded block with the old provenance. Distinct from the deferred A→B→A replay row (`...-ledgers-ts-2248-76c86d04`): here the recorded block is still the key's newest revision, so that row's fix still replays it. Realistic trigger: a `@bkit-plan-update` fix rerun gets the same `{UPDATE_INVOCATION}` (`bkit-plan.md:549`) and re-appends the same row with a corrected step. Cross-ref: `.bkit/core/.bkit/jsonl.md:63` ("the same id with other rows is refused"), `docs/data-schema.md:42` (`decided` `{by, step, goal?}`), `docs/architecture.md:105`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `an in-run decision re-appended with a corrected --step under the same invocation writes a new revision` fails on the second append (same rows, same `--invocation`, `--step=3` after `--step=6 --goal=Fewer tokens`) exiting 0 with `receipt.replayed: true` and `ledgers query --key` still folding to `decided: {by: "agent", step: 6, goal: "Fewer tokens"}`
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `a reused --operation with a different --step is refused as a different request` fails on the second append (same `--operation`, same rows, `--step=3` after `--step=4`) exiting 0 as a replay instead of `EXIT_ROW_REFUSED` with "already used for a different request"

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In the plan's owner-answer round, `@bkit-plan-update` follows step 13 ("If a decision changed → write a new row with the same `key`") for the answer the orchestrator just recorded as `decided.by: owner`, and the new owner-row refusal rejects it as "an owner decision: an agent never revises it; the departure goes to the owner", so the owner is told his own answer is a departure or stays unapplied
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:2002` · **Goal:** in
  - **DONE WHEN:** An answer that carries `Decision: {key}` is applied to the plan with no `docs/decisions.jsonl` append by `@bkit-plan-update`: `bkit-plan-update.md` step 16 says the orchestrator already wrote that key as the owner's row, so the agent writes no row for it and only adds the key to `**Ledger rows:**`, and step 13 skips it. The refusal at `ledgers.ts:1996-2005` (plan Task 24) then fires only on a real agent departure. Today `bkit-plan.md:532` appends the owner's answer through the orchestrator invocation (`decided.by: owner`), then dispatches `@bkit-plan-update` with `--agent=bkit-plan-update` (`bkit-plan.md:536-538`), whose step 16 makes each answer a `CRITICAL` item and whose step 13 tells it to append a same-key row for a changed decision; that row would be stamped `decided.by: agent` over an owner winner and refused (`EXIT_ROW_REFUSED`). With `Verdict` = FAIL the orchestrator then reports the answer as unapplied (`bkit-plan.md:541`). Nothing is lost, because the refusal fails closed, but an honest literal reading produces a false departure or unapplied answer in front of the owner (`Runs finish unattended`). The prompt lines sit outside the partial diff shown; the refusal they hit is in it. Cross-ref: `docs/data-schema.md:42`, `docs/security.md:64` (the writer is validated before append).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `plan-update writes no decision row for an owner answer that already names its key` fails on `bkit-plan-update.md` having no process line that pairs `Decision: {key}` with writing no `docs/decisions.jsonl` row (step 16 only adds the key to `**Ledger rows:**`, while step 13 says to write a new same-key row for a changed decision)

<!-- bkit:task 2 end -->
