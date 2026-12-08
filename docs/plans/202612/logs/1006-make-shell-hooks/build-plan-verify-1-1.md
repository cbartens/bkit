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

- All three Group 1 tasks (`1`, `2`, `3`) satisfy their runbook fields, `DONE WHEN` criteria, and `TEST FIRST` rows.
- `build-diff-1-1.md` had partial diff coverage (49 files, 14,228 diff lines dominated by rendered hook mirrors); every omitted authored source, hook template, engine file, doc, and test file for Group 1 was inspected directly via `git diff 9f4bda0379bc97d6b4067676c06bd3a42f919d63...HEAD` and `read_file`, and all 15 rendered hooks passed `node --check`.
- **TASK 1:** `.bkit/core/hooks/shell-lex.js` exports `matchParen` and `lexShell(text, st = null, depth = 0)` and is spliced into all 10 guardrails and ReadGuard templates; `readguard-engine.js` drops `SHELL_COMPLEX_CHARS` and `shellWords` and reads plain single-command words via `lexShell`; `isQuietLiteral` in `guardrails-shell.js` includes `private\/tmp`.
- **TASK 2:** All 5 guardrails hook templates carry the managed-block `if (typeof lexShell !== "function") { throw new Error("bkit: unrendered hook template"); }` guard above the driver `try`/`catch`, failing closed on direct execution/import while rendered hooks remain fail-open on malformed payloads.
- **TASK 3:** `guardrails-cmd.js` and `guardrails-advice.js` are extracted and spliced across the five hosts; `gateguard-engine.js` drops the duplicated advice definitions; `classifyShell` guards `usesFetch` and `shellEditTargets`; Claude Code `bkit-guardrails.cjs` routes `deny`, `ask`, and `secret` through `classifyShell` and emits `permissionDecision: result.verdict` for `"deny"` and `"ask"`; OpenCode `bkit-guardrails.js` excludes `gateguard-engine.js` and `guardrails-shell.js`, throws on `deny`, and holds once per `(sessionID, workdir, command)` on `ask` and `secret`; `write.ts` retires the v6.2.0 Claude driver hash (`e53df0b2…`) and updates `EDITED_DRIVER_FIXES` and `docs/migrations.md`.
- **Test-First Audit (`build-tests-green-1-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, no updated, taken-over, or already-landed tests, and no loosened tests.

## Identified Gaps Log

None
