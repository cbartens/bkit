Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

15 of the plan's 15 groups (49 tasks, numbered 1-49; every task block is ticked `[x]`).

Tasks per group: group 1: 1, 2, 3 · group 2: 4, 5, 6 · group 3: 7, 8, 9, 10 · group 4: 11, 12, 13 · group 5: 14, 15, 16, 17 · group 6: 18, 19, 20, 21, 22 · group 7: 29, 30, 31 · group 8: 23, 24, 25 · group 9: 26, 27 · group 10: 28 · group 11: 32 · group 12: 33, 34, 35, 36, 37 · group 13: 38, 39, 40, 41, 42 · group 14: 43, 44, 45, 46, 47 · group 15: 48, 49.

## Integration Gaps

0 integration gaps. The three gaps of `build-plan-verify-holistic-1-4.md` are closed:

1. **TASK 35 broke TASK 14 (shell-permissions parity): closed.** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts:480` now passes `namesTracked: () => false`, the parameter the hook reads at `.bkit/core/hooks/guardrails-tiers.js:450` and that `withGuardContext` supplies on real hosts (`.bkit/core/hooks/guardrails-context.js:290`). `git checkout feature-branch` reads allow again. `shell-permissions.test.ts` passes 8/8 with its assertions unchanged, the TASK 14 DONE WHEN test included. `verifyShellPermissionParity` has no runtime caller (only the test file), so shipped permission files are unaffected. `dist/install/shell-permissions.js` carries the same line.
2. **Stale Codex `codex-setup` advisory: closed.** `.bkit/core/engine/install/modules/codex.ts:244` and `dist/install/modules/codex.js` now say a `.env` shell read is refused once and the identical retry runs and is logged. `node dist/cli.js check` prints the new sentence in item 5/15 (`codex-setup`). `install.integration.test.ts` (the only test quoting this advisory) matches "refused once" and passes 72/72. A text search for the old "stay advisory" / "advisory only" `.env` wording outside `docs/plans` and `tmp` finds nothing.
3. **TASK 43 deadline verdict ordered after refuse-once / secret-read: closed.** `classifyShell` returns `analysis-deadline` at `.bkit/core/hooks/guardrails-tiers.js:1632-1638`, after the hard, control-file, ledger, live-file and production returns and before the refuse-once, consumer refuse-once and secret-read returns. `holdOrRetry` (`.bkit/core/hooks/guardrails-retry.js:97`) refuses that rule on every call. All five host mirrors carry the change (the Cursor T6 mirror tests pass).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 4 doc gaps; fixed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: CONCERNS, 1 gap; fixed by `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: PASS for tasks 1-32 (11 groups); groups 12-15 came later.
- `build-plan-verify-holistic-1-4.md`: CONCERNS, 3 gaps (shell-permissions parity after TASK 35, the Codex advisory sentence, TASK 43 ordering). Decision `build-decision-1-10.md` was settled headless (Q1 Try again). `build-plan-gaps-remediate-holistic-1-4-log.md` (commit `fea5028a6`) fixed all three; this report confirms each one.

## Notes

- **Mode Holistic.** I judged tasks 1-49 against the working tree at `fea5028a6`. The diff artifact `tmp/bkit-diff-1143-guard-refuse-instead.md` has partial diff coverage (42630 diff lines across 340 files, top 20 files shown), so I read the remediation commit (`git show fea5028a6`) and the changed files directly.
- **Tests I ran, one file at a time by name** (load average about 1.5-2.9):
  - `.bkit/core/engine/install/shell-permissions.test.ts` 8/8.
  - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` 41/41.
  - `.bkit/core/engine/commands/install/install.integration.test.ts` 72/72.
  - The five host parity and mirror files: `guardrails-parity.integration.test.ts` 104/104, `gateguard-parity.integration.test.ts` 377/377, `guardrails-cursor.integration.test.ts` 128/128 (T6 mirror tests included), `gateguard-dogfood.integration.test.ts` 39/39, `guardrails-antigravity.integration.test.ts` 28/28.
  - Other files that read `classifyShell` verdicts or the changed modules: `guardrails-tiers.integration.test.ts` 49/49, `install/modules/index.integration.test.ts` 238/238, `upgrade.integration.test.ts` 96/96, `local-asks.test.ts` 9/9, `write.test.ts` 131/131, `opencode.integration.test.ts` 45/45, `settings-ask-rules.test.ts` 2/2, `guard.integration.test.ts` 7/7, `instructions-sources.test.ts` 23/23, `instructions.test.ts` 131/131.
- **Static checks:**
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur", 0 blockers, 15 advisories.
  - `node scripts/gate/bkit-check-dist.mjs`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79615, workflows 56709", exit 0.
- **TASK 43 through the rendered Claude hook.** I ran a scratch probe through the installed `.claude/hooks/bkit-guardrails.cjs` with a CPU-clock preload that jumps after N reads: `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/6ee6e02c-45e4-467f-800a-583f8d5a30a3/scratchpad/h15-chained-deadline-probe.mjs`. It used the prefixes `git push origin feat; ` and `cat .env; `, then 400 x `true; `, then a force push to `main`, with N = 2-6 and three identical calls each.
  - For N = 2-5, every call was denied with the `analysis-deadline` reason, so no retry runs.
  - For N = 6, the cut falls past the end and every call is the `force-push` hard deny.
- **Deviation from decision 1-10 Q4.** The chosen option B said the chained case is added to "the Claude parity test". The remediation added it as `a deadline cut after a refused-once part %j stays an analysis-deadline verdict` in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` instead. That file runs the same spliced hook parts in-process, and the mirror T6 tests pin the rendered hooks to them. TASK 43's DONE WHEN holds, and the probe above confirms it through the rendered Claude hook, so I do not log a gap. The owner may still want the chained case in `guardrails-parity.integration.test.ts`, whose `claudeDecisionWithJumpingClock` helper already exists.
- **Cross-group re-check (same class: a rule in one group changing a verdict that another group's table or test reads).**
  - `CANONICAL_REPRESENTATIVES` and `verifyShellPermissionParity` (TASK 3/4/14): green.
  - The `SHELL_GATES` rows in `index.integration.test.ts`: green.
  - The tier-matrix fixtures (TASK 17): green.
  - The `local-asks.ts` `covered()` table (TASK 16/48): it uses its own prefix rules, not `classifyShell`, so the group 12-15 verdict changes do not reach it. It still reads a forced branch delete only as short `-D`, so `Bash(git branch -d -f …)` asks move to `bkit.guard.production` rather than being dropped. That is stricter, not looser.
  - The remaining `analysis-limit-once` branch is reached only by the lexer's `arith-heredoc` limit, which does not halt the analysis (`.bkit/core/hooks/shell-lex.js:487`, `halt` false), so no unread tail can ride on its retry.
  - None of these is a gap.
- **Decision records.** `bkit decisions answers` on `build-decision-1-10.md`: DECIDED; Q1 (Holistic verify) is Try again, applied headless, `assumed: false`. Q2-Q4 carry no answer, and their fixes landed through that fix round. Pauses 1-8, 1-9 and 1-10 were settled headless, as the brief states.
- **Known and accepted, not gaps:**
  - The Codex, Cursor, Antigravity and desktop-Claude `auto` live checks are unproven.
  - The TASK 49 untick was an owner exception.
  - Common-dir spellings that need `eval`, `read`, the environment or a relative `..` stay open.
- **Earlier observations, unchanged.**
  - `docs/data-schema.md:64` lists the retry line's fields without `hold`, which `holdOrRetry` writes (`.bkit/core/hooks/guardrails-retry.js:100-101`).
  - The shell-edit analysis (`guardrails-shell.js`) can still hit the deadline after `limitHit` is captured, and then fails open. `docs/security.md:274` documents that as "Advisory, fail-open", and deferral `967-review-deny-parse-cut-fails-open` holds it.
- **Test-first audit.** None was supplied for this holistic pass, so there were no audit gaps to decide.
- **Discovered bugs.** None found, and no flaky test: every file passed on its first run, so I added no `docs/failures.jsonl` row.

## Identified Gaps Log

None
