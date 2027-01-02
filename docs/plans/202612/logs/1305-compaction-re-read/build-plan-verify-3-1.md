Verdict: PASS
Failures: 0
Fixable: false
Tasks: 21, 22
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

This was a full first review of Tasks 21 and 22 at `4046be2cf`, against the group diff from `adc13f9aa`. Both tasks meet their `DONE WHEN`. Three tests are red in the files run here, and none of them is a gap of this group (see **Red tests**).

**Task 21:**

- The only change in § After a compaction is at the start of sub-step 1. An ended run takes `PUBLISH` from "its last build `workflow-done` row": `done` = published, `held` = not published.
- "this run", "its last" and "build" rule out the rows of a design run, a plan run and an earlier build run.
- `closeWorkflow` in `workflows.ts` writes `ending` as `done` or `held`. The held close passes `--ending=held`, and the publish close passes no `--ending`, so it writes `done`.
- The saved prompt file and then the recorded runtime still follow, in that order.

**Task 22:**

- The only change in the Failure Path is a `status route` block before step 1, so it runs before `workflows fail --session-dir` deletes the saved prompt.
- The command has no `|| exit`. The text says that a failed read leaves `PUBLISH` not held, goes on and never re-enters the path.
- `status route` with a missing prompt file exited 2 and printed no publish value, so a failed read leads to the branch that does not push.
- The Failure Path has no `runtime assert`, and the line that NEVER passes `--push` is unchanged.
- The condition "compacted after Step 2" is narrower than the task text. The run's manager accepted it, as this verifier's task message says; no supplied decision record holds that acceptance.

**Both tasks:**

- The five rendered copies and the snapshot carry the same changed lines as the source, and the three hashes in `.bkit/version` match their files.
- No engine source, hook, post-compaction message or `dist/` file changed. The one engine-folder change besides the snapshot is the test file, which only gained lines and did not change after the tests step.
- `.bkit/instructions.md` changed by one moved line reference and by the two new sentences replacing one. The manager approved this, and the instructions report shows nothing left to sync.
- `build-decision-1-3.md` holds the two questions without an answer under them. The approval of this work is in the brief's `Deviations` and in the commit `ac35efe13`.
- Test-first audit: enforced, PASS, both tests red first and then green. No gaps, unproven tests or updated tests.

**Checks run:**

- `workflow-shape.test.ts`: 471 of 471 pass, including both planned tests.
- 24 more test files that read the workflow text or its copies: 21 pass and 3 have one failure each. Another 5 files all pass.
- Prose lint on `bkit-build.md`: 0 errors.
- Not run: the `bkit:gate:*` scripts, the full suite, a typecheck (the code step's log lists one) and any live compaction.

**Red tests:**

- **Word limit, known and open:** `pnpm bkit:text:ceiling check` and its test in `agent-text-ceiling.test.ts` fail only because the workflows text has 59508 words against 59452. The raise is waiting for the owner.
- **Not caused by the word limit, and older than this group:** these two also fail on a copy of `adc13f9aa`, the commit before this group's work. The cause is the two `workflows start` lines in § After a compaction, which group 3 did not touch. No task of this group names these tests, so they are no gap here, but the group gate runs the unit tests and is expected to go red on them.
  - `catalog-parity.test.ts` `renders explicit invocation association at fileless and lifecycle posting sites` wants `--session-dir=` on every line that names `workflows start`.
  - `ship-invariants.test.ts` `bkit-build.md opens its run with bkit workflows start --workflow=build` wants one such call in the file and finds two.
  - The earlier holistic gate passed with the section already present, and its saved report does not name either test.
  - Recorded in `docs/failures.jsonl` as `build-after-compaction-section-breaks-two-workflows-start-audits`.

## Identified Gaps Log

None
