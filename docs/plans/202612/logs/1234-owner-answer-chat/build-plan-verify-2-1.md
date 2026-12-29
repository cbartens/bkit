Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Inputs: `build-brief-2-1.md` (no `Deviations`), `build-diff-2-1.md`, `build-plan-tests-2-log.md`, `build-plan-tasks-2-log.md`, `build-tests-green-2-1.md`, `build-decision-1-1.md`. No earlier `build-plan-verify-2-*` or `build-plan-gaps-remediate-2-*` files exist.
- Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section, so nothing to decide.
- Tests run here: `pnpm exec vitest run .bkit/core/engine/install/shell-permissions.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts` → 2 files, 44 tests passed (the four planned Group 2 tests included; the test Task 8 took over also passes, but Group 3 is verified separately).
- Task 6: code satisfies `DONE WHEN`. `buildOpencodeShellPermissions` now writes the ask globs before the deny globs; the planned test passes and asserts `verifyShellPermissionParity()` returns `[]`. `.opencode/opencode.json` at HEAD against `b3fac1052`: same 104 keys, same verdict for every key; under last-match evaluation `sudo bkit decisions apply --by=owner` went `ask` → `deny`, `bkit decisions apply --by=owner` stays `ask`. `node dist/cli.js check` exits 0 with "0 write(s) would occur" (its advisories are environment ones: the tokens unset on purpose for this run, the user Codex config). Left off `Tasks` for the one gap below: text in providers.md and the function's doc comment still states the old order.
- Task 7: satisfied. `readLocalAsks` filters bkit's own Codex prompt rules and Cursor ask rows; the three planned tests pass; the earlier `host-permissions.test.ts` tests are unchanged in the diff (additions only) and pass; the providers.md `Destructive commands` row carries the new sentence. `node dist/cli.js check` on this repo raises no `host-local-ask-*` advisory. This role does not install, so the fresh scratch-consumer half was checked by a repro instead: the output of `buildCodexRules()` (2 `prompt` rules, the same text as this repo's `.codex/rules/bkit.rules`) plus the 8 rows of `buildClaudeShellPermissions().ask` written to `.cursor/cli.json` in a temp folder → `detectHostPermissionAsks` returns `[]`. The build log does not record a scratch-consumer `bkit check` run for Task 7.
- Derived Test Matrix rows for Tasks 6 and 7 each sit in their task's `DONE WHEN`. Observability: none needed (plan states so). No new test file, so `docs/testing.md` needs no row.

## Identified Gaps Log

TASK 6: the new OpenCode order (ask globs first, deny globs after) is contradicted by text left unchanged: `.bkit/core/.bkit/providers.md:318` § Guardrails `Owner answers` row says the eight `"ask"` globs are "written after the deny globs" (rendered copy `.bkit/providers.md:318` carries the same), and the `buildOpencodeShellPermissions` doc comment at `.bkit/core/engine/install/shell-permissions.ts:449-451` (and `dist/install/shell-permissions.js:283`) still says "the hard-deny globs, then the ask-tier globs"; reword both to the new order, then rebuild and re-render — Fixable: true
