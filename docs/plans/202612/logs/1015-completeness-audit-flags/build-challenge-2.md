Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An outside pull request commits a run folder as a symbolic link, and a maintainer's `bkit` commands write `engine-call` rows into a run log outside that checkout, on a `feat/{FID}` branch and on any other branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:590` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** three lookups join a run folder's name into a path without checking for a link: `fidLogs` (`.bkit/core/engine/commands/lib.ts:590`, used at `:726`), `lockedRuns` (`:621`) and `changedLogs` (`:654`, where `git diff --name-only` still lists a log whose folder became a link). The scan they run ahead of takes names from `subdirs` (`:568-572`), which leaves links out. In scratch repositories the `origin/dev` build resolved no run and wrote nothing on all three routes, and the `HEAD` build resolved the linked run and added one row outside the checkout on each. Round 1 recorded the first route only. The effect is small: a row holds only the workflow, command and flag names and a time, and the linked log must already hold an unfinished run. A linked `status.jsonl` file and a linked `logs` folder were followed before this branch too, so they are not part of this finding. `docs/security.md` § Input validation asks task, step and decision paths to refuse links that leave the checkout. The feature-branch route is already deferred as `1015-completeness-audit-flags-challenge-low-bkit-core-engine-commands-lib-ts-590-0e7559d8`; that row does not name the other two. · **Prior:** C1-7
  - **DONE WHEN:** `resolveActiveRun` called without `--file` or `--fid` never returns a run whose `docs/plans/{YYYYMM}/logs/{FID}` folder is a symbolic link, whether the run is found by the `feat/{FID}` branch, by a live workflow lock or by the checkout's changed logs, as the scan did before, and the log the link points to stays byte-identical. A real `{FID}` folder still resolves on each route.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its run folder is a symbolic link to another run's folder` fails on `resolveActiveRun` following the link and returning the linked IN_PROGRESS run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on a non-feat branch when a committed run folder was replaced by a symbolic link` fails on `changedLogs` listing the replaced log and `resolveActiveRun` returning the linked IN_PROGRESS run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined in a linked worktree when the locked run's folder is a symbolic link` fails on `lockedRuns` following the link and returning the linked IN_PROGRESS run

<!-- bkit:task 1 end -->
