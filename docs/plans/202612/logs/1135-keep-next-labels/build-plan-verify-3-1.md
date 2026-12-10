Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 7, 8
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

- Mode `Group`, judged against `build-diff-3-1.md` and the latest brief `build-brief-3-2.md` (no `Deviations` section; it drops the 3-1 sentence allowing a `gh` add/remove write in Task 10).
- Ran `pnpm exec vitest run` on `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/commands/workflow/issues.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`: 4 files, 875 tests passed. All nine `TEST FIRST` tests are present and passing; the test-first audit (`build-tests-green-3-1.md`) has `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, no `Updated tests` or `Already landed` section.
- Task 7 satisfied: the build Failure Path route (`.bkit/core/workflows/bkit-build.md`, rendered snapshot `bkit-build.none.txt`) has the exit 6 retry, shared with ship through the new `workflow-failure-next-step-refused` clause. Ship's line lost the clause "an unsubstituted placeholder included; no other usage error shares it".
- Task 8 satisfied: every close `--next` write in design, plan, build (held and PR) and debug runs `issues fetch` first and passes `{LABEL_FLAGS}`, using the new `workflow-close-labels-reread` / `workflow-close-labels-hold` clauses. `{OUTBOX}` is held before close in all four.
- Task 9 engine, utility, `.agents/rules.md` **Tracker failure label**, `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/trackers.md` are done, but the `workflow-labels` clause that DONE WHEN also names still says the failure clears `next:*` (gap logged).
- Task 10: engine prints `labels: null` with `add` / `remove`, the `workflow-labels-transition` clause and the three `trackers.md` cells are done. The clause text does not repeat "then apply state and board". The per-tracker **Labels** fallback chain still writes state and board, so this is not logged as a gap. The `/bkit-auto` Failure Path still omits label writes on `labels: null` (gap logged).
- Taken over (judged against Task 9 DONE WHEN, both match): `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" (tokenless non-debug keeps `next:ship`, debug target replaces it with `next:debug`, a token-holding non-debug failure clears it); `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" (`--failed=on` keeps `next:build`, Linear write names no `next:build`).
- Decision records: `build-decision-1-2.md` (owner, 2026-12-10, `Fix now` on Q1 / Task 9 and a best-effort read on Q2 / Task 10) directs Tasks 9 and 10; it accepts label conflicts, not the two gaps. `build-decision-1-1.md` concerns groups 1-2 only.
- Outside the tasks, made to fit the word and header ceilings: the `workflow-labels` clause dropped "beside phase" and "Keep `bkit:auto` (cloud opt-in)", and the shared **Limits** clause dropped "in fenced routing blocks below" (and build's "`bkit counters max --point=` reads a limit alone"). `scripts/gate/bkit-text-ceiling.json` was lowered by hand (56696 -> 56675). The `retired` lists in `.bkit/instructions.md` gained about ten drafts that never shipped.

## Identified Gaps Log

TASK 9: the shared `workflow-labels` clause (`.bkit/instructions.md:5866`, carried into every workflow's **Labels** line, e.g. `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-auto.md`) still says "Failure adds `bkit:failed`, plus `next:debug` for `/bkit-debug`, else clears `next:*`" with no pre-lock exception, while DONE WHEN names this clause as one that must say a failure before the lock keeps the waiting `next:*`; a draft with "(kept before the lock)" was retired to fit the text ceilings, so every workflow header now contradicts the engine and `.agents/rules.md` **Tracker failure label** — Fixable: true
TASK 10: `.bkit/core/workflows/bkit-auto.md:87` (auto Failure Path step 2, the `issues labels --write --failed=on` route) still says "null `labels`: omit label writes", and the `workflow-labels-transition` clause carriers exclude `bkit-auto`, so after a failed engine read the printed `add` = ["bkit:failed"] is never applied; DONE WHEN requires that a failed read never skips the rule's label changes on any Failure Path — Fixable: true
