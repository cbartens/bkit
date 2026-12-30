Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1334-owner-waits-idle-plan.md`. Every check below ran in this sweep on the merged branch at `92558f3a4`, unless a line says otherwise.

- **Delivered — Success criterion 1 and TASK 1, the count:** an open `owner-pause` ends at the first `owner-answer`, or at the first `decision-answer` by `owner` or `manager` whose `why` is not `rerun`.
  - Source: `endsOwnerStop` and `ownerStops` in `.bkit/core/engine/commands/workflow/time-split.ts:179` and `:193`. The file has no imports.
  - Tests: `time-split.test.ts:286`, `time-split.test.ts:321` and `scripts/harvest/bkit-harvest.test.mjs:3228` pass.
  - All seven `Edge Cases` of the plan were run against the source and `dist/`, with the expected result and no difference between the two.
- **Delivered — Success criterion 2:** `ownerStops` on the #985 log returns 106.3 min and 664.1 min for the two named pauses, from the source and from `dist/`.
- **Delivered — Success criterion 3 and TASK 2, the manager's pause row:** the `owner-pause` line stands in step **Ask in rounds** of all five files: `.claude/commands/manage.md:256`, `.cursor/commands/manage.md:234`, `.opencode/commands/manage.md:230`, `.agents/skills/manage/SKILL.md:246` and `.agents/plugins/bkit/skills/manage/SKILL.md:242`. It is an instruction to an agent, so the check covers its wording and its command, not whether a manager follows it.
- **Delivered — Success criterion 4:** the `ownerStops` of `dev` and of this branch were compared on all 197 committed `status.jsonl` logs. The 115 logs without a `decision-answer` row measure the same. In the other 82, no stop got longer or disappeared.
- **Delivered — TASK 1, texts and built copies:**
  - `.bkit/core/.bkit/jsonl.md:442`, `.bkit/core/.bkit/workflows.md:315`, `docs/observability.md:435` and `scripts/harvest/bkit-harvest.mjs:97`, `:1458` and `:3615` name both ways a wait ends.
  - `.bkit/jsonl.md` and `.bkit/workflows.md` differ from their sources only in the version marker, and their hashes match `.bkit/version`.
  - `dist/commands/workflow/time-split.js` and `counters.js` equal their type-stripped sources, ignoring comments, whitespace, quotes and punctuation. No rebuild was run.
- **Delivered — TASK 3, the rows an unstick grant needs:** with the built CLI in a throwaway repository, `counters escalate` at the limit and a grant refused with `owner-answer-required` both name `owner-pause` (`reason=escalate`) and `owner-answer` (`by=owner`). The branch does not change `continuedByOwnerEscalate` (`counters.ts:422`). Test: `counters.test.ts:3598`.
- **Delivered — TASK 4, the row that ends a relayed wait:** the `owner-answer` line stands directly below the `owner-pause` line in all five files. The two lines are the only change of the branch in each file and are the same in all five. `bkit status row` accepted both commands, and those two rows give one closed stop. Test: `owner-wait-rows.test.ts:140`. Owner approval: `build-decision-1-3.md` Q2.
- **Delivered — TASK 6, no second question after a yes:** in the same CLI run, repeating a successful grant prints "an earlier grant's allowance is in place." and names no rows, and a headless refusal names no rows. Tests: `counters.test.ts:3659` and `:3673`. Three `LOW` limits of these messages are listed under `Exempt Deferrals`.
- **Delivered — TASK 7, the stop route:** both messages allow the grant only if the owner allows another attempt, and name `bkit workflows fail` with `--escalate-declined`, a flag that exists (`workflows.ts:4077`). Test: `counters.test.ts:3688`. Owner approval of the changes of TASK 6 and TASK 7: `build-decision-1-5.md` Q1 and Q2.
- **TASK 5** is not delivered, by the owner's choice. See `Exempt Deferrals`.

**Test runs in this sweep:**

- `time-split.test.ts`, `counters.test.ts`, `owner-wait-rows.test.ts` and `run-facts.test.ts`: 4 files, 317 of 317 passed.
- `pnpm test:harvest`: 91 of 91 passed.
- `bkit:text:ceiling check` and `bkit:graph:check`: exit 0.

**Not run:** the full gate on the merged branch. Its last run (`run-tests-1.md`, attempt 1) passed every stage at `d194b8bce`, before the merge of `dev` at `92558f3a4`. That merge changed no code or test file that this branch changes. `dev` has since moved one commit, `2f948441b`, which touches only `docs/`, and the branch still merges with it without a conflict.

## Blocking Deferrals

None

## Test Coverage Review

None

`bkit branches scan-diff --disabled-tests --base=dev` ended with exit 0 and an empty `disabled` list. Two checks support the empty result:

- The same command on an older base reports hits, so the scan works.
- A separate search of the diff found no removed line in any test file and no added skip marker. The only removed lines are five copies of the `Owner stops` note in `scripts/harvest/fixtures/five-hosts-stats.md`, which the plan changes.

## Exempt Deferrals

**Accepted by the owner**

- **TASK 5, a pause with several questions:** a wait ends at the first saved answer, even when the owner still owes other answers in the same file, so the rest of that wait counts as idle.
  - Declared: `build-decision-1-2.md` Q2, `Accept` by `owner`, 2026-12-30, and `docs/decisions.jsonl` key `1334-first-answer-ends-a-pause-with-several-questions`.
  - Its planned test does not exist. The owner waived it in `build-decision-1-6.md` Q1 with a `TEST EXCEPTION`, which the plan records under TASK 5.

**Declared in the plan, 2026-12-29 (`f5a7628d3`)**

- **The wait on the host's Allow prompt** (plan line 49): left to #1358, which is on `dev` as `a07940de5`.
- **Recomputing past runs** (plan lines 50 and 71): rows already in `.bkit/stats.jsonl` stay as recorded. This includes the row of this build, which says `ownerWait` 39.9 min. The main checkout's engine wrote it, without this fix. The engine of this branch measures 417.3 min on the same log.
- **Builds that run in the cloud** (plan line 73): the manager cannot write into their log, so only the build's own pause row counts there.
- **The source file of #1073** (plan line 72): a condition that did not occur. `.bkit/core/workflows/` holds no `manage` source, so the five files are the right place.
- **`Breaking Changes confirmed` box** (plan line 66): still not ticked. It records the owner's review and does not stop a build. The owner's approvals are in `build-decision-1-1.md`, `build-decision-1-3.md` and `build-decision-1-5.md`.

**Rows in `docs/deferrals.jsonl`**

`bkit ledgers triage` puts all seven in `Exempt` without applying the four tests, because six are `LOW` with `reason` `low-severity` and one is an out-of-goal challenge finding. It ran on a scratch copy of the ledger, because this sweep may not write to the real one. It wrote no row there.

- `1334-owner-waits-idle-landing-review-low-owner-wait-end` (`low-severity`, 2026-12-30): the accepted rule of TASK 5. Also, `hasOpenOwnerPause` (`decisions.ts:810`) closes a pause only on `owner-answer`, so a debug run can write one row more than needed. The count ignores that row.
- `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1962-f525a780` (`low-severity`, 2026-12-30): `bkit workflows waiting` can report an answered question as unanswered after the manager's own pause row.
- `1334-owner-waits-idle-challenge-low-claude-commands-manage-md-240-123678e7` (`low-severity`, 2026-12-30): while the unstick question is open, the owner's answer to another question can count as a yes to it. A fix needs a new owner approval.
- `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1463-34d006f5` (`low-severity`, 2026-12-30): on a run that is already closed, the refused grant still says to ask the owner.
- `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1524-019a22ef` (`low-severity`, 2026-12-30): `counters escalate` names a new pause row even when the owner's yes is already recorded.
- `1334-owner-waits-idle-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1461-63607ee3` (`low-severity`, 2026-12-30): an old grant command says that the allowance is in place after it was used up. The grant itself stays refused.
- `1334-owner-waits-idle-challenge-out-of-goal-docs-plans-202612-logs-1334-owner-waits-idle-build-holistic-gate-1-5-md-5-c5f6cc5d` (`out-of-goal`, `MEDIUM`, 2026-12-30): the branch's earlier commits hold a consumer's repository name, checkout path and feature id.
  - The files are clean. This sweep repeated the search over every line that the branch adds, later gate logs included, and found no such name. The commit messages hold none either.
  - The remote branch stands at `74065efd7`, before the first of these commits, so nothing is public.
  - The row names two commits, `ce6072532` and `fb7f47706`. A third one, `129498e3d`, also holds a consumer's checkout path, in 4 lines of `build-holistic-gate-1-1.md`. Landing as one squashed commit, as the row says, covers all three. Rewriting only the two named commits would not.

**Ledger rows to correct (none was written)**

- `docs/deferrals.jsonl`, the out-of-goal row above: its `description` and `remediation` should also name `129498e3d`.
- `docs/decisions.jsonl` holds two `ACTIVE` rows for the same answer, Q53 A: `1334-owner-wait-ends-at-first-answer-of-a-pause` (from `dev`) and `1334-first-answer-ends-a-pause-with-several-questions` (from this branch).
- `docs/decisions.jsonl` has no row for two owner answers: Q74 B, the approval of the TASK 6 and TASK 7 changes to `counters.ts`, and Q77 A, the test exception of TASK 5. Both are saved in `build-decision-1-5.md` and `build-decision-1-6.md` and in `status.jsonl`.

## Lazy Deferrals

None

## Handover Notes

None
