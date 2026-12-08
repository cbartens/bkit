Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7, 8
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

- Judged against `build-diff-3-1.md` (commit `d2fb9d8a3` plus the owner's two hand-applied edits recorded in `build-plan-tasks-3-log.md`). No build decision record covers group 3 (`build-decision-1-1.md` is group 1's).
- Test run by this verifier, 09:47:28, `pnpm bkit:test:file` on `guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `install/modules/index.integration.test.ts`, `install/write.test.ts`, `install/modules/opencode.integration.test.ts`, `commands/install/upgrade.integration.test.ts`, `guardrails-cursor.integration.test.ts`: exit 0, 7 files, 776 of 776 passed. `node dist/cli.js check`: `0 write(s) would occur`.
- TASK 6: the `ask` branches are gone from the Codex, Antigravity and OpenCode hook sources and their mirrors; `function ask` stays in the Codex hook for the refused-once and advisory paths, as the plan says. The parity and Antigravity test files are not in the diff, and `index.integration.test.ts` changed only in the planned comment, so the assertions are unchanged and pass.
- TASK 7: 8 Claude `permissions.deny` rows and 9 OpenCode `permission.bash` keys are registered as retired; both planned tests pass and cover the second-upgrade no-op; `docs/migrations.md` rows 52 and 54 name the rows and `v6.3.0`. The code step also fixed the older tests that pinned `rm -rf ~/*` as kept (`write.test.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`); the `write.test.ts:1636` flip was applied by the owner by hand.
- TASK 8: the `.bkit/core/.bkit/providers.md` diff has exactly the five planned hunks (§ Codex CLI note, § Guardrails `Destructive commands` row, hooks table Cursor row, `Shell / destructive` row, § Network allowlist Codex row); the rendered `.bkit/providers.md` matches.
- TASK 9: re-render, `bkit check`, the dogfood install and upgrade, and the owner-check comment 7467030181 (ready-to-run Codex and Cursor commands) are in place. `codex execpolicy check --rules .codex/rules/bkit.rules -- ...` re-run here prints `forbidden` for both planned commands and no match for `rm -rf /tmp/x` and `git stash list`. `.cursor/cli.json` holds 61 `permissions.deny` rows. Left open: the gap below on the published Claude and OpenCode live proof.
- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, `Verdict: PASS`, 0 gaps; no `Updated tests`, `Taken over`, `Unproven` or `Already landed` sections.
- Documentation Updates rows: `providers.md` (task 8) and `docs/migrations.md` (task 7) are done; `docs/testing.md` needs none. No new error path, so `docs/observability.md` adds nothing.
- Out of scope, not a gap: `.bkit/core/engine/install/modules/index.integration.test.ts:1015` still has a comment saying "the ask tier holds a command once per session"; the plan named only `:578`.

## Identified Gaps Log

Gaps: 1
TASK 9: the live host-check proof on #1171 (comment 7466959316, drafted from `tmp/1171-g3/issue-comment-live-checks.md`) names the two commands each host refused as `git push --force origin HEAD` and `rm -rf /*`, but the DONE WHEN requires `git push --force origin HEAD` and `git commit --no-verify --allow-empty -m x`; the plan's own table leaves the `/*` root forms to the hook on Claude and OpenCode, so a host refusal of `rm -rf /*` with no hook contradicts the design, and no raw Claude or OpenCode run output was kept on disk to show which command actually ran. Fix: re-run the Claude (`claude -p`) and OpenCode (`opencode run --auto`) checks in a hook-free scratch repo with exactly the two planned commands, keep the output under `tmp/`, and correct that comment — Fixable: true
