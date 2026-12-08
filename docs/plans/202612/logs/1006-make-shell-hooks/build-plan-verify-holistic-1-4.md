Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

8 of 8 (plan has 8 groups: Group 1 Tasks 1-3, Group 2 Tasks 4-6, Group 3 Tasks 7-11, Group 4 Tasks 12-15, Group 5 Tasks 16-18, Group 6 Tasks 19-23, Group 7 Tasks 24 and 26, Group 8 Task 25)

## Integration Gaps

0 integration gaps.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (`CONCERNS`, 1 gap): `docs/capabilities.md` / `DETAILS.md` graph drift. Closed by `build-plan-gaps-remediate-holistic-1-1-log.md` (`PASS`, `Fixed: 1`).
- `build-plan-verify-holistic-1-2.md` (`PASS`, Tasks 1-6) and `build-plan-verify-holistic-1-3.md` (`PASS`, Tasks 1-18): earlier holistic rounds, before challenge round 2 added Groups 6-8.
- Group 6: `build-plan-verify-6-1.md` (`CONCERNS`, 2 gaps: optional-argument long options for xargs and env listed as next-word values) and `build-plan-verify-6-2.md` (`CONCERNS`, 2 gaps: mirror line-wrap drift on TASK 19 and TASK 23). `build-plan-gaps-remediate-6-1-log.md` removed the six optional-argument options. `build-decision-1-1.md` routed the mirror drift to TASK 26.
- `build-plan-verify-7-1.md` (`PASS`, Tasks 24, 26) and `build-plan-verify-8-1.md` (`PASS`, Task 25).

## Notes

- Diff source: `tmp/bkit-diff-1006-make-shell-hooks.md` has partial diff coverage (86 files, 24,886 diff lines across `6a667ba92..HEAD`, 20 largest files shown). Changed files outside that view were read directly in the tree at `103cc0fb2`.
- Tasks 19 and 23 (left unticked in group 6) were judged against the current tree:
  - The mirror-refresh part of their `DONE WHEN` is now met. TASK 26 regenerated the five `bkit-guardrails` mirrors and `.bkit/version`. `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` exited 0 with `0 write(s) would occur.`, and the four `mirror matches its template` tests pass.
  - `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js` lists the required-argument long options for env (`--unset`, `--chdir`, `--split-string`, `--argv0`), sudo, timeout, nice, stdbuf and xargs (`--max-args`, `--max-procs`, `--max-chars`, `--delimiter`, `--arg-file`). It handles bare `env -` (line 302), `envSplitScript` (line 324) and `eval --` (line 406).
  - Deliberate deviation from the literal `DONE WHEN`: xargs `--replace`, `--eof` and `--max-lines` (TASK 19) and env `--block-signal`, `--default-signal` and `--ignore-signal` (TASK 23) are not listed. GNU takes their argument only when it is attached with `=`, so listing them made the next word look like an option value and let `env --block-signal git push --force origin main` through (`build-plan-verify-6-1.md`). TASK 25's takeover test expects `ALL("deny")` on all six forms, and that is incompatible with listing them, so leaving them out is what the plan as a whole requires. No owner choice is needed.
  - `build-decision-1-1.md` (`DECIDED`; Q2 and Q3 answered "Fix now", `fixTask` 26, `assumed: false`) made TASK 26 the fix for the drift. It accepted no gap.
- Cross-group integration checked:
  - Group 6 lexer changes (`shell-lex.js` ANSI-C and locale quoting, `scanParamExpansion`; `guardrails-tiers.js` `globClassSource` and the guarded `mayNameKeyFile`) still load in `loadHookRuntime()` in `.bkit/core/engine/install/shell-permissions.ts`. `shell-permissions.test.ts` passes, including the drift guard against `classifyShell`.
  - Group 6 lexer changes also reach ReadGuard. `readguard-parity.integration.test.ts` passes, including TASK 15's rejection cases.
  - Group 7 `VALUE_OPTIONS` rows for pnpm, npm and bun feed `shellAskRule` and are present in all five mirrors (no drift).
  - Generated `.claude/settings.json` and `.opencode/opencode.json`, `.bkit/instructions.md` (`instructions-sources.test.ts`) and `docs/migrations.md` (retired-driver and retired-key rows, parity test in `write.test.ts`) are consistent.
- Holistic checks run at `103cc0fb2`:
  - `BKIT_ENGINE_JOURNAL=off node dist/cli.js check`: exit 0, `0 write(s) would occur.`, 0 blockers, 13 advisories.
  - `pnpm bkit:check:dist`: exit 0.
  - `pnpm bkit:graph:check`: exit 0 (`docs/capabilities.md matches a rebuild at 103cc0fb2.`).
  - `pnpm exec vitest run` on the 11 test files named in the tasks' `DONE WHEN` fields (`readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `parts.test.ts`, `guardrails-parity.integration.test.ts`, `write.test.ts`, `shell-permissions.test.ts`, `index.integration.test.ts`, `opencode.integration.test.ts`, `upgrade.integration.test.ts`, `instructions-sources.test.ts`, `files.integration.test.ts`): 11 files and 915 tests passed.
- Derived Test Matrix: each of the 41 rows names a test that exists in its target file and that belongs to the `TEST FIRST` / `DONE WHEN` of the task the row names (checked by `git grep -F` for each name).
- The plan has no `Documentation Updates` or `Verification Plan` section. No task adds an error-logging path, so `docs/observability.md` sets no requirement here.
- No test-first audit report was supplied for this holistic round. The group audits (`build-tests-green-*`) were judged in the per-group verify reports.
- Out of scope and already recorded: `docs/failures.jsonl` key `guardrails-env-short-argv0-option-not-value-taking` (`env -a` short option not treated as taking a value).

## Identified Gaps Log

None
