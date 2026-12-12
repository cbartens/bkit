Verdict: FAIL
Failures: 3
Fixable: true
Tasks: none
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

- Mode `Group`, judged against `build-diff-3-1.md` (25 files: three prompt sources, their claude/cursor/opencode/codex/plugin mirrors, `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md`, `.bkit/instructions.md`, `.bkit/version`, two test files, `docs/testing.md`). No brief `Deviations` section.
- Checks run: `.bkit/core/engine/audits/repo/agent-wording.test.ts` 14/14 pass; `ship-verdict.integration.test.ts` -t "agent decision row is attributed" 1 pass (uses `dist/cli.js`); `pnpm bkit:text:ceiling check` ok (prompts 83455, workflows 56688); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` prints nothing, exit 0; `pnpm tsx .bkit/core/engine/cli.ts check` 0 writes; scratch consumer from `node dist/cli.js install --claude` carries `Decision order` in 40 agents, `Decide or ask` only as the reference inside `Recommend, do not decide`, the new diagnose and corrector lines; `upgrade` kept added bytes below the last `<!-- bkit:end -->` in `.agents/rules.md` unchanged (sha match, twice). The full static/unit/integration gate was not run here (rules: affected files only); `build-tests-green-3-1.md` reports both planned tests red then green.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no Taken over, Updated tests or Already landed sections.
- TASK 11: the corrector owner-row bullet, remediate `--step`/`--goal` + owner-departure line, index rows and instruction entries meet the task. It is held back by the unrelated-wording cuts (Fixable: false, owner decides on the prompts ceiling) and the unfiltered decisions read. Decision records `build-decision-1-1.md` (group 1 ceiling, owner chose B and a ceiling raise) and `build-decision-1-2.md` / `-1-3.md` (group 2 routes) do not cover group 3's budget.
- TASK 12: build, upgrade, sync report, drift check, ceiling and scratch-consumer footprint all hold; held back only by the built-CLI `query` half of its Derived Test Matrix row. `dist/` shows no change against HEAD, which fits a group with no engine source edits.
- Documentation Updates rows for Tasks 11-12 (`.bkit/instructions.md`, `.bkit/core/.bkit/prompts.md`, `docs/testing.md`) are done.

## Identified Gaps Log

Gap count: 3
TASK 11: word budget recovered by cutting unrelated wording, which the runbook § Instruction meter and decision row `1180-word-neutral-instruction-budget` forbid ("recover words only in the already approved touched passages ... Do not ... cut unrelated wording"; faithful overrun → stop and give the owner the measured delta and diff). The three prompts gained ~52 words (diagnose decisions read +15, remediate `--step`/`--goal` +9, corrector owner-row bullet +27) and the prompts folder stays at 83455 only because ~50 words were trimmed from passages Task 11 does not touch: `.bkit/core/prompts/bkit-debug-failure-diagnose.md` steps 5 (PIVOT), 7, 8, 9, 12, 14, 15, 16, 17 (3035 → 3025 words) and `.bkit/core/prompts/bkit-debug-failure-remediate.md` steps 6, 7 (merge-conflict lockfile/build-config/migration lines), 8, 9, 13 (2543 → 2526 words). Some trims loosen requirements, against "preserving every requirement": step 14 "justify the retry ... with new evidence" → "with evidence"; PIVOT "do not repeat an earlier attempt word for word" → "never repeat an earlier attempt" (changes the rule); lockfile "regenerate it from the manifest with the repo's package manager" → "then regenerate it". Restoring them needs ~50 words the touched passages cannot give, so the plan routes this to the owner (raise the prompts ceiling, or accept the cuts) — Fixable: false
TASK 11: the debug decisions read is unfiltered and unpaged, so it does not "query matching decisions". `.bkit/core/prompts/bkit-debug-failure-diagnose.md:85` says only "Also run `bkit ledgers query --ledger=decisions`" — no `--status=ACTIVE --brief`, no `nextCursor` paging, no match-by-summary and `--key` open, and no place to record a match (`Prior Knowledge`). Without `--brief` the command returns one page (default 200, `QUERY_PAGE` in `.bkit/core/engine/commands/workflow/ledgers.ts:113`) of full fold winners of every status (SUPERSEDED included; this repo holds 893 active decisions), so the agent reads a partial, token-heavy, partly stale set as pointers. Fix word-neutrally, e.g. run the step-6 knowledge query and match with `--ledger=decisions` and cite matches in `Prior Knowledge` — Fixable: true
TASK 12: Derived Test Matrix row "Built CLI append and query preserve engine attribution, step and goal on disk, and the workflow summary lists agent ledger rows" is only partly covered: the new `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` test "an agent decision row is attributed by the built CLI and listed in its own run summary" appends through the built CLI and reads `docs/decisions.jsonl` directly, but never runs `bkit ledgers query` through the built CLI. Add a built-CLI `ledgers query --ledger=decisions --key=csv-over-json` call asserting `decided` {by: agent, step: 6, goal: "Fewer tokens"} — Fixable: true
