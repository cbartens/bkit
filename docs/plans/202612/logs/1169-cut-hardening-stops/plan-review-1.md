Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **(plan edit) Missing prerequisite: no task updates the word ceiling for the prompt and workflow edits, so the Group 1 and Group 2 gates fail.**
  - Task 4 cuts Step 11's 14-line shell block in `.bkit/core/prompts/bkit-ship-conflict-resolve.md` (lines 121-137) to one line. Task 8 rewrites `.bkit/core/workflows/bkit-ship.md:706`. Both change the word totals that `scripts/gate/bkit-text-ceiling.mjs` counts. It counts every whitespace-split word, fenced blocks included (`countWords`, line 43).
  - `check` refuses a total below the ceiling (line 356: "Stage the text edits with git add, then lower the ceiling in this change"). `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts:863-868` ("bkit's own workflow and prompt folders sit exactly at the committed ceilings") expects exit 0. The group gate runs that test whenever a file under `.bkit/core/workflows/` or `.bkit/core/prompts/` changes (`docs/testing.md:724,726`).
  - No task lists `scripts/gate/bkit-text-ceiling.json` (prompts 79615, workflows 56709) or names `agent-text-ceiling.test.ts` in its `DONE WHEN`. The plan mentions the ceiling only as "the word ceiling's terminal check" that stays.
  - `pnpm bkit:text:ceiling lower` counts only staged files, and code subagents cannot `git add` (knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`).
  - Fix:
    - Task 4 and Task 8 each add `**UPDATE:** scripts/gate/bkit-text-ceiling.json`, lowered with `pnpm bkit:text:ceiling lower` once the step that may stage has staged the text edits.
    - The plan names that step.
    - Both tasks add `agent-text-ceiling.test.ts` to their `DONE WHEN`.
    - Task 4's cut cannot be made word-neutral, so a lower ceiling is the only route for it.
- **(plan edit) Missing prerequisite: Task 8 rewords a line that `.bkit/instructions.md` holds verbatim, and no task updates that entry.**
  - `.bkit/core/workflows/bkit-ship.md:706`, the MCP facts line that names `repository.full_name`, `head_repository.full_name`, `html_url` and `run_url`, is a Local Instructions entry at `.bkit/instructions.md:11310` (under `#### bkit-ship`, lines 11182-11333).
  - `instructions-coverage.test.ts` checks each entry against its source line. Task 8 neither updates `.bkit/instructions.md` nor names that test, so the unit tier fails at the Group 2 gate or at Gate 4.
  - Knowledge rows `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` and `instructions-store-clause-text-and-local-entries-need-hand-edits` record this exact failure. The rule `Shared instructions` in `.agents/rules.md` requires `pnpm instructions:show --file bkit-ship.md` before the edit.
  - Fix:
    - Task 8 adds `**READ:**` of the entry through `pnpm instructions:show --file bkit-ship.md`.
    - Task 8 adds `**UPDATE:** .bkit/instructions.md`: the line 11310 entry follows the new wording, through `pnpm instructions:sync` or a hand edit after the no-write report.
    - Task 8's `DONE WHEN` names `instructions-coverage.test.ts`.

## OPTIONAL

- **Task 4, Step 11 lead line:** say in the Task 4 `UPDATE` line that only the fenced block changes. The lead line "Write the `.rebase-failed` sentinel file:" (prompt line 120) is the Local Instructions entry at `.bkit/instructions.md:12302`. Rewording it would add a second instance of the second CRITICAL finding.
- **Task 9, tests it breaks but does not name:**
  - "rejects source edits and unsafe generated output claims" (`tests-base.integration.test.ts:2141-2290`) has sub-case 4 at 2217-2225, which asserts the executable-bit refusal that Task 9 removes from `verifyProvenanceOutput` and `isSafeRegularCheckoutFile`.
  - Sub-case 1 (artifact tamper) may depend on the hash check that Task 9 drops. Sub-case 5 (symlink, 2227-2239) may depend on the resolved-path comparison.
  - Task 9 names only the parts near 2123, 2354 and 2401. Name each sub-case to delete or rewrite, so the code step does not meet an unplanned red and the "Tests unchanged" box holds.
- **Task 9, doc line:**
  - Task 9 and its Documentation Updates row point at `.bkit/core/.bkit/workflows.md:423`, which describes the seal (write) side. Task 9 leaves that side as it is.
  - The read side that Task 9 changes is line 45 (§ Helper fallback accounting): it says the diagnostic "verifies its bound `localEvidence` capture", and that "missing or tampered captures" return `unknown`.
  - Point the `UPDATE` at line 45. Keep 423 only as a re-read.
- **Deferral close placement:**
  - The issue scopes closing `1104-ship-conflict-failure-challenge-low-bkit-core-engine-commands-workflow-branches-ts-2507` with the cut (`plan-input-1.md:244`, `:272`).
  - The draft parks it in its own Suggested Scope Expansion table (`plan-v1-draft.md:250`), but that table holds advisory candidates only.
  - Since no runbook task writes ledger rows, move the close into a named non-runbook action. Either list it in the `**Ledger rows:**` follow-up or add a Gate 4 checkbox for the ship step, so it is not read as optional.
- **Task 5, tests not named:**
  - The Q1 managed-run refusal kept in the `build-plan-verify` branch of `steps done` has no `Derived Test Matrix` row and no test named in `DONE WHEN`.
  - Neither has the "a non-list `changedTests` value is no record" boundary in `lockBaselines`.
  - Add matrix rows, and name the existing or new test cases in Task 5's `DONE WHEN` or `TEST FIRST`.
- **Dependencies that carry no artefact:**
  - 2→1, 3→1 and 4→1 share no file, export or output with Task 1.
  - 6→5 and 8→5 share only the `CHANGELOG.md` and `.bkit/core/.bkit/workflows.md` edits.
  - The runbook runs in order, so these links are harmless. Trimming them to the real links (5→3 `publishTargetProblem`, 9→3,5, 10→all) would document the true build order.
  - Checked and in order:
    - No task consumes an artefact that only a later task produces, and there is no cycle.
    - Moving `publishTargetProblem` into `junit.ts` adds no import cycle, since `junit.ts` imports nothing from `tests.ts`.
    - The parity and ship-invariants tests read sources, not mirrors, so stale mirrors break no Group 1 test.
    - The per-group caps hold.
- **Task 9 `DONE WHEN` search:** `rg 'artifact identity mismatch'` only proves that this one message is gone. A re-read in `steps.ts` with different wording would pass it. The named `steps.test.ts` case "finishes validated CI evidence rounds without local clamp records", with its forged-artifact part removed, is the real check; make it carry that role explicitly.
- **Wave 4 live host check:** the issue's "live check on each host" for the shell-guard cuts (Tasks 6 and 7) maps only to the parity integration tests plus an advisory manual step. Name the per-host render each test covers, or state which host has no automated check (`Provider parity`).
- **Note, no change:** keeping the `sourceMutated` case of "invalidates passing observations when source or capture changes during comparison" fits decision `1169-bypass-only-hardening-goes-outside-party-guards-stay`. A source edited mid-run is an honest-mistake case, not a forged record.

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- #1172 (open, wording sweep). Source: `plan-related-issues.md`. Overlap: `bkit-ship-conflict-resolve.md`, `.bkit/core/.bkit/workflows.md:45` and both word-ceiling numbers. Recommendation: keep it separate. Whichever change lands second rebases and lowers the ceiling again.
- #1173 (open, scratch files). Source: `plan-related-issues.md`. Overlap: `guardrails-shell.js`, `guardrails-cmd.js`, `guardrails-tiers.js` (Tasks 6 and 7) and `.bkit/core/.bkit/providers.md`. Recommendation: keep it separate, and order it before or after this change to avoid conflicts in the hook files.
- #1171 (open, host hard deny). Source: `plan-related-issues.md`. Overlap: the guardrails parity tests and the deny table near Tasks 6 and 7. Recommendation: keep it separate and order it.
- #1067 (open). Source: `plan-related-issues.md`. Overlap: `steps.ts`, `steps.test.ts`, `planned-test-lock.integration.test.ts` (Task 5) and the word ceiling. Recommendation: keep it separate. Whichever change lands second rebases Task 5's test deletions.
- #1012 (open, project goals audit). Source: `plan-related-issues.md`. Overlap: Task 9 fixes its finding A1 only. Recommendation: no change. Its other findings stay with the audit.
- #100, #1154, #1164, #1134, #964 (open). Source: `plan-related-issues.md`. Overlap: this review found none at task level. Recommendation: none.
- Deferral `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-junit-ts-434` (OPEN, LOW). Source: `related-deferrals.md`. Overlap: `runTestFile` in `junit.ts`, the file Task 3 edits, though a different function. Recommendation: leave it out unless the human folds it in.
- Deferral `787-show-authoring-rules-challenge-low-bkit-core-hooks-gateguard-engine-js-211` (LOW). Source: `related-deferrals.md`. Overlap: an outside-party guard in `gateguard-engine.js`, in the same hook family as Tasks 6 and 7 but with no shared file. Decision `1169-bypass-only-hardening-goes-outside-party-guards-stay` keeps outside-party guards. Recommendation: none.
