Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

11 of the plan's 11 groups verified (32 tasks: 1-32; Group 11 holds the takeover TASK 32).

## Integration Gaps

0. The cross-group contracts that attempt 1 traced (retry log path, `bkit.guard.production` shape, `findLocalAsks` into `bkit check`, permission files from the hard rows, the driver splice lists) are unchanged: after `a4135ae1c`, the only non-plan source edits are the fix round's `parseJson` / `readJsonFile` swaps in `install/local-asks.ts` `parseObject`, `checks/after/host-permissions.ts` `parseObject` and `commands/workflow/guard.ts` `readRetries` / `readCursor`, with their `dist/` copies. Each keeps its old result on bad or unreadable input (`null`, skip, `0`), and a JSON `null` value is now skipped explicitly instead of through a caught `TypeError`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 4 doc gaps (1 on TASK 19, 3 on TASK 20), Tasks 19 and 20 left off; the holistic gate then failed on `json-parse-owner` and `vitest-timeout-budget`.
- `build-plan-gaps-remediate-holistic-1-1-log.md` (commit `2d45ef5f3`): fixed both gate failures and the four doc gaps, re-rendered the mirrors, gate exit 0 on its third run.
- `build-plan-verify-11-1.md`: Group 11 (TASK 32, the takeover of the timed-out `git status` test) PASS.
- Per-group history as listed in `build-plan-verify-holistic-1-1.md` § Previously Attempted.

## Notes

- Attempt-1 gaps, each checked in the tree:
  - TASK 19 (stash drop / clear "refused once"): closed. `.bkit/core/.agents/rules.md:105` and `.agents/rules.md:105` now put `git stash drop` and `git stash clear` in the NEVER sentence. `git grep -c "Destructive git:\*\*"` and `git grep -c "or a command losing work. "` (excluding `docs/plans`) list the same files, one hit each, across the 33 prompt sources, every host copy and the six hand-kept `utility-new-release` / `utility-pre-release-check` copies. `.bkit/instructions.md` has 7 vs 5, the 2 extra being the retired old lines.
  - TASK 20 gap 2 (key-content deny only "on Codex and OpenCode"): closed. `providers.md:289` says every host denies it (`privateKeyContentRead`).
  - TASK 20 gap 3 (§ Hooks part table): closed for the table. `:336`, `:338`, `:340`, `:341` and `:342` match the drivers. The bullet at `:355` under the same section is still stale, so it is logged as the one new gap.
  - TASK 20 gap 4 (`prompts.md:450` Guardrails row): closed. Key-content exposure is in the hard tier on every host, an unlisted `curl` / `wget` host is in the refused-once tier, only the shell edit stays advisory (not OpenCode), and `guardrails-tiers.js` (`classifyShell`) is named.
  - Holistic gate failures: closed. `json-parse-owner.test.ts` and `vitest-timeout-budget.test.ts` pass (below).
- Rendered mirrors: `diff` of `.bkit/core/.bkit/providers.md` against `.bkit/providers.md` differs only in the managed marker. `.bkit/core/.bkit/prompts.md` against `.bkit/prompts.md` also differs in line 670 (`Claude pins` / `Claude Code pins`) and five consumer override rows. `git diff --stat 976b8071b..HEAD` shows the same 2-line change on both prompts files, so those differences were there before this build.
- TASK 19 is now satisfied: `instructions.ts` printed nothing (exit 0); `instructions.test.ts` and `instructions-sources.test.ts` pass; `pnpm bkit:text:ceiling check` printed `[bkit:text:ceiling] ok — prompts 79590, workflows 56689`; `scripts/gate/bkit-text-ceiling.json` is unchanged since `c57eabda0` (before this build), so the stale 79598 / 56692 plan figures are read for their intent, as in earlier rounds. A `grep -i "\bask\b"` over the rules source finds only three hits, all about asking a person (`:31`, `:98`, `:134`). § Pushes says only a `main` push asks the owner.
- TASK 20's own DONE WHEN clauses pass: `grep -n -i "ask tier"` over both catalogs found nothing (the same grep found a known `refused-once tier` hit, 3 lines); the three `utility-new-release` copies carry the same production-tier sentence; the ceiling passes. TASK 20 stays off `Tasks:` only for the line-355 gap logged below.
- TASK 32: satisfied. The test-file diff after `2d45ef5f3` changes only the two limits to `localLimit(30_000)` (plus the import and the reformatting). Every expectation is byte-identical, matching `build-plan-verify-11-1.md`.
- Decision records: `build-decision-1-6.md` (owner, 2026-12-04, `assumed: false` on every item) still covers TASK 21 (Q2-Q5) and the TASK 22 fixture clause (Q9); Q6-Q8 became Tasks 29-31. `build-decision-1-1.md` to `1-5.md` hold only `Verify` "Try again" answers. No record covers the new gap.
- Test-first audit: none was supplied for this holistic round, so step 8 had nothing to decide.
- Checks run this attempt (load averages 2.01 1.50 1.62 before the tests):
  - `pnpm -s exec tsx .bkit/core/engine/tools/instructions.ts`: no output.
  - `pnpm bkit:text:ceiling check`: `[bkit:text:ceiling] ok — prompts 79590, workflows 56689`.
  - `pnpm -s bkit:check:dist`: no output, exit 0.
  - `pnpm -s bkit:graph:check`: `[graph] docs/capabilities.md matches a rebuild at 50abe4072.`. `git status --porcelain` afterwards showed only the workflow's plan and `status.jsonl` edits and this report.
  - `vitest run` on `local-asks.test.ts`, `host-permissions.test.ts`, `guard.test.ts`, `guard.integration.test.ts`, `vitest-timeout-budget.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts` and `commands/lib.test.ts`: `Test Files 8 passed (8)`, `Tests 257 passed (257)`.
  - `vitest run` on `json-parse-owner.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 mirror tests) and `gateguard-dogfood.integration.test.ts`: `Test Files 5 passed (5)`, `Tests 302 passed (302)`.
  - Not run: the full suite, any `bkit:gate:*` script, `pnpm build`, `pnpm bkit:slop:delta` and the live host checks (caller's instruction and accepted records).
- Mandatory tasks: every `Derived Test Matrix` row names a task (row 278 names TASK 32). All the tests above pass. The only error-handling change (the `parseJson` swaps) adds no logs-only catch, so `docs/observability.md` is still met. `Documentation Updates` rows are done, except that the `providers.md` § Hooks content has the line-355 gap.
- Observations, not logged as gaps:
  - `providers.md:363` still says OpenCode holds once "on refuse-once and `secret` commands". No `secret` verdict tier exists any more (`guardrails-tiers.js` uses `deny`, `refuse-once`, `ask`, `edit`, `lost-work`, `production` and `allow`). It reads as the parity test's `secret` command table named on `:361`, so it is wording, not a contradiction.
  - Carried over from attempt 1, still open: `docs/data-schema.md:64` omits the retry line's `hold` field.
  - Flaky test, not in `docs/failures.jsonl` (`grep -c -E "ENOBUFS|OpenCode.*shadow|main-checkout plugin"` returned 0; the same file has 315 `key` hits). The fix round's gate run 2 failed `commands/lib.test.ts` "runTool reports ENOBUFS" with a `git hash-object` ETIMEDOUT, and the test passed alone (it passed again here). The OpenCode main-checkout plugin shadowing from attempt 1 also still has no row. The caller's brief forbids doc edits, so I did not run `bkit ledgers append`. The caller should decide whether to record both.
  - The process asks for gap lines appended with `echo >>`. The caller's command rules forbid shell-append edits, so I wrote the gap line with the Edit tool.
  - No host refused any call this run.

## Identified Gaps Log

Gap count: 1 (on TASK 20; doc wording that contradicts the code; no integration gap).
TASK 20: `.bkit/core/.bkit/providers.md:355` (§ Hooks, "Per host, outside the parts", the `OpenCode guardrails` bullet, rewritten by TASK 20 at `b9ebc01dd`; rendered the same into `.bkit/providers.md:355`) still says the OpenCode plugin "splices `guardrails-advice.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-deny.js` and `guardrails-tiers.js`" and "evaluates `classifyShell` on the `shell` / `bash` tool". That is the base splice list (`git grep BKIT_PART 976b8071b -- .bkit/core/.opencode/plugin/bkit-guardrails.js` lists exactly those five). This build added `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js` (`.bkit/core/.opencode/plugin/bkit-guardrails.js:46-52`) and the `read` and `webfetch` checks (`guardRead` / `guardFetch`, `:59-103`, routed at `:113-114`), and the part table rows `:336`, `:341`, `:342` and `:343` of the same file already list OpenCode as a user of those four parts, so the file contradicts itself. Add the four parts to the splice list and name the `read` (private-key file denied every call, `.env` refused once) and `webfetch` (off-allowlist host refused once) checks, then re-render `.bkit/providers.md` and keep `pnpm bkit:text:ceiling check` passing — Fixable: true
