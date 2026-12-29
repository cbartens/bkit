Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) Tasks 3, 4 and 5 rewrite every dispatch, Context line and re-ask in the five workflows, but no task updates the render baselines that pin those lines, so the group gate goes red. `.bkit/core/engine/render/trackers.test.ts:421` checks each rendered workflow with `toMatchFileSnapshot` against `.bkit/core/engine/render/__snapshots__/bkit-{design,plan,build,debug,ship}.none.txt`. Those files hold the exact lines this plan removes, for example `bkit-build.none.txt:340` `Context: Build phase.`, `bkit-debug.none.txt:565` `Your invocation id: `{INVOCATION}``, `bkit-ship.none.txt:460` `Its ledger appends run under invocation`, and `bkit-plan.none.txt:269` `Context: Your working directory is`. The plan never names `trackers.test.ts` or the baselines: they are missing from the `UPDATE` lines and `DONE WHEN` of Tasks 3-5 and from the Verification Plan § Test Synchronization list. Fix: each of Tasks 3-5 gets an `UPDATE` for the regenerated `.none.txt` baselines of the workflows it edits, and `trackers.test.ts` goes into its `DONE WHEN`. A regenerated baseline is not a `TEST FIRST` test.
- (plan edit) The group gate is red by design because of the text ceiling, and no task or route handles it. The plan's own Assumption says the change "grows the workflow and prompt word counts past the ceilings in `scripts/gate/bkit-text-ceiling.json`", and only the owner can run `pnpm bkit:text:ceiling update`. But `scripts/gate/bkit-gate-changed.mjs:33`/`:547` runs `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` in the named stage whenever a workflow or prompt file changes. So the Group 1 gate (Tasks 3-5) and the Group 2 gate (Task 6) both fail, and only Task 7 records the ceiling result, after the fact (Manual Verification Step 3 is advisory). No `DONE WHEN` names `agent-text-ceiling.test.ts`. Fix: name where the owner's ceiling update happens before the first gate that changes workflow text, for example a Gate 1 prerequisite or an owner pause after Task 5, and add `agent-text-ceiling.test.ts` to the `DONE WHEN` of Tasks 5 and 6. Otherwise the run stops for a hand repair (`Runs finish unattended`).
- (plan edit) The `Derived Test Matrix` lacks a row for several testable behaviours the plan's own Edge Cases define, so nothing in the runbook proves them:
  - The Failure Path or owner-Stop handover issues its id with `--step="{FAILED_STEP}"`, never an unregistered step. Task 3 builds this and the plan marks it "[check this first]", but no test covers it.
  - A diff reader whose diff was not written names `` `none` (diff not written) ``. The diff-base row only covers "held base" versus the generic `none` form.
  - A prompt that carries `ledger-runless-invocation` (`bkit-audit-generate`, `bkit-utility-update-*`) is exempt from the `ledger-invocation-named` corpus test. Task 6's corpus cases go red or green depending on this exemption, and no row or `TEST FIRST` names it.

  Fix: add one matrix row per behaviour, each with its target file and `Task` (3, 4 and 6), and the matching `TEST FIRST` bullet within the per-task caps.

## OPTIONAL

- Task 6 `DONE WHEN` keeps the issue's "a row appended by any of the six carries `by.modelSource`". The plan covers 12 prompts, so tighten it to "any of the twelve". It is also a runtime observation, not a codebase check. The codebase checks after it are sufficient.
- Success criterion 2 ("no prompt tells the agent to write `by` or a model name by hand") is verified only by Task 6's `grep` on `.bkit/core/.bkit/jsonl.md`. A one-line `DONE WHEN` grep over `.bkit/core/prompts/*.md` would cover the prompt half (none match `by\.subagent|by\.model` today) and keep it from reopening.
- Success criterion 4 names "an agent with no shell" as a case with a fixed "does not apply" form. The plan defines a fixed form only for the diff base. Edge Case 3 says a no-shell agent still gets an id. State in Architecture § Workflows which `workflow-subagent-cwd` form a no-shell agent gets, and that its id still applies, so criterion 4 is visibly met.
- The `Derived Test Matrix` row for Task 1 asserts both "on round 2 prints the `base`" and "the whole-run base on the fallback", but Task 1 `TEST FIRST` lists only the round-2 test. Add the fallback case as a second `TEST FIRST` bullet.
- The `Supersession Inventory` `DELETE` row for the four per-dispatch invocation wordings (`Invocation:`, `Your invocation id:`, `Its ledger appends run under invocation`, `Invocation id:`) has no explicit removal in any task. Task 4's "every Context line uses the clause" implies it. Name the removal on Task 4's `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` `UPDATE` lines.
- Edge Case "`status invocation` exits non-zero before a dispatch → **Failure Path**" has no task wording. Say in Task 3 (or the clause text) that a failed `status invocation` routes to **Failure Path** and the dispatch does not run.
- The Open Questions break the plain-English-first rule in places:
  - Q3's question sentence names an identifier (`failures-11`) before stating the question plainly.
  - Q1 option B and Q4 options A and B open with identifiers (`--invocation`, `bkit steps finish`, `workflow-subagent-run-context`, `.bkit/instructions.md`) before saying in plain English what the option does.
- The `Derived Test Matrix` copies the issue's three rows with `Type` `Unit`, but the issue writes `unit`. The rule says issue rows stay word for word.

## OUT OF SCOPE

None
