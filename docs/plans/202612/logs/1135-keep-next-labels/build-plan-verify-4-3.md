Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: none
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

- `build-plan-verify-4-1.md` (CONCERNS, 1 gap: Task 13 empty-snapshot gloss), remediated per `build-plan-gaps-remediate-4-1-log.md`.
- `build-plan-verify-4-2.md` (CONCERNS, 1 gap: Task 11 Linear fallback folded labels and state into one `save_issue` call). Decision `build-decision-1-4.md` answered Fix now (headless, not assumed), which created Task 14.

## Notes

- Mode `Group`, judged against `build-diff-4-3.md`. The brief `build-brief-4-3.md` holds Task 14 only and has no `Deviations` section. Working tree matches HEAD apart from run logs.
- Test-first audit `build-tests-green-4-3.md`: `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 2` (Task 11 and Task 14 `not-green`, both `Fixable: true`, so both stand); `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections.
- Checks run here: `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` → 2 failed (the two tests above), 614 passed. `node scripts/gate/bkit-text-ceiling.mjs check` → ok, workflows 56663, ceiling not raised. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry run) → exit 0, nothing to sync. `pnpm tsx .bkit/core/engine/cli.ts check` → no mirror files changed.
- TASK 14 not satisfied: the source text meets the DONE WHEN. `.bkit/core/workflows/bkit-auto.md:98` keeps the `save_issue_label` create step, then makes two `mcp__linear__save_issue` calls, labels `[{LABELS_OUT}]` first and state second. Mirrors are regenerated and the ceiling holds. Its TEST FIRST test cannot pass because of its own regex (gap 2), and the change broke Task 11's test (gap 1).
- TASK 11 is ticked `[x]` in the plan, but its TEST FIRST test is red again after the Task 14 change. It is logged as the audit's Task 11 gap.
- Minor, not a gap: the Linear line now reads "(`tracker.done` false)", while the GitHub and Jira lines next to it read "(`tracker.done` = false)".
- Decision records read: build-decision-1-1.md through build-decision-1-4.md. None accepts either logged gap.

## Identified Gaps Log

Gaps: 2
TASK 11: `.bkit/core/engine/tools/instructions.test.ts` `auto failure label fallback reads labels before applying the delta` — not-green — the Task 14 execute (commit ebcd61d08) shortened `.bkit/core/workflows/bkit-auto.md:88` from "null: one read via MCP" to "null: an MCP read" (and "printed `labels`" to "`labels`") to hold the 56663 workflows ceiling, so the step no longer matches /one read[^\n]*MCP|MCP[^\n]*one read/i and Task 14 left a test it broke failing — fix: restore "one read via MCP" in the auto Failure Path step 2 source and its rendered mirrors, recovering the characters elsewhere in that step, without raising `scripts/gate/bkit-text-ceiling.json` — Fixable: true
TASK 14: `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls` — not-green — the source satisfies the DONE WHEN text (`.bkit/core/workflows/bkit-auto.md:98`: `save_issue_label` create step, then `save_issue` labels `[{LABELS_OUT}]`, then `save_issue` state `"{TRACKER_STATE}"`), but the planned test's regex /mcp__linear__save_issue\(\{[^}]*\}\)/g stops at the first `}` inside the `{ISSUE_ID}` placeholder, so it matches 0 calls against any text that meets the DONE WHEN (it also matched 0 against the combined call it was written red on, so it was red for the wrong reason) — fix (tests step, not a code step): change the match to a lazy body such as /mcp__linear__save_issue\(\{.*?\}\)/g, which returns exactly the two calls in the current source (checked with node) — Fixable: true
