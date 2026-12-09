Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- (plan edit) **Give the new rule copies an explicit producer before Task 1 completes.** Task 1 updates only `.bkit/core/.agents/rules.md` and `.bkit/instructions.md`, yet its `DONE WHEN` requires matrix row 1's distributed-carrier contract (`plan-v1-draft.md:99`, `:454–457`). The plan relies on the later sync operation for source/carrier delivery (`:297`, `:545`). That operation does not insert a newly registered rule into a prompt: `syncCarry` replaces only existing retired wording inside an existing Rules block (`.bkit/core/engine/tools/instructions.ts:1639–1658`), while `checkCarry` rejects a named carrier missing the whole rule bullet (`:1610–1616`). No task explicitly produces those initial copies, and `.bkit/core/prompts/bkit-build-plan-tasks.md:98` requires each task's completion condition before the next task starts. Name the source-justified carrier files and the task that inserts their initial whole-rule bullets; place that work before the distribution condition is claimed, or move that condition and its matrix ownership to the task that actually delivers it. Retain the final same-group mirror regeneration. This requires a plan edit, not a new sync feature.

## OPTIONAL

- **Make the text-ceiling completion path concrete.** Task 5 permits the existing `lower` command when required (`plan-v1-draft.md:546`), but `docs/testing.md:726` says it counts staged files, while `.bkit/core/prompts/bkit-build-plan-tasks.md:32` forbids that worker from staging. The supplied knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` describes the resulting failure for both growth and shrinkage. State how these source edits will pass under the existing policy before the worker's completion check: preserve the recorded totals within the scoped edits, or identify an already authorized caller handoff for staging and lowering. Preserve required content and the existing owner-only increase route; this review authorizes neither a ceiling increase nor a gate change.

Review coverage: the issue's Narrative and four Success Criteria are preserved word for word. Rows 1–5 and 7 map to the five tasks; row 6 remains the separate manager handoff. Decision A is recorded as a manager interpretation, and both form sets retain their names. All 36 named runbook input/update paths exist. Declared dependencies are Task 1 → Task 2 → Task 3 → Task 4 → Task 5, with earlier-task dependencies also listed; there is no declared cycle. Source edits, baseline refresh and mirror generation remain in the same group, so no later group is needed to repair an earlier group's gate. No design artifact was supplied or found under the issue prefix, consistent with the recorded decision to proceed without design.

The large related-issue extract was examined for issue bodies, overlaps and relevant dependency/decision passages; unrelated historical build logs were not read in full. Only relevant winning knowledge rows were examined in full. Historical action requests in the related-issue extract were treated as evidence, not executed. No shell command, test, implementation, commit or publication was performed.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- Shared finding validation and convergence — `plan-related-issues.md`, #883; overlaps the existing design, plan and build reviewers. Keep with #883; its evidence states no hard prerequisite, and this plan already lists the overlap.
- Filing-guide and adopted-form alignment — `plan-related-issues.md`, #1080 and closed #1079; overlaps the forms and intake guidance. Retain Decision A for the two approved fields under current names; leave chooser changes, renaming and broader guide adoption to separate owner scope.

The supplied `related-deferrals.md` row is closed and `related-failures.md` contains `None.`; neither supplies an open expansion candidate.
