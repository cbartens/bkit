Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Task 1 breaks a test that no task updates.** The case `collects build publish advisories into advisories` expects the ids `bkit-build-publish-remote` and `bkit-build-publish-invalid`, which Task 1 removes with `detectBuildPublish`, so Group 1 ends with a failing test. Add an `UPDATE` line to Task 1 that rewrites the case to `bkit-landing-invalid`, and name the file in the `Tests` row of **Every place that names the old setting or token today** and under **Sensitive-file changes**. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:552-565`, `:202`, `:209-218`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/checks/before/index.test.ts:149-161` holds the two expectations. A text search for `checks/before/index.test` in the plan finds nothing.

- **The saved mode cannot be read at the moments when Task 9 needs it.** Task 4 defines `savedLanding` so that a row "of a run that is done or failed, does not count", but the commands that Task 9 protects run after the run is recorded as done or failed, so a local design or plan would still push to GitHub. Let one reader return the mode of the workflow's newest run whatever its end state, and let only the resume rule of `worktrees setup` ask for an open run. Task 9 must also name the status file of the feature's worktree for `landVerb`, and its tests must run the real order: close then land, and fail then handover. Task 4's test `savedLanding reads only the run that is still open` changes with it. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:613`, `:619`, `:438`, `:705-706`, `:711-713`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-plan.md:598` runs `workflows close`, which writes `workflow-done` (`.bkit/core/engine/commands/workflow/workflows.ts:2661`), before `:603` runs `branches land`; design has the same order. `bkit-plan.md:105` runs `workflows fail`, which writes `workflow-failed` (`workflows.ts:495`), before `:124` runs `workflows handover --post --push`. `branches land` starts from `cd "{REPO_ROOT}"`, and `landVerb` builds its status path from the current checkout (`.bkit/core/engine/commands/workflow/branches.ts:3584-3592`), where a worktree run has no status file. Q1 option A and `Security & Privacy` **Publishing** both rely on this protection.

- **The word-count record changes one group too late.** Task 10 changes the word count of the workflow sources in Group 2, but `scripts/gate/bkit-text-ceiling.json` changes only in Task 14 (Group 3), and the ceiling test fails both above and below the recorded count, so Group 2 ends with a failing gate. Move the record change for the start steps into Task 10, and lower it again after Task 11. If the count rises after Task 10, the owner's yes to the exact number is needed before Group 2 ends, so the plan has to ask for it up front. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:732`, `:825`, `:213`
  **Confidence:** likely
  **Evidence:** `scripts/gate/bkit-gate-changed.mjs:9-14`, `:42`, `:58-69` add `agent-text-ceiling.test.ts` whenever a file under `.bkit/core/workflows/` changed. `.bkit/core/workflows/bkit-build.md:905` runs the group gate on the changed files. The plan itself says at `:213` that "the check fails above and below the limit".

- **The build cannot commit the conversion of this repo's own `package.json`.** The plan places it in Task 14, but it happens at the code-step finish of Group 1: `steps finish` runs `bkit:generate`, which runs the upgrade, and Task 2's `convertBuildPublish` then removes `build.publish`. `steps finish` accepts only added `bkit.workflows` keys in this repo and refuses a removed one with exit 13, and `bkit-build.md` has no route for exit 13. Move the `package.json` line to Group 1 and say how it lands: as an owner-approved commit of its own, made once Task 2's code exists and before that step finishes, so that `HEAD` already holds the converted shape. Letting `steps finish` accept a generated removal would loosen a guard, needs the owner and belongs to #1414. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:822`, `:574`, `:212`
  **Confidence:** likely
  **Evidence:** `package.json:225-227` still holds `publish`, and `package.json:67` is `bkit:generate`. `.bkit/core/engine/commands/workflow/steps.ts:2537-2576` runs it, and `:2738-2751` refuses unless every changed key was added. `.bkit/core/workflows/bkit-build.md` routes exit 11 and never names exit 13. The plan's input already records this stop as `friction-45` (`plan-input-1.md:1085`), and `docs/failures.jsonl` as `approved-settings-edit-blocked`; the plan names neither.

- **Task 5 departs from a recorded decision without naming it.** It moves `branchTree` from `worktrees.ts` to `lib.ts` and ends the import of `worktrees.ts` in `local-dev.ts`, while the ACTIVE row `849-local-dev-module-avoids-cycle` puts `branchTree` in `worktrees.ts` and lists `worktrees` among the imports of `local-dev.ts`. Name the key, say what changes and why, and add the choice to `Open Questions & Assumptions`. The other way is to avoid the departure: put `countDev` and `startLine` where both files can import them without a cycle, and leave `branchTree` where it is; that has to be weighed against the run's instruction to extend `local-dev.ts`. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:630-631`, `:451`, `:311`
  **Confidence:** proven
  **Evidence:** `docs/decisions.jsonl:477` reads "branchTree moves to worktrees.ts" and "local-dev.ts imports only lib, land, shared and worktrees". A text search for `849-local-dev-module` in the plan finds nothing. The plan's technical reason holds: after the move, no import path was found that leads from `local-dev.ts` back to `worktrees.ts`.

## OPTIONAL

- **Task 13 names eight of the nine lines in each `manage` file.** The missing line is the one that puts the token into every worker's brief: ``workflow with `#{N} publish={false|true}` per `Landing` `` in § Route and start workers, step 10. Add it as `landing={local|pr}`, and keep that order, because `false` becomes `local` and `true` becomes `pr`. The search in `DONE WHEN` finds a leftover, but not swapped values.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:803-808`, `:486`
  **Confidence:** proven
  **Evidence:** `.claude/commands/manage.md:354`; the other lines are `:34`, `:35`, `:71`, step 9 of § Set up the run, `:360`, `:607`, `:634` and `:655`.

- **The default of Q2 goes further than the owner's recorded answer.** `936-published-mode-stops-on-a-newer-local-design` and success criterion 3 both say "the feature's own design", and criterion 3 allows published mode that one exception only, while the default also stops on a newer parent design. The question is rightly asked, but let the unanswered default follow the recorded answer, or stop at Gate 1 until the owner answers.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:238-242`, `:77`
  **Confidence:** likely
  **Evidence:** `docs/decisions.jsonl` row `936-published-mode-stops-on-a-newer-local-design`; the plan's own criterion 3.

- **Leaving out the `origin/dev` test drops a design item, and option A overstates what replaces it.** WS-2 of the design and of the issue asks for that test. This is not counted as `CRITICAL`, because the newer run prompt allows dropping an item with a reason and Q3 leaves the choice to the owner. The text of option A should say that the tests of Tasks 6 to 9 cover today's callers only, and that a call site added later stays unseen.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:243-247`, `:281`
  **Confidence:** likely
  **Evidence:** `docs/plans/202611/924-every-workflow-land-design.md:389`, `:435`; `plan-input-1.md:8`, `:39`.

- **A debug or ship run that fails before its mode is saved still pushes.** Task 9 covers that gap for build, design and plan only, while the plan says that a local run pushes nothing. Use one rule for all five, or say why debug and ship are left out.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:706`, `:474`, `:89`
  **Confidence:** likely
  **Evidence:** in `.bkit/core/workflows/bkit-debug.md` setup is at `:375` and `runtime row` at `:408`; in `bkit-ship.md` they are at `:223` and `:243`.

- **Five planned tests have no row in the `Derived Test Matrix`.** They are `seeds landing pr on install` (Task 2), `a prompt with a landing token takes the lock` (Task 3), `a design that fails before its mode is saved keeps unpushed dev commits off the remote` (Task 9), `no start step names the branch a run starts from` (Task 10) and `close refuses the retired publish flag` (Task 11). Add a row for each, because behaviour tests come only from the matrix.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:132-157`, `:585`, `:604`, `:713`, `:737`, `:773`
  **Confidence:** proven
  **Evidence:** the matrix rows compared with the `TEST FIRST` lines.

- **Task 11 has no line for the existing `--publish` cases of `workflows-close.test.ts`.** Two cases pass a flag that the task removes, and only the table at `:202` names the file. Add an `UPDATE` line that says what each case becomes.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:763`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts:2516`, `:2539`.

- **The sensitive-file list looks incomplete.** `.bkit/core/engine/commands/workflow/locks.ts` gets a new refusal, and `.bkit/core/engine/commands/workflow/tests-base.ts` changes which commit the base test run uses. Add both, because the rule says to treat a file as sensitive when unsure.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:209-218`
  **Confidence:** likely
  **Evidence:** `.agents/rules.md` § Code Changes **Sensitive files**; Tasks 3 and 8.

- **Most of Task 14 already happens at every code step.** `bkit:generate` runs the build and the upgrade at each code-step finish, so the rendered copies, `.bkit/version` and `dist/` are refreshed there. With the `package.json` and word-count lines moved, Task 14 can shrink to the run from the packed package and the last checks.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:821-828`
  **Confidence:** likely
  **Evidence:** `package.json:67`; `.bkit/core/engine/commands/workflow/steps.ts:2537-2576`.

- **A shared refusal would send a local ship in a circle.** Task 6 adds `landing=local` to the message of `assertShipEligible`, but `branches sync --reconcile-feature` calls the same function and still refuses a local run until #938. Give that caller its own text, or add the hint in `setup` only.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:653`, `:269`, `:301`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/branches.ts:2707`; `.bkit/core/engine/commands/workflow/worktrees.ts:593`, `:2386`, `:2388`.

- **The plan does not name #1009, which waits for this work and expects another shape.** #1009 calls `landingRef("published")` and looks for the function in `worktrees.ts`, while this plan puts it in `feature-base.ts` with the values `"pr"` and `"local"`. Add #1009 to `Related Issues`, and note that its plan has to take the new name and place.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:33-50`, `:488-490`, `:627`
  **Confidence:** proven
  **Evidence:** `plan-related-issues.md:262`, `:280-282`, `:308`, `:348`.

## OUT OF SCOPE

- **A route for exit 13 in `bkit-build.md`, and a refusal in `bkit tests plan-check` of a plan that changes `bkit.workflows`.** Both would keep later plans from the stop described in the fourth `CRITICAL` finding, and both belong to #1414.

## SUGGESTED SCOPE EXPANSION

- #1009, `fids design` reads the design from `landingRef(mode)` when it is missing on disk. Source: `plan-related-issues.md:245`. Recommendation: keep separate, and build it after this plan.
- #1377, one `bkit workflows close` for the whole successful ending. Source: `plan-related-issues.md:535`. It changes the same `closeEnding` and `landVerb` code as Tasks 9 and 11. Recommendation: keep separate, and tell its plan that the saved mode replaces the flag.
- #1414, an approved `bkit.workflows` edit that a build cannot commit. Source: `docs/failures.jsonl` `approved-settings-edit-blocked`. Recommendation: keep separate, and use the approved commit from the fourth `CRITICAL` finding here.
- A plain push for a debug run on `dev`. Source: `docs/deferrals.jsonl` `849-debug-on-dev-prefer-plain-push`. Recommendation: keep deferred, and look at it with #938.
- The low-severity review points on the local `dev` sync. Source: `docs/deferrals.jsonl` `849-local-dev-sync-low-review-points`. Recommendation: keep deferred, and read them before Task 5 changes `local-dev.ts`.
