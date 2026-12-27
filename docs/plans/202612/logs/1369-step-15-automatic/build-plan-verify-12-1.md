Verdict: PASS
Failures: 0
Fixable: false
Tasks: 36, 37
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 12

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 36 (satisfied):** `docs/capabilities.md` refreshed after Group 11 edits (`n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets`); `DETAILS.md` required no diff from `bkit-graphify.sh register`. Verified `pnpm bkit:graph:check` exits 0 (`docs/capabilities.md matches a rebuild at 2fec5ccc8`) and `node dist/cli.js ci prose --glob=docs/capabilities.md --glob=DETAILS.md` exits 0 with 0 errors across 2 files.
- **TASK 37 (satisfied):** `docs/data-schema.md` (line 58), `.bkit/core/.bkit/jsonl.md` (line 508), and mirrored `.bkit/jsonl.md` (line 508, with updated `.bkit/version` hash) accurately document the `test-proof-apply` status row's `malformed` boolean field, always-emitted semantics (`test-proof.ts` lines 799 and 1178), and `run-facts.ts` `malformed !== true` folding rule (line 654). Verified `node dist/cli.js check` exits 0 (`0 write(s)`), `pnpm bkit:text:ceiling check` exits 0, and `pnpm bkit:lint:prose` exits 0 (`0 errors, 3 warnings` in 154 files).
- **Test-first audit (`build-tests-green-12-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Both tasks are documentation-only (`TEST FIRST: n/a`).
- **Decision records:** `build-decision-1-1.md` through `build-decision-1-6.md` reviewed; `build-decision-1-6.md` Q2 and Q3 routed the Group 12 fixes (Tasks 36 and 37) rather than accepting gaps.

## Identified Gaps Log

None

