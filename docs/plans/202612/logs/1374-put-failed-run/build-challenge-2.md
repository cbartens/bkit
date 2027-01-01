Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A branch from an outside party commits a Git folder's own files (`HEAD`, `config`, `objects/`, `refs/`) into a feature's log folder, and `bkit workflows input` then runs a command named in that `config` as the user, and also copies a file from outside the checkout into the input file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3812` · **Goal:** in · **Confidence:** proven · **Evidence:** `statusCopies` (`workflows.ts:3812`, and through `textAt` at `:3785`) and `failedRunHandover` (`:3869` and `:3883`) run Git with the feature's log folder as the working directory. Git takes a folder that holds those files for a repository of its own and obeys its `config`. Checked with this branch's `dist/cli.js` and Git 2.56.0 in throwaway repositories: (1) a harmless marker command from that `config` ran, also after a normal commit and `git clone`, exit 0 and no log line; the same call with the `dist/` of the merge base 703c1a6c3 ran nothing, and neither did `workflows start`, `status resume` and `status route`; (2) a `config` that names another top folder makes `inRepoFile` compare with that folder, so a linked `build-run-1` put the text of a `build-handover.md` outside the checkout into `debug-input-2.md`, while the same link without the Git files was left out as TASK 9 of the plan wants. The plan's edge case "The handover is a symbolic link, or resolves outside the checkout" is not met. `docs/security.md` § Input validation wants paths outside the checkout refused before any effect. MEDIUM and not higher, because `worktrees setup` already runs that branch's package install when it creates or resumes a worktree; it runs none when the branch is adopted in place. `recordFailureHandover` calls `statusCopies` too: `workflows handover` on a new handover ran the same marker command, and with the `dist/` of the merge base it ran nothing
  - **DONE WHEN:** no Git call of `workflows input` or `workflows handover` that this build added obeys settings from the feature's log folder: Git runs from the checkout's top folder, which comes from the status log's own path (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` below it, as `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` derives `bookRoot`) and not from a Git call inside the log folder, and the link check compares with that same folder; a handover in the checkout, in `build-run-{n}/` and on `origin/dev` is added as before, also from a linked worktree; and no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the next input obeys no Git settings from the feature's log folder` fails on the outside file's text being in the input, for a log folder that holds `HEAD`, `objects/`, `refs/` and a `config` naming another top folder, and a `build-run-1` that links outside the checkout; also covers a `config` whose harmless marker command must not run

<!-- bkit:task 1 end -->
