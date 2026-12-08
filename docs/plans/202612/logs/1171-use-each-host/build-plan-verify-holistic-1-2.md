Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: group 1 tasks 1-5, group 2 task 10, group 3 tasks 6-9, group 4 tasks 11-13).

## Integration Gaps

0. The groups work together:

- One set of row builders feeds every host file. Run from both `dist/install/shell-permissions.js` and the source `.bkit/core/engine/install/shell-permissions.ts` (same output), the builders match the committed files exactly:
  - `.cursor/cli.json` `permissions.deny` equals `buildCursorShellDeny()` (61 entries, the group 4 shapes included).
  - `.codex/rules/bkit.rules` equals `buildCodexRules()`.
  - the `Bash(...)` rows of `.claude/settings.json` equal `buildClaudeShellPermissions().deny`, including task 12's `<root> *` rows.
  - the `permission.bash` deny keys of `.opencode/opencode.json` equal `buildOpencodeShellPermissions()`, with no extra deny keys.
  - `verifyShellPermissionParity()` returns `[]`.
- Task 7's migration (group 3) and task 12's new rows (group 4) do not collide. `OVER_BROAD_ROOT_RM_ARGS` and `chmod -R 777 /*` retire only the `/*` forms. Task 12's `rm -rf / *`-style rows, the bare roots and `chmod -R 777 / *` are spelled differently, so upgrade keeps them.
- Task 11 and task 13 (group 4) keep group 1's Success Criteria. On Cursor, `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x` are denied. `rm -rf /tmp/x`, `rm -rf ~/x`, `chmod -R 777 /tmp/x`, `git push origin HEAD`, `git stash list`, `git commit -m "drop -n"` and `git commit -m "docs: never use --no-verify"` are allowed. `rm -rf ${HOME}`, `rm -rf / --no-preserve-root`, `git push origin feature/x --force`, `git stash drop` and `pnpm bkit:text:ceiling raise` are denied.
- Codex (`codex execpolicy check`, codex on `PATH`): `rm -rf '/*'` and `rm -rf / --no-preserve-root` return `forbidden`. That agrees with task 10 and with the group 4 Claude and OpenCode rows.
- Task 8's `providers.md` rows (group 3), together with the group 4 edits to them, match the rendered surfaces. `node dist/cli.js check` prints `0 write(s) would occur`, so the rendered `.bkit/providers.md`, hook mirrors and host files match their sources.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, scope 3 of 3 groups, tasks 1-10. Group 4 (the challenge round 1 tasks 11-13) was added after it.
- Group 4: `build-plan-verify-4-1.md` (`FAIL`, 2 gaps), `build-plan-gaps-remediate-4-1-log.md` (fixed the TASK 11 plan prose), `build-plan-verify-4-2.md` (`FAIL`, TASK 13 `Fixable: false`), then decision record `build-decision-1-3.md` answered it.
- Earlier group reports: `build-plan-verify-1-1.md`, `build-plan-verify-1-2.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-verify-3-2.md`.

## Notes

- Decision records (read with `bkit decisions answers --file=...`):
  - `build-decision-1-1.md`: Q1 "Fix now", by `headless`, assumed false, fixTask 10. It directs task 10 and accepts no gap.
  - `build-decision-1-2.md`: Q1 "Accept", by `headless`, assumed true. It accepts task 9's missing control run in the live Claude Code and OpenCode proof. This is assumed, not the owner's acceptance. Every other DONE WHEN item of task 9 holds, and `bkit check` reports no drift now.
  - `build-decision-1-3.md`: Q1 "Accept", by `owner`, 2026-12-07. It accepts the Cursor hook-only gap for a no-verify flag mid-command. Commit `5b2332710` reworded task 13's DONE WHEN to match. Under that wording task 13 holds:
    - Cursor denies `git commit -n -m x`, `git commit -nm x` and `git commit -m x --no-verify`.
    - Cursor allows `git commit --allow-empty -n -m x`, which only the hook refuses.
    - `.bkit/core/.bkit/providers.md` lists the mid-command flag as left to the hook.
  - The same answer settles the Narrative Cursor `no-verify` cell that gaps-remediate 4-1 reworded, which `build-plan-verify-4-2.md` flagged.
- Test run by this verifier:
  - Worktree: `/Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host`, started 12:26:51 at a 1-minute load of 4.82.
  - Command: `pnpm bkit:test:file` on `install/shell-permissions.test.ts`, `install/cloud-env.test.ts`, `install/modules/index.integration.test.ts`, `install/write.test.ts`, `install/modules/opencode.integration.test.ts`, `commands/install/upgrade.integration.test.ts`, `audits/hooks/guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `guardrails-cursor.integration.test.ts`.
  - Result: exit 0, 9 files, 899 of 899 tests passed. The log is in the session scratchpad.
- Every planned test named in a TEST FIRST field exists under its planned name and passed in that run, including the three group 4 tests at `shell-permissions.test.ts:454`, `:491` and `:630`.
- Derived Test Matrix: each of its 18 rows has its test in one task's DONE WHEN or TEST FIRST. Row 13 (Codex keeps the `/*` roots) is pinned through task 10's DONE WHEN: `hostSurface: { codex: "deny" }` on the four `/*` rows of `CANONICAL_REPRESENTATIVES`, which `verifyShellPermissionParity()` checks.
- Documentation Updates: the `providers.md` rows (tasks 8, 11 and 13) are done. Both `docs/migrations.md` rows (task 7, lines 52 and 54) name the retired `/*` rows and `v6.3.0`. `docs/testing.md` needs no change. There is no new error path, so `docs/observability.md` adds nothing.
- No test-first audit report was supplied to this holistic run, so step 8 had nothing to decide.
- Out of scope, not gaps (proposals for separate follow-up):
  - The `providers.md` Claude column (and the OpenCode column, which points to it) names only the bare root forms of `rm -rf`. It does not name task 12's `<root> <operand>` rows. The text is incomplete but not wrong, and task 8's DONE WHEN covers only tasks 1-6.
  - `.bkit/core/engine/install/modules/index.integration.test.ts:1015` still has a comment about the `ask` tier. Task 6 named only `:578`.

## Identified Gaps Log

None
