Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 28: match guard files once when an answer is recorded — the ten tests pass; decisions.ts 3312 to 3355 lines and summary.ts 1499 to 1495 (together +39); guard match old vs new has no lost match: git ls-files (15652 paths) 0 lost and 5 gained (preflight-rules.sh, preflight-tracker.sh, readguard-engine.js, readguard-payload.js, session-rules-advisory.js in .bkit/core/hooks/, the same 5 with backslashes), bare names of guard files 0 lost and 11 gained (those 5, plus antigravity-hook-commands, claude-hook-commands, codex-hook-commands, preflight-sh, readguard-parity and session-rules-advisory integration tests), words of 413 past decision files 0 lost and 3 gained (.bkit/core/hooks/session-rules-advisory.js:79-89, readguard-parity.integration.test.ts, codex-hook-commands.integration.test.ts); no file in the two folders has a common name such as index.* or package.json (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 28: note on reach — the folder names exist only where the two folders do, so in a consumer repo a bare helper name such as guardrails-shell.js no longer matches; the installed hooks listed in this checkout are bkit-* files, and full paths in host hook folders still match. The three expected failures in summary.test.ts, left unedited for the takeover task: `a manager-approved guard fix that changed a must-block case gives FAIL`, `a guard fix that names only a case file or the hook folder gives FAIL when a case went`, `an earlier manager answer whose reason alone names a guard file does not fail the next summary` (.bkit/core/engine/commands/workflow/summary.test.ts)
DONE — TASK 31: send .agents/context.md to the owner — the five tests pass; over git ls-files no old owner-only match is lost and the newly matched files are .agents/context.md and .bkit/core/.agents/context.md; words of past decision files 0 lost, 0 gained; .bkit/allowlist.json and the allowed-domains pattern stay (.bkit/core/engine/commands/workflow/open-decision.ts)
DONE — TASK 31: checks — decisions, summary and open-decision tests 669 pass and the 3 named fail; 30 other test files that name a changed doc: 2716 pass, 3 skipped; 4 render test files: 327 pass; pnpm typecheck, pnpm build, oxlint and prettier on the changed source files pass; prose lint 0 errors, 3 warnings; upgrade run, then node dist/cli.js check 0 writes; text ceiling rules 6095, prompts 89731, workflows 59146. Not run: pnpm bkit:generate, because it runs a test folder that the run order forbids (instructions and cli-doc dry runs changed nothing, and the render tests were run by name); bkit tests changed, refused earlier by the permission check (dist/)

## Planned tests of earlier tasks: input changes

File `.bkit/core/engine/commands/workflow/summary.test.ts`; every assertion is unchanged, and the file passes in full (172 tests), with prettier and file lint clean.

- `a manager-approved guard fix that changed a must-block case gives FAIL`: `managerRow(guard)` is now `managerRow(guard, { guardFiles: [guard] })`.
- `a guard fix that names only a case file or the hook folder gives FAIL when a case went`: `managerRow(target)` is now `managerRow(target, { guardFiles: [target] })`.
- `an earlier manager answer whose reason alone names a guard file does not fail the next summary`: the hand-written `debug.sensitive-file` row had no `guardFiles`; it now holds `guardFiles: [guard]`, what `decisions record` stores for its reason.
