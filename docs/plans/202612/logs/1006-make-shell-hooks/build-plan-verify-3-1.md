Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10, 11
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

All five tasks in Group 3 (Tasks 7, 8, 9, 10, 11) satisfy their `DONE WHEN` criteria against `build-diff-3-1.md` (`partial: false`, `omitted: []`), and `build-tests-green-3-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` with every planned `TEST FIRST` test proven red then green:

- **Task 7:** `appendOpencodeDenyEntries` in `.bkit/core/engine/install/shell-permissions.ts` emits `git ${sub} -${sf}*` after the `${rule.leaseFlag}*` ask overrides; `CANONICAL_REPRESENTATIVES` adds `git push -fu origin feat --force-with-lease` (`deny`); `dist/install/shell-permissions.js`, `.opencode/opencode.json`, `.bkit/instructions.md`, and `.bkit/version` are rebuilt/refreshed; pre-existing key-order assertions in `opencode.integration.test.ts` updated to reflect the new ordering while preserving lease-vs-force invariants.
- **Task 8:** `RETIRED_DRIVER_HASHES[".opencode/plugin/bkit-guardrails.js"]` in `.bkit/core/engine/install/write.ts` records the verified `v6.2.0` driver sha256 (`1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601`, confirmed against `git show v6.2.0:.opencode/plugin/bkit-guardrails.js`), `EDITED_DRIVER_FIXES[".opencode/plugin/bkit-guardrails.js"]` warns when `sessionID` forwarding is missing, `docs/migrations.md` adds the retired OpenCode guardrails driver row, and `dist/install/write.js` is rebuilt.
- **Task 9:** `renderOpencodeJson` in `.bkit/core/engine/install/modules/opencode.ts` removes the fallback `try/catch` and throws fail-closed on invalid/non-object `parseJson(rendered)` or any exception from `buildOpencodeShellPermissions`, and `dist/install/modules/opencode.js` is rebuilt.
- **Task 10:** `stripCommandPrefix` in `.bkit/core/hooks/guardrails-cmd.js` normalizes non-assignment wrapper candidates by basename before checking `CMD_WRAPPERS`, `VALUE_OPTIONS`, and `timeout`; `judge` normalizes prefix basenames when detecting `env -S`; all five rendered host hooks (`.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) and `.bkit/version` are refreshed; five-host parity test covers all six required path-qualified wrapper commands plus `/usr/bin/timeout`.
- **Task 11:** `judge` in `.bkit/core/hooks/guardrails-cmd.js` passes `src.script.replace(/\u0000/g, "")` into `scripts` regardless of `item.dyn` (matching `eval`), all five rendered host hooks and `.bkit/version` are refreshed, and the five-host parity test covers all required double-quoted `bash -c` / `sh -c` variable-expansion commands across `deny`, `ask`, and `secret` tiers.

## Identified Gaps Log

None
