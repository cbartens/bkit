Verdict: PASS
Failures: 0
Fixable: false
Tasks: 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 19: `applyEntry` in `.bkit/core/engine/install/codex-config.ts` returns early for `default_permissions` while the root of the file holds a `permissions` assignment. `approval_policy` and the four `codex_app` approvals still arrive, and a second merge changes nothing. `.bkit/core/.bkit/providers.md` states the rule.
- TASK 20: `":workspace"` is one of the kept values of `default_permissions`. The `bkit` profile is still added, a file without a selector still gets `"bkit"`, and `":danger-full-access"` and an unknown built-in name are still replaced. `.bkit/core/.bkit/providers.md` states the rule.
- Scope: the group's change to `codex-config.ts` holds these two rules only. The `.bkit/providers.md` mirror, `.bkit/version` and `dist/install/codex-config.js` carry the same change.
- Checks run: `pnpm bkit:test:file .bkit/core/engine/install/codex-config.test.ts` passed, 22 of 22 tests, the five planned ones included. `tsc --noEmit -p .` printed no error, Prettier passed on the three changed source files, and `pnpm bkit:text:ceiling check` printed ok.
- String probes: 45 project files went through merge, second merge, strip and re-merge, from the source and from `dist/`, with identical output from both. They covered quote styles, triple-quoted and escaped strings, quoted keys, comments, CRLF, a byte order mark, a multi-line or empty inline table, an inline table that defines `bkit` itself, dotted keys, `[permissions]` with inline profiles, older sandbox settings, and `permissions` inside strings, comments and other tables. None contradicted a `DONE WHEN` or an Edge Case.
- Kept as written, per the Edge Cases: a file whose inline `permissions` table lacks `bkit` but that already says `default_permissions = "bkit"` keeps that line on merge. Such a file selected an undefined profile before the merge, and the strip changes the line to `":workspace"`.
- Not run: the real Codex program, and install, upgrade and uninstall on a scratch project. The merge and strip were checked on strings, and the wiring that calls them is unchanged in this group.
- Decisions: `build-decision-1-7.md` records Fix now for TASK 19 (manager) and for TASK 20 (owner, Q98 B). Neither is marked assumed.
- Test-first audit: `Enforced: true`, no gaps, nothing unproven.
- Taken over: `strips only bkit keys and tables on uninstall and returns null when empty` (from TASK 1) and `keeps the bkit profile while a consumer profile extends it` (from TASK 11) now expect the `":workspace"` line that the strip writes when a profile stays. TASK 20 names both, and the new expectations match the plan's rule that Codex needs a selector.

## Identified Gaps Log

None

