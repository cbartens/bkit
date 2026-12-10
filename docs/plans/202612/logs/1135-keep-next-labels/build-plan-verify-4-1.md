Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 11, 12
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

- Mode `Group`, judged against `build-diff-4-1.md`. The brief has no `Deviations` section.
- Test-first audit `build-tests-green-4-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. All four Task 11-13 `TEST FIRST` tests went red then green.
- Checks run here: `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` → 3 files, 615 tests passed. `node scripts/gate/bkit-text-ceiling.mjs check` → ok, workflows 56663 (exactly at the lowered ceiling). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry-run) → exit 0, nothing to sync.
- TASK 11 satisfied: `.bkit/core/workflows/bkit-auto.md` Failure Path step 2 now does one MCP read and writes `{LABELS_OUT}` = labels read plus `add` minus `remove` in the GitHub / Linear / Jira fallbacks; `[{LABELS}]` and "null `labels`: apply `add`/`remove`" are gone; the Linear and Jira fallback clauses now exclude `bkit-auto` as carrier. Mirrors updated. Observation, not a gap against this DONE WHEN: auto names no branch for a failed MCP read (it passes no `--label`, so it has no snapshot); decision `1135-unknown-labels-write-rule-adds-only` would make that `add` alone, which Task 11's "never `add` on its own" wording appears to contradict. Left for the holistic verify or challenge round.
- TASK 12 satisfied: `.bkit/core/.bkit/workflows.md:1453` and `.bkit/workflows.md:1453` state `labels: null` with `add` / `remove` whether or not `--label` was passed, one MCP read, labels read plus delta, else Step 1 snapshot plus delta; "Omit fallback label writes" and "has no supplied `--label` snapshot" are gone. `docs/knowledge.jsonl` has a same-key row for `tracker-fallback-replacement-needs-authoritative-labels` with the corrected remediation (no `status` field, which `.bkit/jsonl.md` reads as `ACTIVE`).
- TASK 13 not satisfied (one gap, logged below): the phase-start writes in design, plan, build, debug and ship now carry "Null → keep `--label`." (new clause `workflow-phase-start-labels-null`), and the clause names an empty-snapshot branch, but see the coordinator check 2 below.
- Coordinator check 1, wording cut from `.bkit/core/workflows/bkit-build.md` ("Steps 1–6 omit `NEXT_STEP`.", "regardless of the step number", and the "Use the failed step's actual outcome ..." paragraph): no gap, no behaviour lost. Evidence: `NEXT_STEP` is assigned only by the "Code failure: `NEXT_STEP` = `/bkit-debug {FID}`." lines at `.bkit/core/workflows/bkit-build.md:732`, `:819`, `:917`, `:1004`, `:1119`, `:1197`, `:1249`, `:1281`, all after `## Group Loop — Steps 7-9` at `:724`; no Step 1-6 section (`:1`-`:723`) assigns it, so a prerequisite refusal holds none and line `:146` ("Drop `--next-step` when `NEXT_STEP` is not held.") drops the flag. Line `:143` still routes Steps 7–14 code, test, gate, challenge, verify and CI failures to `/bkit-debug`; line `:145` still omits `NEXT_STEP` for blocker, missing-plan, lock, auth and argument failures, now with no step qualifier, so it still applies at any step. The exit-6 route at `:154` still clears a literal `{NEXT_STEP}` and reruns without the flag. In the engine (`.bkit/core/engine/commands/workflow/workflows.ts:595`-`597`) a failure with no `/bkit-debug` target adds no `next:debug`. The removed paragraph restated those routes, and its last sentence ("Keep the recorded error ... unchanged") was a change instruction with no runtime effect. No test asserted the removed text (`git grep` over `*.ts` / `*.md` / `*.json` / `*.txt` finds it only in this run's logs).
- Coordinator check 2, decision `1135-unknown-labels-write-rule-adds-only` against the new clause: gap. "else `add` alone" points at the printed `add`, which for a `/bkit-debug` target with no snapshot is [`bkit:failed`, `next:debug`] (`workflows.ts:591`-`606`). But the parenthetical "(`bkit:failed`)" reads as the full content of `add`, so an agent can write `bkit:failed` alone and drop the `next:debug` the decision and the Task 13 DONE WHEN require. It is also wrong for close writes, where `add` holds a `next:*` label and no `bkit:failed`. The retired lines in `.bkit/instructions.md` show the gloss was shortened from "(`bkit:failed`, `next:debug`)", probably to fit the text ceiling. Removing the gloss closes the gap and shortens the text.
- Decision `1135-unknown-labels-write-rule-adds-only` (build-decision-1-3.md) and the earlier `label-read-failure-applies-rule-delta` have no row in `docs/decisions.jsonl` (`git grep` finds them only in the plan, briefs and the knowledge row). No group 4 DONE WHEN requires that row, so it is not logged as a gap here.
- Decision records read: build-decision-1-1.md, build-decision-1-2.md, build-decision-1-3.md. None accepts the logged gap.

## Identified Gaps Log

Gaps: 1
TASK 13: `.bkit/instructions.md` clause `workflow-labels-transition` (and its carriers, the **Labels fallback** bullet in `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` plus mirrors) and `.bkit/core/.bkit/workflows.md:1453` — the empty-snapshot branch reads "else `add` alone (`bkit:failed`)", glossing the printed `add` as `bkit:failed` only; owner decision `1135-unknown-labels-write-rule-adds-only` (build-decision-1-3.md) and the Task 13 DONE WHEN require "`bkit:failed`, plus `next:debug` where the rules name it", and `workflows fail` prints `add` = [`bkit:failed`, `next:debug`] for a `/bkit-debug` target with no snapshot (`.bkit/core/engine/commands/workflow/workflows.ts:591`-`606`), while on a close write `add` carries no `bkit:failed` at all — fix: make the branch name the printed `add` without an incomplete gloss (e.g. "else the printed `add` alone"), which also shortens the text under the 56663 workflows ceiling; sync with `pnpm instructions:sync`, regenerate mirrors — Fixable: true
