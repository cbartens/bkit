Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `.worktrees/{FID}` symlink to the main checkout (or to another feature's worktree) passes the resume guard, so the new set-aside reverts and removes every uncommitted file there, other agents' in-flight work included
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1578`
  - **DONE WHEN:** `bkit worktrees setup` treats `.worktrees/{FID}` as a resumable worktree only when the path itself is not a symbolic link and is a linked worktree of `root`'s repository (its git dir differs from its common dir, and its common dir is `root`'s); anything else exits 10 (`EXIT_NOT_A_WORKTREE`) before any fetch, carry, set-aside or rebase, so `setAside` never restores, unstages or removes a file outside the feature's own worktree. Reproduced: with `.worktrees/42-thing` a symlink to the main checkout, `git rev-parse --show-toplevel` run there prints the main checkout's real path and `fs.realpathSync` of the link prints the same path, so the check at `worktrees.ts:1578` passes, `mode` becomes `resumed`, and `carryLeftovers` runs `git restore --source=HEAD --staged --worktree` and `fs.rmSync` on the main checkout's leftovers (the git dir there is `.git`, not a linked worktree). A symlink to another feature's worktree passes the same way. The agent deny-list bars `git restore .` and `git clean`, but an agent may create the symlink, and the engine then makes the destructive change for it. Cross-ref: `.agents/rules.md` § Universal Rules (Other parallel agents: NEVER revert their changes; Destructive git); `.bkit/workflows.md` `resumed` row ("A plain directory at the path → exit 10, never rebases the main checkout"); the plan's Constraints ("No step runs the new set-aside against the main checkout or against another build's worktree"); `docs/security.md` § Trust boundaries (the CLI validates repository paths).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside` fails on setup taking `mode` `resumed` (exit 0 or 9, never 10) and the main checkout's tracked `a.txt` being put back to `base`, its edit held only in a `set-aside/` patch under the outbox, where the test mints no worktree, writes `owner edit` to `a.txt` in `f.repo`, makes `.worktrees/42-thing` a symlink to `f.repo`, advances `dev`, and expects exit 10, `a.txt` still holding `owner edit`, no `set-aside` folder in the outbox and `f.repo`'s `HEAD` unchanged

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent-written `TEST EXCEPTION` left uncommitted in the plan counts as human-committed once a resume carries it, because the carry commit can hold the plan without the run's `status.jsonl`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:883`
  - **DONE WHEN:** Every carry commit `carryLeftovers` makes also changes the run's `status.jsonl` (for example one `engine-action` `carry` row written with `recordAction` and committed with the record), so `exceptionRefusal` in `.bkit/core/engine/commands/workflow/tests.ts` refuses any plan line that reaches `HEAD` through the carry commit, and `tests.ts` stays unchanged. Today `exceptionRefusal` honours a line whose last commit does not write the status file, on the premise that every engine commit writes it and agents never commit; the carry commit is an engine commit that writes it only when `status.jsonl` happens to be a leftover. The diff's own tests show the shape: `commits leftovers when a copy entry points outside the checkout` asserts the carry commit holds `RECORD_PLAN` alone. The gap is reached when the status file is clean at the resume (`BKIT_ENGINE_JOURNAL=off`, or a ship whose logs `dev` already holds are dropped first) while the plan holds an agent's edit. Cross-ref: the plan's Gate 2 ("each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field"); `.agents/rules.md` § Project Goals (Checks over instructions); `docs/security.md` § Untrusted Content & Prompt Injection (the structural control, not prose, is load-bearing).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a carry commit that holds the plan also writes the run's status file` fails on `git show --name-only --format= HEAD` printing `docs/plans/202610/42-thing-plan.md` alone, where the test writes a `**TEST EXCEPTION:**` line into `RECORD_PLAN` with `writeRecordPlan`, leaves `docs/plans/202610/logs/42-thing/status.jsonl` unchanged, advances `dev`, and expects the carry commit's file list to hold both the plan and `docs/plans/202610/logs/42-thing/status.jsonl`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A nested git repository folder named with a line break forges `[bkit-worktrees]` lines in setup's stderr through the new "left … in place" log line
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:868`
  - **DONE WHEN:** The nested-repository log line prints each folder name escaped (for example with `JSON.stringify`), so a control character in a folder name never starts a new stderr line, and the line still names the folder. Today `rawList` splits `git ls-files -z --others` output on NUL, so a folder name keeps its raw line break, and `log` writes `[bkit-worktrees] left {names} in place…` with the names joined as they are; the text after the break reads to the orchestrating agent as a separate engine line. `docs/deferrals.jsonl` already records the same flaw for the `set aside … in …` line, now at `worktrees.ts:880`; this line came with the nested-repository change and is not named there. Cross-ref: `docs/security.md` § Untrusted Content & Prompt Injection (file names are attacker-controlled text an agent reads); `docs/observability.md` (a diagnostic identifies the subsystem and the event).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a nested repository name with a line break never forges a log line` fails on `r.err` holding a line that starts with `[bkit-worktrees] forged`, where the test runs `git init` in `vendor/x` + line break + `[bkit-worktrees] forged`, edits a tracked `src/app.ts` beside a record file, advances `dev`, and expects no stderr line to start with `[bkit-worktrees] forged`

<!-- bkit:task 3 end -->
