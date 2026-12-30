Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An outside pull request whose `feat/{FID}` branch commits its own run folder as a symbolic link makes a maintainer's `bkit` commands write `engine-call` rows into a run log outside that checkout
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:590` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `fidLogs` (`.bkit/core/engine/commands/lib.ts:590-593`) joins the branch's `{FID}` into a path without checking the folder, and the `feat/*` route at `:726` uses it. The scan it replaces took folder names from `subdirs` (`:568-574`), which leaves symbolic links out. In a scratch repository on a `feat/*` branch with a linked run folder, the `origin/dev` build resolved no run and wrote nothing, and the `HEAD` build resolved the run and added one row to the log outside the checkout. The effect is small: the row holds only the command and flag names, and the linked log must already hold an unfinished run. `docs/security.md` § Input validation asks task, step and decision paths to refuse links that leave the checkout.
  - **DONE WHEN:** on a `feat/{FID}` branch, `resolveActiveRun` returns `undefined` when `docs/plans/{YYYYMM}/logs/{FID}` is a symbolic link, as the scan did before, and the log the link points to stays byte-identical. A real `{FID}` folder still resolves.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its run folder is a symbolic link to another run's folder` fails on `resolveActiveRun` following the link and returning the linked IN_PROGRESS run

<!-- bkit:task 1 end -->
