Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 14: `extractPlanSummary` matches headings and `[check this first]` tags inside fenced code blocks, HTML comments, and inline code spans, and leaks raw `###` subheadings into summary bullets — added markdown fence/comment/inline-code line parser and skipped nested subheadings in `extractSectionSnippet` and `extractPlanSummary` (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 15: `buildSummary` still prints `"Needs your confirmation: ship asks."` under `## Decisions Taken Without You` in `build-summary.md` after the owner confirms an assumed `build.plan` review before summary runs — added `stateAtBuild` in `choiceLine` to check folded `decisionItems(read, file)` state for assumed `build.*` rows (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 16: Whole-file exclusion of `isPlanReviewHeader` pauses in `buildSummary` suppresses `Q2+` and mismatched-header accepted or assumed findings from `build-summary.md` — narrowed `acceptItems` exclusion in `buildSummary` to only `Q1` of `isPlanReviewHeader` files (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 17: Worktree review command from `bkit plans unreviewed` and absolute `--decision-file` in `bkit plans summary` leak host filesystem paths into tracked `status.jsonl` and public issue comments — resolved git top-level from `path.dirname(abs)` in `appendRow` and normalized in-repo absolute `--decision-file` paths to repo-relative in `plans summary` (.bkit/core/engine/commands/workflow/decisions.ts, .bkit/core/engine/commands/workflow/plans.ts)
