Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12, 13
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

- `build-plan-verify-4-1.md` (CONCERNS, 1 gap: Task 13 empty-snapshot gloss "(`bkit:failed`)"), remediated per `build-plan-gaps-remediate-4-1-log.md` (gloss now "(e.g. `bkit:failed`)"; `/bkit-auto` step 2 gained "else `add` alone").

## Notes

- Mode `Group`, judged against `build-diff-4-2.md`. The brief has no `Deviations` section. Working tree matches the diff (`git status` shows only run logs).
- Test-first audit `build-tests-green-4-2.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. All four `TEST FIRST` tests went red then green.
- Checks run here: `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` → 3 files, 615 tests passed. `node scripts/gate/bkit-text-ceiling.mjs check` → ok, prompts 79385, workflows 56663 (at the ceiling). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry run) → exit 0, no output (nothing to sync). `pnpm tsx .bkit/core/engine/cli.ts check` → exit 0, 13 advisories, no mirror drift reported, no files changed.
- Orchestrator judgement (1), satisfied: clause `workflow-labels-transition` (`.bkit/instructions.md`, and the **Labels fallback** bullet in design/plan/build/debug/ship plus mirrors) now reads "else `add` alone (e.g. `bkit:failed`)". The "e.g." marks `bkit:failed` as an example, not the content of `add`, so the printed `add` is written in full; `workflows fail` with no snapshot and a `/bkit-debug` target prints `add` = [`bkit:failed`, `next:debug`] (`.bkit/core/engine/commands/workflow/workflows.ts:591`-`606`), so `next:debug` is written per decision `1135-unknown-labels-write-rule-adds-only` (build-decision-1-3.md). `.bkit/core/.bkit/workflows.md:1453` (identical in `.bkit/workflows.md:1453`) says "with no snapshot it writes `add` alone", with no gloss.
- Orchestrator judgement (2), satisfied: `.bkit/core/workflows/bkit-auto.md` Failure Path step 2 reads "`{LABELS_OUT}` = printed `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone". `add` alone applies only after the one MCP read fails; a successful engine read writes the printed `labels`, a successful MCP read writes labels read plus delta, and auto passes no `--label`, so the "labels supplied" case cannot arise there. The GitHub, Linear and Jira fallbacks all write `{LABELS_OUT}`.
- TASK 11 not satisfied (one gap, logged below): the label content meets the DONE WHEN, but the new Linear fallback merges labels and state into one `save_issue` call, against the all-or-nothing contract at `.bkit/core/.bkit/trackers.md:270` and row `issue-update-failed` at `:140`. The previous verify passed Task 11 without checking this.
- TASK 12 satisfied: `.bkit/core/.bkit/workflows.md:1453` and `.bkit/workflows.md:1453` state `labels: null` with `add` / `remove` whether or not `--label` was passed, one MCP read, labels read plus delta, else Step 1 snapshot plus delta, else `add` alone; "Omit fallback label writes" and "has no supplied `--label` snapshot" are gone. `docs/knowledge.jsonl` has a same-key `updates: 2` row for `tracker-fallback-replacement-needs-authoritative-labels` with the corrected remediation.
- TASK 13 satisfied: the clause names the empty-snapshot branch ("else `add` alone"); the phase-start Hold lines at `.bkit/core/workflows/bkit-build.md:511`, `bkit-design.md:178`, `bkit-plan.md:189`, `bkit-debug.md:316`, `bkit-ship.md:228` end "Null → keep `--label`." (new clause `workflow-phase-start-labels-null`); synced (dry run clean) and mirrors regenerated (`bkit check` clean). The build line moved from `:512` to `:511` because of the cut prose above it.
- Observation, not a gap: `.bkit/core/.bkit/trackers.md:139`-`141` name no "else `add` alone" branch, but the Step 1 snapshot plus `add` minus `remove` over an empty snapshot equals `add`, so the rows do not contradict the clause. No group 4 DONE WHEN names `trackers.md`.
- Observation, not a gap: `scripts/gate/bkit-text-ceiling.json` lowers `workflows` to 56663 but keeps the 1151 `reason` text; lowering a ceiling needs no new reason.
- Decision records read: build-decision-1-1.md, build-decision-1-2.md, build-decision-1-3.md. None accepts the logged gap.

## Identified Gaps Log

Gaps: 1
TASK 11: `.bkit/core/workflows/bkit-auto.md:98` (Linear fallback of Failure Path step 2, plus its rendered mirrors) — the rewrite folds labels and state into one call, `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS_OUT}], state: "{TRACKER_STATE}" })`, but `.bkit/core/.bkit/trackers.md:270` records that Linear `save_issue` is all-or-nothing (one state name the team lacks rejects the whole call, valid labels included) and that "Workflows therefore write labels and state in separate calls, labels first", and `.bkit/core/.bkit/trackers.md:140` (`issue-update-failed`) names "`save_issue` labels, then `save_issue` state"; on a Linear team without the `In Review` review state the combined call fails, so `bkit:failed` never lands from the auto fallback, while every other workflow's Linear fallback still splits the two calls — fix: write `labels: [{LABELS_OUT}]` and `state: "{TRACKER_STATE}"` in two `mcp__linear__save_issue` calls, labels first, keeping the `save_issue_label` create step; regenerate mirrors and hold the workflows text ceiling (56663) — Fixable: true
