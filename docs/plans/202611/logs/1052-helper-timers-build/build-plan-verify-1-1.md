Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` across all 16 `TEST FIRST` tests (5 in Task 1, 7 in Task 2, 4 in Task 3), with no `Taken over`, `Changed by a code step`, `Updated tests`, or `Already landed` entries.
- Task 1 satisfied: `.bkit/core/engine/commands/workflow/tests.ts` allocates private execution log/report paths before waiting on the tests lock, counts and seals only execution outputs into `<git common dir>/bkit-outbox/gate-evidence/{id}/` with `failedTestsTruncated` bound in `manifest.json`, appends via `appendTestRun` before publishing compatibility views, preserves formal fields on capture failure without referencing partial evidence, and skips views/rows on raw-75 queue-only lock waits (`EXIT.AGENT_WAIT`). `.bkit/core/engine/commands/workflow/junit.ts` inventories all `*.xml` reports via `parseJunit`, and `.bkit/core/engine/ledgers/status.ts` validates optional `localEvidence` while keeping legacy/CI behavior intact.
- Task 2 has 1 fixable gap: unambiguous candidate selection (`selectGateReceipt`), same-journal/resume/retry ambiguity, conservative one-to-one multiset case matching, restored pinned recursive `reportFailures` order (matching `tmp/pinned-224c20acc-nested-oracle.json`), adapted producer-backed lock/refusal fixtures, and all reconciled held tests are in place, but `verifyBoundCapture` in `.bkit/core/engine/commands/workflow/tests-base.ts:380-387` does not enforce `manifest.id === ref.id`, allowing a mismatched or path-traversal `manifest.id` to reach `diagEvidenceRoot` (`gate-diagnostics/{id}`).
- Task 3 has 1 fixable gap: producer provenance, unchanged `tests-changed.ts` (`BOOKKEEPING_PATHS` intact), direct validation of checkout-relative outputs including `--artifact` under `docs/plans/`, prior `--out` receipt verification, post-run revalidation, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, synced mirrors/hashes in `.bkit/version`, and compiled `dist/` (`node dist/cli.js tests base|run --help`) are in place, but `docs/data-schema.md:52,63` and `docs/observability.md:56` misstate the diagnostic receipt directory (`out-receipts/*.json` vs implemented `receipts/*.json`), fields (`mode` vs `output.preExisted`), and filename keying (output-path hash vs timestamp-sequence-random).

## Identified Gaps Log
TASK 2: `.bkit/core/engine/commands/workflow/tests-base.ts:380-387` (`verifyBoundCapture`) does not verify `manifest.id === ref.id` (and `isLocalGateManifestShape` at line 237 checks only `typeof v.id === "string"`), allowing a mismatched or traversal `manifest.id` to reach `diagEvidenceRoot` (`path.join(outbox, "gate-diagnostics", evidenceId)`) for `mkdirSync`/`mkdtempSync`/`writeFileSync`; check `manifest.id === ref.id` before accepting a manifest and rebuild `dist/` — Fixable: true
TASK 3: `docs/data-schema.md:52,63` and `docs/observability.md:56` contradict `.bkit/core/engine/commands/workflow/tests-base.ts:482-580` by documenting `bkit-outbox/gate-diagnostics/{id}/out-receipts/*.json` instead of `receipts/*.json`, and `docs/data-schema.md:63` documents a nonexistent `mode` field and output-path-hash keying instead of `DiagOutReceipt` (`kind`, `version`, `evidenceId`, `output: {repoRel, resolvedPath, preExisted, sha256, bytes}`) stored as timestamp-sequence-random JSON files — Fixable: true
