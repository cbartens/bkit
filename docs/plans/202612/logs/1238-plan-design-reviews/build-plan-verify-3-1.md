Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 8, 9, 10, 12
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

- Tasks 8, 9, 10, and 12 satisfy their `DONE WHEN` criteria against the group 3 diff (`build-diff-3-1.md`), with `dist/` fresh (`pnpm bkit:check:dist` exit 0) and word ceilings passing (`pnpm bkit:text:ceiling check`: prompts 86042, workflows 58507).
- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 6 planned tests across Tasks 8–12 ran red then passed).
- Decision record `build-decision-1-1.md` records owner acceptance (`Q1: A`) of the plan review.
- Targeted unit checks run: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` (58 passed), `.bkit/core/engine/tools/instructions.test.ts` (149 passed), `.bkit/core/engine/render/trackers.test.ts` (108 passed, 2 snapshot failures on `bkit-design.none.txt` and `bkit-plan.none.txt`), and dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (reported 2 local-entry mismatches for `bkit-design.md:487`).
- Task 11 partially landed: `--key='{FINDING_KEY}'`, `--why='{CHECK_WHY}'`, and `--run='{CHECK_RUN}'` are single-quoted in `.bkit/core/workflows/bkit-plan.md:457` and `.bkit/core/workflows/bkit-design.md:489, 520`, and `.bkit/core/engine/commands/workflow/review.ts:878` scrubs both `target.key` and `key` with `scrubSecrets(..., ctx.cwd)` (rebuilt into `dist/commands/workflow/review.js`). However, `.bkit/instructions.md` was not updated for `bkit-design.md:487` (`#### bkit-design`) or the shared clause `### workflow-review-check-record` (carried by `bkit-build`, `bkit-design`, `bkit-plan`), so `pnpm instructions:sync` inside `bkit:generate` reverted `.bkit/core/workflows/bkit-plan.md:455` and `.bkit/core/workflows/bkit-design.md:518` (removing the single-quote escaping rule) and exited 1 before `pnpm bkit upgrade` and render snapshot refresh — leaving both source workflow lines missing the escaping rule and drifted from the render snapshots and all five host mirrors.

## Identified Gaps Log

TASK 11: `.bkit/instructions.md` was not updated for `bkit-design.md:487` (`#### bkit-design`) or shared clause `workflow-review-check-record` (carried by `bkit-build`, `bkit-design`, `bkit-plan`), so `pnpm instructions:sync` during `bkit:generate` reverted `.bkit/core/workflows/bkit-plan.md:455` and `.bkit/core/workflows/bkit-design.md:518` (dropping the `'`→`'\''` single-quote escaping rule required by Task 11 DONE WHEN) and exited 1 before `upgrade` and render snapshots ran — leaving `bkit-plan.md:455` and `bkit-design.md:518` missing the escaping rule and drifted from `.bkit/core/engine/render/__snapshots__/bkit-{plan,design}.none.txt` (`trackers.test.ts` fails 2 snapshot tests) and all five host mirrors; update `.bkit/instructions.md` (`#### bkit-design` for line 487 and a `bkit-design`/`bkit-plan`-scoped clause for the single-quoted escaping wording while keeping `bkit-build` unchanged), then run `pnpm instructions:sync`, `pnpm bkit upgrade`, and refresh render snapshots — Fixable: true
