Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Uncontained `runPlanPath` and `--plan` paths on `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) bypass checkout containment for plan reads and takeover writes in `steps finish`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2404` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1558-1573` enforces `containedPlanInput(ctx.cwd, planArg)` only for `build-plan-verify`, `build-plan-verify-holistic`, `build-plan-tests`, and `build-plan-tasks` (omitting `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` from `CODE_STEPS` at `steps.ts:250-254`), and `.bkit/core/engine/commands/workflow/steps.ts:2119-2124` catches and ignores `containedPlanInput(ctx.cwd, runPlanPath(file))` errors before execution continues to `steps.ts:2399-2406`; there, every `CODE_STEPS` step resolves `planFile = planArg === undefined ? runPlanPath(statusAbs) : path.resolve(ctx.cwd, planArg)` without `containedPlanInput` (after `bkit:generate` at `steps.ts:2216`), reads `planFile` via `fs.readFileSync(planFile, "utf-8")` at `steps.ts:2406`, and on a locked-test contradiction passes `planFile` to `addTakeoverTasks` (`steps.ts:2444`), which overwrites it via `fs.writeFileSync(planFile, text)` at `.bkit/core/engine/commands/workflow/tasks.ts:606`. Round 2's test at `.bkit/core/engine/commands/workflow/steps.test.ts:242-268` wrote a `"plan"` field inside `status.jsonl` rather than creating an escaping `runPlanPath` target (`.bkit/core/engine/commands/workflow/open-decision.ts:1001-1004` walks two parent directories above `status.jsonl`), leaving `docs/security.md` § Input validation checkout containment bypassed. · **Prior:** C1-10
  - **DONE WHEN:** `steps finish` enforces `containedPlanInput(ctx.cwd, planArg)` before input reads and `bkit:generate` side effects for every `CODE_STEPS` step (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`) alongside `build-plan-tests` and verify steps, and guards the `runPlanPath(statusAbs)` fallback at `.bkit/core/engine/commands/workflow/steps.ts:2403-2407` with `containedPlanInput` so paths outside the checkout, escaping symlinks, `.git/`, and nested linked worktrees are never read at `steps.ts:2406` or written by `addTakeoverTasks` at `tasks.ts:606` (per `docs/security.md` § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate` fails on `build-plan-tasks` without `--plan` reading an external file symlinked at `runPlanPath(statusAbs)` via `steps.ts:2406`, and on `build-plan-gaps-remediate` / `build-plan-gaps-remediate-holistic` accepting external or symlinked `--plan` paths instead of exiting 2 before `bkit:generate` and file reads

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `bkit status row` accepts engine-owned `challenge-merge` rows, allowing spoofed or accidental writes to control `steps finish` resume trend telemetry
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:762` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/challenge.ts:925-938` appends engine-owned `challenge-merge` rows and `.bkit/core/engine/commands/workflow/steps.ts:2135-2156` trusts their `round` and `trend` on resume, while `.bkit/core/engine/ledgers/status.ts:762-769` (`ENGINE_ROW_TYPES`) and `.bkit/core/engine/commands/workflow/status.ts:1357-1370` omit `"challenge-merge"`, letting `bkit status row --type=challenge-merge` append forged numeric `round` and `trend` fields via `extraField` (`.bkit/core/engine/commands/workflow/status.ts:172-185`). Rated `LOW` per `.agents/rules.md` § Security & Data (`Threat model`) because spoofing requires a local agent writing a forged record and affects only challenge-group trend telemetry without bypassing any gate, auth check, or limit (already deferred in `docs/deferrals.jsonl` key `1192-feature-fix-loops-challenge-low-bkit-core-engine-ledgers-status-ts-762-d8098c13`). · **Prior:** C1-14
  - **DONE WHEN:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts` includes `"challenge-merge"` and `.bkit/core/engine/commands/workflow/status.ts` maps it to `` `challenge merge` `` so `bkit status row --type=challenge-merge` exits 2 without modifying `status.jsonl`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status row refuses challenge-merge and points to challenge merge` fails on `bkit status row --type=challenge-merge` exiting 0 and appending a `challenge-merge` row instead of exiting 2

<!-- bkit:task 2 end -->
