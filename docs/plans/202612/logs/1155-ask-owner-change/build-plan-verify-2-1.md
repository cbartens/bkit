Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Full Group 2 verification (attempt 1) against `build-diff-2-1.md`, `build-brief-2-1.md`, `build-plan-tests-2-log.md`, `build-plan-tasks-2-log.md`, `build-tests-green-2-1.md`, and `build-decision-2-1.md`.

- **Test-first audit (`build-tests-green-2-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All 8 planned tests across Tasks 5–9 went red before code and passed after, with no `Taken over`, `Updated tests`, or `Already landed` entries.
- **Decision record (`build-decision-2-1.md`):** `bkit decisions answers` reports `status: "DECIDED"`, Q1 `Accept` by `owner` (`assumed: false`, `approvedSensitive: null`).
- **Checks run (all green):**
  - Vitest unit suite (`pnpm bkit:test:file` on `.bkit/core/engine/commands/workflow/context.test.ts`, `plans.test.ts`, `open-decision.test.ts`, `decisions.test.ts`, `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`): 6 files, 712 tests passed.
  - Vitest render unit tests (`pnpm bkit:test:file` on `.bkit/core/engine/render/hosts.test.ts`, `trackers.test.ts`): 2 files, 263 tests passed.
  - Static checks: `pnpm bkit:text:ceiling check` passed (`rules 5838, prompts 88012, workflows 57676`; `scripts/gate/bkit-text-ceiling.json` unchanged), `pnpm bkit:check:dist` exited 0, `node dist/cli.js check` reported `0 write(s) would occur.`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no drift, and `node dist/cli.js ci prose` passed with 0 errors across the 4 changed core workflow/prompt files.
- **Satisfied tasks (6, 7, 8):**
  - **TASK 6:** `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` (and `dist/`) matches `**Sensitive-file changes**:` alongside `**Sensitive-file changes:**` and `Sensitive-file changes:` outside inline code spans (`maskInlineCode`), retains loose multi-item bullet lists across blank lines until a closing note or non-list terminator, strips inline `. Accept approves ...` / `` . `Accept` approves ... `` / `. Accept the plan...` notes, and enforces owner-only `whoMayAnswer` / `applyRecommendations` while allowing generic backticked mentions.
  - **TASK 7:** `sensitiveFileChanges` (`context.ts`) and `extractSensitiveChanges` (`plans.ts`) share `breakingChangesLines` (`/^breaking changes\b/i`) and `isBreakingChangesConfirmed`, skip HTML comments and fenced code blocks, match case-insensitive optional bold before or after the colon, preserve intro-plus-bullets and loose lists while stopping before `Human Confirmation`, horizontal rules, checkboxes, and sibling bullets on bulleted labels, and collect all entries before `Human Confirmation` (compiled `dist/` matches). Minor edge note (not blocking Task 7): if a plan has two separate `**Sensitive-file changes:** None.` blocks before `Human Confirmation`, `extractSensitiveChanges` joins them as `"None.\nNone."`, which does not match single-line `SENSITIVE_NONE`.
  - **TASK 8:** `.bkit/core/workflows/bkit-build.md` **Open decision** step 4 re-runs Step 4's `plans summary` block when `from = plan` and `questions = 0` to restore `CHECK_FIRST`, `SENSITIVE_CHANGES`, and `SENSITIVE_CONFIRMED` before step 5's `questions = 0` rewrite, synced across `.bkit/instructions.md`, host mirrors, and `bkit-build.none.txt` within the `57676` workflow word ceiling.
- **Unsatisfied tasks (5, 9 — shared fixable prompt regression):**
  - `briefText` in `.bkit/core/engine/commands/workflow/context.ts` and `.bkit/core/prompts/bkit-build-plan-tests.md:96` satisfy their requirements.
  - However, the edits to `.bkit/core/prompts/bkit-build-plan-tasks.md:106` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:111` dropped `and take the next task.` / `and take the next gap.` (leaving broken comma splices `..., Proceed only when...`), removed the next-item control-flow instruction on blocked sensitive-file edits, and dropped both prompts from the `sensitive-file-blocked` shared clause in `.bkit/instructions.md:9758` (and all 5 host mirrors). Restoring `, and take the next task.` / `, and take the next gap.` while trimming redundant words (e.g. dropping `for that file` as `bkit-build-plan-tests.md` did and tightening non-clause prose) keeps `prompts` within the `88012` ceiling and restores the shared clause carriers.

## Identified Gaps Log
TASK 5: `.bkit/core/prompts/bkit-build-plan-tasks.md:106` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:111` (plus `.bkit/instructions.md:9758` and rendered host mirrors) deleted `and take the next task.` / `and take the next gap.` leaving broken comma splices (`, Proceed only when`), dropping the next-item control-flow directive, and ejecting both prompts from the `sensitive-file-blocked` shared clause in `.bkit/instructions.md`; restore `, and take the next task.` / `, and take the next gap.` and re-sync `.bkit/instructions.md` and mirrors within the 88012 prompt word ceiling — Fixable: true
TASK 9: `.bkit/core/prompts/bkit-build-plan-tasks.md:106` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:111` (plus `.bkit/instructions.md:9758` and rendered host mirrors) share the same broken `, Proceed only when` sentence splice, missing `, and take the next task.` / `, and take the next gap.` control-flow directive, and lost `sensitive-file-blocked` shared-clause carriers from the prompt edit — Fixable: true
