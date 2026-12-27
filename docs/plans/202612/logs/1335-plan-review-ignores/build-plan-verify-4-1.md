Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12, 13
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

- Checked against `build-diff-4-1.md` (commits `293bb846a` and `5be2e60be`). Affected tests run in this worktree: `ask-point-authority.test.ts` (27), `summary.test.ts` (133), `instructions.test.ts` (150) and `owner-wait-rows.test.ts` (25), all 335 passed. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no output; the source (`instructions.ts:1853-1875`) prints a line for every finding and for stale carriers, so a silent exit means no drift. `pnpm bkit:text:ceiling check` printed `ok — rules 5838, prompts 86558, workflows 58207`. `scripts/gate/bkit-text-ceiling.json` is not changed in this group.
- TASK 11: `ask:build.plan` is Group `2` `manager` in `.bkit/core/.bkit/workflows.md` and in the rendered `.bkit/workflows.md`. The sensitive-file, test-exception and hard-blocker-accept rows stay Group `4` `owner`, and `EXPECTED_GROUP4_COUNT` is 28. The clause no longer lists the plan review and names the escalation cases. The one gap is the missing named safety items (see the log). The authority table has no word-limit-raise row, and none was ever there. The `docs/testing.md` authority row describes the new assertion but does not quote the test title, which matches how that row reads elsewhere. Note only.
- TASK 12: `summary.ts:821-824` (and the matching `dist/commands/workflow/summary.js`) adds one concern per `by: manager` item in this run's build-decision files, naming `Q{n}` and the file. The test shows CONCERNS for `manager` and PASS with no reasons for `owner`. `docs/observability.md` states the rule. The `summary.test.ts` coverage row in `docs/testing.md` is unchanged. The Documentation Updates row for `docs/testing.md` asks only for the counter and authority rows. Note only.
- TASK 13: all 11 changed lines in `build-holistic-gate-1-1.md` and `build-group-gate-3-2.md` differ from the old text only by the path being replaced with `a consumer checkout` (checked line by line). Across the branch's 141 changed files, a fixed-string `git grep` for the old checkout prefix found no hits. The known-hit check on this repo's own path found 10 files. No added line in `git diff dev...HEAD` holds the consumer's name. The deferral key's latest row is `CLOSED`. Out of scope, to propose separately: `docs/decisions.jsonl` already on `dev` names that consumer in 5 rows (commits `ad8064888`, `431461ac1`, `9b3739b0e`). This branch adds none of them.
- Protected edits: every protected file changed in this group matches a row of "Sensitive-file changes for Tasks 10–12" (Q159 B, Q160 A). The Group `2` bullet's added phrase about ship and local landing deferring (naming `bkit decisions pending --defer --root=<worktree>`) is the text Task 11's UPDATE field prescribes, and the Task 10 local-landing row covers it.
- Test-first audit `build-tests-green-4-1.md`: Enforced true, Gaps 0, Unproven 0. Taken over: Task 11 `ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled`, rewritten from Task 4. Its diff asserts what Task 11's DONE WHEN and its Derived Test Matrix row ask for: Group `2` `manager`, the three safety rows in Group `4`, and the clause without the plan review. That test is no gap. Its title still says "owner-only", as the plan names it.
- `build-plan-current.md` (FAIL, Task 2) is about group 1 and is outside this group's scope. No decision record accepts the Task 11 gap.

## Identified Gaps Log

TASK 11: the `Owner-only questions` clause in `.bkit/instructions.md` (rendered into `.bkit/core/.agents/rules.md:193` and `.agents/rules.md:193`) does not name the safety items protected-file approvals, test exceptions and word-limit raises, which the plan's Documentation Updates row ("escalate-when-unsure cases and safety items named (Task 11)") and the approved Sensitive-file row for `.bkit/instructions.md` require; it covers them only as "a choice another rule reserves for the human". The rules text sits at its ceiling (5838 of 5838 words), so the fix rewords inside the clause to stay within it, and a raise stays the owner's — Fixable: true
