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

- `build-plan-verify-6-1.md`: CONCERNS, 2 gaps (TASK 19 xargs `--replace`/`--eof`/`--max-lines` and TASK 23 env `--block-signal`/`--default-signal`/`--ignore-signal` listed as next-word value options, which let the next word hide the real command).
- `build-plan-gaps-remediate-6-1-log.md`: removed those six options from `VALUE_OPTIONS` in `.bkit/core/hooks/guardrails-cmd.js`, regenerated the mirrors, and handed the six new parity-table rows to takeover TASK 25 (group 8).

## Notes

- Judged against `build-diff-6-2.md` (changes since group 6 started at 2b158da1b, through HEAD a34a3e2ed). No `build-plan-current.md` and no `build-decision-*.md` records exist.
- Test-first audit `build-tests-green-6-2.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps, 0 unproven. All five planned tests went red, then passed. It has no `Taken over`, `Updated tests`, `Unproven` or `Already landed` section, so no audit gap needs a decision.
- Test run: `pnpm exec vitest run` on `guardrails-parity.integration.test.ts`, `readguard-parity.integration.test.ts` and `guardrails-cursor.integration.test.ts` gave 362 passed and 4 failed. The 4 failures are the T6 mirror-drift tests (`cursor`, `claude`, `codex`, `agents: mirror matches its template`) in `guardrails-cursor.integration.test.ts`. That integration file is outside the group gate (`test:coverage:unit` excludes `**/*.integration.test.ts`), so the failures are recorded as gaps. The five group 6 round-2 parity tests all pass (`-t 'round-2'`: 5 passed), including the six optional-argument rows that the group 8 tests step added for TASK 25.
- Fix round result: the source `VALUE_OPTIONS` no longer lists `--replace`, `--eof` or `--max-lines` for xargs, or `--block-signal`, `--default-signal` or `--ignore-signal` for env. All five mirrors carry the same option set, and `env --block-signal git push --force origin main`-style commands are denied again on all five hosts. The TASK 19 and TASK 23 DONE WHEN text still names those six options. I treated their omission as correct, because listing them reopens the bypass that the attempt 1 gap describes. No decision record covers this.
- Remaining gap: the remediation commit 647874190 regenerated the mirrors from the multi-line `xargs` and `env` rows, and the formatter then put both rows on one line in the source. As a result `pnpm bkit check` reports `6 write(s) would occur — DRIFT DETECTED` (the five `bkit-guardrails` mirrors plus `.bkit/version`). Hook behaviour is the same, and only the line wrapping differs (checked by diffing a fresh render of `.bkit/core/.codex/hooks/bkit-guardrails.cjs` against `.codex/hooks/bkit-guardrails.cjs`). TASK 19 and TASK 23 stay off the `Tasks` line until the mirrors are regenerated.
- TASK 20, 21, 22: still satisfied, as in attempt 1. Their code is in every mirror unchanged, the drift sits only in the TASK 19 and TASK 23 `VALUE_OPTIONS` rows, and the `bkit-readguard` mirrors show no drift.
- TASK 25 (group 8) owns the six added parity rows, so I did not judge it here.
- Out of scope, already in `docs/failures.jsonl`: `guardrails-env-short-argv0-option-not-value-taking` (`env -a` short option). `docs/observability.md` sets no logging rule for the guardrails hooks.

## Identified Gaps Log

Gaps: 2
TASK 19: the five installed guardrails mirrors (`.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) are not their rendered template: commit 647874190 regenerated them from the multi-line `VALUE_OPTIONS.xargs` row, and the formatter then collapsed that row to one line in `.bkit/core/hooks/guardrails-cmd.js`, so `pnpm bkit check` reports `6 write(s) would occur — DRIFT DETECTED` (the five mirrors plus `.bkit/version`) and `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` fails `cursor/claude/codex/agents: mirror matches its template`; verdicts are unchanged, but DONE WHEN "all five rendered bkit-guardrails hook mirrors are refreshed" is not met — rerun `pnpm bkit:generate` (or `pnpm bkit upgrade`) on the committed source and commit the mirrors with `.bkit/version` — Fixable: true
TASK 23: same root cause as TASK 19 for the `VALUE_OPTIONS.env` row: the installed guardrails mirrors keep the pre-formatter multi-line `env: ["uCS", [...]]` while the source has it on one line, so DONE WHEN "all rendered guardrails mirrors are refreshed" is not met (`pnpm bkit check` drift on all five `bkit-guardrails` mirrors; four T6 tests in `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` fail); the one regeneration fixes both tasks — Fixable: true
