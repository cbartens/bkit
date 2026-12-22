Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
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

- `build-plan-verify-1-1.md`: CONCERNS, 2 gaps, both on Task 4. One was the live `/compact` check, which had not been run. The other was the `providers.md` Network and GateGuard rows, which still listed the fixed OpenCode 2.6.5 gaps. `build-plan-gaps-remediate-1-1-log.md` fixed both (`Fixed: 2`, commit `61eec51e4`).

## Notes

- Scope is group 1, Tasks 1 to 5. Task 6 sits in group 2 (added in `7866e34f6`) and is not judged here.
- All four task test files were run here (load average 6.03, below 8): `guardrails-parity.integration.test.ts`, `gateguard-opencode.test.ts`, `session-rules-advisory.integration.test.ts` and `write.test.ts`. Result: 4 files and 330 tests passed. A filtered run of the 10 named tests passed 10 (`-t` filter, 320 skipped by the filter). That run covered the 9 `TEST FIRST` tests plus `no retired hash matches the driver of the template bkit ships today`.
- Task 1: `bkitGuardrails` reads `input.path ?? input.filePath ?? input.file_path`. Root order is `workdir`, then the given directory, then `PLUGIN_PROJECT_ROOT`, then `process.cwd()`. `guardFetch` and the shell hold key use `root`. The only `process.cwd()` left is that last fallback (`bkit-guardrails.js:136`).
- Task 2: `bkitGateguard` takes `cwd`. `refuseEditTier`, `advisoryFor`, `denyFirstTouch` and `snapshotNewFile` get `root`. `setup` and `server` remember the directory. `process.cwd()` is left only as the fallback when no root resolves (lines 100 and 190).
- Task 3: `setup` subscribes with `{ types: ["session.compaction.ended"] }` and calls `void readCompactionStream(stream)`, so it does not wait for the stream. Both loops fail open.
- Task 4: The remediation log records the live `/compact` check on OpenCode 2.6.5. The tool result carried `RULES_COMPACT_ADVISORY` once, and a second call showed it 0 times. `node dist/cli.js check` reported `0 write(s) would occur`. The guardrails and rules mirror drivers are identical to their sources. The gateguard mirror differs only in this repo's DOGFOOD-ONLY authoring block and its `withDogfood` calls. All three mirrors pass `node --check`. The `providers.md` Network, GateGuard and Secret files rows and § After a compaction now state the fixed behaviour. The ReadGuard row was left unchanged; it describes the out-of-scope `bkit-readguard.js` and never held the dropped sentence. The plan still shows Task 4's box as `[ ]`, because the execute step logged it BLOCKED. This verdict comes from the codebase and the remediation log, not from that box.
- Task 5: the plan's 5 distinct hashes are present in both `write.ts` and `dist/install/write.js`. The plan counts six because the gateguard hash serves both 6.3.0 and dev. `docs/migrations.md` has the new row. This step does not build. `pnpm build` exit 0 rests on the execution log and the remediation group gate (exit 0). `dist/install/write.js` carries the same hashes as the source.
- Decision record `build-decision-1-1.md`: `bkit decisions answers` now shows Q1 = Accept, by the owner (2026-12-20), `assumed: false`.
- Test-first audit `build-tests-green-1-2.md`: Enforced true, Gaps 0, Unproven 0. It has no Taken over or Updated tests sections. Already landed: Task 1 `opencode shell workdir takes precedence over the derived project root` passed at red. The tests step accepted it because the shell branch already used `workdir`, and the test now guards that precedence.
- Derived Test Matrix: each of the 6 rows maps to a `TEST FIRST` test that its task's `DONE WHEN` names, and every one passes. Documentation Updates: the `providers.md`, `docs/testing.md` and `docs/migrations.md` rows are done. Observability: the plugins fail open by design, and the fetch retry log now records the project root as `cwd`.
- Known bug already in the ledger: `docs/failures.jsonl` key `opencode-managed-block-import-collides-with-edited-driver`. Group 2 Task 6 owns it. This repo's mirrors each carry one `fileURLToPath` import (rules none) and parse.

## Identified Gaps Log

None

