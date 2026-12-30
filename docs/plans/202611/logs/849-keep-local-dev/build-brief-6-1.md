# Brief: group 6 — Workflow display, ship Step 11 retirement and generated files

Plan: Keep Local `dev` Level With `origin/dev` After Every Landing Implementation Plan

## Why and what

### Narrative

Every close that lands on `dev` leaves local `dev` level with `origin/dev` when a fast-forward can do it safely. When it can't, the final message says plainly that the work landed, how far local `dev` is ahead or behind, why it wasn't moved, and what to do by hand.

### Success Criteria

- After every push to `dev` (design/plan close, ship close including the final `ship DONE` commit, build/debug `branches push --mode=dev`, `runs dispatch` re-trigger on `dev`, failure-record handovers including ship's `ship-failed/{FID}` PR fallback, roadmap mirror pushes), a clean local `dev` that is only behind ends equal to `origin/dev`. Equal stays a no-op.
- Each of those paths reports one result: equal, fast-forwarded, ahead, divergent, blocked (with the reason) or unavailable (fetch failed). A blocked sync never turns a successful landing into a failure.
- When the fast-forward succeeds but the frozen install fails, the close still exits 0 and its sync line says the install failed and how to re-run it. No `friction` row. Standalone `bkit branches sync-dev` keeps exit 16.
- Local commits, staged changes, working-tree edits, the active branch and other worktrees are never changed by the automatic sync (including an `IN_PROGRESS` debug Stop handover on `dev`, whose pre-Stop fix commits and parked copy stay intact for resume).
- The ahead / divergent message gives the counts and a plain manual step. It drops the `git pull --rebase` advice, which is wrong when local commits were already squashed into `origin/dev`.
- All four stale "publish `dev`" advice strings (`unpushedDevCause` in `branches.ts:3299`, `assertShipEligible` in `worktrees.ts:381`, `inheritedDevRefusal` in `worktrees.ts:396`, and `setup`'s `EXIT_REFUSED` help text in `worktrees.ts:1940`) are reworded to drop the blind `git push origin dev` / `publish dev` instruction and instead point at inspecting local-only `dev` commits (`git log --oneline origin/dev..dev`) and bringing local `dev` level by hand; deferral `849-publish-dev-advice-stays-with-842` is closed in `docs/deferrals.jsonl`.

The issue's two remaining bullets are a step and a test list, not outcomes: "Ship's sync moves into `workflows close`, after the final `ship DONE` landing. Ship Step 11 (was Step 13 pre-#911) is removed." is carried by the Process Sketch and Tasks 6 and 10, and its test list by the Derived Test Matrix.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| The recovery tool for an already-diverged local `dev`: `bkit branches dev-status`, `bkit branches dev-reconcile`, `@bkit-utility-sync-dev`, copy classification, replay of unpublished commits, `dev-backup/*` branches, the hold ref (design WS-1 to WS-4, P-1) | The issue's Scope decision (2026-11-10) cuts it; no Success Criterion needs it, because the ahead / divergent line names a manual step instead. | A new issue with real cases, if divergence needing a tool keeps happening (deferral `849-local-dev-recovery-tool`). |
| Refusal tests under a non-English git locale (design WS-6) | The issue's Scope decision lists them among cases nobody has seen; `blocked` reasons come from porcelain git state, so a locale can only degrade a reason to `git-refused`, never the state or exit code. | Deferral `849-local-dev-locale-tests`. |
| Telemetry on how often the sync ends `blocked` or `divergent` | Declared out of scope by the design (WS-6); the line reports each case, and no criterion asks for counts. | Deferral `849-local-dev-sync-outcome-telemetry`. |
| Making debug-on-`dev` prefer the plain push so it stops creating copied commits | Declared out of scope by the design (WS-7); the plan reports the resulting divergence with the routine `replayedOwn` line. | Deferral `849-debug-on-dev-prefer-plain-push`. |

### Sensitive-file changes

**Sensitive-file changes:**

- `.bkit/core/engine/checks/status-holes.ts`: stops expecting the step `ship-switch-to-dev` and accepts it in old logs (Task 10; Q5 A).
- `.bkit/core/workflows/bkit-ship.md`: that step goes, and the closing step is renumbered (Task 10; Q5 A). Its Failure Path and its Merge Question Stop end with the line about local `dev` (Task 9; Q36).
- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md` and `bkit-debug.md`: the final message, the Failure Path and the Stop routes show the line about local `dev` (Task 9; Q5 A).
- `.bkit/core/engine/commands/workflow/step-table.ts`: the step `ship-switch-to-dev` leaves the list that resume uses, and a run that stopped right after it resumes at `ship-close-workflow` (Task 10; Q36).
- `.bkit/core/engine/commands/workflow/branches.ts` and `worktrees.ts`: the refusals that ask for `dev` to be published get the wording the owner settled on 27 December. When they refuse does not change (Task 4; Q36).
- `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`: new check, every command that can push `dev` must report `localDev`. Four pushes that never reach `dev` are named exemptions, and each one is checked in the source (Task 8; Q36).
- `workflow-shape.test.ts`, `ship-invariants.test.ts`, `skip-ci-subject-audit.test.ts` and `status-holes.test.ts`: only the assertions that state the old ship step or its number follow the new one, and the planned tests are added (Tasks 9 and 10; Q36).
- `.bkit/instructions.md`: the matching lines of the workflow edits above.
- The installed copies, the five render snapshots, `.bkit/version` and `dist/`: only what the repo's own commands rebuild from the edits above.

## Where it fits

- Group 1: Sync core — done
  - TASK 1: Create `syncLocalDev` with its states, counts, fast-forward move and lines — done
  - TASK 2: Read `blocked` reasons from git state, report install failure, never throw, and pin the routine wordings — done
- Group 2: The two existing sync verbs and stale advice rewording — done
  - TASK 3: Move `branches sync-dev` and `branches land` onto `syncLocalDev` and delete `fastForwardDev` — done
  - TASK 4: Drop `git pull --rebase` from the own-commit replay log, reword the four "publish `dev`" advice sites, and close deferral `849-publish-dev-advice-stays-with-842` — done
- Group 3: Review fixes to the sync core — done
  - TASK 12: Keep ignored files and stashed edits safe in the fast-forward, and correct the `occupied` and `edited-files` advice — done
- Group 4: Git's own reason for a refused fast-forward — done
  - TASK 13: Log git's error text when it refuses the fast-forward, and cover the sync call of `branches land` — done
- Group 5: Every other `dev`-pushing verb reports `localDev` — done
  - TASK 5: Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build` — done
  - TASK 6: Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — done
  - TASK 7: Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger — done
  - TASK 8: Add the reachability contract test and declare `localDev` in every reached verb's output spec — done
- Group 6: Workflow display, ship Step 11 retirement and generated files — this group
  - TASK 9: Show `localDev.line` in the workflows' final messages and Failure Paths — open
  - TASK 10: Retire ship Step 11 and renumber Close Workflow to Step 11 — open
  - TASK 11: Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates — open

### Skills to read

None.

## The work

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Show `localDev.line` in the workflows' final messages and Failure Paths
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: hold `branches land`'s `localDev.line` as `LOCAL_DEV_LINE` (`:587`); the final-return step (`:608`) displays `{FINAL_RETURN}` then `{LOCAL_DEV_LINE}` when set; the Failure Path STOP (`:104`, `:109`) ends with the handover's `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same three changes as `bkit-design.md` (`:496`, `:517`, `:104`, `:109`)
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the in-place `branches push --mode=dev` (`:799`) holds `LOCAL_DEV_LINE`; a re-triggering in-place `runs dispatch` (`:864`) replaces it with its non-null `localDev.line`; the final return (`:935`) displays it after `{FINAL_RETURN}`; Failure Path (`:129`, `:134`) and Loop Question Stop (`:187`, `:194`, which delegates routing to Failure Path step 5) end with the handover's `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Failure Path (`:156`, `:161`) and Decision Pause Stop (`:394`, `:401`) STOPs after `workflows handover --push` end with its `localDev.line` when not null
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the Failure Path after `workflows handover --flush` (`:118`, `:123`) and the Merge Question Stop route after `--push` (`:855`, `:858`) end with its `localDev.line` when not null
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `:222` (every `dev`-pushing verb reports `localDev`; the final message shows its line), `:155` and `:834` (the handover's line)
  - **UPDATE:** `.bkit/instructions.md`: before editing each workflow's sentences, run `pnpm instructions:show --file {basename}`; then hand-edit the `- source:` blocks of `bkit-build.md` (`:10308`), `bkit-debug.md` (`:10671`), `bkit-design.md` (`:10840`), `bkit-plan.md` (`:10909`) and `bkit-ship.md` (`:10965`) so every standing line Task 9 rewrites is quoted as it now reads
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render -u`, then confirmed by a plain re-run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated by the same run
  - **READ:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: how it extracts the `branches land` line from the Close Workflow block of `bkit-design.md` / `bkit-plan.md` (`:2-4`), so holding `localDev.line` as `LOCAL_DEV_LINE` keeps that line extractable
  - **DEPENDS ON:** 8
  - **DONE WHEN:** each named workflow names `localDev.line` where described; `grep -n 'localDev' .bkit/core/.bkit/workflows.md` finds the `:155`, `:222` and `:834` edits; `pnpm vitest run .bkit/core/engine/audits/workflows` passes (fence syntax and shape audits); `pnpm vitest run .bkit/core/engine/audits/workflows/close-squash.integration.test.ts` passes (the `branches land` extraction still works); `pnpm vitest run .bkit/core/engine/tools/instructions-coverage.test.ts` passes; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; the 3 tests below pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan close > shows the landing's localDev line after FINAL_RETURN` fails on `bkit-design.md` or `bkit-plan.md` lacking `LOCAL_DEV_LINE` after `{FINAL_RETURN}`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug on dev > shows the last dev-pushing verb's localDev line after the close's` fails on `bkit-debug.md` lacking `LOCAL_DEV_LINE` at the push, dispatch and final return
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Failure Path > every handover that pushes the record ends the final message with its localDev line` fails on a design, plan, build, debug or ship Failure Path or Stop handover omitting `localDev.line`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Retire ship Step 11 and renumber Close Workflow to Step 11
  - **DELETE:** `.bkit/core/workflows/bkit-ship.md`: Step 11 — Update Local Dev, its Gate 11 (`:872-885`) and its checklist item
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: Close Workflow → Step 11 / Gate 11, `--number=11`; references to Step 12 (`:50`, `:52`, `:889`, `:905`, `:920`) renumbered; the "`state` = MERGED → Step 11" routes (`:326`, `:789`) kept (they now reach Close Workflow). Follows decision `849-refresh-plan-fold-publish-dev-advice` (superseding `849-ship-close-renumbered-step-13`'s pre-#911 step number)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: remove the `ship-switch-to-dev` entry (`:193`); `ship-close-workflow` (`:194`) becomes number 11
  - **UPDATE:** `RETIRED_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `ship: { "ship-switch-to-dev": "ship-close-workflow" }` (`:203`)
  - **UPDATE:** `SHIP_STEP_ORDER` in `.bkit/core/engine/checks/status-holes.ts`: drop `"ship-switch-to-dev"` (`:54`) from the mandatory order (`:43-56`) and accept it as a retired key
  - **UPDATE:** `CANONICAL_SHIP_STEP_KEYS` in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: 11 keys (`:337-350`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update the ship step-list case at `:1769-1780` (`:1777-1779`: `[1..12]` → `[1..11]`, `Step 12 — /` → `Step 11 — /` containing `Close Workflow`, drop `Step 11 — /` `Update Local Dev`); `ship > brings local dev level through branches sync-dev, never a checkout` (`:1806`) asserts the close brings it level instead; the `Step 12 — Close Workflow` section patterns at `:1783`, `:1790`, `:1797` and `:1831` become `Step 11 — Close Workflow`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: `ship brings local dev level through bkit branches sync-dev` (`:173`) asserts the close does instead
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: fixtures that list `ship-switch-to-dev`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the `Step 12.3 labels skip when ISSUE_ID is empty` case (`:934-935`) reads `Step 11.3` from the `Step 11 — Close Workflow` section, and the red squash capstone case (`:1120`) reads `Step 11 — `
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: update the ship `/12` progress assertions (`:62-64`, `:158`, `:161`, `:163` `83% · Step 10/12` → `91% · Step 10/11`, `:120` `ship: 12` → `11`, `:131` `25% · Step 3/12` → `27% · Step 3/11`, `:134` `75% · Step 9/12` → `82% · Step 9/11`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: the ship `--flush` progress line at `:496` becomes `Progress: ██████████ 100% · Step 11/11 Close Workflow` (`:468` is `design` and stays `Step 12/12`), `:522` and `:535` become `Progress: ███░░░░░░░ 27% · Step 3/11 Base Check`, and `:536` becomes `Progress: ████████░░ 82% · Step 9/11 Re-validate`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `:29` (`12 steps` → `11 steps`), `:146`, `:154` (drop stale "and the Step 12 fix commit"), `:714` (`83% · Step 10/12` → `91% · Step 10/11`), `:1106` (`### /bkit-ship — 12 steps` → `11 steps`), `:1163`, `:1164` (`12 — Close Workflow` → `11 — Close Workflow` and `Gate 12 reads status from dev` → `Gate 11 reads status from dev`), and ship Step 12 → Step 11 at `:224`, `:316`, `:1162`, `:1419`, `:1454`, `:1465`, `:1467`, `:1540`, `:1565`, `:1634`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the ship row "Ship never checks out `dev`" and the step row "Update Local Dev" no longer say that local-only `dev` commits are listed or logged "with the publish command"
  - **UPDATE:** `docs/deployments.md`: `:658` and `:681` cite ship's Close Workflow as Step 11
  - **UPDATE:** `.bkit/core/.bkit/README.md`: `:56` ship's `12` steps become `11`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: `:333` cites `/bkit-ship` as 11 steps
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: `:267` drops ship's update-local-dev step
  - **UPDATE:** `docs/decisions.jsonl`: append a `status: "SUPERSEDED"` row for `849-ship-close-renumbered-step-13` (superseded by `849-refresh-plan-fold-publish-dev-advice`) via `bkit ledgers append --ledger=decisions` (`ship-sync-dev-fast-forward-only-never-push-local-dev` is already `SUPERSEDED` at `:595`)
  - **UPDATE:** `.bkit/instructions.md`: after `pnpm instructions:show --file bkit-ship.md`, hand-edit the `bkit-ship.md` `- source:` block (`:10965`): drop the two retired Step 11 entries at `:11070-11071` (the "Fast-forward local `dev` to `origin/dev`, then finish:" step line and the "Local `dev` synced (`branches sync-dev`)" checklist line) and quote any renumbered Close Workflow lines as they now read
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated with `pnpm vitest run .bkit/core/engine/render -u`, then confirmed by a plain re-run
  - **DEPENDS ON:** 6, 9
  - **DONE WHEN:** `grep -n 'sync-dev\|ship-switch-to-dev' .bkit/core/workflows/bkit-ship.md` finds nothing; `grep -n 'Step 12' .bkit/core/workflows/bkit-ship.md` finds nothing and `.bkit/core/.bkit/workflows.md` has no ship Step 12 reference; `bkit ledgers query --ledger=decisions --key=849-ship-close-renumbered-step-13` and `--key=ship-sync-dev-fast-forward-only-never-push-local-dev` both show `SUPERSEDED`; `pnpm vitest run .bkit/core/engine/tools/instructions-coverage.test.ts` passes; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; `pnpm build` has rebuilt `dist/`; the 4 tests below and the updated tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step` fails on "ship-switch-to-dev" being reported unexpected once the key leaves the order
    - `.bkit/core/engine/checks/status-holes.test.ts` `detectHoles > a new ship run without ship-switch-to-dev reports no missing step` fails on "ship-switch-to-dev" being reported missing
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)` fails on the resume pointing at a step numbered 12
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level` fails on `bkit-ship.md` still running `branches sync-dev`

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates
  - **UPDATE:** `docs/testing.md`: rows for `local-dev.test.ts` and `local-dev-reachability.test.ts`; the `ship-invariants.test.ts` (`:852`, `:864`), `workflows.test.ts` (`:970`), `branches.test.ts` (`:973`), `runs.test.ts` (`:978`) and `workflow-shape.test.ts` (`:989`) text, per `Documentation Updates`
  - **UPDATE:** `.bkit/workflows.md`: mirror refreshed by `pnpm instructions:sync`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade` once, which also refreshes the host workflow copies
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: refreshed by the same `upgrade` (it names `ship-switch-to-dev` today)
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: refreshed by the same `upgrade`
  - **DEPENDS ON:** 10
  - **DONE WHEN:** `pnpm build` has rebuilt `dist/` and `pnpm bkit:check:dist` passes; `pnpm bkit:gate:static` passes; `pnpm instructions:sync` exits 0; `pnpm vitest run .bkit/core/engine/render` passes with no snapshot update; `pnpm bkit check` reports no mirror drift; `grep -rln 'ship-switch-to-dev' .agents/skills/bkit-ship/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md` finds nothing; `docs/testing.md` names both new test files
  - **TEST FIRST:** n/a — docs, a regenerated build, regenerated mirrors and snapshots; no behaviour change of its own

<!-- bkit:task 11 end -->

### Earlier tasks this group depends on

- TASK 6 (group 5, done): Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/.bkit/templates.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`
- TASK 8 (group 5, done): Add the reachability contract test and declare `localDev` in every reached verb's output spec — `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/roadmap.ts`, `.bkit/core/engine/commands/workflow/runs.ts`, `.bkit/core/.bkit/cli.md`

Reuse Inventory rows left out: 4; Architecture entries left out: 6; Documentation Updates rows left out: 5 — read them in docs/plans/202611/849-keep-local-dev-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.

## Deviations

Limits:

- The plan is from November and its line numbers are out of date. Some tests it names have moved to `workflows-close.test.ts` and `branches-sync.test.ts`. Find the current place of each function and test in the plan-currency step, and name every difference that changes a task.
- NEVER run `bkit branches land`, `bkit branches sync-dev`, `bkit branches push --mode=dev`, a workflow close with publishing or a `workflows handover --push` against this repository. The tests build their own temporary repositories. The manual checks of the plan (Steps 1 to 4 near its end) are mine, on the owner's computer: record them as "not run" with that reason.
- The automatic sync only ever fast-forwards. It changes no local commit, staged change, edit, active branch or other worktree, and a blocked sync never fails a landing.
- If the word limit (`pnpm bkit:text:ceiling check`) refuses new wording, stop and report the exact old and new counts and the added sentences. Raise nothing yourself.
- Overlap: #1374 changes `workflows.ts`, #1015 changes `status-holes.ts`, #1316 and #1376 change `bkit-build.md` and `workflow-shape.test.ts`. Change only the lines your tasks need.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`. For the two direnv tests you may take the finished repair: the change to `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` alone (`pathWithoutDirenv`) from commit e0160ae760f6f5619dbaf9967d5e85b6394d3eea on `feat/1399-cloud-code-push`, as its own commit with a `directed-fix` row. The owner approved that edit with "Q20 A" (https://github.com/cbartens/bkit/issues/1399#issuecomment-8201310371). Take it only when one of your gates reaches that file. Never take the `rm` stand-in off PATH. If a group or holistic gate is red only through those four, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer. That is one reason why you stop before the full test run.
Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.

Later message of the manager (30 December 2026). The plan is approved as it is written, with the full list of protected edits, which now stands in the plan. Nothing beyond that list is approved.

- **`.bkit/core/.bkit/README.md` line 56:** yes, change ship's `12` steps to `11` there, with its installed copy (rule `Keep current`). It is a doc, not a protected file.
- **Tests that have moved:** change them where they are now (`branches-sync.test.ts`, `workflows-close.test.ts`). `status-holes.test.ts:393` is one of the approved assertions. `branches push --commit --require-ci` gets `localDev: null` too. List each existing assertion that you change, with the old and the new expectation.
- **Task 4 and the limit of three test files:** put its new test into the test file that already covers that code, so that the limit holds. If that is not possible, split the task and say so in the plan. Do not raise the limit.
- **Never take Claude Code's `rm` stand-in off `PATH`,** for no test and in no helper agent. Put that sentence into the brief of every agent that runs tests.
