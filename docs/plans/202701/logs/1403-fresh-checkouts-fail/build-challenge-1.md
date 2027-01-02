Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A debug run can never start on a package that does not compile, because the failing setup script ends setup with exit 5
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2850` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/worktrees.ts:2797` runs the script for every workflow, debug and a resumed worktree included, and `:2850` returns exit 5 when it fails. `.bkit/core/workflows/bkit-debug.md` Step 2 and `.bkit/core/workflows/bkit-build.md` Step 2 send every exit but 0 and 3 to the Failure Path. An install fails on the lockfile, but this script compiles the branch's own code, so it fails on exactly the error that debug, or a build resumed on half-finished code, was started to fix. Every later run stops at the same place. Read from the code, not run
  - **DONE WHEN:** the owner has decided what setup does when the script fails on code that the run is there to fix, and setup behaves that way. No agent can settle it: the plan's first Success Criterion and the approved sensitive-file entry for Task 1 say that a failing script fails the setup, and neither mentions debug or a resumed worktree. Options: A) for debug, and for a resumed build worktree, setup logs the script's last output lines, names the failure and exits 0, while a new worktree for design, plan, build or ship still exits 5 or 6; B) the exit stays as it is for every workflow, and `.bkit/core/.bkit/workflows.md` § Local gate scripts says that a person must repair a branch whose setup script fails
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a debug setup goes on when the declared script fails and logs its output` fails on exit 5 instead of 0 (option A)

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The setup script runs without the `.envrc` variables when setup starts from an agent's shell, so a package build that checks its environment fails setup
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1804` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/worktrees.ts:1804` passes the bare `process.env`, although `allowDirenv` has just trusted the worktree's `.envrc`. Gates get those variables from `loadGateEnv` (`.bkit/core/engine/commands/workflow/gate-env.ts:41`, called at `.bkit/core/engine/commands/workflow/junit.ts:484`) because an agent's shell does not load them. The issue comment of 2027-01-02T07:00 in `build-input-1.md` records `Invalid environment variables` failures from such a shell. A build that does not check its environment passes instead, with the missing values compiled into its output
  - **DONE WHEN:** `runSetupScript` starts the script with the variables that `loadGateEnv` returns for the worktree. When they cannot be loaded, the script does not start, and setup exits 6 and logs the reason `loadGateEnv` gives. A project without `.envrc`, a cloud session and CI behave as now, and `install` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script with the variables of the project's .envrc` fails on the script seeing the variable unset (local runtime, `CI` empty, a stub direnv whose `exec` adds the variable)

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Design, plan or build without worktrees switches the checkout away from `dev` while another feature's debug run is working in place there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2601` · **Goal:** in · **Confidence:** likely · **Evidence:** only `openSharedRecord` (`.bkit/core/engine/commands/workflow/worktrees.ts:444`) checks for another live run, and it runs after the switch and only when the branch is still `dev` or `main`, so the new switch at `:2642` never reaches it. Before this diff, exit 7 kept these workflows off `dev`. The live run's rows do not stop the switch: Step 2's `ledgers commit --scope=core` first commits `docs/plans/*/logs/*/*.jsonl` of every feature (`.bkit/core/engine/commands/workflow/ledgers.ts:146`). After the switch, `activeRecord` (`ledgers.ts:577`) returns null for the debug run, so its next commits land on the other feature's branch without the protection of foreign paths, and a branch cut from `origin/dev` takes the debug run's unpushed commits out of the working tree. `.bkit/core/.bkit/workflows.md:1790` promises that the lock and exit 13 stop parallel bkit runs. It can happen in one cloud session, where a debug run that waits for the owner's answer keeps its lock. Read from the code, not run
  - **DONE WHEN:** before design, plan or build leaves `dev`, setup makes the same check as `openSharedRecord`: when another feature has a shared-checkout record and a live or fresh workflow lock, setup exits 13, names that feature, and the checkout stays on `dev`. A record whose run is over does not block the switch. Ship's own switch is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees does not leave a dev that another live run works on` fails on exit 0 and the checkout on `feat/{fid}` instead of exit 13 on `dev` (the other run's lock ignored and its status log committed, so `dev` is clean)

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A design or plan run that is refused for unpushed `dev` commits has already moved the checkout from `dev` to `feat/{fid}`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2642` · **Goal:** in · **Confidence:** likely · **Evidence:** the switch at `.bkit/core/engine/commands/workflow/worktrees.ts:2642` runs before the check for inherited `dev` commits, which throws exit 7 at `:2707`. The detached-checkout path in the same block makes that check before its own switch at `:2580`. It happens when a local `feat/{fid}` was cut from a local `dev` that is ahead of `origin/dev`. No work is lost, but the message tells the user to repair local `dev` while the checkout is no longer on it
  - **DONE WHEN:** for design and plan, the inherited-commit check on the local or fetched `feat/{fid}` runs before the switch from `dev`, and a refused run leaves the checkout on `dev`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a design run without worktrees refused for unpushed dev commits stays on dev` fails on the checkout being on `feat/{fid}` after exit 7

<!-- bkit:task 4 end -->
