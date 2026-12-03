Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 20, 21, 22
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None. `build-plan-verify-6-1.md` held only a PENDING stub from an earlier worker that ran out of quota; this report replaces it.

## Notes

- Judged against `build-diff-6-1.md` (base 2b158da1b). The diff covers `.bkit/core/hooks/guardrails-cmd.js`, `guardrails-tiers.js`, `shell-lex.js`, the parity test, `.bkit/version`, and all five rendered `bkit-guardrails` and four `bkit-readguard` mirrors.
- The test-first audit (`build-tests-green-6-1.md`) reports `Enforced: true`, 0 gaps and 0 unproven tests. All five planned tests went red and then passed. It has no `Taken over`, `Updated tests` or `Already landed` section. No decision records and no remediation logs were supplied.
- Test run: `pnpm exec vitest run` on `guardrails-parity.integration.test.ts`, `readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts` and `dogfood-templates.test.ts` gave 4 files and 450 tests passed.
- TASK 20: satisfied. `scanParamExpansion` tracks braces, quotes and escapes, and calls `subshell` (which applies the `maxDepth` limit) for nested `$(...)` and backticks. All five DONE WHEN commands are in the parity table.
- TASK 21: satisfied. `globClassSource` cleans up `[...]` class contents, and `mayNameKeyFile` catches a `new RegExp` error and returns `false`. All three commands are in the table.
- TASK 22: satisfied. `decodeAnsiCQuote` and `decodeAnsiCEscape` handle `$'...'`: they drop the leading `$`, decode the escapes and mark an unclosed quote as unterminated. `readDoubleQuote` handles `$"..."`, and `matchParen` tracks both forms. All seven DONE WHEN commands are in the table.
- TASK 19 and TASK 23: the DONE WHEN text is met as written, and every listed command gets the expected verdict. The change also opens a new bypass. TASK 19 told the code to list xargs `--replace`/`--eof`/`--max-lines`, and TASK 23 told it to list env `--block-signal`/`--default-signal`/`--ignore-signal`, as options whose value is the next word. In GNU tools those options take a value only when it is attached with `=`. The hook now skips the real command word as if it were the option's value, so `env --block-signal git push --force origin main` and the matching xargs forms are allowed where the hook before this group denied them. I checked this on the installed `.codex/hooks/bkit-guardrails.cjs` against the 2b158da1b copy. GNU env behaviour was confirmed live with `genv`. The xargs behaviour comes from GNU findutils' documented `--replace[=R]`/`--eof[=E]`/`--max-lines[=N]` forms and was not run live, because GNU xargs is not installed here. Both gaps are `Fixable: true`: the correct behaviour follows from the tools' own option rules, so the fix needs no owner choice. Both tasks stay off the `Tasks` line.
- Out of scope, existed before this group: `VALUE_OPTIONS.env` short letters lack `a` (`-a, --argv0`), so `env -a foo git push --force origin main` is allowed. Logged in `docs/failures.jsonl` as key `guardrails-env-short-argv0-option-not-value-taking`.
- `bkit check` reported no hook mirror drift.

## Identified Gaps Log
Gaps: 2
TASK 19: `.bkit/core/hooks/guardrails-cmd.js` `VALUE_OPTIONS.xargs` lists `--replace`, `--eof` and `--max-lines`, whose GNU xargs argument is optional (`--replace[=R]`, `--eof[=E]`, `--max-lines[=N]`, value only with `=`), so `stripCommandPrefix` takes the next word as their value: `xargs --replace git push --force origin main`, `xargs --eof git push --force origin main` and `xargs --max-lines git push --force origin main` now return allow from the installed `.codex/hooks/bkit-guardrails.cjs`, where the pre-group hook (2b158da1b) returned deny; keep only required-argument long options as next-word values and add these commands to the five-host parity table — Fixable: true
TASK 23: `.bkit/core/hooks/guardrails-cmd.js` `VALUE_OPTIONS.env` lists `--block-signal`, `--default-signal` and `--ignore-signal`, whose GNU env argument is optional (`--block-signal[=SIG]`; `genv --block-signal echo ran-echo` runs `echo`), so `stripCommandPrefix` and `envSplitScript` take the next word as their value: `env --block-signal git push --force origin main`, `env --default-signal git push --force origin main` and `env --ignore-signal git push --force origin main` now return allow from the installed `.codex/hooks/bkit-guardrails.cjs`, where the pre-group hook (2b158da1b) returned deny; keep only required-argument long options (`--unset`, `--chdir`, `--split-string`, `--argv0`) as next-word values and add these commands to the five-host parity table — Fixable: true
