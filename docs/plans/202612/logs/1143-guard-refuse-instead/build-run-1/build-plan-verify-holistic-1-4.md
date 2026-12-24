Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

15 of the plan's 15 groups (49 tasks, numbered 1-49; every task block is ticked `[x]`, none open).

## Integration Gaps

2 integration gaps (both `Fixable: true`), plus 1 task gap on TASK 43 that groups 12 and 14 share:

1. **TASK 35 (group 12) broke TASK 14 (group 5).** The new checkout rule treats every `git checkout` operand as a tracked path when the caller passes no `ctx.namesTracked`. `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts` runs the hook parts in a VM with no context part, so its `CANONICAL_REPRESENTATIVES` row `git checkout feature-branch` (expect `allow`) now classifies as a lost-work hard deny. 4 of 8 tests in `.bkit/core/engine/install/shell-permissions.test.ts` fail. One of them (`shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs`) is on TASK 14's DONE WHEN, so TASK 14 is left off `Tasks`. The generated permission files do not change: lost-work rows never become deny rows. Only the parity check reads this verdict.
2. **TASK 6 (group 2) and the shipped Codex advisory.** The `codex-setup` advisory in `.bkit/core/engine/install/modules/codex.ts:244` still says a `.env` shell read stays advisory and runs with a note. The code refuses it once, and TASK 31 corrected the same claim in `providers.md`, but `bkit check` still prints the old sentence to every Codex consumer (`.bkit/advisories.md` item 5).

The group 12-15 work otherwise fits the earlier groups:
- The tier shapes from `classifyShell` (`hard`, `ledger-write`, `live-file-write`, `control-file-write`, `analysis-deadline`) all reach `holdOrRetry` through `rule: v.id` in all five guardrails drivers.
- The `fdRedirects` targets join the ledger, live-file and control-file checks.
- `LIVE_FILE_PATTERNS` equals `EDIT_LIVE_PATTERNS`, and the equality test passes.
- The hook FID pattern `^[a-z0-9][a-z0-9-]*$` is the union of the four engine `FID_PATTERNS`.
- The `rollup.json` cursor (`lines`, `extra`) matches `docs/data-schema.md:65`.
- `migrateLocalAsks` now returns `failure`, and `upgrade.ts:816-820` prints it.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 4 doc gaps; fixed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: CONCERNS, 1 gap (TASK 20 OpenCode paragraph in `providers.md`); fixed by `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: PASS, tasks 1-32 (11 groups). Groups 12-15 (tasks 33-49) came later from challenge round 1 and are new to a holistic pass here.
- Group verifies for the new groups: 12-1 (PASS), 13-1..13-3, 14-1..14-2, 15-1..15-4 (15-4 PASS).

## Notes

- **Mode Holistic.** I judged every task 1-49 against the working tree at `363e8fb36` (group 15 gate). The diff artifact `tmp/bkit-diff-1143-guard-refuse-instead.md` has partial diff coverage (42520 lines across 337 files, top 20 files shown), so I read the changed files directly.
- **Checks I ran:**
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur". The host mirrors and `.bkit/version` are consistent; the attempt-4 drift of group verify 15-4 is cleared by the gate commit's re-render.
  - `node scripts/gate/bkit-check-dist.mjs`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79615, workflows 56709".
  - The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` drift report printed nothing.
- **Tests I ran** (named files, at load averages 2-5):
  - Run 1: `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guard.integration.test.ts`, `local-asks.test.ts`, `instructions-sources.test.ts` and `instructions.test.ts` all passed, 258/258.
  - Run 2: `guardrails-parity`, `gateguard-parity`, `guardrails-cursor` (T6 mirror tests included), `gateguard-dogfood` and `guardrails-antigravity` integration all passed, 676/676.
  - Run 3: 12 files from groups 1-11, 709 tests, 705 passed and 4 failed, all in `shell-permissions.test.ts` (integration gap 1). The rerun of that file alone failed the same 4 of 8.
  - 16 more files that load the hook parts passed, 534/534.
  - 7 install integration files passed, 444/444.
- **Every groups 12-15 Derived Test Matrix test exists** in the file its row names (22 names checked with `git grep -F`), and every one of those files passes.
- **TASK 43 gap: how I found it.** I ran a scratch probe through the five tier parts: `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/h14-deadline-probe.mjs`, with its probes in `h14-deadline-probes.json` in the same folder. A refused-once part before the cut (`git push origin feat`, `cat .env`) replaces the `analysis-deadline` rule, so the retry is released. I did not run it through a rendered host hook.
- **Related, not logged as a gap.** In the same probe, when only the shell-edit analysis (`guardrails-shell.js`) runs past its budget, a ledger write after 400 padding commands is not found, and the verdict falls back to the chain's refuse-once row. `docs/security.md` § Shell-Edit Inspection documents this analysis as fail-open ("Advisory, fail-open"), the hard denies cover found targets only, and deferral `967-review-deny-parse-cut-fails-open` holds the cut-judging question. The owner may want to revisit it after the TASK 43 fix.
- **Decision records.** `bkit decisions answers` was run on 1-1 .. 1-9.
  - 1-7 Q1 (TASK 49) is now Fix now, by owner, `assumed: false`. The file's quoted text still shows the first "q1 - A". `status.jsonl:818` and `docs/decisions.jsonl` rows 939 (`SUPERSEDED`) and 940 (`1143-guard-control-files-hard-denied`) record the replacement.
  - 1-8 and 1-9 were settled headless (Try again) and accept nothing.
  - 1-6 (owner, `assumed: false`) accepts the TASK 21 live-check gaps and the TASK 22 item.
- **Known and accepted, not gaps:**
  - The Codex, Cursor, Antigravity and desktop-Claude `auto` live checks are unproven.
  - The TASK 49 untick was an owner exception.
  - Common-dir spellings that need `eval`, `read`, the environment or relative `..` stay open (see group verify 15-4).
- **Earlier observations, unchanged.** `docs/data-schema.md:64` still omits the retry line's `hold` field, which `logRetry` writes (`guardrails-retry.js:100-101`). The plan's own Data Schema Changes section names `hold` and `tier` and describes `rollup.json` as `{offset, at}`; the code uses `{lines, extra}`. That is plan prose, and this agent never edits the plan.
- **Test-first audit.** None was supplied for this holistic pass, so there were no audit gaps to decide.
- **Process deviation.** I passed the Bash tool's `timeout` parameter on the first test run, against the brief's "no Bash `timeout`". It did not change the result. I also edited my own scratch probe once with `sed -i` rather than the Edit tool.

## Identified Gaps Log

INTEGRATION: TASK 35 (group 12) broke TASK 14 (group 5): `.bkit/core/engine/install/shell-permissions.test.ts` fails 4 of 8 (`shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs`, a TASK 14 DONE WHEN test, plus `generated Claude and OpenCode shell patterns match classifyShell and fail on table drift`, `generated OpenCode permission.bash denies git push -fu combined with --force-with-lease`, `generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup`), each on `verifyShellPermissionParity` returning `classifyShell "git checkout feature-branch": got deny, expected allow`; TASK 35's `git-path` checkout branch (`gitRuleHits`, `.bkit/core/hooks/guardrails-tiers.js:447-451`) treats any checkout operand as a tracked path when `ctx.namesTracked` is absent, and `loadHookRuntime`'s VM context has none, so the `CANONICAL_REPRESENTATIVES` row `git checkout feature-branch` / `allow` (`.bkit/core/engine/install/shell-permissions.ts:453`) now reads as lost-work hard; the group 12-15 gate logs (truncated) do not name this file, and `vitest related` does not link it to the hook parts it reads as text — Fixable: true
INTEGRATION: TASK 6 (group 2) made a Codex `.env` shell read refused once (`guardrails-parity.integration.test.ts:1069` `the Codex hook refuses an .env read once` passes), and TASK 31 (group 7) corrected the same claim in `providers.md`, but the shipped `codex-setup` advisory in `.bkit/core/engine/install/modules/codex.ts:244` (rendered by `bkit check` into `.bkit/advisories.md` item 5) still says "`.env` shell reads stay advisory: the command runs with a note, so the protection is advisory only"; reword that sentence to the refused-once tier (first call refused, identical retry runs and is logged), then `pnpm build` so `dist/install/modules/codex.js` matches — Fixable: true
TASK 43: a call whose own analysis hits the deadline is still released on its identical retry when an earlier part of the chain is refused once: `classifyShell` (`.bkit/core/hooks/guardrails-tiers.js:1632-1663`) returns the shipped refuse-once row, then the consumer `refuseOnce` and `secret-read` verdicts, all ahead of the `limitHit` deadline verdict, so the verdict's rule is `git-push` / `secret-read`, not `analysis-deadline`, and `holdOrRetry` (`.bkit/core/hooks/guardrails-retry.js:97`) lets the retry run while the text after the cut is unread; probe (`h14-deadline-probe.mjs` in the scratchpad, the 512-character lexer cut forced by a CPU clock that jumps after N reads): `git push origin feat; ` + 400 x `true; ` + a force push to `main` gives `refuse-once` / `git-push` for N = 2-4 and `deny` / `force-push` only once the cut falls past the end; the same with a `cat .env; ` prefix gives `secret-read`; with no refused-once prefix the verdict is `analysis-deadline` as intended. Fix: decide a deadline hit (`limitHit === "deadline"`) with the other non-production returns before the refuse-once, consumer refuse-once and secret-read returns (the TASK 36 ordering), and add the chained case to the Claude parity test — Fixable: true
