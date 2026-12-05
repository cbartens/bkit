Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 10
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

- Judged against the group diff `3ee4e3d61aa027a8b72d1570a93d8e520d058abb..` working tree (`build-diff-3-1.md`, which already holds the manager's test commit 22d7e506e) and `build-brief-3-1.md`, which has no `Deviations` section. `build-plan-current.md`: no affected tasks.
- The caller asked about the OpenCode asks. The plan does require deleting the `*.env`, `webfetch`, `curl *` and `wget *` asks in `.bkit/shared/.opencode/opencode.json` (plan lines 821-823 and 839), but that work belongs to Task 14 in group 5 (plan line 1267; Task 14 DEPENDS ON 9). Task 9 has no `DELETE` field. So the five asks still in the file (lines 6, 7, 19, 23, 24) are not a group 3 gap. The commit message of 22d7e506e is wrong to call this a "plan Task 9 delete block". The three failing `READ_GATES` rows are still a Task 9 gap, because Task 9's DONE WHEN requires `modules/index.integration.test.ts` to pass. Deleting the asks would not make the rows pass either: OpenCode's config verdict would become `allow`, and the Cursor adapter reports a refuse-once read as `ask`. See gap 1. Probe: `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/probe-g3/read.mjs`.
- Earlier `[DELETE]` blocks are still applied: `git grep -l -w` for `ocPendingHolds`, `OC_HOLD_MAX`, `OC_RETRY_SUFFIX`, `holdOnceKey`, `SHELL_ASK_TABLE`, `gitAskRule`, `shellAskRule`, `askRule` and `leaseFlag` over `.bkit/core` and the host mirrors finds nothing. The same search at `3ee4e3d61~30` finds the names in 5 files, so the empty result is real. Group 3 tasks carry no `DELETE` field.
- Tests I ran, one file at a time with `pnpm bkit:test:file` (load 2.46):
  - Passed: `guardrails-tiers.integration.test.ts` 27, `guardrails-tiers.test.ts` 22 (not in the group diff, so Task 4's lost-work cases are unchanged), `journal.test.ts` 22, `guardrails-parity.integration.test.ts` 75, `guardrails-cursor.integration.test.ts` 127 (T6 mirror tests included), `guardrails-antigravity.integration.test.ts` 28, `gateguard-dogfood.integration.test.ts` 39, `write.test.ts` 129, `instructions-sources.test.ts` 23, `modules/claude.integration.test.ts` 36, `gateguard-parity.integration.test.ts` 370.
  - Failed: `modules/index.integration.test.ts`, 3 failed and 235 passed. The 3 are the `READ_GATES` `.env` rows (gap 1).
- `SLOP_BASE_REF=3ee4e3d61aa027a8b72d1570a93d8e520d058abb pnpm bkit:slop:delta` passed (added 0, worsened 0). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed no findings. That check does not catch a missing entry, so gap 2 stands on the plan text.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, 0 gaps, `Unproven: 0`, no `Taken over` or `Updated tests` section. Already landed: Task 10 `appendFrictionRow › amount defaults to 1`. The tests step accepted its pass because the existing `appendFrictionRow` already raised the count by 1 and ignored the unknown option. No gap.
- Existing tests changed in the group, none loosened:
  - Cursor `.env` read `ask` → `deny`, and Antigravity env read `ask` → first `deny`, then the retry `allow`. Both are Task 9 UPDATE items, and both add expectations.
  - The OpenCode render test flips `not.toContain` → `toContain` for `curlWgetHostAllowed` / `allowlist.json`. Task 9 makes the OpenCode plugin check `webfetch` against the allowlist, so the test now asserts that the code is there.
- Task 10 satisfied: `options.amount` (an integer >= 1, default 1) is in `appendFrictionRow` and `recurrence` (`journal.ts`), `dist/ledgers/journal.js` was rebuilt, and the three planned tests and the other 19 tests in `journal.test.ts` pass.
- Task 7 not satisfied (gaps 3, 4). Otherwise delivered: all five drivers build `ctx` through `withGuardContext`, which now carries `workAtRisk` and `branchAtRisk`; the 7 planned tests and the named test files pass; slop passes.
- Task 8 not satisfied (gap 4 only). Its six planned tests and named files pass, and `decisions apply --by=owner` is hard only when `guard.mode` is `managed`.
- Task 9 not satisfied (gaps 1, 2). The source work is in place: Claude `Read` handling, the `Bash|Read` matcher, the `write.ts` group merge, Cursor / Antigravity / OpenCode read handling and OpenCode `webfetch` handling. Its four planned tests pass. One DONE WHEN item was not run: `pnpm tsx .bkit/core/engine/cli.ts upgrade`. The code step re-rendered the mirrors with a scratch sync script instead, and I did not run `upgrade` because it writes files. The T6 mirror tests and `gateguard-parity.integration.test.ts` pass on the current mirrors.
- Out-of-scope finds, proposed separately, not gaps:
  - `git checkout a.txt` and `git checkout HEAD a.txt` (no `--`) over a modified file are allowed in a feature worktree and refused once in the main checkout, so the change is lost. Probe: `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/probe-g3/checkout.mjs`. The plan names only `checkout --`, and telling a file from a branch without `--` is a choice the plan does not make.
  - `.bkit/core/.bkit/providers.md:327` still says `usesFetch` / `curlWgetHostAllowed` live in `guardrails-shell.js`, but this group moved them to `guardrails-tiers.js:760` and `:847`. Line 342 (the OpenCode splice list) does not mention `read` / `webfetch` or `guardrails-read.js`. The plan gives the § Hooks part table and § Guardrails to Task 20.
- `docs/failures.jsonl` was not written: the caller allows edits to this report only, and no flaky test was seen.

## Identified Gaps Log

Gaps: 4
TASK 9: `.bkit/core/engine/install/modules/index.integration.test.ts` fails 3 of 238 (`cross-host gate parity — file reads` › `DENY on reading` `.env`, `.env.local`, `.bkit/.env`): the rows now expect one verdict `deny` from three adapters that report a refuse-once read differently. `opencodeVerdict("read")` reads the shipped `permission.read` `*.env` asks (`ask`), `cursorVerdict` maps a deny carrying the retry line to `ask` (probe: Cursor's first `.env` read is a deny with the retry line), and `antigravityReadVerdict` returns the raw `deny`. Deleting the OpenCode `*.env` asks is Task 14's work (group 5, plan lines 821-823, 1267), not group 3's, and would turn the OpenCode verdict into `allow`, not `deny`. The fix: encode "refused once" the way the file already does (deny plus retry line → `ask`, as `cursorVerdict` and `codexVerdict` do) in `antigravityReadVerdict` too, and set the three rows to match — Fixable: true
TASK 9: `.bkit/instructions.md` is missing two of the Task 9 UPDATE items. (1) `## Hook Text` has no entry for the env-read refusal that `readVerdict` (`.bkit/core/hooks/guardrails-read.js:37`) now sends on Claude Code, Cursor, Antigravity and OpenCode ("bkit ${label} guardrails: reading ${v.path} may expose secrets." …): the old `guardrails-cursor-env-read` and `guardrails-antigravity-env-read` entries were deleted and nothing replaced them. `guardrails-fetch` `fires` still names only curl / wget, not OpenCode's `webfetch`. (2) `## Permissions` does not mention the `Bash|Read` guardrails matcher — Fixable: true
TASK 7: in the single-file rows (`git-restore-file`, `git-checkout-file`), a failed or timed-out `git status` counts as `unknown`, not at risk, and so does an absent `ctx.workAtRisk`. A probe over a modified `a.txt` with a failing or hanging `git` on `PATH` gives `git checkout -- a.txt` → allowed and `git restore a.txt` → refused once (its retry runs and throws the change away). The plan says otherwise: Task 7 says "a timeout, a non-zero exit or no repository counts as at risk", its DONE WHEN says "an absent `ctx.workAtRisk` counts as at risk", and § Goal says "unknown counts as at risk". Code: `guardWorkAtRisk` `.bkit/core/hooks/guardrails-context.js` (`return named ? "unknown" : true`), `hitTier` / `unknownTier` in `.bkit/core/hooks/guardrails-tiers.js` — Fixable: true
TASK 7, TASK 8: `tests/fixtures/guard-tiers/lost-work.json` exists but no test reads it (`git grep -l lost-work.json` finds only plan and log files). The lost-work, cleanup and main-checkout probe commands are typed inline in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` (`RESET_HARD`, `RESET_PLAIN`, `STASH_PUSH`, `RESTORE_ONE`, `CLEAN_FORCED`, `BRANCH_DELETE`, `git clean -fdx`, `git switch side` …). Plan lines 150 and 877 say every hook-level probe case is read from a fixture file under `tests/fixtures/guard-tiers/`. This is the same finding `build-decision-1-1.md` Q4 / Q5 had fixed for group 1: load the probes from the fixture and leave every expectation unchanged — Fixable: true
