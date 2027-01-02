Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 5, 16, 17, 18, 19, 20, 21, 22
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified.

## Integration Gaps

0 integration gaps. What was checked between the groups:

- **Message and workflow (groups 1 and 2):** the message sends a compacted chat past Steps 1-2. § After a compaction in `bkit-build.md` gives back what only Step 2 provided: the publish value and the open owner question.
- **Order of the publish sources (groups 2 and 3):** the section takes the value from the closing row of an ended run, then from the saved prompt, then from the recorded runtime. The closing row comes first because a close deletes the session folder that holds the prompt.
- **Every push path:** Decision Pause step 7, Step 15 sub-step 2 and Step 16 send a chat without `PUBLISH` to the section before the value is used. The **Failure Path** reads it back itself, before `workflows fail` can delete the prompt, and still pushes nothing when the read fails.
- **Workflow and docs:** the new sentence in `.bkit/core/.bkit/workflows.md` **Publish resolution** gives the same order and the same Failure Path exception as the workflow.
- **Same text everywhere:** the message is byte-equal to the plan's Q2 A text in both hook parts and appears once in each of the five rendered hooks. The section is identical in the source, the five rendered workflow copies and the snapshot.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, when the plan had one group.
- `build-plan-verify-holistic-1-2.md`: PASS, when the plan had two groups. It did not run `catalog-parity.test.ts` or `ship-invariants.test.ts`, which were red at that point. Both were fixed in `713eb1a70` and pass here.

## Notes

This was a full review of all three groups at `aea1318fb`, which holds every commit of `origin/dev`.

**Fresh checks:**

- The five test files the plan names: 630 of 630 pass, including all eight planned tests and the existing cases the plan names.
- 40 more test files that read the workflow text, its copies or the word limit: 2163 pass, 4 skipped.
- `pnpm bkit:text:ceiling check`: ok, workflows 59508. Prose lint on the four changed docs: 0 errors. The instructions report shows nothing to sync.
- `bkit check` on a scratch clone, run with this worktree's built CLI: 0 writes.
- The section's commands in a throwaway repo:
  - The saved prompt gave `publish: false`, a missing prompt exited 2, and `runtime assert` printed `LOCAL`.
  - The two closes wrote `ending` `done` and `held` on the `workflow-done` row, and `status resume` then printed `active: false`.
  - A whole-build pause whose verification commit is missing printed `verificationRecovery`. Its `questions` was 0, not null, so the order of the routes matters, and the section has it right.
  - `workflows start --lock-held` returned the open question with `--token` and `--session-dir`, and also without both. It added no second `workflow-started` row. A wrong token exited 6.

**Evidence taken from earlier reports, not repeated here:**

- **Task 1, the five live host chats:** from `build-plan-verify-1-1.md` and `build-plan-verify-holistic-1-1.md`, which read the transcripts. This run allows no live host check. It still applies: no hook part or rendered hook has changed since `a12e27776`, and neither has the first line of the build's **Resume** rule. Those chats predate § After a compaction, so no live chat has followed that section.
- **Task 18, the packed install and upgrade, and the order of the landing chores:** from the same reports and `build-plan-tasks-1-log.md`. It still applies to what the task asks, the message text in three hooks. That tarball predates groups 2 and 3.

**Not run:** the `bkit:gate:*` scripts, the full suite, a typecheck and any live compaction.

**By topic:**

- **Directed fix `713eb1a70`:** `catalog-parity.test.ts` is unchanged. `ship-invariants.test.ts` now counts calls instead of code blocks, and wants one build call outside the section and one inside it, so it is not looser. One line of `workflow-shape.test.ts` follows the new wording of the ended-run sentence. That test is not one of the planned tests.
- **Word limit:** the `reason` changed and cites the owner's Q152 A, which has an `owner-answer` row in `status.jsonl`. No gap.
- **Task 16:** the re-read now measures 178,423 characters, about 44,600 tokens. The doc says "about 44,000", measured when the line was written. Still met.
- **Task 22:** the condition "compacted after Step 2" is narrower than the task text. `build-plan-verify-3-1.md` reports that the manager accepted this; no supplied decision record holds it. It is no gap, because a chat in the Failure Path that passed Step 2 and no longer holds the value has lost it through a compaction.
- **Decision records:** `build-decision-1-2.md` (Q126 B.1, by the owner) authorises the `bkit-build.md` change. `build-decision-1-3.md` holds its two questions without an answer under them; the answers are in commit `ac35efe13` and the run's rows. `build-decision-1-1.md` (`PLAN_REVIEW`) is assumed, not the owner's acceptance. No gap relies on it, because the plan's own confirmation boxes are ticked.
- **Must be reverted before landing:** the four trial lines of `481ae1095` are still in `.husky/pre-push`. They are not in the plan's `Sensitive-file changes`. They are no gap, because the owner's decision `1147-cloud-branches-push-with-short-checks` allows them for this managed run and has them removed before landing.
- **Known LOW points:** the challenge and landing-review findings are open `low-severity` rows in `docs/deferrals.jsonl`. None of them leaves a `DONE WHEN` unmet.
- **Small error in one of those rows:** `1305-compaction-re-read-landing-low-no-recorded-runtime-read-as-publish` says that `runtime assert` exits 3 when no runtime is recorded. It exits 4; 3 means the status file is missing or unreadable. The finding itself stands.
- **Known open bug next to this feature:** `docs/failures.jsonl` `build-lost-lock-token-stops-release-after-push` (MEDIUM). A chat that also lost `LOCK_TOKEN` cannot release its lock in Step 16, so a publishing build would stop after its push with no PR. No task covers it, so it is not a plan gap.
- **Test-first audit:** all three groups are enforced and PASS, with no gaps, unproven tests or updated tests.
- **Derived Test Matrix and `Documentation Updates`:** every row has its check in one task, and every doc row is done.
- **Report format:** fresh and retained evidence is listed here and not under `## Review Coverage`, because `steps finish` refuses plain text under that heading (`docs/failures.jsonl` `plan-verify-review-coverage-heading-refused`).

## Identified Gaps Log

None

