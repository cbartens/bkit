Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 5, 16, 17, 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 groups verified.

## Integration Gaps

0 integration gaps. What was checked between the groups:

- **Message and workflow:** group 1's message sends a compacted chat past Steps 1-2. Group 2's `## After a compaction` section in `bkit-build.md` gives back the two things only Step 2 provided: the publish value and the open owner question. A chat that reads the file to its last line, as the message asks, reaches that section.
- **Push paths:** Decision Pause step 7, Step 15 sub-step 2 and Step 16 each send a chat that does not hold `PUBLISH` to that section before the value is used. The **Failure Path** already keeps the record local when the value is not held.
- **Commands:** the flags and output fields the section uses exist in the engine as merged with `dev`.
- **Same text everywhere:** the message is byte-equal to the plan's Q2 A text in both hook parts and appears once in each of the five rendered hooks. The new section is identical in the source, the five rendered workflow copies and the snapshot.
- **Merge with `dev` (`25069e7a0`):** both groups' changes survived it, and the checks below ran on the merged tree.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: PASS, when the plan had one group.
- An earlier try at this attempt was interrupted and left only an empty stub, which this report replaces.

## Notes

This was a full review of both groups.

**Fresh checks, run on `2e00de4a1`:**

- `workflow-shape.test.ts`: 469 of 469 pass, including the four planned tests of Tasks 19 and 20.
- `preflight-sh.integration.test.ts`: 30 of 30 pass.
- `session-rules-advisory.integration.test.ts`: 30 of 30 pass when started through `scripts/ci/bkit-test-powers.mjs`, as `pnpm test` does. Started directly as root, one case fails (see **Root-only test failure** below).
- `dogfood-noop`, `dogfood-templates`, `render/trackers`, `tools/instructions` and `version-hashes` tests pass.
- `bkit check` in a scratch clone: 0 writes, from both `dist/` and the source.
- `bkit:text:ceiling check`: ok. Prose lint on `providers.md`, `docs/testing.md` and `bkit-build.md`: 0 errors.
- The section's commands in a throwaway repo: `status route` with the saved prompt gave `publish: false`; a missing prompt file exited 2; `runtime assert` printed `LOCAL`; `status resume` printed `active`, `verificationRecovery` and `questions`; `workflows start --lock-held` without a token exited 0 and added no second `workflow-started` row; a wrong token exited 6.

**Evidence taken from earlier reports, not repeated here:**

- **Task 1, the five live host chats.** Source: `build-plan-verify-1-1.md` and `build-plan-verify-holistic-1-1.md`, which read the raw transcripts. The transcripts are not on this machine, and this run allows no live host check. It still applies: the hook parts and rendered hooks on Claude, Codex and OpenCode have not changed since `a12e27776`, and neither has the first line of the build's **Resume** rule.
- **Task 18, the packed install and upgrade.** Source: the same two reports and `build-plan-tasks-1-log.md`. The folders are not on this machine. It still applies to what the task asks, the message text in three hooks. That tarball predates group 2 and the merge, so it does not cover the new workflow section.
- **Closed-run, missing-commit and open-question routes of the new section.** Group 2's report ran the closed-run route and read the code for the other two. Here the fields and the shape tests were checked, not the three routes live.

**Findings by task and topic:**

- **Task 1:** `providers.md` holds all five live-check rows, each with its host version, result and date.
- **Task 5:** one line changed in each hook part. Both new cases and the four named existing cases pass.
- **Task 16:** the two stale phrases are gone, and a known phrase in the same file is found. The re-read now measures 176,679 characters, about 44,200 tokens, so "about 44,000" still holds after group 2 and the merge.
- **Task 17:** both `docs/testing.md` rows name the new coverage.
- **Task 18:** no drift and matching hashes. The order of the landing chores rests on the task log.
- **Tasks 19 and 20:** as described under `Integration Gaps`. The section runs no `locks acquire` and no `repo info`, and only the comment changed in `re-derives publish on resume`.
- **Owner decisions:** `build-decision-1-2.md` (Q126 B.1, by the owner) and `1305-build-resolves-publish-again-after-compaction` authorise the `bkit-build.md` change. `build-decision-1-1.md` (`PLAN_REVIEW`) is assumed, not the owner's acceptance. No gap relies on it, because the plan's own confirmation boxes are ticked.
- **Must be reverted before landing:** commit `481ae1095` adds four lines to `.husky/pre-push` that give this one branch the short push checks. They are not in the plan's `Sensitive-file changes`. They are no gap, because the owner's decision `1147-cloud-branches-push-with-short-checks` allows them for this managed run and says they are removed before landing. They are still in the tree.
- **Word ceiling:** the workflows ceiling is 59452, which is `dev`'s 59205 plus this feature's 247 words. The `reason` changed, so by the verifier's rule this is no gap. The merge replaced the reason that cited the owner's Q126 B.1 and now counts all 247 words as the manager's raise, 3 below the 250 limit for one issue.
- **Known open bug next to this feature:** `docs/failures.jsonl` `build-lost-lock-token-stops-release-after-push` (MEDIUM, OPEN). A chat that also lost `LOCK_TOKEN` cannot release its lock in Step 16, so by the workflow's text a publishing build would stop after its push with no PR. No task or owner decision covers it, and it never pushes a held run, so it is not a plan gap.
- **Root-only test failure:** `a hook that cannot write its host record still emits the advisory and exits 0` fails when Vitest is started directly as root, because root can write to the locked folder. It passes through the repo's own test script. `docs/failures.jsonl` `permission-based-vitest-cases-fail-under-uid-0` records this kind of failure. The feature did not change that case.
- **Scratch-clone drift, explained:** the first `bkit check` in the clone reported 6 writes, because the clone's `origin/HEAD` named the feature branch and the guard hooks carry the production branch name. With that reference removed, as in the real repo, it reports 0.
- **Test-first audit:** both groups are enforced and PASS, with no gaps, unproven tests or updated tests. The three tests of the manager's directed fix are not in the plan's `TEST FIRST` fields, so that audit does not cover them; they pass.
- **Derived Test Matrix:** every row has its check in one task's `DONE WHEN`.

## Identified Gaps Log

None
