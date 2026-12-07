Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 12 satisfied: `roundTrend` (`.bkit/core/engine/commands/workflow/challenge.ts:516-559`) takes the merge's `--report` paths, compares their sorted basenames with the first round's `step-done` `artifacts`, and returns `unknown` with the log line "challenge trend unknown: the first round ran a different reviewer set". The real `build-challenge` row in `status.jsonl` (line 254) records exactly the report paths `steps finish` gets, and Step 11 drops the challenge-1 `--artifact` and `--report` together on a small round, so equal reviewer sets compare equal. `dist/commands/workflow/challenge.js` is rebuilt. `challenge.test.ts` `round 2 with a reviewer round 1 did not run reads trend unknown` red, then passed (69/69, test-first audit).
- TASK 13 satisfied: the trend-pause item in `.bkit/core/workflows/bkit-build.md:218` writes `Recommended: B) Fix now` for each `CRITICAL` or `HIGH` task item; `.bkit/instructions.md:10592`, the render snapshot and all host mirrors match. The words were paid in the same file; the dropped "and read the round limit" is still covered by sub-step 1's "Read the round limit on every path". `workflow-shape.test.ts` `a challenge trend pause recommends Fix now for every CRITICAL or HIGH task` red, then passed.
- TASK 14 satisfied: already `[x]`; decision record `build-decision-1-2.md` Q1 = Accept, by owner, `assumed: false` (per `bkit decisions answers`), and `docs/decisions.jsonl` row `1177-challenge-unnamed-attacker-medium-deferral-details-accepted` meets its DONE WHEN. The test-first audit's `not-green` gap for its TEST FIRST (`challenge.test.ts` `a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision`) is accepted by that record, so it is no gap.
- Unproven (test-first audit): TASK 14 `.bkit/core/engine/commands/workflow/challenge.test.ts` `a MEDIUM unnamed-attacker finding never merges deferred with route none and no owner decision` — no red recorded; the owner answers it at the end of the build.
- TASK 15 partly done: "missing schema validation" is back in step 6 (prompt :71, `.bkit/instructions.md:11512`, all mirrors), and (a) is back as "append with Bash heredoc `>>`". (b) "to move into an env var" is not back, and the fix log gives no "unchanged in meaning" judgement (see the gap log). Its TEST FIRST red, then passed.
- Checks run in this verify: `pnpm bkit:text:ceiling check` ok (prompts 79615, workflows 56709); `scripts/gate/bkit-text-ceiling.json` is untouched by both group 4 commits (`401d2fd5f`, `b7a95bc26`) and is absent from the group diff; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0; `node dist/cli.js check` "0 write(s) would occur" (no mirror drift); `.bkit/core/engine/tools/instructions-coverage.test.ts` 29/29 passed (run 10:40:58-10:41:02, exit 0, under load average 16.7).
- No `Updated tests`, `Taken over` or `Already landed` sections in the test-first audit; `Enforced: true`. No `Deviations` section in the brief. No earlier group 4 verify or remediation logs. `build-plan-current.md` is absent.

## Identified Gaps Log

TASK 15: `.bkit/core/prompts/bkit-build-challenge-2.md:93` — DONE WHEN (b) not met: the `class: mechanical` example reads "input validator or redaction, or a hardcoded secret" with no "to move into an env var" (cut in 0e03d2593, group 3), and `.bkit/core/.bkit/authoring.md:149` and `.bkit/instructions.md:11523` match the cut wording; the fix log (build-plan-tasks-4-log.md) keeps it for the word budget and on "option A per manager" but never judges it unchanged in meaning, which is the only exception the DONE WHEN allows — restore "to move into an env var" in all three with words cut from the same file (prompts ceiling 79615 unchanged), or record that meaning judgement in the fix log — Fixable: true
