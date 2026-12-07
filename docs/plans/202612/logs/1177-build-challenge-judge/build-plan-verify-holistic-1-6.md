Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of the plan's 5 groups (tasks 1-3, 4-6, 7-11, 12-15 and 16-17).

## Integration Gaps

1 integration gap, `Fixable: true`:

1. Task 16 (group 5) reads a finding's fields from the first field-bearing line after a fixed two-line offset (`metaFields`, `.slice(2)`). The Output format that task 7 (group 3) left in both challenge prompts, and both real round-2 reports, put a blank line after the start marker, so the offset lands on the TASK title, not past it. A title that quotes a field token then wins over the real meta line and the merge refuses the report (exit 22). Group 5's tests and the group 5 verify repro wrote no blank line, so they passed.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `CONCERNS`, 2 integration gaps, closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: `CONCERNS`, 1 integration gap (`roundTrend` baseline row), closed by `build-plan-gaps-remediate-holistic-1-2-log.md`.
- `build-plan-verify-holistic-1-3.md`: `PASS`, tasks 1-11, before challenge round 1 added group 4.
- `build-plan-verify-holistic-1-4.md`: `CONCERNS`, 1 integration gap (task 5 / task 12 `trend` description), closed by the owner-directed commit `5e82f1c2c`.
- `build-plan-verify-holistic-1-5.md`: `PASS`, tasks 1-15, before challenge round 2 added group 5.
- Group 5: `build-plan-verify-5-1.md` (`CONCERNS`, task 16 title-line scan), `build-plan-gaps-remediate-5-1-log.md` (1 fixed), `build-plan-verify-5-2.md` (`PASS`, tasks 16, 17).

## Notes

- Judged against `tmp/bkit-diff-1177-build-challenge-judge.md` and the worktree at `111ad1ab7`, plus the uncommitted plan ticks and `status.jsonl`. Since attempt 5 (`5e82f1c2c`), `git diff --stat 5e82f1c2c HEAD` outside `docs/plans` lists only group 5's files: `challenge.ts`, `challenge.test.ts`, `ledgers.ts`, `ledgers.test.ts`, their `dist/` builds, and one new `LOW` row in `docs/deferrals.jsonl`. I read every one of these hunks.
- Task 16: not satisfied (Integration Gaps 1). The fixed offset holds only for blocks with no blank line after the start marker. `parsePlanBlocks` skips blank lines before the TASK line (`plan-blocks.ts`:547) and keeps them in `block.text` (`:530`), so a real report's title sits at index 2. The DONE WHEN cases for TEST FIRST and DONE WHEN prose do hold in both layouts, because the meta line comes before them and the scan stops there.
- Task 17: satisfied. `triageDeferrals` (`ledgers.ts`:2987-2997) exempts an `out-of-goal` row by the `{fid}-challenge-out-of-goal-` prefix that `outOfGoalDeferralKey` (`challenge.ts`:568) builds, both lowercased, so a later same-key row by another step keeps it `Exempt`. A hand-written row under another key is still judged (`triage keeps an out-of-goal deferral exempt` passes). The ship sweep reaches this through `bkit ledgers triage` (`bkit-ship-deferred-sweep.md`:100).
- Minor wording, not logged: `.bkit/core/.bkit/jsonl.md`:273 and `.bkit/core/docs/templates/bkit-audit-deferrals.md`:140 and :165 still describe the exemption as "an `out-of-goal` row from `build-challenge`". A row whose key `build-challenge` created still fits that wording, and the engine path decides triage, but an auditor who checks only the latest row's `by.step` could misread it. No task or `Documentation Updates` row asks for a change.
- Cross-group integration for groups 1-4: as attempts 4 and 5 recorded, and no prompt, workflow or ledger-schema file has changed since. Group 5's `metaFields` change also reaches `steps finish` (task 2's re-ask check) and `challengeResolution` (task 6), which call the same `parseFindings`, so the gap reaches them too. Task 17 is consistent with task 1's `Exempt` branch and task 3's key builder. The real round-2 merge's printed route and trend are not recorded in `status.jsonl`, so I did not check them against task 5.
- Task 14: satisfied through decision record `build-decision-1-2.md` (Q1 `Accept`, by `owner`, `assumed: false`; `docs/decisions.jsonl` row `1177-challenge-unnamed-attacker-medium-deferral-details-accepted`). The record also covers its TEST FIRST and `Derived Test Matrix` test, which is absent from `challenge.test.ts`. Decision record `build-decision-1-1.md` (Q1 `Fix now`, by `headless`) added task 11 and accepts no gap.
- Unproven (group 4 test-first audit): task 14's test above, which the owner answers at the end of the build. Group 5's audit (`build-tests-green-5-2.md`) has `Enforced: true`, `Gaps: 0` and no `Updated tests`, `Taken over`, `Unproven` or `Already landed` entries. No holistic test-first audit report was supplied, so step 8 does not apply.
- Derived Test Matrix: every row maps to a test in its task's `TEST FIRST` / `DONE WHEN`, including the task 16 and 17 rows. Documentation Updates and observability: as attempts 1-5 recorded.
- `docs/failures.jsonl` row `challenge-meta-fields-last-line-wins` is still OPEN and covers this same defect, so I appended no new row. The `LOW` deferral `1177-build-challenge-judge-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-217` also stays OPEN; both can close when the fix lands.
- Runs in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge` (load 10.53 at 13:15). Logs are in `/private/tmp/claude-501/s/878575011575/scratchpad/h6-*.log`:
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.test.ts`: started 13:15:28, exit 0, 72 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/ledgers.test.ts`: started 13:15:46, exit 0, 159 passed.
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/challenge.integration.test.ts`: started 13:16:47, exit 0, 2 passed.
  - `node dist/cli.js check`: exit 0, "0 write(s) would occur".
  - `node /private/tmp/claude-501/s/878575011575/scratchpad/h6-blank-repro.mjs`: the repro behind the gap.
  - Not re-run: `workflow-shape.test.ts`, `instructions*.test.ts`, the text ceiling, `steps.test.ts` and `summary-findings.test.ts`. Their inputs are unchanged since attempt 5, apart from `challenge.ts`, and the holistic gate runs after this step.

## Identified Gaps Log

INTEGRATION: group 5 task 16 and group 3 task 7 — `metaFields` (`.bkit/core/engine/commands/workflow/challenge.ts`:115-127, `dist/commands/workflow/challenge.js`:70) skips a fixed two lines (`.slice(2)`), but both challenge prompts' Output format (`bkit-build-challenge-1.md`:113-116, `bkit-build-challenge-2.md`:118-121) and both real round-2 reports (`build-challenge-1.md`:12-15, `build-challenge-2.md`:12-15) put a blank line between the start marker and the TASK title, so in a real report the scan starts at the title line; a title that quotes a field token (repro: "merge reads **Goal:** out from quoted diff text") becomes the first field-bearing line, the real meta line is never read, and `parseFindings` refuses the report with exit 22 "has no **Severity:**" (repro `/private/tmp/claude-501/s/878575011575/scratchpad/h6-blank-repro.mjs` against the built `dist/`: no blank line → `MEDIUM`/`in`, blank line → THROWS 22). Before group 5 the meta line after the title overrode a title token, so this is a regression, and task 16's DONE WHEN ("reads the fields only from the block's meta line (the line after the TASK title)") does not hold for the layout the reviewers write. The group 5 tests pass only because the `finding()` helper in `challenge.test.ts`:106-117 writes no blank line. Fix: start the scan on the line after the TASK title line (match the title, not a fixed offset), and give the title-token test a fixture with the blank line the prompts' Output format writes — Fixable: true
