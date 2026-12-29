Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** steps finish --plan on build-plan-tests and code steps plus exported addTakeoverTasks bypass checkout containment and can read or overwrite an external plan file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1533` · **Goal:** out · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1533-1536`, `.bkit/core/engine/commands/workflow/steps.ts:2010-2040`, `.bkit/core/engine/commands/workflow/steps.ts:2072-2081`, `.bkit/core/engine/commands/workflow/steps.ts:2193-2246`, and `.bkit/core/engine/commands/workflow/tasks.ts:380-390,608` (cross-referenced against `docs/security.md:65`, which documents checkout containment for task and verification plan paths in `tasks.ts` and `steps.ts`, while the plan's Success Criteria scoped `steps finish` to `build-plan-verify` and `build-plan-verify-holistic`) · **Prior:** C1-4
  - **DONE WHEN:** `steps finish` calls `containedPlanInput` on `--plan` before `bkit:generate` and input reads for `build-plan-tests` and `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`), `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates `planFile` with `containedPlanInput(cwd, planFile)` before reading or writing, and `dist/commands/workflow/steps.js` and `dist/commands/workflow/tasks.js` are rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses escaped --plan on build-plan-tests and code steps before generate or plan access` fails on `steps finish --workflow=build --step=build-plan-tests` reading an outside `--plan` and `--step=build-plan-tasks` running `bkit:generate` and reading or writing an outside `--plan` instead of exiting 2 with no effects.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks refuses planFile outside cwd before reading or writing` fails on `addTakeoverTasks` reading and writing takeover tasks into an outside-checkout plan file instead of throwing `CommandError` with code 2 and leaving outside bytes unchanged.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** preparePlanTick reads a symlinked status.jsonl beside an in-checkout --decision file without checkout containment and trusts external decision-answer rows
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:669` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/tasks.ts:662-701` and `.bkit/core/engine/commands/workflow/open-decision.ts:206-212` (`preparePlanTick` validates `decisionArg` with `containedPlanInput`, but `readDecision` at `tasks.ts:669` reads `status.jsonl` beside `decisionFile` directly via `fs.readFileSync` without calling `containedPlanInput`; rated `LOW` under `.agents/rules.md` Threat model because exploiting it requires a planted symlink inside the checkout; cross-referenced against `docs/security.md:65`) · **Prior:** C1-5
  - **DONE WHEN:** `readDecision` in `preparePlanTick` (`.bkit/core/engine/commands/workflow/tasks.ts`) validates every existing path it reads (including the companion `status.jsonl`) with `containedPlanInput(cwd, p)` before calling `fs.readFileSync`, refusing a symlinked external `status.jsonl` with `EXIT.USAGE` (2) before reading it or ticking the plan, and `dist/commands/workflow/tasks.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks tick refuses symlinked status.jsonl outside cwd beside an in-checkout decision file` fails on `tasks tick --decision=...` following a symlinked companion `status.jsonl` outside `cwd`, reading external `decision-answer` rows, and ticking the plan with exit 0 instead of exiting 2 without reading the outside file or mutating the plan.

<!-- bkit:task 2 end -->
