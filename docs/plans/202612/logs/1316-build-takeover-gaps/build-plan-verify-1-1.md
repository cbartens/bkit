Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

**Tasks:**

- Task 1: `takeoverState` counts an unticked task that a `build-takeover` row names, or one that `planTakeovers` lists in a group holding a `fixTask`. `pendingTakeoverGroups`, `openTakeoverGroups` and `hasOpenTakeover` all read it. `planTakeovers` and `Takeover` moved without an import cycle.
- Task 2: `test-wrong` uses the existing `Loosened` line and Step 9 route. By reading `tests red`: a corrected test no longer matches its recorded lines, so it runs again and gets a new baseline. All installed copies carry the label.
- Task 3: `--input` was also tried on this build's real plan and input. A plan without a `Decided (owner` line was refused with exit 1 and kind `accepted`; a missing input file exits 2.
- Task 4: `1316-interrupted-takeover-keeps-step-7-fallback` is `ACTIVE`. The last rows of `1038-pending-takeover-interruption`, `build-plan-added-takeover-never-pending`, `build-verify-no-route-for-wrong-planned-test` and `build-plan-convert-drops-owner-accepted-condition` are `CLOSED`. The log's `BLOCKED` line is outdated: commit `3e8648c68` wrote the two missing rows.
- Task 5: one condition in `loops.ts`, before the `gateRerun` branch. `decisions.ts` is unchanged, and `bkit-build.md` has no edit for this task. `cross-group-test-dependency` is `CLOSED`, and `later-group-takeover-invisible-to-gate-rerun` stays `OPEN` with an updated row.

**Checks run in this step:** ten test files, each exit 0: `open-decision.test.ts`, `tests.test.ts`, `loops.test.ts`, `tasks.test.ts`, `status.test.ts`, `gate-rerun.integration.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `cli-doc.test.ts` and `render/trackers.test.ts`. Not run: `decisions.test.ts`, `steps.test.ts`, other integration tests, the group gate and a build. `dist/` was compared with the source by reading the diff only.

**Open, not a code gap:** `pnpm bkit:text:ceiling check` fails: `prompts` has 89966 words, and its limit is 89857 (+109). `bkit-text-ceiling.json` is unchanged. The plan says to stop and post the counts in this case, and the caller reports the question as open with the owner. The group gate stays red on `agent-text-ceiling.test.ts` until the owner answers.

**Sensitive files:** the owner's `PLAN_REVIEW` `Accept` in `build-decision-1-1.md` lists the changed sensitive files. Step 9 sub-step 2 also gained the plan file in its `Read` line. The listed change does not spell that out; the caller reports the manager's acceptance, not the owner's.

**Outside the tasks, proposed separately:**

- `OTHER_HARD_BLOCKER` in `open-decision.ts` (line 1480) lists `test-loosened` but not `test-wrong`. By reading `whoMayAnswer`, a `test-wrong` item with `Recommended: none` still goes to the owner. The difference shows only when the item also counts as a sensitive-file blocker, its text has no `Fixable: false`, and the manager answers `Fix now` with an earlier owner decision. The owner's approval does not list this edit.
- `.bkit/core/.bkit/workflows.md` line 1983 still names only the `test-loosened` restore of Step 9. The sentence is true but incomplete.
- This build's own plan does not hold the issue's original Success Criteria line on the group gate word for word, because Q29 made Task 5 smaller. The new check would refuse it. The new rules do not apply to this build.

## Identified Gaps Log

None

