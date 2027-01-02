Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1401-helpers-stall-recover-plan.md

**Q1 — Plan review:** May the build start from this plan, with the protected edits listed below? It gives a run a way on when a helper (an agent that a workflow starts for one step) is stopped before its work is done. Check these two assumptions first. One: a helper that keeps changing files is working, so the timer no longer stops it, even if it edits in circles. Two: when the model provider stops a helper, the host returns a message that says so; without one, the run cannot tell this stop from a lost report. The plan marks both as the ones to check first. It names three checks that get looser: a working helper has no fixed time limit, the code helper leaves the gate to the workflow, and four old test expectations go.
Sensitive-file changes:
- `scripts/gate/bkit-text-ceiling.json` — approved by the owner on 30 December 2026 ("Q45 A"): raise the word limits by up to 400 words for workflows and up to 200 for prompts, to the exact counts that `pnpm bkit:text:ceiling update` prints at build time, with the reason (Task 5, Q2). The orchestrator makes this edit, never the code helper.
- `.bkit/core/engine/commands/workflow/tests.ts` — approved by the owner on 30 December 2026 ("Q43 A"): `helperProgressBudget`, `progressSnapshot` and the `progress` verb restore the budget on activity. A budget at 0 stays at 0. The verbs that run tests and gates do not change.
- `.bkit/core/engine/commands/workflow/tasks.ts` — approved by the owner on 30 December 2026 ("Q43 A"): the `currency` verb prints one diff per file.
- `.bkit/core/engine/render/hosts.ts` — approved by the owner on 30 December 2026 ("Q43 A, Q44 D"): the text of `ANTIGRAVITY_SUBAGENT_PROTOCOL` gains the model check with the fallback to Gemini 4 Carbon only in place of Gemini 4 Neon, and the words "give a replacement a new `name`".
- `.bkit/core/engine/install/modules/core.ts` — approved by the owner on 30 December 2026 ("Q43 A"): the text of the `gate-changed-script-missing` advice no longer says that agents run the whole `bkit:gate:static`. When the advice appears does not change.
- `.bkit/core/workflows/bkit-build.md` — approved by the owner on 30 December 2026 ("Q43 A"): the **Provider stop** bullet, and in § Helper fallback accounting the budget sentences and the check for leftovers before a restart.
- `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` — approved by the owner on 30 December 2026 ("Q43 A"): the **Provider stop** bullet.
- `.bkit/core/prompts/bkit-build-plan-tasks.md` — approved by the owner on 30 December 2026 ("Q43 A"): the step that runs `bkit tests changed --fallback=bkit:gate:static` becomes the helper's own tests, lint and types, with a log line before each run, and the `PASS` and `FAIL` lines name the tests too. The workflow still runs the gate, but not right after the helper: the group verify comes first, and the last group meets its first gate in the check of the whole build (Step 10 of `bkit-build.md`). Format, prose and code-slop checks, and the tests that import the changed code, now first run at that gate.
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md` and `.bkit/core/prompts/bkit-debug-failure-soak.md` — approved by the owner on 30 December 2026 ("Q43 A"): the helper appends `RUN — {command}` to its log before each run and before each run again after exit 81. The commands it runs do not change.
- `.bkit/core/prompts/bkit-plan-review-2.md` — approved by the owner on 30 December 2026 ("Q43 A, Q46 A"): `maxTurns` 100 becomes 200, and the reviewer writes each finding to its report as soon as it has it (Q3).
- `.bkit/core/prompts/bkit-build-plan-current.md` — approved by the owner on 30 December 2026 ("Q43 A"): reads the diff from `files` instead of from each task.
- `.bkit/instructions.md` — approved by the owner on 30 December 2026 ("Q43 A"): the shared wording behind the edits above.
- `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md` — approved by the owner on 30 December 2026 ("Q43 A"): the flat 20-minute timer becomes a 20-minute budget read from `bkit tests progress`, each check sets the next one at most `remainingMs` later, with a pointer to the full command in `.bkit/workflows.md` § Helper fallback accounting.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): drops the code helper's `GATE_CALLERS` row, lowers the expected number of callers from 4 to 3 in `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command`, limits the `tests changed … --who=` check to the gap fixer, lets the order check `ordered` accept the code helper's own checks, and adds two tests: the code helper starts no gate, and the fixing helpers log each run. The negative cases of `ordered` stay.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests (Tasks 1, 2 and 5).
- `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): one new test.
- `.bkit/core/engine/commands/workflow/tests.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): four new tests, and these changed assertions:
  - `helper budget excludes only the same continuously verified waiter`: after the `running` observation, `chargedMs` 200 and `remainingMs` 1000 become 0 and 1200, with `extendedMs` 200. After the `unknown` observation that follows, `chargedMs` 500 and `remainingMs` 700 become 300 and 900.
  - `helper budget charges held places running work and unknown observations`: `running` leaves the list of charged states, and the test is renamed `helper budget charges held places and unknown observations`.
  - The snapshot fixtures move to schema 2.
- `.bkit/core/engine/commands/workflow/tasks.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests, and these changed assertions:
  - `currency matches a task on a moved symbol`, `currency emits no hunk outside the matched set` and `currency judges base...against (origin/dev), not base...HEAD` read the diff from `files` instead of `tasks[0].hunks`. What they expect in the diff does not change.
  - `currency exits 0 with no hunks when no task matches` also expects an empty `files` list.
- `.bkit/core/engine/render/hosts.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): three new tests (Task 4).
- `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` — approved by the owner on 30 December 2026 ("Q43 A"): at most one fixture changes, in `charges an unavailable queue observation before a later verified wait`. What it expects does not change.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/providers.md` and `.bkit/core/.bkit/templates.md` — approved by the owner on 30 December 2026 ("Q43 A"): the catalog text that matches the edits above, as `Documentation Updates` lists it.
- `dist/`, the render snapshots and the installed copies on the five hosts — approved by the owner on 30 December 2026 ("Q43 A"): generated by `pnpm bkit:generate` from the files above, never edited by hand.

A) Accept — the plan is recorded as accepted, the listed sensitive-file changes are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
