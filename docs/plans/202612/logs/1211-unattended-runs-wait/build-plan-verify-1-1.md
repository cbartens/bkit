Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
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

None

## Notes

- **Diff scope (`partial diff coverage`):** `build-diff-1-1.md` reports `partial diff coverage` across `f89c427785ffe12ce8a967bd26b1c615303bead2...HEAD` because `dev` (`ae6295328`, including `#1300`) was merged mid-Group 1. All Group 1 (Tasks 1–4) deliverables were verified against the current worktree files and the `ae6295328..HEAD` diff.
- **Decision records & protected edits:** `bkit decisions answers --file=docs/plans/202612/logs/1211-unattended-runs-wait/build-decision-1-1.md` confirms Q1 (`Plan review`) accepted by `owner` (`assumed: false`). Owner approval Q184 A (`https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594`) covers every sensitive/generated file modified in `ae6295328..HEAD` (including `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, `.bkit/core/prompts/bkit-utility-update-tracker.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/workflows/bkit-*.md`, `.bkit/core/.bkit/workflows.md`, `.agents/rules.md`, `.bkit/core/.bkit/cli.md`, `.bkit/cli.md`, rendered mirrors, `.bkit/version` hashes for changed files only, and compiled `dist/commands/workflow/{decisions,issues,workflows}.js`). Deviation `publish=false` respected.
- **Text ceiling check:** `git diff f89c427785ffe12ce8a967bd26b1c615303bead2...HEAD -- ':(glob)**/bkit-text-ceiling.json'` shows raises for `rules` (5844) and `prompts` (86571) both carrying `reason` updates from the merged `dev` baseline (`git diff ae6295328...HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty). `pnpm bkit:text:ceiling check` passed (`ok — rules 5844, prompts 86571, workflows 58512`).
- **Test-first audit (`build-tests-green-1-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All 20 planned `TEST FIRST` tests transitioned `red` → `passed`. Inspection of `d7b1c45ad..9ce496824` on `.bkit/core/engine/commands/workflow/workflows.test.ts` confirms all 20 recorded test blocks are intact (only helper fixtures outside recorded blocks were aligned with `open-decision.ts` / `#1300` `managedRunFor` plus one extra test covering `why: rerun` and unbound/CI manager rejection).
- **Task 1 (`issues.ts`, `issues.test.ts`):** Exports `QUESTION_LABEL = "bkit:question"`, supports `--question=on|off`, keeps the phase label, clears `bkit:failed` and `next:*`, maps Linear/Jira `trackerState` to `states.review`, clears `bkit:question` on `--phase`, `--failed=on`, and `--next`, and rejects conflicting `--question=on` combinations with exit 2 (`EXIT.USAGE`).
- **Task 2 (`workflows.ts`, `workflows.test.ts`):** Generalizes `writeFailedLabels` into `writeWorkflowLabels` shared by `failVerb` and `handoverVerb`; adds `--question`, `--no-comment`, `--issue`, and `--label` to `workflows handover`; writes `bkit:question` and `review` state on `--post --question`, emits `add`/`remove`/`labels`/`trackerState`/`labelsWrite` (`labels: null` on failed read), deduplicates comments via `question-handover` `engine-action` key and `--no-comment` while restoring `bkit:question`, leaves Failure Path handovers without `bkit:question`, and drops `bkit:question` in `failVerb`.
- **Task 3 (`workflows.ts`, `decisions.ts`, `workflows.test.ts`):** Adds read-only `workflows waiting` with all planned flags and `{ waiting, answered, workflow, fid, issue, question, handover }` output; resolves the actual `IN_PROGRESS` pause preferring the feature worktree over stale main records; enforces `decisionItems`, `whoMayAnswer`, `#1300` `managedRunFor`, and skips `why: rerun`, automatic stops, incomplete, unauthorized, or unrelated answers; appends `### Waiting on open question` to `--summary-file` and exits 1 without `--check-answered` (0 for `DONE`/`FAILED` or `--check-answered`) without mutating `status.jsonl`; updates `decisions.ts` exit 4 help text to `headless → handover with bkit:question`.
- **Task 4 (`.bkit/instructions.md`, rules, tracker utility, workflows, catalogs, `.agents/rules.md`):** Updated and retired prior versions of `tracker-next-labels`, `tracker-workflow-labels`, `tracker-failure-label`, and `workflow-labels`; synced across `.bkit/core/.agents/rules.md`, all six `.bkit/core/workflows/bkit-*.md`, and `.bkit/core/prompts/bkit-utility-update-tracker.md` (preserving `bkit:question` in `REVIEW_STATE` without `next:*`); aligned `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/workflows.md`; rendered `.agents/rules.md` via this worktree's `upgrade`.
- **Checks run (unit tier + static):** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with empty output (clean sync); `pnpm exec vitest run .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts` passed 4/4 test files, 470/470 tests (`issues.test.ts` 120, `workflows.test.ts` 189, `instructions.test.ts` 152, `rules-sync.test.ts` 9).

## Identified Gaps Log

None
