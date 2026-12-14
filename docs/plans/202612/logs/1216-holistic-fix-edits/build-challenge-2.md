Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `steps finish` on `build-plan-verify` and `build-plan-verify-holistic` follows traversal paths and symlinks in `--plan` and `--green` outside the checkout, mutating external plan files without committing them and trusting external green reports
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2133` · **Goal:** unnamed-attacker
  - **DONE WHEN:** Per `docs/security.md` § Trust boundaries and § Input validation, `.bkit/core/engine/commands/workflow/steps.ts:2133,2230` and `preparePlanTick` in `.bkit/core/engine/commands/workflow/tasks.ts:68-82,594-658` validate `--plan`, `--green`, and `--decision` paths against `ctx.cwd` (rejecting `..` traversal, external absolute paths, file symlinks, and symlinked parent directories via `lstatSync` and `realpathSync`, matching `steps.ts:569-588` and `branches.ts:1612-1624`) and exit with `EXIT.USAGE` before reading or writing, leaving external files untouched and writing no status row or commit.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on `steps finish --workflow=build --step=build-plan-verify` exiting 0 and ticking `- [x]` in an external plan file (via `../` traversal or a symlink inside `cwd`) or reading an external `Gaps: 0` `--green` report instead of exiting 2 with external files unchanged

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `steps finish --docs-only` validates staged paths before `planTick` writes `--plan`, letting a `build-plan-verify` call commit a ticked file outside `docs/plans/`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2229` · **Goal:** unnamed-attacker
  - **DONE WHEN:** Per `docs/security.md` § Input validation, `.bkit/core/engine/commands/workflow/steps.ts:2111-2141,2229-2231` checks any `planTick` target against `DOCS_ONLY` (`^docs/plans/`) whenever `--docs-only` and `--commit=auto` are active, rejecting a `--plan` path outside `docs/plans/` with `EXIT_OUTSIDE_DOCS` (9) before writing the plan file, posting comments, or committing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --docs-only refuses build-plan-verify --plan targeting a file outside docs/plans/` fails on `steps finish --workflow=build --step=build-plan-verify --docs-only --plan=notes/external-plan.md` exiting 0 and committing the ticked file outside `docs/plans/` instead of exiting 9 with the file unchanged

<!-- bkit:task 2 end -->
