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

- Attempt 1: `docs/plans/202612/logs/1211-unattended-runs-wait/build-plan-verify-1-1.md` (`Verdict: PASS`, `Tasks: 1, 2, 3, 4`) followed by Group 1 gate failure in `conventions.test.ts` and remediation in `docs/plans/202612/logs/1211-unattended-runs-wait/build-plan-gaps-remediate-1-1-log.md` (`17388c13b`, `Verdict: PASS`, `Fixed: 1`, `build-group-gate-1-fix` exit 0).

## Notes

- **Diff scope (`partial diff coverage`):** `build-diff-1-2.md` reports `partial diff coverage` across `f89c427785ffe12ce8a967bd26b1c615303bead2...HEAD` because `dev` (`ae6295328`, including `#1300`) was merged into the branch mid-Group 1. All Group 1 (Tasks 1–4) deliverables and remediation commit `17388c13b` were verified directly against `d7b1c45ad..HEAD`, `ae6295328..HEAD`, and the current worktree files.
- **Remediation verified (`17388c13b`):** Removed standard exit code `1` from `workflowsCommand.verbs.waiting.exitCodes` in `.bkit/core/engine/commands/workflow/workflows.ts` while preserving `return EXIT.NO` runtime behavior on unresolved waits without `--check-answered`; rebuilt `dist/commands/workflow/workflows.js`. Verified `pnpm bkit:check:dist` (exit 0), `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (exit 0, clean sync), and `.bkit/core/engine/commands/conventions.test.ts` (16/16 passed). Confirmed `build-plan-gaps-remediate-1-1-gate.log` (`bkit:gate:changed`) ended with `[bkit:gate:changed] every stage passed` (exit 0).
- **Decision records & protected edits:** `node dist/cli.js decisions answers --file=docs/plans/202612/logs/1211-unattended-runs-wait/build-decision-1-1.md` confirms Q1 (`Plan review`) accepted by `owner` (`assumed: false`). Owner approval `"Q184 A"` (`https://github.com/cbartens/bkit/issues/1211#issuecomment-8108080594`, recorded in `build-brief-1-2.md`) covers the modified protected/generated files. Deviation `publish=false` is respected.
- **Text ceiling check:** `git diff f89c427785ffe12ce8a967bd26b1c615303bead2...HEAD -- ':(glob)**/bkit-text-ceiling.json'` shows raises for `rules` (5591 → 5844) and `prompts` (86042 → 86571) both carrying `reason` updates from the merged `dev` baseline (no change in `ae6295328..HEAD`). `pnpm bkit:text:ceiling check` passed (`ok — rules 5844, prompts 86571, workflows 58512`).
- **Test-first audit (`build-tests-green-1-2.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All 20 planned `TEST FIRST` tests transitioned `red` → `passed`. Diff of `d7b1c45ad..HEAD` confirms `issues.test.ts`, `instructions.test.ts`, and `rules-sync.test.ts` are untouched since `plan-tests`, and `workflows.test.ts` preserves all recorded test blocks (helper fixtures aligned outside recorded blocks plus one additive test covering `why: rerun` and unbound/CI manager rejection).
- **Task 1 (`issues.ts`, `issues.test.ts`):** Exports `QUESTION_LABEL = "bkit:question"`, supports `--question=on|off`, retains phase label, clears `bkit:failed` and `next:*`, maps Linear/Jira `trackerState` to `states.review`, clears `bkit:question` on `--phase`, `--failed=on`, and `--next`, and rejects conflicting `--question=on` flags with exit 2 (`EXIT.USAGE`).
- **Task 2 (`workflows.ts`, `workflows.test.ts`):** Shares `writeWorkflowLabels` across `failVerb` and `handoverVerb`; adds `--question`, `--no-comment`, `--issue`, and `--label` to `workflows handover`; writes `bkit:question` and `review` state on `--post --question`, emits `add`/`remove`/`labels`/`trackerState`/`labelsWrite` (`labels: null` on failed read), deduplicates via `question-handover` `engine-action` key and `--no-comment` while restoring `bkit:question`, leaves Failure Path handovers without `bkit:question`, and drops `bkit:question` in `failVerb`.
- **Task 3 (`workflows.ts`, `decisions.ts`, `workflows.test.ts`):** Implements read-only `workflows waiting` with all planned flags and `{ waiting, answered, workflow, fid, issue, question, handover }` output; resolves the actual `IN_PROGRESS` pause preferring the feature worktree over stale main records; enforces `decisionItems`, `whoMayAnswer`, `#1300` `managedRunFor`, and rejects `why: rerun`, automatic `Stop`, incomplete, unauthorized, or unrelated answers; appends `### Waiting on open question` to `--summary-file` and exits 1 (`EXIT.NO`) without `--check-answered` (0 for `DONE`/`FAILED` or `--check-answered`) without mutating `status.jsonl`; updates `decisions.ts` exit 4 help text to `headless → handover with bkit:question`.
- **Task 4 (`.bkit/instructions.md`, rules, tracker utility, workflows, catalogs, `.agents/rules.md`):** Updated and retired prior versions of `tracker-next-labels`, `tracker-workflow-labels`, `tracker-failure-label`, and `workflow-labels`; synced across `.bkit/core/.agents/rules.md`, all six `.bkit/core/workflows/bkit-*.md`, and `.bkit/core/prompts/bkit-utility-update-tracker.md` (preserving `bkit:question` in `REVIEW_STATE` without `next:*`); aligned `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/workflows.md`; rendered `.agents/rules.md` byte-equal to the expected managed block.
- **Checks run (unit tier + static):**
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` — exit 0 (clean sync).
  - `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` — exit 0 (clean sync).
  - `pnpm bkit:check:dist` — exit 0.
  - `pnpm bkit:text:ceiling check` — exit 0 (`ok — rules 5844, prompts 86571, workflows 58512`).
  - `pnpm exec vitest run .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/commands/conventions.test.ts` — 5/5 files passed, 486/486 tests passed (`issues.test.ts` 120, `workflows.test.ts` 189, `instructions.test.ts` 152, `rules-sync.test.ts` 9, `conventions.test.ts` 16).

## Identified Gaps Log

None
