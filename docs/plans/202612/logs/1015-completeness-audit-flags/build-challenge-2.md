Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An outside pull request commits a run folder as a symbolic link, and a maintainer's `bkit` commands write `engine-call` rows into a run log outside that checkout, on a `feat/{FID}` branch and on any other branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:590` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** still open after task 10, on all three routes. Each joins a run folder's name into a path without checking for a link: `fidLogs` (`.bkit/core/engine/commands/lib.ts:590`, used at `:724`), `lockedRuns` (`:621`) and `changedLogs` (`:652`). The scan they run ahead of takes names from `subdirs`, which leaves links out. In scratch repositories one `bkit tasks open` call added one row to the log outside the checkout on each route with the `HEAD` build, and none with the `origin/dev` build. The effect is small: a row holds only the workflow, command and flag names and a time, and the linked log must already hold an unfinished run. `docs/security.md` § Input validation asks task, step and decision paths to refuse links that leave the checkout. The deferral row `1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-590-71e4af09` already holds all three routes · **Prior:** C1-7
  - **DONE WHEN:** `resolveActiveRun` called without `--file` or `--fid` never returns a run whose `docs/plans/{YYYYMM}/logs/{FID}` folder is a symbolic link, whether the run is found by the `feat/{FID}` branch, by a live workflow lock or by the checkout's changed logs, as the scan did before, and the log the link points to stays byte-identical. A real `{FID}` folder still resolves on each route.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its run folder is a symbolic link to another run's folder` fails on `resolveActiveRun` following the link and returning the linked IN_PROGRESS run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on a non-feat branch when a committed run folder was replaced by a symbolic link` fails on `changedLogs` listing the replaced log and `resolveActiveRun` returning the linked IN_PROGRESS run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined in a linked worktree when the locked run's folder is a symbolic link` fails on `lockedRuns` following the link and returning the linked IN_PROGRESS run

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An outside pull request force-adds the ignored `.lock` file of an unfinished run with a date in the future, it is merged, and every later run on a branch that is not `feat/*` loses its `bkit` calls made without `--file` or has them written to that other run's log
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:628` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `lockedRuns` calls a lock live when `Date.now() - Date.parse(t) < LOCK_IDLE_MS` (`.bkit/core/engine/commands/lib.ts:628`), which is always true for a time in the future, so such a lock never goes stale. In a scratch repository with a committed lock dated 2099 for unfinished run `904-w`, and the maintainer's own changed run `901-x` in a worktree on `claude/t`, the `HEAD` build returned `904-w`; once `901-x` held a live lock too, it returned `undefined`. With no committed lock, or one with an old date, it returned `901-x` both times. The `origin/dev` build returned `undefined` in every case, so only the write to another run's log is new. The plan assumes a lock counts only inside the 30-minute idle window. The effect is small: the rows hold command and flag names only, the completeness check only warns, and `.gitignore` keeps an honest commit from adding a lock
  - **DONE WHEN:** a lock time or run row time later than now never makes a lock live in `lockedRuns`, so `resolveActiveRun` goes on to the checkout's changed logs, and a lock taken or a run stepped within the last 30 minutes still counts as live
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `ignores a workflow lock dated in the future and selects the checkout-changed run` fails on `resolveActiveRun` returning the run the future lock names

<!-- bkit:task 2 end -->
