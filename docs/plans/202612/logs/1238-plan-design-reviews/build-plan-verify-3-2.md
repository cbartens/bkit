Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8, 9, 10, 11, 12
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

- `docs/plans/202612/logs/1238-plan-design-reviews/build-plan-verify-3-1.md` — `CONCERNS` (1 fixable gap on TASK 11: `.bkit/instructions.md` was not updated for `bkit-design.md:487` or `workflow-review-check-record`, causing `pnpm instructions:sync` in `bkit:generate` to revert the single-quote escaping wording in `bkit-plan.md:455` and `bkit-design.md:518` and exit before `upgrade` and render snapshot refresh).
- `docs/plans/202612/logs/1238-plan-design-reviews/build-plan-gaps-remediate-3-1-log.md` — `PASS` (Fixed: 1).

## Notes

- All five Group 3 tasks (Tasks 8, 9, 10, 11, and 12) satisfy their `DONE WHEN` criteria against the group diff (`build-diff-3-2.md`) and current codebase:
  - **TASK 8:** `maskInlineCode` (`ANY_SPAN`) masks inline code spans in `extractInlineFields` and `stripTitleFields` (`.bkit/core/engine/commands/workflow/review-findings.ts:199-227`) without corrupting offsets or rejecting valid/legacy reports.
  - **TASK 9:** Shared `evaluateStaleRejectedChecks` (`.bkit/core/engine/commands/workflow/review-findings.ts:990-1030`) is wired into both `status.ts` `route()` (`:384-389`) and `review.ts` (`:511-517`).
  - **TASK 10:** `deriveFindingStatuses` (`.bkit/core/engine/commands/workflow/review-findings.ts:1111-1115`) records matching current-round checks in `validRoundCheckKeys` before skipping `staleIds` binding, aligning `review open` (`needsValidation`, `overBudget`, `unsettled`) with `review check` (`EXIT_BUDGET_SPENT`).
  - **TASK 11:** `.bkit/core/workflows/bkit-plan.md:455,457` and `.bkit/core/workflows/bkit-design.md:487,489,518,520` single-quote `--key='{FINDING_KEY}'`, `--why='{CHECK_WHY}'`, and `--run='{CHECK_RUN}'` with the `'`→`'\''` escaping rule; `.bkit/instructions.md` (`workflow-review-check-record` narrowed to `bkit-design`, `bkit-plan`; `#### bkit-design` updated), `.bkit/core/engine/render/__snapshots__/bkit-{plan,design}.none.txt`, and all five host mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.agents/skills/`, `.agents/plugins/bkit/skills/`) are synced (`node dist/cli.js check`: 0 writes would occur); `review.ts:878` scrubs both `target.key` and `key` with `scrubSecrets(..., ctx.cwd)` on `EXIT_KEY_MISMATCH`.
  - **TASK 12:** `extractSectionTitle` (`.bkit/core/engine/commands/workflow/review-findings.ts:491`) absorbs trailing `[.!?]*` after the closing `**` and tolerates single `*` inside bold leads.
- Test-first audit (`build-tests-green-3-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 6 planned tests across Tasks 8–12 ran red then passed).
- Plan currency (`build-plan-current.md`): `Verdict: PASS`, `Affected: 0`.
- Decision record `build-decision-1-1.md` (`bkit decisions answers`): `DECIDED`, Q1 Plan review accepted by `owner` (`assumed: false`).
- Checks run (1-min load 4.48–4.78 < 10):
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (no drift).
  - `pnpm bkit:check:dist` — exit 0 (`dist/` fresh).
  - `pnpm bkit:text:ceiling check` — exit 0 (`prompts 86042, workflows 58507`, `bkit-text-ceiling.json` unchanged).
  - `node dist/cli.js check` — exit 0 (`0 write(s) would occur`, 0 blockers).
  - Targeted Vitest unit suite (`pnpm bkit:test:file` on `.bkit/core/engine/commands/workflow/review-findings.test.ts`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/commands/workflow/review.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/trackers.test.ts`): 7 test files passed, 924 tests passed.
- Non-blocking observation: `.bkit/instructions.md` under `#### bkit-build` contains `Record the check with \`--evidence-file\` per file and omit \`--run\` when \`--basis=read\`:` twice (lines 11207 and 11304); `instructions.ts` and all 149 `instructions.test.ts` checks pass cleanly.

## Identified Gaps Log

None

