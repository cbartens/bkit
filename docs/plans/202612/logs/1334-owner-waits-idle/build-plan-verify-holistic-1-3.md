Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

2 of 2

## Integration Gaps

0. The check covered how the two groups work together and how other readers of the same rows react:

- **Count and manager rows (tasks 1, 2 and 4):** the `owner-pause` and `owner-answer` rows that the `manage` files name give one closed stop in `ownerStops`. `run-facts.ts` and `bkit-harvest.mjs` measure owner waits through the same function.
- **Manager rows and the unstick grant (tasks 2, 3 and 4):** the `manage` line writes `reason=decision`, and the grant needs `reason=escalate`. The new engine messages settle this:
  - `bkit counters escalate` at the cap names the `reason=escalate` row before the owner is asked.
  - With that row and the `owner-answer` row of task 4 (`by=owner`, `via=manager`), the grant succeeds.
  - It also succeeds when a `reason=decision` pause is already open, and the two pauses count as one stop.
  - With only the `reason=decision` pause, the grant is still refused, and the refusal names both rows.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` and `build-plan-verify-holistic-1-2.md`: `PASS`, tasks 1 and 2, when the plan had one group.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: `CONCERNS`, 1 fixed (`docs/capabilities.md` was out of date).
- `build-plan-verify-1-1.md` and `build-plan-verify-1-2.md`: `PASS`, tasks 1 and 2. `build-plan-verify-2-1.md`: `PASS`, tasks 3 and 4.
- `build-plan-gaps-remediate-1-1-log.md`: `FAIL`, 0 fixed. Its two gaps are group gate failures in `husky-pre-push.integration.test.ts`, which no task names. They are recorded in `docs/failures.jsonl` under `husky-pre-push-no-direnv-tests-link-claude-rm-stand-in`.

## Notes

- **Task 1:** satisfied. `ownerStops` also closes on a `decision-answer` by `owner` or `manager` whose `why` is not `rerun`. `time-split.ts` has no imports. The TypeScript source and `dist/` both measure the #985 log at 106.3 min and 664.1 min for the two named pauses.
- **Task 2:** satisfied. All five `manage` files carry the approved `owner-pause` line.
- **Task 3:** satisfied. Both messages in `counters.ts` name the two rows, and `continuedByOwnerEscalate` is unchanged.
- **Task 4:** satisfied. All five `manage` files carry the approved `owner-answer` line directly below the `owner-pause` line. Against the merge base with `dev`, the same two added lines are the only change in each file.
- **Task 5:** not implemented, and its planned test does not exist. The group 2 test-first audit reports this as `not-green`. It is no gap, because the owner accepted the behaviour: `build-decision-1-2.md` Q2, `Accept` by `owner`, `assumed: false`; also decision `1334-first-answer-ends-a-pause-with-several-questions`. The number is left off `Tasks` because the code does not satisfy its `DONE WHEN`. The plan ticks it as accepted by owner.
- **Unproven:** `.bkit/core/engine/commands/workflow/time-split.test.ts` `a manager answer to one question keeps the stop open until the owner answers the rest of the same file` (task 5) has no recorded red.
- **Sensitive files:** the owner approved every such edit. `build-decision-1-1.md` Q1 covers the first `manage` line, `build-decision-1-3.md` Q1 covers `counters.ts`, and Q2 covers the second `manage` line.
- **Recorded limits, no gap:** two `LOW` deferrals stay open.
  - `1334-owner-waits-idle-landing-review-low-owner-wait-end`: the accepted early end of a pause with several questions, and `hasOpenOwnerPause` in `decisions.ts`, which closes only on `owner-answer`.
  - `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1962-f525a780`: `bkit workflows waiting` can report an answered question as unanswered after the manager's own pause row.
- **Beyond the named lines:** the `run` row of `.bkit/core/.bkit/jsonl.md` (`:162`) got the same correction as the line the plan names. The task log discloses it, and the text is accurate. No gap.

**Checks run in this attempt, at `8bc406ad4`:**

- `time-split.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts` and `run-facts.test.ts`: 4 files and 314 tests passed.
- `pnpm test:harvest`: 91 of 91 passed.
- `dist/commands/workflow/time-split.js` and `counters.js` equal their type-stripped sources, ignoring comments, whitespace and punctuation. No rebuild was run.
- `.bkit/jsonl.md` and `.bkit/workflows.md` differ from their sources only in the rendered version marker, and their hashes match `.bkit/version`.
- The row and grant combinations under `Integration Gaps` were run with `dist/cli.js` in a throwaway repository outside the checkout.
- `pnpm bkit:text:ceiling check` passes, and no `bkit-text-ceiling.json`, `package.json` or `.husky/` file changed.

**Not run:** the full holistic gate, which is a separate step.

## Identified Gaps Log

None
