Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10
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

- `build-plan-verify-3-1.md`: CONCERNS, 4 gaps (Task 9 `READ_GATES` `.env` rows; Task 9 `.bkit/instructions.md` entries; Task 7 failed `git status` on single-file restore / checkout; Tasks 7 and 8 probes not read from `lost-work.json`). Tasks satisfied then: 10.
- `build-plan-gaps-remediate-3-1-log.md`: 4 fixed (gap 4 partly, its three planned tests handed to group 7 as takeover Tasks 23-25), plus the cursor `each known writer warns and names its target` move into a real repo.

## Notes

- Judged against the group diff `3ee4e3d61aa027a8b72d1570a93d8e520d058abb..` working tree (`build-diff-3-2.md`, commits 84bdcd8b9 to 1520300d4) and `build-brief-3-1.md`, which has no `Deviations` section. `build-plan-current.md`: no affected tasks. Decision records `build-decision-1-1.md`, `-1-2.md`, `-1-3.md` cover groups 1 and 2 only. No record is needed for any group 3 judgement below.
- Round 1 gap 1 closed. The three `READ_GATES` `.env` rows in `.bkit/core/engine/install/modules/index.integration.test.ts` expect `ask`. In this file `ask` means "refused once": `antigravityReadVerdict` now maps a deny that carries the retry line to `ask`, as `cursorVerdict` already did, and uses a fresh conversation per call. The OpenCode row reads the shipped `*.env` asks, and deleting those is Task 14's work (group 5). Task 14 will then have to point the OpenCode read check at the plugin's refuse-once answer. Compared with the group base, the rows' `expect` values are unchanged and only `why` changed. The `git restore src/app.ts` row went from `ask` to `deny`, which is stricter. File result: 238 passed.
- Round 1 gap 2 closed. `.bkit/instructions.md` `## Hook Text` has `### guardrails-env-read` (source `guardrails-read.js` `readVerdict`). Its text matches `.bkit/core/hooks/guardrails-read.js:37` word for word. `guardrails-fetch` `fires` names OpenCode's `webfetch`. `## Permissions` states "The guardrails `PreToolUse` hook matcher is `Bash|Read`." `MESSAGE_START` in `instructions-sources.ts` now accepts a `${name}` hole and is tested against the joined text. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed no findings. `instructions-sources.test.ts`: 23 passed.
- Round 1 gap 3 closed:
  - `guardWorkAtRisk` (`guardrails-context.js:174`) returns `true` when `git status` fails or times out, for named paths too. `unknownTier` and the `"unknown"` answer are gone. A `git grep -w` for them is empty over `.bkit/core` and the host mirrors, and the same search at `954cdecf7^` finds `.bkit/core/hooks/guardrails-tiers.js` and `.claude/hooks/bkit-guardrails.cjs`.
  - In `rowAtRisk` (`guardrails-tiers.js:425`), an absent check and a null `ctx` count as at risk. So `git checkout -- {file}` is `hard` with no check.
  - The new test `lost work › a single-file restore or checkout counts as at risk when git status fails or times out` covers `exit 1` and a 10 s hang for both commands, and it passes.
- The `noCheckTier: "refuse-once"` on `git-restore-file` (`guardrails-tiers.js:82`, applied at `:442`), judged on the plan text: no gap.
  - The plan contradicts itself for this one row. Task 7's DONE WHEN requires that Task 4's lost-work cases in `guardrails-tiers.test.ts` "still pass unchanged". One of them, `lost-work tier › plain git restore and git clean are refused once, a forced clean is denied` (`:402-409`), passes a `ctx` with no `workAtRisk` and expects `git restore src/app.ts` to be `refuse-once`. But the clause's stated reason, "an absent `ctx.workAtRisk` counts as at risk", together with Task 7's "single-file restore of a modified path is `hard`", would make that row `hard`.
  - The checkable part of the clause is that the test passes unchanged. The file has no diff since the group base, and 22 tests pass. A planned test cannot be edited, so the exception is the only way to meet that part.
  - The exception applies only when a caller has no check function at all. All five drivers build `ctx` through `withGuardContext`, which always attaches one (`classifyShell` call sites: `.bkit/core/.claude/hooks/bkit-guardrails.cjs:104`, `.codex/...:92`, `.cursor/...:87`, `.agents/plugins/bkit/...:114`, `.opencode/plugin/bkit-guardrails.js:121`; `guardrails-read.js:36`). In a real hook, a failed check is therefore `hard`, as Task 7 and § Goal require. `git-checkout-file` has no such exception.
  - One side effect, for the owner to know about: the install-time parity table `CANONICAL_REPRESENTATIVES` (`shell-permissions.ts:643`, unchanged) classifies with a check-free `hookContext`. It still expects `git restore src/app.ts` → `ask`, while the runtime row in `index.integration.test.ts` expects `deny`. Both pass (`shell-permissions.test.ts`: 4 passed). The rule rows are `backstop: false`, so this produces no permission-file rule.
- Round 1 gap 4 closed for group 3. `guardrails-tiers.integration.test.ts:387-411` loads `tests/fixtures/guard-tiers/lost-work.json` and looks up every lost-work, cleanup and main-checkout command through `probe()`, which throws when no fixture probe matches. The three tests handed to group 7 (Tasks 23-25) are already rewired to `probe(...)` (`:466`, `:493`, `:528`). `build-tests-red-7-1` records them as `taken-over`, so they are not judged here. Every expectation in the file matches the round 1 version. File result: 28 passed.
- Seen, not logged as a gap: `context › decisions apply --by=owner is a hard deny in a managed run only` (`:546`, a Task 8 planned test) still types `bkit decisions apply --by=owner` inline, and no fixture holds it. A `git grep` for `decisions apply` over `tests/fixtures/guard-tiers` is empty, while the known hit `git reset` finds two files. The runbook preamble (plan line 880) says every probe command is read from a fixture. Task 8's fixture field, however, names only "the plain cleanup and main-checkout cases", and round 1 did not raise this command. Moving it into a fixture would rewrite a planned test, so it would go through the tests step as a takeover. Proposed for the holistic pass. It is not a group 3 gap.
- The manager's cursor requirement is met. `guardrails-cursor.integration.test.ts` `each known writer warns and names its target` still has all four assertions for every case, with the same values: `permission` `allow`, `NAMED.test(r.text)` true, each target named, each non-target not named. The only change is the working folder: the `git checkout --` and `git checkout HEAD --` cases run in a linked worktree (`.worktrees/1143-demo`) of a real temp repo, and the other cases still use `dir`. The plain temp folder now counts as at risk, as Task 7's DONE WHEN says. Nothing was dropped or weakened. File result: 127 passed, T6 mirror tests included.
- `[DELETE]` blocks: none of the six (plan lines 804-826) belongs to Tasks 7-10, and none of those tasks has a `DELETE` field. The earlier deletions still hold: a `git grep -l -w` for `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey`, `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` and `leaseFlag` over `.bkit/core`, `.claude`, `.codex`, `.cursor`, `.opencode` and `.agents` is empty, and the known-hit search above confirms the search works. The OpenCode `*.env` / `webfetch` / `curl *` / `wget *` asks in `.bkit/shared/.opencode/opencode.json` belong to Task 14 (group 5). That file has no diff since the group base, and that is not a group 3 gap.
- Task 9's DONE WHEN item "`pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors": I did not run `upgrade`, because it writes files. I ran `BKIT_ENGINE_JOURNAL=off pnpm exec tsx .bkit/core/engine/cli.ts check` instead, which is the dry run of the same passes. It printed "0 write(s) would occur", so the mirrors are what `upgrade` would render. The check also rewrote the git-ignored `.bkit/advisories.md` (`.gitignore:102`). `git status` shows no new change from it.
- Tests run, one file at a time with `pnpm bkit:test:file`, load 2.21. All passed:
  - `index.integration.test.ts` 238
  - `guardrails-tiers.integration.test.ts` 28
  - `guardrails-tiers.test.ts` 22
  - `guardrails-cursor.integration.test.ts` 127
  - `guardrails-parity.integration.test.ts` 75
  - `guardrails-antigravity.integration.test.ts` 28
  - `gateguard-dogfood.integration.test.ts` 39
  - `write.test.ts` 129
  - `instructions-sources.test.ts` 23
  - `modules/claude.integration.test.ts` 36
  - `journal.test.ts` 22
  - `shell-permissions.test.ts` 4
  - `gateguard-parity.integration.test.ts` 370
- `SLOP_BASE_REF=3ee4e3d61aa027a8b72d1570a93d8e520d058abb pnpm bkit:slop:delta`: passed (added 0, resolved 0, worsened 0).
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, 0 gaps, `Unproven: 0`, and no `Taken over` or `Updated tests` section. Already landed: Task 10 `appendFrictionRow › amount defaults to 1`. The tests step accepted its pass because the existing code already raised the count by 1 and ignored the unknown option. No gap.
- Derived Test Matrix rows 200-219 (Tasks 7-10) each map to a test named in that task's TEST FIRST list, and each of those tests passes.
- Tasks judged:
  - Task 7 is satisfied: `workAtRisk` and `branchAtRisk` are on every driver's `ctx`, Task 4's cases pass unchanged, the seven tests pass, the named files pass, and slop passes.
  - Task 8 is satisfied: the six tests pass, `tiers.test` and `parity` pass, and `decisions apply --by=owner` is `hard` only when `guard.mode` is `managed`.
  - Task 9 is satisfied: the four tests pass, the mirrors are current, and the named files pass.
  - Task 10 is satisfied, as in round 1 (22 tests pass).
- Errors: `docs/observability.md` sets no rule for guard hooks. The retry log goes through `holdOrRetry`.
- `docs/failures.jsonl` was not written: the caller allows edits to this report only, and no flaky test was seen.

## Identified Gaps Log

None
