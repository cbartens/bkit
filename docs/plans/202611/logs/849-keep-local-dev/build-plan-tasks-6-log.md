Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 9: Show `localDev.line` in the workflows' final messages and Failure Paths — design, plan, build, debug and ship carry the line; two shared clauses added (.bkit/instructions.md, .bkit/core/workflows/)
DONE — TASK 10: Retire ship Step 11 and renumber Close Workflow to Step 11 — code, tests, docs and dist complete; the build orchestrator wrote the SUPERSEDED row for `849-ship-close-renumbered-step-13` (docs/decisions.jsonl, .bkit/core/workflows/bkit-ship.md)
DONE — TASK 11: Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates — `tests changed` PASS: 90 files, 6962 passed, 8 skipped; static gate, check:dist, text ceiling, instructions:sync and bkit check rc=0 (docs/testing.md, dist/)

## Changed Assertions

All files are under `.bkit/core/engine/`.

<!-- prettier-ignore -->
| File | Test | Old → new |
| --- | --- | --- |
| `audits/workflows/skip-ci-subject-audit.test.ts` | ship brings local dev level through `bkit branches sync-dev` → through `bkit workflows close` | matches `"{BKIT}" branches sync-dev` → does not match it, and matches `workflows close --workflow=ship ... --flush` |
| `audits/workflows/workflow-shape.test.ts` | runs Steps 1-12 → 1-11 | numbers 1..12 → 1..11; Close Workflow heading `Step 12` → `Step 11`; removed the check that Step 11 is Update Local Dev |
| same | post-merge check reads…; post-merge gate does its own wait…; close removes the worktree…; closes through `workflows close --flush` | section `Step 12 — Close Workflow` → `Step 11 — Close Workflow` |
| same | brings local dev level through `branches sync-dev`, never a checkout → through the close | Step 11 section has `"{BKIT}" branches sync-dev \|\| exit 1` and no `cd "{REPO_ROOT}"` → close section has `"{BKIT}" workflows close --workflow=ship`; ship has no `branches sync-dev` and no `git checkout/switch dev`. The `cd` check was dropped because the close section does `cd "{REPO_ROOT}"` |
| `audits/workflows/ship-invariants.test.ts` | canonical step keys and titles | 12 → 11; `ship-switch-to-dev` removed |
| same | no fence checks out… | removed the expectation that a fence runs `sync-dev`; close and flush remain |
| same | Step 12.3 labels skip…; red squash capstone | `Step 12` → `Step 11` |
| `checks/status-holes.test.ts` | MERGED-on-entry excludes the entire middle | `has("ship-switch-to-dev")` true → false |
| same | classifies a step conditional… | `CONDITIONAL_STEPS.ship` `[4, 11]` → `[4]` |
| `commands/workflow/step-table.test.ts` | flat workflow | 83% 10/12 → 91% 10/11 |
| same | all workflow numbers | ship total 12 → 11; 25% 3/12 → 27% 3/11; 75% 9/12 → 82% 9/11 |
| same | attempt suffix | 83% 10/12 → 91% 10/11 |
| `commands/workflow/progress.integration.test.ts` | ship flush line | 12/12 → 11/11 |
| same | gate; gate-only completions | 25% 3/12 → 27% 3/11; 75% 9/12 → 82% 9/11 |
| same | loop attempts and grants (ship case) | total 12, 83% → 11, 91% |
