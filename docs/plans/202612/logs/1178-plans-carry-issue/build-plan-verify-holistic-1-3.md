Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3. The plan has 3 groups: group 1 holds tasks 1 and 2, group 2 holds task 3, and group 3 holds tasks 4, 5 and 6.

## Integration Gaps

0. The three groups work together:

- One clause, three rounds of edits. Group 1 (task 1), group 2 (task 3) and group 3 (task 4, then the gap remediation) all rewrote the same `### plan-out-of-scope` text block in `.bkit/instructions.md`. The final text still holds every phrase that each group's test asserts: `issue's `Out of Scope` section`, `word for word` and `` `Exempt` row `` (task 1), a sentence starting "Copy each item of the issue's" with `except` and "belongs in the runbook" (task 3), and `pulled in`, "names what needs it", "`pulled in` row is not `Exempt`" and "no `docs/deferrals.jsonl` row" (task 4). The original text is still in the `retired` block, which task 1's test checks. All three `describe` blocks pass against the final text.
- The writer and the checker agree. The clause tells the plan writer to keep a `pulled in` row (group 3, task 4). Step 11 of `.bkit/core/prompts/bkit-plan-scope-check.md` (task 6) accepts a row that is `Exempt`, or `pulled in` naming what needs it, and still reports other required work parked out of scope as `CRITICAL`. The old step-11 text is gone from every source and mirror. The search exited 1, and the same search on the new text found all seven copies.
- The template, the parser and triage agree on the row shape. `.bkit/core/docs/templates/bkit-plan.md` and `docs/templates/bkit-plan.md` give the `pulled in` row form: the `Why` cell (column 2) reads `pulled in` and names what needs it. `outOfScope` in `.bkit/core/engine/commands/workflow/plan-blocks.ts:281` reads cells by position, not by header text, so the new header `Why `Exempt` or `pulled in`` breaks nothing. `declaredItems` in `.bkit/core/engine/commands/workflow/ledgers.ts:2872` skips a row whose column 2 matches `\bpulled in\b`, and `dist/commands/workflow/ledgers.js` carries the same skip. Outside test fixtures, no engine, `dist` or script code reads the old header text.
- The installed copies match the sources after all three groups. `pnpm tsx .bkit/core/engine/cli.ts check` reports `0 write(s) would occur`, 0 blockers and 14 advisories. The final clause sentence is in the 4 carrier prompts and in all 20 host copies (`.agents/plugins/bkit/agents/`, `.claude/agents/`, `.cursor/agents/`, `.opencode/agents/`, `.codex/agents/*.toml`). The shortened `plan-review-mark-fix` wording from the owner-directed fix is in `bkit-plan-review-1`, `bkit-plan-review-2` and `bkit-plan-scope-check`, in the sources and every mirror. Its old wording remains only in the clause's `retired` block in `.bkit/instructions.md`. The step-4 `replace-pending` sentence "via `Edit` as content becomes available" is back in the scope-check source and all five mirrors.
- Other prompts that read `Out of Scope` do not conflict. Searching `.bkit/core/workflows`, `.bkit/core/prompts` and `.bkit/core/docs/templates` for `Exempt` finds only the four clause carriers, the template, `ledgers.ts` and `bkit-ship-deferred-sweep` (whose `Exempt Deferrals` is a different meaning). No build prompt tells agents to avoid every item listed under `Out of Scope`, so a `pulled in` row that reaches build agents through `BRIEF_SECTIONS` (`.bkit/core/engine/commands/workflow/context.ts:1045`) tells them nothing that contradicts its runbook task.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): PASS, tasks 1 and 2. The plan had only group 1 at that point.
- `build-plan-verify-holistic-1-2.md` (holistic attempt 2): PASS, tasks 1, 2 and 3. The plan had 2 groups at that point.
- Group reports: `build-plan-verify-1-1.md` PASS, `build-plan-verify-2-1.md` PASS, then four group 3 attempts. `build-plan-verify-3-1.md` (CONCERNS, 2 task 4 gaps: the plan template and triage `declaredItems`) and `build-plan-verify-3-2.md` (CONCERNS, 1 task 4 gap: scope-check step 11, which became TASK 6 through `build-decision-1-2.md`). Then `build-plan-verify-3-3.md` (CONCERNS, 1 task 6 gap: steps 4 and 14 were split off two shared clauses), which the owner-directed fix closed (status row `owner-directed-fix`, commit `f6379bb59`). Finally `build-plan-verify-3-4.md` PASS for tasks 4, 5 and 6. All four earlier group 3 gaps are still closed at HEAD `d148bdb53`.

## Notes

- Checks rerun in this attempt at HEAD `d148bdb53`, with output under `tmp/`:
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0 with no output, so nothing is left to sync (`tmp/verify-h3-instructions-report.txt`).
  - `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts`: exit 0, 134/134 passed (`tmp/verify-h3-instructions-test.txt`).
  - `pnpm bkit:test:file .bkit/core/engine/commands/workflow/ledgers.test.ts`: exit 0, 158/158 passed. That count includes "triage does not count a pulled in Out of Scope row as a declaration" (`tmp/verify-h3-ledgers-test.txt`).
  - Affected-file integration checks, all exit 0: `instructions-coverage.test.ts` 29/29, `instructions-sources.test.ts` 23/23 and `plan-blocks.test.ts` 37/37 (`tmp/verify-h3-*.txt`).
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79479, workflows 56709`, exit 0 (`tmp/verify-h3-ceiling.txt`).
  - `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, `0 write(s) would occur`, 0 blockers (`tmp/verify-h3-bkit-check.txt`).
- TASK 1: `DONE WHEN` met. The sync report is clean, the new case and the rest of the file pass, and the ceiling check prints ok. `scripts/gate/bkit-text-ceiling.json` now differs from `dev` (prompts 79487 → 79479). That is no gap. Task 1 itself was word-neutral (holistic attempt 2 found the file unchanged after groups 1 and 2). The lowering came later from group 3's net word cut: the gap remediation went to 79483, then the owner-directed fix to 79479. `check` exits 1 when a total sits below its ceiling (`scripts/gate/bkit-text-ceiling.mjs:5`), so a `lower` is required after a net cut. Task 6's `DONE WHEN` forbids only a `raise`, and nothing was raised.
- TASK 2: `DONE WHEN` met. `git grep -l "Plan work is in scope by default"` lists the four prompts and their 20 host copies, plus `.bkit/instructions.md` and the task 1 test, and every copy holds the final sentence. `bkit check` reports no drift, and the ceiling check is ok. The `docs/testing.md` row for `instructions.test.ts` names the clause, its four carriers and the retired text.
- TASK 3: `DONE WHEN` met in substance under the final text. The copy sentence carries the `except` carve-out, which group 3 changed to a `pulled in` row by the owner's direction (b) in `build-decision-1-1.md` Q1. "Required parked work belongs in the runbook" is still there. The sync reached all four prompts, and the ceiling check is ok.
- TASK 4: `DONE WHEN` met. Every issue item is copied word for word, as an `Exempt` row or as a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt` and has no `docs/deferrals.jsonl` row. Required parked work stays in the runbook. The text is in the four prompts and every mirror, the whole test file passes (the round 1 test included), and the ceiling check is ok.
- TASK 5: `bkit decisions answers --file=docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-1.md` shows Q2 answered Accept, by owner, `assumed: false`. Its `DONE WHEN` (the owner has chosen) is met, and nothing was built for it. Decision row `1178-plans-carry-issue-task-5-security-nongoal-accepted` and the open `needs-decision` deferral `1178-plans-carry-issue-challenge-security-nongoal-exempt` record the choice.
- TASK 6: `DONE WHEN` met. Step 11 is in the source and all five mirrors. A second report run shows nothing left to change. `instructions.test.ts` passes whole, task 4's test included, and the ceiling check prints ok with no `raise`. Words are offset by the shared `plan-review-mark-fix` cut, which keeps the meaning. `bkit decisions answers` on `build-decision-1-2.md` shows Q1 Fix now with `fixTask` 6.
- Owner-directed fix (status row `owner-directed-fix`, commit `f6379bb59`): it restored the shared step-4 and step-14 sentences in `bkit-plan-scope-check` and shortened `plan-review-mark-fix` at its home. Both changes are confirmed in the sources and mirrors (see Integration Gaps). The owner directed this outside the plan's tasks, so it is judged as the owner's instruction and is no gap.
- Derived Test Matrix:
  - Row 1 is in task 1's `DONE WHEN`.
  - Row 2 is task 3's `TEST FIRST` and is named again in task 4's `DONE WHEN`.
  - Row 3 is task 4's `TEST FIRST`, covered by its "passes whole" `DONE WHEN`.
  - These three tests exist and pass.
  - Rows 4 and 5 belong to task 5, which the owner accepted. Their tests were never written (see Unproven).
- Unproven: no test-first audit report was supplied with this attempt, so step 8 had nothing to decide. The group 3 reports list two Unproven tests, both belonging to the accepted, unbuilt task 5. The owner answers them at the end of the build:
  - `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows"
  - `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL"
- For the owner's information, not a gap: the gap remediation added "newest text winning" to the clause at the manager's direction. No `DONE WHEN` asks for it, and it repeats the existing `Input dates` rule. `build-plan-verify-3-2.md` already flagged it as advisory.
- For the owner's information, not a gap: `build-decision-1-2.md` Q1 still names `headless` as the answerer, although the owner gave that answer himself. This is already recorded in `docs/failures.jsonl` as `decisions-fix-task-keeps-headless-answerer`.
- The plan has no `Documentation Updates` section. `docs/observability.md` does not apply, because no error path or logging was added. Success Criterion 3 (a dogfood `/bkit-plan` run) is the advisory `Manual Verification` step and gates nothing.
- These uncommitted working-tree changes belong to the orchestrator and were left untouched: `docs/plans/202612/logs/1178-plans-carry-issue/status.jsonl`.

## Identified Gaps Log

None
