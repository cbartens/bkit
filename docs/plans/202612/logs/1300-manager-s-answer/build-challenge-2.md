Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A security weakness in `migrateStatusLogs`: told privately
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/migrate.ts:189` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** told privately
  - **DONE WHEN:** told privately; every test of it runs in a temporary repository.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged` fails on the case told privately

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A security weakness in who may record a `--by=manager` answer: told privately
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1626` · **Goal:** unnamed-attacker · **Confidence:** possible · **Evidence:** told privately; deferral row `1300-manager-s-answer-challenge-out-of-goal-bkit-core-engine-commands-workflow-decisions-ts-1584-d42640f3` is `OPEN` · **Prior:** C1-4
  - **DONE WHEN:** an owner decision settles it (told privately); once decided, `--by=manager` from the worker's session exits 2 and writes nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a call from the bound worker's own session` fails on the case told privately

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `--by=manager` judges a challenge `Accept` against the plan in the caller's checkout instead of the decision file's, so the enforced answer and the printed `Who may answer` lines can disagree, and a caller copy that rates the task lower would let the manager accept it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1692` · **Goal:** in · **Confidence:** likely · **Evidence:** the manager branch resolves the `Plan:` header against `git(ctx.cwd, ["rev-parse", "--show-toplevel"])` (`decisions.ts:1692-1693`), while `whoMayAnswerParts` resolves it against the decision file's folder (`decisions.ts:311-312`) and `appendRow` writes to the decision file's own checkout (`decisions.ts:453-459`); the manager runs from the main checkout, whose copy of a plan lacks build-time tasks, so today the check fails closed; it fails open only when the caller's copy rates the same task lower, which no current path produces before ship, hence LOW; deferral row `1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1650-80e796bf` is `OPEN` · **Prior:** C1-5
  - **DONE WHEN:** `apply --by=manager` reads the `Plan:` file from the decision file's own checkout (`git rev-parse --show-toplevel` run in the decision file's folder), the root `whoMayAnswerParts` uses, so the refusal and the printed block always agree.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout` fails on exit 0, the `Accept` taken from the caller's `MEDIUM` copy, where the decision file's own plan rates the task `HIGH`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A security weakness in how `apply --by=manager` reads the `Plan:` header: told privately
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1693` · **Goal:** in · **Confidence:** likely · **Evidence:** told privately
  - **DONE WHEN:** told privately; `apply --by=manager` exits 7 naming `workflow:build.hard-blocker-accept` and writes nothing, and the `Who may answer` block shows that option as the owner's.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager treats a Plan header outside the decision file's checkout as unreadable` fails on the case told privately

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A security weakness in the printed manager and owner commands: told privately
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:344` · **Goal:** in · **Confidence:** likely · **Evidence:** told privately; deferral row `1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-342-2e1406aa` is `OPEN` · **Prior:** C1-6
  - **DONE WHEN:** told privately; the owner form keeps the guard's standard `"<BKIT>" decisions apply --by=owner` shape (`.bkit/core/.bkit/providers.md` § Guardrails `Owner answers`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who-may-answer commands with a shell-safe decision file path` fails on the case told privately

<!-- bkit:task 5 end -->
