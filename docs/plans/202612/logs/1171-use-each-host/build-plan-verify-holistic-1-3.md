Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 (the plan has 5 groups: group 1 tasks 1-5, group 2 task 10, group 3 tasks 6-9, group 4 tasks 11-13, group 5 tasks 14-15).

## Integration Gaps

0. The groups work together:

- One set of row builders still feeds every host file after group 5. The probe `tmp/verify-holistic-3/probe.ts` (started 13:44:41, exit 0) loaded both the source `.bkit/core/engine/install/shell-permissions.ts` and `dist/install/shell-permissions.js`:
  - `buildCodexRules()` is the same from source and `dist`, and equals `.codex/rules/bkit.rules`.
  - `buildCursorShellDeny()` (61 entries) is the same from both, and equals `.cursor/cli.json` `permissions.deny`. Group 5 left Cursor's output unchanged, because the new `-f<letter>` clusters come from a separate helper, `gitLeadingClusterSpellings`, that only the Codex specs call.
  - `buildClaudeShellPermissions().deny` equals the `Bash(...)` rows of `.claude/settings.json`, and the `buildOpencodeShellPermissions()` deny keys equal those of `.opencode/opencode.json`.
  - `verifyShellPermissionParity()` returns `[]` from source and from `dist`.
- Group 5's Codex rows agree with the hook and with the other hosts. For each of 41 commands, the probe put the hook verdict (`classifyShell`) next to the Codex and Cursor evaluators. No host denies a command the hook allows. `git push -f{u,v,q,n,d,4,6} origin dev` and `git commit -n{m,a,am,s,v,q,F,C,c,e,i,o,p,S,u}` are denied on the hook, Codex and Cursor. `git commit -mn x` and `git commit -m x` are allowed everywhere. `git commit -nvm x` is denied by the hook and Cursor and allowed by Codex, which is the gap the Narrative cell (plan line 50) and `providers.md` name.
- The real Codex CLI (codex-cli 0.166.0, `codex execpolicy check --rules .codex/rules/bkit.rules`, run at 13:44:54) loads the regenerated file, so its new `match` / `not_match` examples are valid. It returns `forbidden` for `git push --force origin HEAD`, `git commit --no-verify --allow-empty -m x`, `git push -fu|-fv|-fq|-f4 origin dev`, `git commit -nm|-nam|-nF`, `rm -rf /*` and `git stash drop`. It finds no match for `git commit -mn x`, `git commit -nvm x`, `git push origin HEAD`, `git stash list` and `rm -rf /tmp/x`.
- Group 5 touched none of the retired-entry lists of task 7 or the hook templates of task 6. The diff since `build-plan-verify-holistic-1-2.md` (commit `6bf9ee3f1`) changes only `shell-permissions.ts`, its test, `dist/install/shell-permissions.js`, `.codex/rules/bkit.rules`, `.bkit/version` and the `providers.md` Codex cell.
- The `providers.md` source and its rendered `.bkit/providers.md` carry the same `Shell / destructive` row, and `node dist/cli.js check` prints `0 write(s) would occur`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 3 of 3 groups, tasks 1-10.
- `build-plan-verify-holistic-1-2.md`: `PASS`, 4 of 4 groups, tasks 1-13. Group 5 (challenge round 2 tasks 14-15) was added after it, at commit `de74547fc`.
- Group 5: `build-plan-verify-5-1.md` (`CONCERNS`, 1 gap: the plan's Narrative Codex `no-verify` cell). `build-plan-gaps-remediate-5-1-log.md` reworded that cell, and decision record `build-decision-1-4.md` accepted the gap as closed.
- Earlier group reports: `build-plan-verify-1-1.md`, `-1-2`, `-2-1`, `-3-1`, `-3-2`, `-4-1`, `-4-2`.

## Notes

- All 15 tasks are `[x]` in the plan, and each DONE WHEN holds in the codebase:
  - Tasks 1-13 hold as `build-plan-verify-holistic-1-2.md` recorded. Since then, no file those tasks own has changed except `shell-permissions.ts`, and the probe and test run above re-confirm that file's outputs.
  - Task 14: Codex forbids every `-f<letter>` cluster, and the `CANONICAL_REPRESENTATIVES` row `git push -fu origin feat --force-with-lease` carries no `hostSurface` override. The clusters come from `gitLeadingClusterSpellings`, not from `gitFlagSpellings` as the DONE WHEN worded it. I judge it satisfied, as `build-plan-verify-5-1.md` did: every checkable part holds, and Cursor's output stays unchanged.
  - Task 15: every listed `-n` cluster is forbidden on Codex. `-mn` stays allowed. The longer clusters are named as left to the hook in plan line 50 and in `providers.md`.
- Decision records (read with `bkit decisions answers --file=...`):
  - `build-decision-1-1.md`: Q1 "Fix now", by `headless`, fixTask 10. It directs task 10 and accepts no gap.
  - `build-decision-1-2.md`: Q1 "Accept", by `headless`, assumed true. It accepts task 9's missing control run in the live Claude Code and OpenCode proof. Assumed, not the owner's acceptance.
  - `build-decision-1-3.md`: Q1 "Accept", by `owner`. It accepts the Cursor hook-only gap for a no-verify flag mid-command, under task 13's reworded DONE WHEN.
  - `build-decision-1-4.md`: Q1 "Accept", by `headless`, assumed true. It accepts task 15's plan-cell gap as closed by the gaps-remediate rewording, which I confirmed at plan line 50. Assumed, not the owner's acceptance.
- Test run by this verifier:
  - Worktree `/Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host`, started 13:45:24 at a 1-minute load of 6.72.
  - Command: `pnpm bkit:test:file` on `install/shell-permissions.test.ts`, `install/cloud-env.test.ts`, `install/modules/index.integration.test.ts`, `install/write.test.ts`, `install/modules/opencode.integration.test.ts` and `commands/install/upgrade.integration.test.ts`.
  - Result: exit 0 at 13:50:20, 6 files, 641 of 641 tests passed. The log is `tmp/verify-holistic-3/tests.log`.
  - The hook-parity files (`guardrails-parity`, `guardrails-antigravity`, `guardrails-cursor`) were not re-run: no hook file has changed since the holistic 1-2 run passed them.
- Both group 5 planned tests exist under their planned names (`shell-permissions.test.ts:406` and `:425`) and passed in that run.
- Derived Test Matrix: each of its 20 rows has its test in one task's DONE WHEN or TEST FIRST. Rows 19 and 20 are tasks 14 and 15.
- Documentation Updates: the `providers.md` rows (tasks 8, 11, 13, 15) and both `docs/migrations.md` rows (task 7) are done. `docs/testing.md` needs no change. There is no new error path, so `docs/observability.md` adds nothing.
- No test-first audit report was supplied to this holistic run, so step 8 had nothing to decide. The group 5 audit `build-tests-green-5-1.md` reports Enforced true and 0 gaps.
- `.bkit/friction.jsonl` records `bkit:generate` exiting 1 at the group 5 gaps-remediate finish. That step changed only the plan. `bkit check` reports no drift, and the builders equal the committed files, so nothing generated is stale.
- Out of scope, not gaps (carried from holistic 1-2 as follow-up proposals): the `providers.md` Claude column does not name task 12's `<root> <operand>` rows, and `.bkit/core/engine/install/modules/index.integration.test.ts:1015` still has an `ask`-tier comment.

## Identified Gaps Log

None

