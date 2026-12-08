Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has four groups: group 1 with tasks 1-3, group 2 with tasks 4-5, group 3 with tasks 6-8, group 4 with tasks 9-11).

## Integration Gaps

1.

- Where the file and rule go in a `forbids it` decision item (group 3 TASK 6 vs group 4 TASK 9 and TASK 11).
  - The group 4 guard in the three build carriers accepts an opt-out only when `bkit decisions answers` lists a `Fix now` by `owner`, with the step's own `fixTask`, "titled with that exact file and rule" (`.bkit/instructions.md:9288`).
  - `bkit decisions answers` reads `title` from the `**Q{n} — {title}:**` header (`.bkit/core/engine/commands/workflow/decisions.ts:13`), as the live run on both decision records shows (`Task 6 [...]`).
  - The item writer in `.bkit/core/workflows/bkit-build.md:212` says "Title each item `Task {N}` from its `TASK {N}` gap line". The group 3 `forbids it` bullet at `:214` says "one file and rule" but not that they go in the title. The gaps-remediate `BLOCKED` reason goes into the item body (`:209-210`).
  - Result: a pause written to the title rule gives the title `Task {N}`. The guard then refuses the owner's `Fix now` in Step 7, and the opt-out comes back `BLOCKED`. That is the outcome TASK 9's DONE WHEN rules out ("then applied in Step 7, not logged `BLOCKED`"), so TASK 9 is left off the `Tasks` line.
  - `Fixable: true`: TASK 11 already decides that the title names the file and rule. Only the item rule (`bkit-build.md:214`, its local entry `.bkit/instructions.md:10501` and the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt:187`) needs to say so, fitted by trimming within the workflows ceiling.
- Seams checked and found consistent:
  - `fixTask` vs the guard's "your own `fixTask`": a `Fix now` writes a new task block and records `--fix-task=Q{n}={N}` with the new task's number (`bkit-build.md:288-291`). Step 7 then builds that task, so the numbers match.
  - `by` = `owner` vs "a person or the manager" (`Fix code not gates`, TASK 8): `decisions apply` accepts only `headless`, `owner` or `rerun` (`decisions.ts:848`). Step 4 records every answer given in the session, the manager's relayed ones included (`build-decision-1-1.md`), with `--by=owner`. The `forbids it` item is a hard blocker (`Recommended: none — {why}`, `bkit-build.md:206`), so `decisions apply --by=headless` cannot settle it.
  - Decision-file Reads: the Step 7 tests and tasks dispatches (`bkit-build.md:748`, `:776`) use the same ``glob `build-decision-{RUN}-*.md` (highest number, if present)`` form as gaps-remediate (`:956`) and holistic remediate (`:1068`). `RUN` is held at `:560`. The Step 14 remediate dispatch (`:1274`) and the `/bkit-debug` dispatches pass no decision file, and their three carriers carry `gate-opt-out-refused` ("Refuse every opt-out: your Read holds no decision file").
  - Group 1 guard vs groups 3-4 rule text: `universalWorkflowSentences` finds nothing in the shipped rules, and `Fix code not gates` matches none of its patterns.
  - Group 2 order vs group 4 rewording: in every carrier the guard bullet still comes before its apply or write bullet.
  - Clause contract and mirrors: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with no output. The build-carrier guard wording is in 21 tracked files and the debug refusal in 22, sources and host copies. `bkit check` shows 0 blockers and 13 advisories, and leaves the tracked files unchanged.

## Previously Attempted

- `build-plan-verify-1-1.md` `CONCERNS` (closed by `build-plan-gaps-remediate-1-1-log.md`); `build-plan-verify-1-2.md` `PASS`.
- `build-plan-verify-2-1.md` `FAIL`; `build-plan-verify-2-2.md` `PASS`.
- `build-plan-verify-3-1.md` `CONCERNS`; `build-plan-gaps-remediate-3-1-log.md` `FAIL`, settled by `build-decision-2-1.md`.
- `build-plan-verify-4-1.md` `CONCERNS`, 2 gaps (Step 7 Read lines lacked the glob form). Closed by `build-plan-gaps-remediate-4-1-log.md`. `build-plan-verify-4-2.md` `PASS`, tasks 9-11.
- Holistic round 1: `build-plan-verify-holistic-1-1.md` `CONCERNS` (closed), `-1-2.md` and `-1-3.md` `PASS`.
- Holistic round 2: `build-plan-verify-holistic-2-1.md` `CONCERNS` (who may confirm an opt-out; closed by `build-plan-gaps-remediate-holistic-2-1-log.md`). `-2-2.md` `PASS`, then a holistic gate failure closed by `build-plan-gaps-remediate-holistic-2-2-log.md`. `-2-3.md` `PASS`, tasks 1-8. After that the build challenge added group 4.

## Notes

- Mode `Holistic`. Judged at HEAD `122e94158` against `tmp/bkit-diff-1151-rules-say-workflow.md`, which is byte-identical to `git diff e3a11e71f HEAD -- . ':!docs/plans'` (merge-base with `dev`, 129 files). The working tree also ticks TASK 9 and TASK 11 `[x]` in the plan, from the group 4 verify. No brief read for this step has a `Deviations` section, and no test-first audit report was supplied.
- Decision records (per `bkit decisions answers`):
  - `build-decision-2-1.md` (`status: ASSUMED`) accepts the three group 3 ceiling items: Q1 workflows 56709 over 56689 (TASK 6), Q2 prompts 79615 over 79590 (TASK 7) and Q3, the raise of both ceilings against TASK 8's "lower only" (TASK 8). Each is `by: headless`, `assumed: true`: assumed, not the owner's acceptance. Not counted as gaps; ship asks the owner to confirm them.
  - `build-decision-1-1.md` (`status: DECIDED`, owner, `Fix now`, fixTask 6): its direction was replaced by the later plan edit `a67124c4b` and the #1164 Out of Scope row. As in the earlier holistic attempts, groups 3-4 are judged as the owner's latest instruction.
  - Neither record accepts the integration gap above.
- TASK 1-5 satisfied, as in `build-plan-verify-holistic-2-3.md`. Group 4 changed none of their DONE WHEN facts. TASK 5's "opt-out line outside the rule copy" test still passes on the group 4 wording.
- TASK 6 satisfied on its DONE WHEN: `bkit-build.md:214` names one file, one rule and what `Fix now` means, as a hard blocker. The title seam is logged as the integration gap and counted against TASK 9.
- TASK 7 satisfied as reworded by TASK 10 and TASK 11. The build carriers hold the `fixTask` / `by owner` guard, and the debug carriers hold `gate-opt-out-refused`. Its test and the TASK 4 and TASK 5 tests pass.
- TASK 8 satisfied: the bullet reads "confirmed at a decision pause by a person or the manager; every other route is refused".
- TASK 9 not satisfied: the Read lines and the `bkit decisions answers` source are in place, but its DONE WHEN behaviour ("then applied in Step 7, not logged `BLOCKED`") depends on the item title the integration gap describes.
- TASK 10 satisfied: the three debug carriers refuse every opt-out, and no debug dispatch, nor the Step 14 remediate dispatch, gained a decision file.
- TASK 11 satisfied: `gate-opt-out-forbidden` names `bkit decisions answers` on a decision file in the Read, `Fix now` by `owner`, the step's own `fixTask` and a title with the exact file and rule. `forbidden-step-blocked` no longer carries its own copy of the sentence; each carrier renders it from the clause. The Step 7 Reads pass the glob, and there is no engine change beyond TASK 1's helper.
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts` and `.bkit/core/engine/render/trackers.test.ts`: 7 files, 567 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: 0 blockers, 13 advisories, no tracked file changed.
  - `bkit decisions answers` was run on both decision records.
- Mandatory tasks:
  - Each of the 12 `Derived Test Matrix` rows has its test in the `TEST FIRST` of the task it names, with one match each in `.bkit/core/engine/tools/instructions.test.ts`, and all of them pass.
  - The one `Documentation Updates` row (`docs/testing.md`) is done.
  - `docs/observability.md` does not apply, because no error path changed.
- Out of scope, proposed separately (not gaps; none is named by a DONE WHEN):
  - No test pins that `decisions apply --by=headless` leaves a `forbids it` item unanswered.
  - The `forbids it` bullet lists no options, unlike the unfixable-gap line.
  - The `docs/testing.md:1011` row names only the group 1 guard.
  - The open LOW challenge deferrals (`docs/deferrals.jsonl`, keys `1151-rules-say-workflow-challenge-low-*`).
- No new bug or flaky test was found, so nothing was appended to `docs/failures.jsonl`.

## Identified Gaps Log

Gap count: 1 (one integration seam between group 3 TASK 6 and group 4 TASK 9 / TASK 11)
INTEGRATION: TASK 6 (group 3, the Decision Pause item writer) and TASK 9 / TASK 11 (group 4, the opt-out guard) disagree on where the file and rule go. The guard in the three build carriers (`gate-opt-out-forbidden`, `.bkit/instructions.md:9288`; `bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-gaps-remediate.md:103`) adds an opt-out only when `bkit decisions answers` lists a `Fix now` by `owner` with the step's own `fixTask`, "titled with that exact file and rule". `bkit decisions answers` takes `title` from the `**Q{n} — {title}:**` header (`.bkit/core/engine/commands/workflow/decisions.ts:13`). But the item rules in `.bkit/core/workflows/bkit-build.md:212-214` say "Title each item `Task {N}` from its `TASK {N}` gap line", and the `forbids it` bullet (`` `forbids it` gap: hard blocker; one file and rule; `Fix now` adds opt-out. ``) never says the file and rule go in the title; the gap's `BLOCKED — Gap {N}: {name} — {rule} forbids it` reason is added to the item body (:209-210), not the title. An orchestrator that follows the title rule writes `Task {N}`, so the owner's `Fix now` is refused in Step 7 and logged `BLOCKED — TASK {M}: … — Fix code not gates forbids it`, which is the exact outcome TASK 9's DONE WHEN says must not happen. Close it with the plan's own decision (TASK 11: the title names the exact file and rule): make the `forbids it` bullet at `bkit-build.md:214` say the item's title names that one file and rule (for example `Task {N} [{file}: {rule}]`), mirror the local entry at `.bkit/instructions.md:10501`, update the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, fit the words by trimming inside the workflows ceiling (56709, never raise), then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
