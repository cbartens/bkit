Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 3, 4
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

None. This is the first verify of group 1. Earlier in the attempt, the code step logged TASK 5 `BLOCKED` on the text ceiling (`build-plan-tasks-1-log.md`), and a manager-directed fix round ran (`build-plan-gaps-remediate-1-1-log.md`, status row `manager-directed-fix` at 2026-12-10T21:25:56Z, sha `e046a5d03`, departure `plan-task-1-carriers-six-to-three`).

## Notes

- Mode: Group. Judged against `build-diff-1-1.md` and the current worktree at 08bc9b7ef.
- Checks run by this verify (load 4.1-4.4):
  - `pnpm bkit:text:ceiling check`: ok, prompts 79656, workflows 56696.
  - `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, 13 advisories, no drift.
  - `pnpm bkit:test:file` on 9 files: 9 passed, 1042 tests. Files: `templates-content.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `hosts.test.ts`, `trackers.test.ts`, `agent-text-ceiling.test.ts`, `core.integration.test.ts`, `index.integration.test.ts`.
- TASK 1 is judged against the recorded manager direction (status row `manager-directed-fix`, departure `plan-task-1-carriers-six-to-three`), not the plan's "all six" wording:
  - The direction moves the `Smallest change` rule to three carriers: `bkit-design-review-1`, `bkit-plan-generate` and `bkit-plan-review-1`.
  - Each of the three carries the exact approved question in canonical rule order, and `.bkit/instructions.md` `### smallest-change` lists the same three.
  - The row says it is the manager's direction, not an owner answer. No success criterion depends on the three dropped carriers: the challengers get the LOW rule through the shared `challenge-low-no-real-path` clause, and the converter carries `Smallest fix` through its new step 3 bullet.
- Five plan UPDATE lines on `.bkit/core/.bkit/prompts.md` (Tasks 2-5) were reverted by item 9 of the same manager direction, so the file matches its pre-group text. Its catalogue rows describe each agent's scope at a level the new lines do not contradict, so this is not counted as a gap.
- The rest of the TASK 2 work holds:
  - All six forms carry the two new fields: `Smallest fix` and `How it was found`.
  - The issue-shape guide, `templates.md`, audit Step 3 and both converter branches carry them.
  - Test-first audit: `Enforced: true`, the planned test went red then green, 0 gaps, nothing unproven, no `Updated tests` or `Taken over` sections.
- TASK 3 and TASK 4 hold on source inspection:
  - Grill `Q1` comes after the settled-answer lines, and the skip and headless routes are unchanged.
  - The `design-review-1` necessity caveat and its `CONCERNS` verdict line are in place.
  - The plan template's first entry names the four parts.
  - The `plan-generate` `Smallest alternative` rule cites a design or earlier choice, and otherwise asks in open questions.
  - `plan-review-1` raises `CRITICAL` for an unrejected smaller alternative.
- TASK 5 delivery holds apart from the logged gap:
  - Both challengers carry the LOW clause.
  - Rendered copies changed in all five host trees: `.claude`, `.cursor`, `.opencode`, `.codex` and `.agents`.
  - The none-render snapshot is refreshed, and the ceiling check passes.
- Ceiling raise: `scripts/gate/bkit-text-ceiling.json` went up to 79656 / 56696 in commit 08bc9b7ef. Only the caller's brief says the owner made the raise. This verify found no owner-answer row for it in `status.jsonl` or `docs/decisions.jsonl`, so the owner's approval is not confirmed from the files.
- `Derived Test Matrix`: each row's named test exists and passes. Row 2 (`templates-content.test.ts`) is in TASK 2's `DONE WHEN`.
- `Documentation Updates`: every row is done except the `prompts.md` row, which the manager direction reverted (see above).
- No decision records were supplied. No new bugs or flaky tests were found.

## Identified Gaps Log

Gaps: 2
TASK 2: `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters preserve all consumed headings and reference fields` still reads only the three shipped starters (`readShippedIssueForm`, lines 1707-1710); the task's UPDATE line and DONE WHEN ("The updated existing form-structure case passes for all six files with current required/reference assertions retained") require the same case to parse and check the adopted `.github/ISSUE_TEMPLATE/bkit-idea.yml`, `bkit-change.yml` and `bkit-bug.yml` under their current names. The new test checks only the two added fields in those three files, not their headings, required fields and references. — Fixable: true
TASK 5: no recorded fresh built-CLI consumer footprint check showing the updated contracts on all five hosts, and no recorded deepest-local-gate result after the ceiling raise in 08bc9b7ef (the code step's last gate run failed on the ceiling; the fix round ran only eight named test files). DONE WHEN names both. This verify ran `pnpm bkit:text:ceiling check` (ok), `bkit check` from source (exit 0, advisories only) and the nine named test files (1042 passed), but its mandate forbids the build and install a fresh-consumer dogfood needs. — Fixable: true
