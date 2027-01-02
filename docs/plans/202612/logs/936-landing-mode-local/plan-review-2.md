Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Checked against the branch with `dev` up to `9a5d38fda`. Method: file reads and text search only, no tests or commands. Paths without a folder are under `.bkit/core/engine/commands/workflow/`.

<!-- prettier-ignore -->
| Task | Edits | Symbols, rows and outputs | Consumers |
| --- | --- | --- | --- |
| 1 | `shared/settings.ts`, `checks/before/repo.ts`, `checks/before/index.ts` | `BkitConfig.landing`, `CONFIG_DEFAULTS`, `invalidLanding`, `detectLanding` | `readBkitConfig` has 38 reader files besides its own: **shared utility**. `bkit check` prints the advisory. |
| 2 | `install/modules/core.ts`, `docs/migrations.md` | `convertBuildPublish`, `SEEDED_BKIT_DEFAULTS` with its `comments` | Install and upgrade in every repo: **settings migration**. `bkit:generate` runs the upgrade in this repo at each code step (`package.json:67`), and `steps.ts:2718-2753` checks the result. `uninstall.ts` reads only the per-module keys and is not affected. |
| 3 | `status.ts`, `locks.ts` | `landingRoute`, `retiredPublishToken`, `locks acquire --prompt-file` | The lock route in all five workflows, which already follow `stop` before any write. |
| 4 | `runtime.ts` | `runtime-resolved` row, `runtime row`, `runtime assert`, `savedLanding` | **Multi-reader row:** `ledgers/status.ts`, `workflows.ts`, `status.ts`, `branches.ts` (`devPushesOf`), `prs.ts`, `tests-base.ts`. New fields are additive. |
| 5 | `feature-base.ts`, `local-dev.ts`, `worktrees.ts`, `commands/lib.ts` | `landingRef`, `countDev`, `startLine`, `branchTree` (moved) | `branchTree`: `local-dev.ts:16`, `branches.ts`. `syncLocalDev`: `branches.ts`, `roadmap.ts`, `runs.ts`, `workflows.ts`. |
| 6 | `worktrees.ts` | `worktrees setup`, `devBase`, `worktreeBase`, `addWorktree`, `assertShipEligible`, `inheritedDevRefusal` | All five workflows. `devBase`: `tests-base.ts:988`, `branches.ts:3804`. `assertShipEligible`: `branches.ts:2707`. **Guard on unpushed `dev` work.** |
| 7 | `worktrees.ts` | `newerLocalDesign`, `--description-file` | Design, plan and build. It reuses `parentDesignLink` (`fids.ts:468`). `fids.ts` does not import `worktrees.ts`, so there is no import cycle. |
| 8 | `tests-base.ts`, `branches.ts` | `mergeDevDocs`, `branches sync --merge-docs`, `branches anchor-read --against-dev-base` | `mergeDevDocs` callers: `branches.ts:1139`, `2996`, `3391`. Workflow calls: `bkit-build.md:221`, `617`, `690`. |
| 9 | `branches.ts`, `workflows.ts` | `landVerb`, `handoverVerb` | `bkit-design.md:124`, `696`; `bkit-plan.md:124`, `603`; `bkit-build.md:196-200`, `411-419`; `bkit-debug.md:150`, `220-224`; `bkit-ship.md:141`, `897-901`. **Push guards.** |
| 10 | Six workflow sources, `.bkit/instructions.md`, three audit tests, snapshots | Step 1 and Step 2 command lines | Rendered copies for five hosts. The word ceiling in `scripts/gate/bkit-text-ceiling.json`. |
| 11 | `workflows.ts`, `status.ts`, `repo.ts`, `settings.ts`, `bkit-build.md` | `publish` on the `workflow-done` and `outcome` rows, `--publish`, `status route`, `repo info` | `telemetry.ts:2163` accepts a boolean for any workflow. `closeLocalDev` (`workflows.ts:3733`). `summary.ts:1042` prints it for build only. No other reader found. |
| 12, 13 | Docs, the five `manage` files | Text | Agents. Each `manage` file has nine lines with the old names, as the plan says. |
| 14 | `package.json`, `.bkit/version`, `dist/`, the ceiling record | `bkit.workflows.landing` in this repo | Every bkit command that runs in this repo. |

**Plan claims that still hold after the six new commits:** the callers of `branchTree`, `devBase` and `mergeDevDocs`; the second `ORIGIN_DEV` in `worktrees.ts`; `EXIT_LAND_STOPPED` and `EXIT_REFUSED`; the ceiling of 59100; the "No hit" folders; and #1375 not being in this branch.

## CRITICAL

- **Task 2 makes the code step of Group 1 impossible to finish.** That step ends with `bkit steps finish`, which runs `bkit:generate`, which builds the new code and runs `bkit upgrade`. The new `convertBuildPublish` then removes `build.publish` from this repo's `package.json`, and the refreshed `comments` change too. `steps finish` allows only added `bkit.workflows` keys, so it exits 13 with nothing written. Restoring the old values does not help, because the next run converts them again, and `bkit-build.md` has no route for exit 13. The plan leaves the `package.json` change to Task 14 in Group 3. Fix: make this repo's change (remove `build.publish`, add `landing: "pr"`, and use the exact new `comments` texts) an owner-approved commit of its own, after the red tests of Group 1 and before its code step finishes. Say who makes that commit, let Task 14 only check the result, and name the known failure `approved-settings-edit-blocked` (#1414) in the plan. Also say that `.bkit/version`, `dist/` and the rendered copies change at every group's code step, not only in Task 14. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:574`, `:822`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:2738-2751` (only added keys pass) and `:347` (exit 13); `package.json:67`; `docs/failures.jsonl:584`; `docs/decisions.jsonl:678` ("lands in its own commit"); `plan-input-1.md:1085` names the same failure, and the plan does not mention it

- **Both push guards of Task 9 look for an open run, but they run after the run has ended.** `savedLanding` ignores a run that is done or failed. `branches land` runs after `workflows close` has written `workflow-done`, and the failure handover runs after `workflows fail` has written `workflow-failed`. So a local design or plan is still pushed to `origin/dev`, and a failed local debug or ship still pushes its record. A failed published build falls under "no saved mode yet" and stops pushing its record, which breaks "published mode behaves exactly as today". `landVerb` also reads the status log of the folder it is called from. The workflow calls it from the main checkout, which does not hold this run's log. Task 13 then removes the manager's own ban on that push, so nothing is left to stop it. Fix: let both guards read the mode of the last run of the workflow, whatever its state, and let `landVerb` read it from the feature's worktree or branch. The tests must write the real `workflow-done` and `workflow-failed` rows first and call `branches land` from a main checkout on `dev`. Add one test that a failed published build still pushes its record. A test that seeds only an open run would pass and hide the fault. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:613`, `:705-713`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/ledgers/status.ts:536-538`; `workflows.ts:495`, `:2661`; `branches.ts:3584-3592`; `.bkit/core/workflows/bkit-design.md:105-124`, `:691-696`; `.bkit/core/workflows/bkit-plan.md:598-603`; `branches-sync.test.ts:1628-1632` (the fixture holds an open run only); the design's WS-1 says that the failure path reads the saved row

- **A local ship or debug still publishes, although the plan tells the owner that a local run pushes nothing.** Task 6 lets `landing=local` start both workflows and skips the ship refusal, but Task 9 guards only the design and plan close and the handover. The plan says that `branches sync --reconcile-feature` stops a local ship before any push. That holds only for a branch that carries unpushed `dev` commits. Any other branch goes on to `branches push`, a pull request and the merge into `origin/dev`. When the refusal does fire, the run now takes the Failure Path, whose `handover --flush` pushes the record to `origin/dev`. Today the same ship stops cleanly in Step 1. Debug has no such check at all: it pushes the branch and opens a pull request. No test row covers either. Fix: add a guard for the saved mode where these runs push and open or merge a pull request (`branches push`, `prs open`, `prs merge`, `handover --flush`), or let setup stop `landing=local` for ship and debug until #938 lands. Then add the test rows and correct the statements at lines 67, 89, 269 and 301. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:67`, `:89`, `:269`, `:653`, `:704-713`
  **Confidence:** likely
  **Evidence:** `worktrees.ts:593-597` (returns when nothing is inherited); `branches.ts:2705-2719`; `.bkit/core/workflows/bkit-ship.md:141`, `:228`, `:314-347`; `.bkit/core/workflows/bkit-debug.md:777`, `:883`, `:916-924`

- **Group 2 cannot pass its gate, because the word ceiling is updated only in Group 3.** Task 10 changes six workflow files. The group gate runs the ceiling test for any change under `.bkit/core/workflows/`, and that test fails both above and below 59100 words. Only Task 14 updates the record, and a higher count needs an approval first. The known gotcha on this test is in the run's own knowledge file, and the plan does not act on it. Fix: move Task 10 to Group 3. Group 2 then holds Tasks 6-9 with 18 tests, and Group 3 holds Tasks 10-14 with 9 tests, which fits the caps and keeps every dependency. (plan edit)
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:719-741`, `:825`
  **Confidence:** likely
  **Evidence:** `scripts/gate/bkit-gate-changed.mjs:65-69`; the case "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" in `agent-text-ceiling.test.ts`; `scripts/gate/bkit-text-ceiling.json:11`; `related-knowledge.md:12` (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`)

## OPTIONAL

- **No test proves that build passes the mode to the two later readers.** Task 11 adds `--landing={LANDING}` to `branches sync --merge-docs` and `branches anchor-read`. If one of them is missed, a local build after a split silently uses `origin/dev`, and the tests of Task 8 stay green. Check both flags in the Task 11 case of `workflow-shape.test.ts`. The `anchor-read` call is in Step 5 (Plan Current), not in Step 4 as the task says.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:757`, `:775`
  **Confidence:** proven
  **Evidence:** `.bkit/core/workflows/bkit-build.md:617`, `:686-690`

- **Task 8 should name `docsBehindOf`.** `mergeDevDocs` decides whether to merge by counting commits against a fixed `origin/dev`, so changing only the merged ref would skip docs that exist only on local `dev`. Give the count the same ref, and let the test put its docs change on local `dev` only. The printed `docsBehind` of `branches sync` uses the same count.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:690-697`
  **Confidence:** proven
  **Evidence:** `branches.ts:2011-2015`, `:2031-2032`, `:2974`

- **Two sets of existing tests will break and are not named in a task.** Task 11 removes `--publish`, but does not list the cases in `workflows-close.test.ts` that pass it. Task 6 changes the help of exit 7, and `worktrees.test.ts` checks a sentence of that help word for word. Add both files as `UPDATE` lines.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:655`, `:749-767`
  **Confidence:** proven
  **Evidence:** `workflows-close.test.ts:2514-2524`, `:2536-2541`; `worktrees.test.ts:2186-2198`; `worktrees.ts:2322-2323`

- **The source of a saved mode is not defined for a resumed run.** `landingSource` allows `token`, `setting` and `coerced`, but `savedLanding` returns only the mode. On a resume, setup must still print a valid source, because `runtime row` checks it. Let `savedLanding` return the saved source too, so a resume keeps it.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:364`, `:425`, `:613`
  **Confidence:** likely
  **Evidence:** the plan's own field list; `docs/plans/202611/924-every-workflow-land-design.md:414`

- **Setup would ask GitHub for the login state a second time.** Task 6 resolves the runtime with `detect`, which runs `gh auth status` on each call. Setup calls it today only with `--detect`. Use `classifyAt`, or reuse the result that setup already has.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:649`
  **Confidence:** proven
  **Evidence:** `runtime.ts:152-163`; `worktrees.ts:2407-2410`

- **Four promised behaviours have no test.** These are the stop with exit 7 when the clone has no local `dev`, the missing "push `dev` before the feature PR" line in local mode, the start of a local debug, and `repo info` without the two old outputs. Add a case or an assertion for each. The caps of Tasks 6 and 11 leave room for them.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:116`, `:650-652`, `:756`
  **Confidence:** likely
  **Evidence:** the `Derived Test Matrix` (lines 134-157) and the `TEST FIRST` lists of Tasks 6 and 11; `worktrees.ts:491-493`

- **Two planned tests need a tighter setup.** The CI case of Task 6 says that the run starts from `origin/dev`. For a build, that holds only after a split, because published mode uses local `dev` while it is only ahead. Use design, plan or a split there. The audit case of Task 10 must allow the correct mentions of `origin/dev` in debug and plan, such as the fetch in Step 1.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:665`, `:737`
  **Confidence:** proven
  **Evidence:** `worktrees.ts:490-495`; `.bkit/core/workflows/bkit-debug.md:245`, `:377`; `.bkit/core/workflows/bkit-plan.md:135`

- **The sensitive-file entry for `workflow-shape.test.ts` does not say that two cases are removed.** Both cases guard against a push by a held build. The Supersession Inventory names the removal, but the owner approves the sensitive-file list. Name it there, with the tests of Task 9 that take over.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:217`, `:508`, `:759`
  **Confidence:** proven
  **Evidence:** `workflow-shape.test.ts:1219-1251`

- **Three design items are dropped only in the Context table.** The design wants `landingRef` at the clean-up proof and at the close gate, and wants `repo info` to print `landing`. Add one line for each to `Out of Scope`, so that #937 and #938 find them.
  **Location:** `docs/plans/202612/logs/936-landing-mode-local/plan-v1-draft.md:26`, `:28`, `:271-281`
  **Confidence:** proven
  **Evidence:** `docs/plans/202611/924-every-workflow-land-design.md:411`, `:431`

- **High-risk shared surfaces to watch in the build review.** These are `readBkitConfig`, the settings conversion in `core.ts`, `commands/lib.ts` (the `branchTree` move), the `runtime-resolved` row and `worktrees setup`. The planned changes to them are additive or tested, apart from the findings above.
  **Location:** Tasks 1, 2, 4, 5 and 6
  **Confidence:** likely
  **Evidence:** the `Surface-Area Map`

## OUT OF SCOPE

- `bkit-build.md` has no route for exit 13 of `steps finish`, and `tests plan-check` does not warn about a task that changes `bkit.workflows`. #1414 tracks this. This plan only needs to work around it.
- A published build does not stop when local `dev` holds a newer version of its plan. The check of Task 7 covers designs only, as the owner decided.
