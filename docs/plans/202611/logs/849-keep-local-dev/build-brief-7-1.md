# Brief: group 7 — Review fixes to the own commit and the debug run in place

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
- Group 6: Workflow display, ship Step 11 retirement and generated files — done
  - TASK 9: Show `localDev.line` in the workflows' final messages and Failure Paths — done
  - TASK 10: Retire ship Step 11 and renumber Close Workflow to Step 11 — done
  - TASK 11: Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates — done
- Group 7: Review fixes to the own commit and the debug run in place — this group
  - TASK 14: Keep what lands on `dev` while a run makes its own commit — open
  - TASK 15: Report one local `dev` result for a debug run in place on `dev` — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Keep what lands on `dev` while a run makes its own commit
  - **UPDATE:** `commitOwnSet` in `.bkit/core/engine/commands/workflow/ledgers.ts`: a commit made here has exactly the commit as its parent whose files were read into the index. Today the path for ledger rows or an empty set reads `HEAD` into a temporary index and commits later, so a sync that fast-forwards the checked-out `dev` in between makes the commit delete what landed. First choice: hold the checkout's own `index.lock` from before `read-tree` until after `git commit`, because the sync answers `blocked` while it is held; check that the commit hooks work with it and that every way out removes it. If that does not work, take another way that keeps the invariant and say why in the log. A check after the commit that only warns is not enough. Hooks still run, and foreign staged entries stay staged. `retriggerCommit` gets the same through `commitOwnSet`
  - **DEPENDS ON:** 7
  - **DONE WHEN:** no commit of `commitOwnSet` has a parent other than the commit it was built from; no `index.lock` stays behind after a success, a refused hook or an error; the 2 tests below and the rest of `ledgers.test.ts` pass; `pnpm typecheck` passes; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a fast-forward of dev between the read and the commit keeps the landed file` fails on `z.txt` missing from `HEAD` after the commit, or the run's own rows being neither committed nor refused with a clear message
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a fast-forward of dev during a re-trigger commit keeps the landed file` fails on `z.txt` missing from `HEAD` after `retriggerCommit`

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Report one local `dev` result for a debug run in place on `dev`
  - **UPDATE:** `closeLocalDev` in `.bkit/core/engine/commands/workflow/workflows.ts`: when the run is in place on `dev` (its own shared-checkout record exists and names `dev`), do no sync and return `null`; the run's own `branches push --mode=dev` follows the close and reports. A debug run in its own worktree or on a feature branch keeps the line of Task 6
  - **UPDATE:** `pushes` in `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`: add `gitRaw` to the git runners it knows, because a push made through it would be missed
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: in the route after `branches push --mode=dev`, remove the bullet "**If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.", because an agent that takes the first true bullet never reaches the two narrower `exit 0` bullets, and put the plain sentence "Hold a non-null `localDev.line` as `LOCAL_DEV_LINE`." above `Route:`. Bring the quoted line in `.bkit/instructions.md`, the render snapshot and the installed copies in step
  - **DEPENDS ON:** 6, 9
  - **DONE WHEN:** the close of a debug run in place on `dev` fetches nothing, emits `localDev: null` and adds no `Local dev:` line; the test below, the rest of `workflows.test.ts` and `local-dev-reachability.test.ts` pass; `pnpm typecheck` passes; the existing test `debug on dev > shows the last dev-pushing verb's localDev line after the close's` passes unchanged; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a debug run in place on dev leaves the localDev report to its push` fails on the close's `finalReturn` holding a "Local dev:" line or its `localDev` not being `null`, or the `branches push --mode=dev` after it not reporting local `dev` as level

<!-- bkit:task 15 end -->

### Earlier tasks this group depends on

- TASK 6 (group 5, done): Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/.bkit/templates.md`, `.bkit/core/engine/commands/workflow/workflows.test.ts`
- TASK 7 (group 5, done): Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger — `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/roadmap.ts`, `.bkit/core/engine/commands/workflow/runs.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/roadmap.test.ts`, `.bkit/core/engine/commands/workflow/runs.test.ts`
- TASK 9 (group 6, done): Show `localDev.line` in the workflows' final messages and Failure Paths — `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Ship close appends the line to its final message | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n -e 'finalReturnText(' -e 'shipClose('` in `workflows.ts` (`:3045`, `:3052`, `:3058`) | `shipClose`, `closePr` and `finalReturnText` — the close's own result and final message | EXTEND | `closePr` returns `prNumber` alongside `{ ref, via, sha }`; `shipClose` returns `localDev`; the `close` verb's `run` passes `localDev.line` into `finalReturnText`, which appends it after the summary parts. |
| Workflow display of `localDev.line` (`LOCAL_DEV_LINE`, Failure Path lines) | `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md` | `grep -n -e 'FINAL_RETURN' -e 'workflows handover'` in the five workflows; `grep -rn -e LOCAL_DEV_LINE -e localDev .bkit/core/workflows` (no hit); `bkit-debug.md:926`, `:935` read (an engine line shown after `{FINAL_RETURN}`) | The existing `{FINAL_RETURN}` display steps and the Failure Path / Stop messages; `bkit-debug.md:926`, `:935` as the precedent for a line after `{FINAL_RETURN}` | EXTEND | Each workflow's close step and Failure Path / Stop route show the verb's `localDev.line` (Task 9); ship's Step 11 goes (Task 10). |
| Guard that a new `dev`-pushing verb cannot skip the sync | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | `grep -rln -e callers -e reachab .bkit/core/engine/audits --include='*.ts'` (hits only string lists and CLI flags, no call-graph walk); `ls .bkit/core/engine/audits/repo/`; `grep -rln 'prettier/plugins/typescript' .bkit/core/engine` (only `json-parse-owner.test.ts`); `docs/capabilities.md` (module graph only, no call edges); TypeScript 7 ships no JS compiler API (`json-parse-owner.test.ts:8`) | None — no test walks callers; `json-parse-owner.test.ts` shows the parser to reuse | NEW | Reason (a): the searches find no call-graph guard. The parser setup follows `json-parse-owner.test.ts`. |

Reuse Inventory rows left out: 0; Architecture entries left out: 3 — read them in docs/plans/202611/849-keep-local-dev-plan.md § Reuse Inventory and § Architecture & Component Changes.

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
