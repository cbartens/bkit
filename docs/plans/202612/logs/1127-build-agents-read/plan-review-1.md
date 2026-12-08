Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

Source: issue #1127 body plus the owner's 2026-11-30 comment (`plan-input-1.md`). No design artifact exists (`docs/plans/202612/` holds only `logs/`), so the design-coverage checks (Process steps 5 and 11) do not apply. The plan was checked against the issue for drift and expansion, and its runbook was checked against the repository.

Dependency graph (runbook order = build order, all in Group 1):

- TASK 1 produces `parseGroupSkills`, `### Skills to read` in the briefs, the `skills` output and build `## Skills`.
- TASK 2 (→1, shares `summary.ts`) produces `skills recommend`, `prune --artifact`, the `ship-prune-skills.md` format and ship `## Pruned Skills`.
- TASK 3 (→1) produces `## Skills by Group`, the prompt `Read` + `SKILL — read:` contract and the `.bkit/instructions.md` prompt clause.
- TASK 4 (→2,3) changes ship Step 7 and build Gate 6.
- TASK 5 (→4) produces the catalogs, the generated mirrors and the failure-row closure.

There is no cycle and no artefact that a later task produces. Group 1 has 5 tasks and 11 `TEST FIRST` tests, and each task stays within 10 tests across 3 files, so the plan is within the caps. No expansion beyond the issue was found, and no drift from the owner's decisions.

## CRITICAL

- **(plan edit) TASK 4 breaks an existing workflow invariant that no task updates, so its own `DONE WHEN` cannot pass.** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:2118-2132` (`summary step`, `it.each(PHASES)`) asserts that every phase workflow, `bkit-ship.md` included, has exactly one `workflows summary` command line (`expect(runs, name).toHaveLength(1)`). TASK 4 adds a second `"{BKIT}" workflows summary --workflow=ship …` in Step 7, so this test goes red. The plan's own rationale (Alternative Approaches, "zero step-key churn") overlooks it, and TASK 4's `DONE WHEN` runs `workflow-shape.test.ts`. Choose one:
  - A) TASK 4 `UPDATE`s that invariant to allow exactly the Step 7 re-run for `ship`, and names it in `TEST FIRST` / `DONE WHEN`. Gate 2 `No gate weakened` needs this justified explicitly.
  - B) Run `skills recommend` before Step 6's single `workflows summary`, so that `ship-summary.md` lists each skill about to be pruned with its recommendation, and `ship-prune-skills.md` alone records the outcomes. This avoids touching the invariant, but it changes TASK 2's summary source and TASK 4's ordering.
- **(plan edit) Holistic gap remediation needs an input that no task supplies.** The plan's Architecture entry for `bkit-build-plan-gaps-remediate.md` (plan line 327) has the agent read `build-install-skills.md` § `Skills by Group` in `Holistic` mode, since holistic rounds get no brief. But `bkit-build.md` Step 10's holistic remediate invocation (`.bkit/core/workflows/bkit-build.md:1048`) does not list `build-install-skills.md` under `Read`, and TASK 4 changes only Gate 6 in `bkit-build.md`. The runbook and the Architecture section also disagree: TASK 3's `UPDATE` line for that prompt mentions only "the group's briefed `SKILL.md` files" and does not mention Holistic mode. Fix: add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to the Step 10 holistic `Read` line in TASK 4, and state the Holistic branch in TASK 3's `UPDATE` line. Or drop Holistic from the Architecture entry and record that holistic fixes get no skills.
- **(plan edit) No task writes the `.bkit/instructions.md` local entries for the new workflow lines.** `.bkit/instructions.md` holds verbatim local entries for the exact lines TASK 4 rewrites: `New skills installed` (`:10516`), and ship Step 7's `Prune the feature-specific skills…` and `Feature-specific skills pruned, warnings narrated` (`:11035`, `:11037`). TASK 4 adds new standing lines to Step 7 and Gate 6. `refreshLocal` in `.bkit/core/engine/tools/instructions.ts:1703-1710` updates only an entry whose line was reworded in place. A new line, a deleted line or a shared line stays a finding "for a person to settle" (knowledge `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`). So TASK 5's "synced by `pnpm bkit:generate`" does not produce these entries, and `instructions-coverage.test.ts` fails at the group gate. Neither TASK 4 nor TASK 5 names that test. Fix: give TASK 4 an `UPDATE` on `.bkit/instructions.md` for the `#### bkit-ship` / `#### bkit-build` local entries, run `pnpm instructions:show --file bkit-ship.md` / `bkit-build.md` first (rule `Shared instructions`), and add `.bkit/core/engine/tools/instructions-coverage.test.ts` to TASK 4's `DONE WHEN`. Also add it to TASK 3's `DONE WHEN`, since TASK 3 adds new prompt lines as well.

## OPTIONAL

- **Ledger contract versus success criterion 4.** TASK 5 appends a `CLOSED` row to `docs/failures.jsonl` and checks it in `DONE WHEN` (`ledgers query … status: CLOSED`). The plan contract says no runbook task writes or checks a ledger row, but the issue's fourth Success Criterion needs the row closed. Recommended: the human decides where the closure lives:
  - A) at ship (`@bkit-ship-update-docs` or the bookkeeping step);
  - B) as a plan-time row listed on the `**Ledger rows:**` line;
  - C) keep it in TASK 5 as an explicit exception.

  Default if unanswered: the plan assumes C. If C is wrong, `plan-check` or the contract reviewer refuses TASK 5.
- **Tests left red for a later task.** Adding the `skills` output (TASK 1) and the `recommend` verb / `--artifact` flag (TASK 2) makes `.bkit/core/engine/tools/cli-doc.test.ts` "the generated region of .bkit/cli.md is current" fail. Only TASK 5 fixes it, which goes against "fixes broken tests, never leaving tests to a later task". Name `cli-doc.test.ts` plus `pnpm cli:sync` in TASK 1 and TASK 2.
- **Index updates in the same change.** Rule `Index updates` wants `.bkit/core/.bkit/prompts.md` updated with the prompt edits (TASK 3) and `.bkit/core/.bkit/workflows.md` with the workflow edits (TASK 4). The plan defers both to TASK 5. Move each `UPDATE` line into its source task.
- **Escaped backticks in prompt source.** The Architecture text for TASK 3 writes the new output-format lines with escaped backticks (`` `- Group {N}: \`.agents/skills/<skill>/SKILL.md\`` ``, `` `SKILL — read: \`{skill path}\`` ``). In prompt and workflow source, `prettier --write` re-tokenises escaped spans and breaks the `.bkit/instructions.md` match (knowledge `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`). Have TASK 3 use double-backtick spans in prompt sources.
- **`pnpm bkit:generate` in an unstaged step.** It runs `bkit:graph:refresh` against the index and reverts unstaged `docs/capabilities.md` / `DETAILS.md` (knowledge `bkit-generate-graph-refresh-reads-index-not-worktree`). TASK 5's `DONE WHEN` and the Documentation Consultation line ("refreshes the capability register") rely on it, so record the risk and check the two files after the run.
- **Q1 option A is applied unevenly.** The default opens linked `.md` files inside the skill folder, and `readSkillsInBuild` accepts them. But only TASK 3's `bkit-build-plan-tests` line carries the linked-file rule; the `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` lines omit it. Make the three lines match, through the shared clause TASK 3 already plans.
- **Source of `## Skills` "given" paths.** `buildSummary` reads files through `input.read(rel)`, which takes one path and cannot glob `build-brief-{G}-*.md`. Name one deterministic source in TASK 1: `build-install-skills.md` § `Skills by Group`, plus the fixed log names. Holistic remediation logs (`build-plan-gaps-remediate-holistic-{RUN}-*-log.md`) are also counted by `skills recommend` but attributed to no group in `## Skills`. Say how they are reported.
- **Step 7 summary re-run has no exit route.** Step 6 sends a non-zero `workflows summary` exit to **Failure Path**, but TASK 4 gives the re-run in Step 7 no exit handling. Specify it: for example, warn and continue, since the prune has already happened.
- **"On each supported host" (Success Criterion 1) has no direct check.** The Derived Test Matrix tests only the canonical sources. TASK 5's `hosts.test.ts` checks rendering in general, not that each host's rendered copy of the three prompts carries the `Skills to read` / `SKILL — read:` instruction. Consider adding a hosts render assertion, or a per-host Manual Verification step.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- `skills-prune-*-timeout-under-full-gate` (6 OPEN LOW rows) — source: `related-failures.md` — overlap: TASK 2 adds `recommend` and `prune --artifact` cases to `.bkit/core/engine/commands/workflow/skills.test.ts`, whose existing stubbed-CLI cases time out under the full gate — recommendation: keep separate. TASK 2 should keep its new cases within the per-test budget.
- `1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-618` (OPEN LOW) — source: `related-deferrals.md` — overlap: the Antigravity rendering in `.bkit/core/engine/render/hosts.ts` that TASK 5 regenerates and tests — recommendation: keep deferred.
- `1127-debug-workflow-skill-path-handoff` (OPEN) — source: `related-deferrals.md` — overlap: the debug code-writing prompts — recommendation: keep deferred (already the plan's `Out of Scope` row).
- #953 — Evaluate SkillSpector for skill installation and updates — source: `plan-related-issues.md` — overlap: `.bkit/core/prompts/bkit-build-install-skills.md` and the skill install path — recommendation: keep deferred (a non-goal of #1127).
- #558 item 2 (eval lab for "does the agent follow the prompt") — source: `plan-related-issues.md` — overlap: #1127's unmeasured open question 1 (does a skill improve the code) and the new `SKILL — read:` evidence — recommendation: keep separate. It is a later consumer of this plan's read log.
