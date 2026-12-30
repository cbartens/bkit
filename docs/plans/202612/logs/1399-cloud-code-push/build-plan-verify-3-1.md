Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

TASK 8 is satisfied.

- **Wrapper:** both copies of `bkit-test-awake.mjs` have the sha256 `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`, the same as at `723f2aa7f`.
- **Tests:** both test copies are identical. Against `723f2aa7f` they differ only by the two `isRunning` assertions and the one new test, so nothing else was removed or loosened there.
- **Taken out with it:** `core.integration.test.ts`, `tests/fixtures/`, `docs/migrations.md`, `.bkit/core/.bkit/templates.md`, `.bkit/templates.md` and `.bkit/version` equal `723f2aa7f`. `core.ts` and `dist/install/modules/core.js` differ from it only by the 6.2.0 hash, which matches the `v6.2.0` tag. `docs/testing.md` differs only by the paragraph on `bkit-test-powers.mjs`.
- **Accepted removal:** the tests, hash and fixture of the changed wrapper go under the owner's "Q35 A" (Q1 = B in `build-decision-1-2.md`), as the manager's instruction in the brief says.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The new test was red with the changed wrapper and is green now.
- **Run here, each once:** `scripts/ci/bkit-test-awake.test.mjs` (41 passed, 1 skipped because it needs macOS), `core.integration.test.ts` and `ledger-integrity.test.ts` (both exit 0). The template's copy of the wrapper test was not run again, because its bytes are the same. `dist/` was compared with `723f2aa7f`, not rebuilt.
- **Ledger rows:** they match the instruction. The double `SIGTERM` row is closed, the two points on `bkit-test-powers.mjs` are one open row with the reason `low-severity`, and `awake-cancel-shell-misses-worker-orphaned-before-first-ps` is still open. Older rows that describe the 5-second rule are superseded by newer rows with the same key.
- **Ledger claims measured on Linux:** after a Ctrl-C at a terminal the wrapper ended after about 0.01 s and the background job kept running, in 6 of 6 runs (3 direct, 3 through a nested script). After a `SIGINT` sent only to the wrapper it still waited after 8 s (1 run).
- **Wording, no gap:** the closed row `1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce` says that the restored wrapper "sends no signal after a Ctrl-C at a terminal". By the code, it can still pass on `SIGINT` when the shell has already taken the terminal back. It never sends a `SIGTERM` there, so closing the row is right.

## Identified Gaps Log

None
