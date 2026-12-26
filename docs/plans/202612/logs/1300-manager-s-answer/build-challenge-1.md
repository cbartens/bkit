Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager or owner who runs the owner command that a worktree build's `Who may answer` block prints gets a hard deny on Claude Code, Cursor, OpenCode and Antigravity, because the block quotes the worktree's bkit path while the guard accepts only the main checkout's
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:336` · **Goal:** in · **Confidence:** likely · **Evidence:** `whoMayAnswerParts` takes `top` from `git rev-parse --show-toplevel` in the decision file's folder (`decisions.ts:311`) and passes it to `resolveBkitBinary` (`decisions.ts:336`); in a linked worktree that is the worktree root (`git -C docs/plans/202612/logs/1300-manager-s-answer rev-parse --show-toplevel` prints `.worktrees/1300-manager-s-answer`, which holds its own `node_modules/.bin/bkit`), so the other-hosts owner form reads `"<worktree>/node_modules/.bin/bkit" decisions apply --by=owner …`; the guard's `ownerBkitPath` (`.bkit/core/hooks/guardrails-tiers.js:1468-1497`) resolves the folder above `--git-common-dir`, the main checkout, `isStandardOwnerAnswer` refuses any other quoted path (`:1514`), and `:1633-1637` turns that into a hard deny; `.bkit/core/.bkit/providers.md` § Guardrails `Owner answers` row and `repo info` (`repo.ts:223,237`, `repoRoot` = main checkout) define `<BKIT>` / `{BKIT}` as the main checkout's path, and the plan says Task 9 prints "only the guard's standard forms"; every Task 9 and Task 15 test binds a main-checkout fixture only, so none sees it. In bkit's own repository the printed manager command also runs the worktree's in-progress `dist/cli.js` (`node_modules/bkit -> ..`)
  - **DONE WHEN:** `whoMayAnswerParts` resolves the bkit path for the main checkout, as `repo info` does (`repoRoot` / `mainCheckoutRoot` of the decision file's folder), so a pause written in a linked worktree prints manager and owner commands whose quoted path equals the guard's `ownerBkitPath`; the `--file` path stays the decision file's absolute path, and `handoverShow` stays free of both.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts in a linked worktree prints the owner command with the main checkout's bkit path` fails on the other-hosts owner form quoting `<worktree>/node_modules/.bin/bkit` instead of `<main>/node_modules/.bin/bkit` when the main checkout and the linked worktree each hold a `node_modules/.bin/bkit`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A manager who runs the printed `--by=manager` command from the main checkout is refused, with exit 7, every `Accept` of a fixable `MEDIUM` / `LOW` challenge finding that the `Who may answer` block says he may give, because the engine reads the main checkout's copy of the plan, which lacks the challenge tasks the build wrote into its worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1692` · **Goal:** in · **Confidence:** likely · **Evidence:** the `--by=manager` branch resolves `Plan:` against `git rev-parse --show-toplevel` of `ctx.cwd` (`decisions.ts:1692-1693`), while `whoMayAnswerParts` resolves it against the decision file's checkout (`decisions.ts:311-312`); `whoMayAnswer` returns `owner` (`workflow:build.hard-blocker-accept`) when the plan holds no block for the task (`open-decision.ts:1232-1237`); challenge tasks are written into the worktree's plan during the build: `bkit:task 13 start` occurs once in `.worktrees/1300-manager-s-answer/docs/plans/202612/1300-manager-s-answer-plan.md` and zero times in the main checkout's copy and in `dev:`; the printed manager command carries no `cd` (`decisions.ts:342`) and the plan's Concrete Example step 2 runs it with an absolute `--file` from the manager's own folder. The open finding deferred it as a hypothetical "caller copy that rates the task lower" (`docs/deferrals.jsonl` `1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1650-80e796bf`); in the default worktree layout the refusal is the normal outcome, contradicting the Edge Cases row "A manager `Accept` on a fixable `MEDIUM` / `LOW` finding → Recorded as `Accept (assumed)`" and sending each such pause to the owner (`Runs finish unattended`) · **Prior:** C1-5
  - **DONE WHEN:** `apply --by=manager` reads the `Plan:` file from the decision file's own checkout, the root `whoMayAnswerParts` uses, so a call from the main checkout, a linked worktree or any other folder returns the same verdict as the printed `Who may answer` lines for the same file.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause` fails on exit 7 naming `workflow:build.hard-blocker-accept`, because the main checkout's plan holds no block for the `MEDIUM` task that only the linked worktree's plan holds

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A manager that sends its answer a second time (a repeated relay, a re-run of its own command) after the worker recorded the fix task or routed the pause replaces the row the build acted on, so the item loses its `fixTask`, a resume writes a second fix task block, and the summary keeps the verify FAIL
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1690` · **Goal:** in · **Confidence:** likely · **Evidence:** the `--by=manager` branch (`decisions.ts:1690-1746`) checks the binding, `whoMayAnswer` and owner-held answers, but never whether the question's answer already carries a `fixTask` or whether a `build-decision` `step-done` row already names the file in `artifacts` (this run's `status.jsonl` holds such rows); the fold keeps only the last row per question and takes `fixTask` from that row alone (`open-decision.ts:355,367`), and the printed manager command carries no `--fix-task` (`decisions.ts:342`), so even an identical repeat drops the task; `/bkit-build` Decision Pause step 5 reuses a task only "If `decisions answers` already lists the item with a `fixTask`" (`bkit-build.md:311`), else it writes a new block; `.bkit/core/.bkit/workflows.md` § Coverage row "Failed group execution, verification or gap remediation before a verify pause" keeps the FAIL on "a missing or wrong `fixTask`"; `openDecision` never reopens a routed file, so nothing re-routes the new answer. `--by=worker` cannot do this, because `applyRecommendations` skips decided items (`decisions.ts:582`)
  - **DONE WHEN:** `apply --by=manager` exits 2 and writes no row for any question in the call when that question's folded answer already carries a `fixTask`, or when a `build-decision` `step-done` row names the decision file in `artifacts`, naming the question or the file and that the build already acted on it; a manager answer on an unrouted question with no recorded fix task is written as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question whose recorded answer already carries a fix task` fails on exit 0 and `decisions answers` then printing the item with `fixTask: null`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a pause a build-decision row already routed` fails on exit 0 and a new `by: manager` row for the routed file

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A gate re-run in a bound managed run writes a row with `by: manager` whose answer text says "the owner resumed the run", so `decisions answers` and every reader of the answer text credit the owner with the manager's resume
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:550` · **Goal:** in · **Confidence:** likely · **Evidence:** `answerRerun` now picks `by` from `managedRunFor` (`decisions.ts:551-552`) but keeps the fixed text `Try again — the owner resumed the run, so the gate runs again first (…)` (`decisions.ts:550`); `decisions answers` prints `answer` beside `by`; the plan's Outcome and Success Criterion 3 make an honest record of who decided the point of the change; the Task 4 test `route --rerun in a bound managed run records Try again by manager with why rerun` checks only `by` and `why`
  - **DONE WHEN:** a re-run row written with `by: manager` says in its answer text that the manager resumed the run, and a row written with `by: owner` keeps the owner wording; the answer still starts with `Try again — ` so the fold reads the same option.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun in a bound managed run names the manager in the Try again answer` fails on the `by: manager` row's answer text reading "the owner resumed the run"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A standalone resume with `ask` false, or headless, after the managed run's marker is gone keeps the manager's flagged answer as the live one: `apply --by=worker` skips the item, `decisions route` acts on the manager's choice, and step 5 tells the worker to record an owner reply nobody gave
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:297` · **Goal:** in · **Confidence:** likely · **Evidence:** `applyRecommendations` skips every item whose folded `decision` is set (`decisions.ts:582`), and the fold counts a `by: manager` row whether or not a marker lists the FID (`open-decision.ts:355-367`), so only `decisions answers` flags it (`decisions.ts:1868-1885`); step 3 sends an `ask` false run straight to `apply --by=worker` and then to step 5 on exit 0 (`bkit-build.md:261-269`), where the new rule says "A `flag` item is unanswered, manager's choice aside: Record the owner's reply, `--by=owner`" (`bkit-build.md:297-298`) although step 4 never ran; the plan's Edge Cases row "A standalone resume after the marker is gone, where `decisions answers` flags the manager's `Fix now`" expects the manager's choice never to stand in for the owner's, and § Managed-run ask-point authority says a run no managed run covers applies "the base rules unchanged", which take the recommendation when `ask` is false. The window is narrow: the manager answered, then the run ended before the worker's `steps finish --step=build-decision`
  - **DONE WHEN:** outside a managed run bound to the FID, `apply --by=worker` treats an item whose folded answer is a `by: manager` row as unanswered and takes its recommendation (a hard blocker stays a hard blocker, exit 4), and step 5's `flag` rule applies only to items step 4 asked the owner.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker takes the recommendation for an item whose only answer is a manager answer outside an active managed run` fails on the worker writing no row for that item, so `decisions answers` still holds only the flagged manager answer

<!-- bkit:task 5 end -->

