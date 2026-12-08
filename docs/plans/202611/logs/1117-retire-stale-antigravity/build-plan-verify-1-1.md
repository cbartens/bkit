Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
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

- **Task 1 (PASS):** Verified `.bkit/core/engine/install/write.ts` adds `.agents/plugins/bkit/hooks/bkit-readguard.cjs` (`d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9` only; `5.2.0-6.2.0` `a8923b16…` left unretired) and `.agents/plugins/bkit/hooks/bkit-rules.cjs` (`6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f`) to `RETIRED_DRIVER_HASHES`, maps `bkit-readguard.cjs` to `ANTIGRAVITY_DRIVER_FIX`, and adds `bkit-rules.cjs` to `EDITED_DRIVER_FIXES` checking `!driver.includes("bkitAntigravityRules")` with an actionable `SessionStart` `{ injectSteps }` fix. Unit tests in `.bkit/core/engine/install/write.test.ts` cover unedited replacement (dry + real + idempotent), `a8923b16…` preservation, edited-driver warnings, and warning-free custom updated drivers.
- **Task 2 (PASS):** Verified `pruneMovedBkitHooks` in `.bkit/core/engine/install/write.ts` strips moved `bkit-*` hook commands (using `bkitHookFile`) from old `hooks.<event>` arrays when `template.hooks` places that file under another event and not the old event, dropping emptied groups while preserving consumer hooks in the same or sibling groups. Runs inside `mergeManagedJson` and before `deepContains(template, pruned)` in `writeTier2JsonContained` so half-upgraded `hooks.json` files drop leftover `PreToolUse` `bkit-rules.cjs` and record an `update` in real and dry runs. `RETIRED_SETTINGS_ENTRIES` remains untouched at length 11. Unit tests in `.bkit/core/engine/install/write.test.ts` and integration test in `.bkit/core/engine/commands/install/upgrade.integration.test.ts` cover all Derived Test Matrix rows.
- **Task 3 (PASS):** Verified `docs/migrations.md` documents the retired `bkit-readguard.cjs` (`d85c627a…`, noting `a8923b16…` stays unretired) and `bkit-rules.cjs` (`6956bda1…`, `6.1.0-6.2.0`) drivers and adds the `Moved bkit-* hook entries pruned across events` (`6.1.0-6.2.0`) row; `dist/install/write.js` matches `.bkit/core/engine/install/write.ts` (`pnpm bkit:check:dist` exited 0); `.agents/plugins/bkit/hooks/bkit-readguard.cjs` calls `bkitAntigravityReadguard` and emits `{ decision, reason }` with no `hookSpecificOutput`; `node dist/cli.js check` exited 0 with `0 write(s) would occur.` (`.bkit/version` did not require a diff because `.agents/plugins/bkit/*` is not recorded in this checkout's `canonicalHashes`).
- **Test-First Audit:** `build-tests-green-1-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 5 planned tests proven red before code and passed after).
- **Live Verification:** `pnpm bkit:test:file .bkit/core/engine/install/write.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts` passed (2/2 files, 204/204 tests, exit 0); `pnpm bkit:lint:file` on the 3 changed TypeScript files exited 0 (0 warnings, 0 errors); `pnpm bkit:check:dist` exited 0; `node dist/cli.js check` exited 0 (0 drift).
- **Scope / Deviations Note:** None of the `Off-limits` files (`.bkit/core/hooks/*`, `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.github/workflows/*`) were touched. `DETAILS.md` and `docs/capabilities.md` carry generated `graphify` diagram count refreshes (outside the brief's `Allowed files` list) matching the `Assert Capability Register` CI / pre-push gate (`scripts/graphify/bkit-graphify.sh check-at HEAD`).

## Identified Gaps Log

None
