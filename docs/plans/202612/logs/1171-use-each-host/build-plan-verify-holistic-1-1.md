Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups: group 1 tasks 1-5, group 2 task 10, group 3 tasks 6-9).

## Integration Gaps

0. The groups work together:

- The rendered host files come from the same row builders. `.codex/rules/bkit.rules` equals `buildCodexRules()`, `.cursor/cli.json` `permissions.deny` (61 entries) equals `buildCursorShellDeny()`, and `verifyShellPermissionParity()` returns `[]`. All three were checked against `dist/install/shell-permissions.js`.
- Task 7's retired lists (`OVER_BROAD_ROOT_RM_ARGS` plus `chmod -R 777 /*`) hold only the `/*` forms that task 1 stopped generating. The bare root rows, `chmod -R 777 / *` and task 2's stash rows are not retired. The rendered `.claude/settings.json` and `.opencode/opencode.json` carry no `/*` root rows and do carry the six stash rows each.
- Install (`runCodexModule`), upgrade (`runUpgradeCommand`), `bkit check` drift and uninstall use the same `CODEX_MANIFEST` entry. That path is covered by the `codex rules` integration test.
- Task 6's hook edits leave the comments in `manifest.ts`, `modules/codex.ts` and `index.integration.test.ts` consistent with the code.
- Task 8's `providers.md` rows match the rendered surfaces.

## Previously Attempted

None. This is the first holistic attempt. Group reports: `build-plan-verify-1-1.md`, `build-plan-verify-1-2.md`, `build-plan-verify-2-1.md`, `build-plan-verify-3-1.md`, `build-plan-verify-3-2.md`.

## Notes

- TASK 3 is still `[ ]` in the plan. Group 1 left it open because its planned test was red on the `/*` assertion. Task 10 (group 2) removed that assertion under decision record `build-decision-1-1.md` (Q1, "Fix now", by `headless`, assumed false). Its DONE WHEN now holds:
  - The two `shell-permissions.test.ts` `codex rules` tests pass.
  - The `index.integration.test.ts` `codex rules` test passes.
  - `codex execpolicy check --rules .codex/rules/bkit.rules` (codex-cli 0.166.0) prints `forbidden` for `git push --force origin HEAD`, `git commit --no-verify --allow-empty -m x`, `rm -rf '/*'`, `git stash drop` and `git stash clear`.
  - It finds no match for `git push origin HEAD`, `git stash list`, `rm -rf /tmp/x` and `chmod -R 777 /tmp/x`.
- TASK 9 has an open evidence gap: the Claude Code and OpenCode live proof had no control run. Decision record `build-decision-1-2.md` accepts that gap (Q1, "Accept", by `headless`): assumed, not the owner's acceptance. Every other DONE WHEN item was confirmed in the group 3 reports. `node dist/cli.js check` re-run here prints `0 write(s) would occur`.
- Test run by this verifier, in worktree `/Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host`:
  - Command: `pnpm bkit:test:file .bkit/core/engine/install/shell-permissions.test.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/install/modules/index.integration.test.ts`.
  - Start 10:05:47, 1-minute load 1.88.
  - Result: exit 0, 3 files, 359 of 359 passed.
  - No code file changed since the group 3 verify runs (09:47 and 09:59), which covered `write.test.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `guardrails-cursor.integration.test.ts`.
- Derived Test Matrix: each of the 15 rows has its test in a task's DONE WHEN or TEST FIRST. Row 12 (Codex keeps the `/*` roots) is pinned through task 10's DONE WHEN. There, `verifyShellPermissionParity()` returns no findings, and the four `/*` rows of `CANONICAL_REPRESENTATIVES` carry `hostSurface: { codex: "deny" }`.
- Documentation Updates rows: `providers.md` (task 8) and `docs/migrations.md` (task 7) are done, and `docs/testing.md` needs no change. No new error path, so `docs/observability.md` adds nothing.
- No test-first audit report was supplied to this holistic run, so step 8 had nothing to decide.
- Cursor matcher check: Cursor's real `matchesShell` comes from `~/.local/share/cursor-agent/versions/2026.10.01-e373342/index.js`. I copied it, with picomatch 4 standing in for Cursor's glob function. It gives the same verdict as `evaluateCursorShellVerdict` on 19 commands, including the plan's edge cases: `pnpm bkit:text:ceiling raise`, `git push origin feature/x --force` and `rm -rf /*`.
- Out of scope, not a gap: `evaluateCursorShellVerdict` models the split differently from Cursor's matcher.
  - Cursor splits an entry at the first `:` even when whitespace comes before it, and falls back to the full-text match when the split fails.
  - The evaluator does not split an entry that has whitespace before the `:`, and returns early on a split entry without that fallback.
  - The verdicts are the same for today's 61 entries. A future entry could make them differ.

## Identified Gaps Log

None
