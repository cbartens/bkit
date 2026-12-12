Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-7-1.md` (HEAD `215b57533`). Tests: `pnpm bkit:test:file` on `ledgers.test.ts`, `decisions.test.ts`, `status.test.ts` and `agent-wording.test.ts` → 4 files, 476 tests passed, exit 0 (load field 2 was 7.89 at start). All six `TEST FIRST` tests pass. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing to sync (exit 0). `pnpm bkit:text:ceiling check` → ok (prompts 83527, workflows 56870).
- Test-first audit `build-tests-green-7-1.md`: `Enforced: true`, `Gaps: 0`; it has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- TASK 23 satisfied: a live-session `apply --by=headless` on a pause whose Q1 already holds an automatic `Stop` exits 4 with `hardBlockers: [1]` and writes no row (`decisions.ts:945-961`, `open-decision.ts` `loopAutoStopped`); a headless call skips the new branch.
- TASK 22: the auto-issued operation (`ledgers.ts:2241-2248`) and the replay-on-retry are in place and tested. The only gap is the error text, which does not name the operation id.
- TASK 24 engine half done (`ledgers.ts:1996-2005`, refused before any write, refusal names the key). Prompt line `bkit-utility-update-decisions.md:67` against the three DONE WHEN parts: (1) writes nothing on an owner row — partly: "is never rewritten" remains, but "corrected or appended" was cut, and in an append-only ledger a same-key append is how a row gets rewritten; (2) records `owner decision {key} looks stale: {evidence}` as a finding — yes, as a `Left` finding; (3) goes on with the other rows — not stated, only implied because step 4 classifies each entry in turn. Separately, "or legacy" lost its "accepted-by-owner" qualifier, so the line now reads as if every row without `decided` were an owner row.
- TASK 25 engine half done (`status.ts:685-689`), but the three other shipped ledger utilities issue the same call without `--agent`. I confirmed the search with a known hit: `bkit-utility-update-decisions.md:77` is the only `--agent=bkit-utility` line in `.bkit/core/prompts`, `.bkit/core/workflows` and `.bkit/core/.bkit`.
- Doc drift outside the DONE WHEN text (not logged as a gap): `docs/observability.md:103` and `docs/architecture.md:105` still describe the retry as "the same `--operation`" only, with nothing on the operation the engine now issues for in-run decision appends.
- Decision records `build-decision-1-1` … `1-4` accept none of these gaps. `1-4` (owner, design 1) is the source for TASK 23.
- No entry was added to `docs/failures.jsonl`, because this step may write only to its Create path. The gaps above are the record.

## Identified Gaps Log

TASK 22: `.bkit/core/engine/commands/workflow/ledgers.ts` `journalDecisions` — the journal-write failure exits `EXIT_STAGE` with "repeat the identical call to finish the link" but never names the issued operation id, which DONE WHEN requires ("exits `EXIT_STAGE` naming the issued operation id"); the id is in `r.receipt.operation` and is not put in the message — Fixable: true
TASK 24: `.bkit/core/prompts/bkit-utility-update-decisions.md:67` — the trimmed line "An owner row (`decided.by` `owner` or legacy) is never rewritten" dropped the qualifier of the old "legacy accepted-by-owner", so it now reads as every legacy row (no `decided`) being an owner row; the corrector would then leave most of the ledger's rows uncorrected, while the engine refusal (`ledgers.ts` winner check) protects only `decided.by: owner`. The line also dropped "corrected or appended", which DONE WHEN's "writes nothing" needs; restore both within the word ceiling (`pnpm bkit:text:ceiling check` now ok at prompts 83527) — Fixable: true
TASK 25: `.bkit/core/engine/commands/workflow/status.ts:685` — the new refusal of `--standalone=utility --name={shipped prompt}` without `--agent` breaks three shipped subagents that issue exactly that call with no `--agent`: `.bkit/core/prompts/bkit-utility-update-failures.md:120`, `.bkit/core/prompts/bkit-utility-update-knowledge.md:75` and `.bkit/core/prompts/bkit-utility-update-deferrals.md:119` now get a usage error and cannot append any ledger row; only `bkit-utility-update-decisions.md:77` carries the `Add --agent=` bullet. The task must update its callers (and their host mirrors) in the same change — Fixable: true
