Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (the plan has 6 groups).

## Integration Gaps

0. Groups 4 to 6 (Tasks 12 to 20) were checked against groups 1 to 3, and the contracts between them hold:
- `SKILL_GROUP_LINE` (TASK 14) is exported from `context.ts` and imported by `summary.ts`, so the brief (TASK 1, TASK 6) and the build summary read the same `## Skills by Group` lines, titled lines included.
- The pinned install bullet that the installer prompt writes (TASK 3, TASK 11, TASK 17) is the only shape `priorBuildInstalls` reads (TASK 7). TASK 12 widened only the `{owner/repo}@{skill}` span.
- The rows that prune writes (TASK 15 `not evaluated`), with the `<!-- prettier-ignore -->` line above the table (TASK 16), are read back by `reportRows` on resume. `writeReport` starts the report with `## Pruned Skills`, so `buildSummary` adds no second heading (holistic attempt 2 fix). A headingless `Skipped:` report still gets the heading.
- Holistic remediation now gets its skills from the group briefs. The prompt line (TASK 18) and the Step 10 sub-step 9 `Read:` glob `build-brief-*.md` (TASK 20) agree. The briefs carry `### Skills to read` only after `parseGroupSkills` has checked the paths (TASK 1, TASK 6). Gate 6 still checks the group mapping (TASK 11). The `.bkit/core/.bkit/workflows.md` Step 10 note says the same.
- The writer prompts' column-0 ``SKILL — read:`` line, logged once per path in each invocation (TASK 13, TASK 19), is read by `readSkillsInBuild` (ship, any `build-plan-*-log.md`) and by `buildSummary` (build). The summary dedupes reads per group with a `Set`, and holistic reads go under a `Holistic` row.
- Ship Step 7 runs `skills recommend`, then `skills prune --artifact`, then the guarded `steps finish`, then the summary refresh. Its Route reports results only on exit 0 with `skipped` null (TASK 10).
- `dist/commands/workflow/{context,skills,summary}.js` were last changed in the same commit as their sources (`29dfbb3ba`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: holistic attempt 1, CONCERNS, 1 integration gap (a skipped-prune report had no heading). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it.
- `build-plan-verify-holistic-1-2.md`: holistic attempt 2, PASS, covering groups 1-3 only. The challenge round then added groups 4-6.
- Group reports for groups 4-6: `build-plan-verify-4-1.md` (CONCERNS, TASK 13), then `build-plan-verify-4-2.md` (PASS); `build-plan-verify-5-1.md` (FAIL, 4 gaps), then `build-plan-verify-5-2.md` (PASS); `build-plan-verify-6-1.md` (PASS).

## Notes

- Checks run in the worktree for this attempt:
  - All 11 `DONE WHEN` test files ran once through `pnpm bkit:test:file`: `context.test.ts`, `summary.test.ts`, `skills.test.ts`, `cli-doc.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, `ship-invariants.test.ts` and `local-gate-audit.test.ts`. Result: `Test Files  11 passed (11)`, `Tests  1255 passed | 3 skipped (1258)`, exit 0 (`tmp/1127-holistic-verify-3-tests.log`). The 3 skipped tests are in `local-gate-audit.test.ts`, as in attempts 1 and 2. None of them is a planned test, and no planned test file has a `.skip` / `.todo` marker.
  - Each of the 29 distinct `TEST FIRST` test names in the plan exists in its named file.
  - `pnpm bkit:text:ceiling check` printed `ok — rules 5844, prompts 86716, workflows 58578` and exited 0.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0.
  - `node dist/cli.js check` exited 0.
  - `ledgers query` reports `build-installs-skills-that-no-code-writing-agent-is-told-to-open` as `status: CLOSED`.
  - This verifier does not build, so `pnpm bkit:generate` and `bkit:check:dist` were not run.
- `scripts/gate/bkit-text-ceiling.json` (whole file shown in the run diff): prompts went 86558 → 86716 and workflows 58512 → 58578, and both `reason` values changed (Q146 B, Q148 B). Those are the owner's raises, so they are no gap. TASK 10's "workflows at 58,564" and TASK 11's and TASK 17's ceiling clauses are met under those later raises.
- Later owner decisions change some earlier `DONE WHEN` text. Each such clause is judged under the decision that changed it:
  - TASK 11 says Holistic remediation "skips paths logged in this or earlier remediation rounds". `build-decision-1-4.md` Q140 B (owner) and TASK 13 replaced that with a re-read on each invocation.
  - TASK 4 says the Step 10 Holistic `Read:` line carries `build-install-skills.md`. `build-decision-1-5.md` Q148 B (owner) and TASK 20 replaced that with the group briefs and took over TASK 4's test.
  - TASK 2 says "real `## Newly Installed` shapes". `build-decision-1-2.md` (worker, not assumed) and TASK 7 narrowed this to the pinned bullet.
- Decision records were checked with `bkit decisions answers`. `build-decision-1-5.md` Q4 accepts TASK 18's stale decision row (`by: headless`, `assumed: true`): assumed, not the owner's acceptance. `ledgers query` shows that `1127-build-skills-read-by-path-via-brief` still says Holistic mode reads `build-install-skills.md` and that Step 10 gives it to remediation. The decisions updater still needs to append a corrected row.
- No test-first audit report was supplied, so step 8 did not apply. No test is logged `test-loosened`.
- Every `Documentation Updates` row is done: `cli.md`, `prompts.md`, `workflows.md`, `.bkit/instructions.md`, `docs/testing.md`, the 2 plan-time decision rows, the 5 plan-time deferral rows, and the CLOSED failure row. Warnings go through `ctx.log` with the `[bkit-skills]` / `[bkit-context]` prefixes, as `docs/observability.md` requires.
- These are outside the plan's tasks and are not gaps. They are for the manager:
  - Three failure rows that this build's Group 1 verify logged are still `OPEN`, although Tasks 6-9 fixed them: `skills-recommend-missing-optional-report-and-evidence`, `skills-recommend-misses-historical-path-and-linked-reads` and `group-skill-mapping-drops-bare-and-dotted-paths`. No `DONE WHEN` asks for them to be closed.
  - Against `origin/dev`, the branch adds older `updates: 1` copies of deferral rows that dev holds only as later fold winners (for example ts `1798117521500` and `1798120965489`), plus older friction rows. The ledger fold keeps the later rows, so the copies change no winner.
  - This run's own `build-install-skills.md` was written before the new prompt and has no `## Skills by Group` section. So every brief says `None.` under `### Skills to read`, and this run produced no real given-vs-read data.

## Identified Gaps Log

None
