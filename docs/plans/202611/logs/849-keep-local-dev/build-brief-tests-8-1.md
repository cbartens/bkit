# Brief: group 8 — Challenge round 1 findings (tests)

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
- Group 7: Review fixes to the own commit and the debug run in place — done
  - TASK 14: Keep what lands on `dev` while a run makes its own commit — done
  - TASK 15: Report one local `dev` result for a debug run in place on `dev` — done
- Group 8: Challenge round 1 findings — this group
  - TASK 16: The owner (or a debug run in place on `dev`) deletes or moves a tracked file without staging it, another close lands a change to that file, and the sync silently puts the file back and reports `synced` — open
  - TASK 17: A dependency install that hangs or outlives the host's command limit stops `workflows close --flush` after `ship DONE` is on `dev`, so the ship comment and the final message never appear — open
  - TASK 18: The run's own commit gives up after 5 seconds beside a slow merge, and can move `dev` behind somebody else's commit when the reflog misses the last move — open

### Skills to read

None.

## The work

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** The owner (or a debug run in place on `dev`) deletes or moves a tracked file without staging it, another close lands a change to that file, and the sync silently puts the file back and reports `synced`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:227` · **Round:** 1
  - **DONE WHEN:** When the main checkout is on `dev` and an unstaged deletion touches a file the update changes, the sync moves nothing and reports `blocked: edited-files` with the file named in the log. An unrelated deletion still fast-forwards and stays deleted. The staged check stays as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted` fails on the file coming back and `state` being `fast-forwarded`
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `a folder replaced by a link keeps the link when the update changes a file of that folder` fails on the link being replaced by a real folder

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** A dependency install that hangs or outlives the host's command limit stops `workflows close --flush` after `ship DONE` is on `dev`, so the ship comment and the final message never appear
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/local-dev.ts:88` · **Round:** 1
  - **DONE WHEN:** The install of the sync ends after a named `TIMEOUTS` bound and is then reported as `installed: false` with the existing re-run line and an unchanged exit code. `workflows close --flush --post` posts its comment before the sync starts, and `finalReturn` still carries the `Local dev:` line.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `an install that outlives its time limit reports installed false` (limit mocked to 1 s, stub install that sleeps 5 s and exits 0) fails on `installed` being `true` after the full sleep
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `the ship close posts its comment before the local dev install runs` (stub `gh` and stub `pnpm` write to one log) fails on the install standing before the comment

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** The run's own commit gives up after 5 seconds beside a slow merge, and can move `dev` behind somebody else's commit when the reflog misses the last move
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:752` · **Round:** 1
  - **UPDATE:** `commitOwnSet` in `.bkit/core/engine/commands/workflow/ledgers.ts`: the three LOW points of the landing review of Group 7. 1) Wait 30 seconds for a foreign `index.lock` instead of 5, as a named entry of `TIMEOUTS`. 2) In `commitFromHead`, use the reflog answer of `headBefore` only when it is one of `parents` or equals `base`, else `parents[0]`
  - **UPDATE:** `commitOwnSet` in `.bkit/core/engine/commands/workflow/ledgers.test.ts`: add the regression test `commitOwnSet > a foreign index.lock stays in place and nothing is committed`, with the wait mocked to a short time. It passes on today's code, so it is not a `TEST FIRST` test
  - **DONE WHEN:** a foreign `index.lock` is waited for up to 30 seconds and never removed. A take-back never moves the branch to a commit that is neither a parent of the wrong commit nor the commit that was read. At least one test of `commitOwnSet` fails when `lockIndex` creates no lock and one fails when it removes a foreign lock, each shown once with a temporary change that is then undone
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree` (a real `git merge --ff-only` whose `smudge` filter sleeps longer than 5 seconds) fails on `made.ok` being `false`, because the wait ends after 5 seconds
    - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry` fails on `dev` standing behind somebody else's commit

<!-- bkit:task 18 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| equal: local `dev` matches `origin/dev`, nothing moves | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| behind, main checkout on another branch: only the `dev` ref moves | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| behind, main checkout on `dev`: `merge --ff-only` then frozen install | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| ahead: counts and manual step, no `git pull --rebase`, local commits untouched | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| divergent: both counts, never moved | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| fetch failure → `unavailable: fetch-failed` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| close PR open → `pending`, no fetch | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| no-dev-push runtime / no local `dev` → `not-applicable` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| `origin/dev` moved after the landing: target is the fetched tip, line says the work landed | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 1 |
| `dev` checked out in another worktree → `blocked: occupied` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| edit to a file the update changes → `blocked: edited-files`, edit and index unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| untracked file at a path the update adds → `blocked: edited-files`, file unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| edit to an unrelated file → fast-forwarded, edit kept | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| staged change to an unrelated file, main checkout on `dev` → fast-forwarded, index kept | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| frozen install fails → `fast-forwarded`, `installed: false`, line names the re-run, no `friction` row written | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| exception inside the sync → `unavailable: internal`, no throw | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| routine debug-on-dev wording from `replayedOwn` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| routine failure-handover wording for `edited-files` | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| two concurrent syncs in one clone end level, never backwards | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 2 |
| ignored file at a path the update adds → `blocked: edited-files`, file unchanged, `dev` not moved | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| `merge.autoStash=true` and an edit to a file the update changes → `blocked: edited-files`, no stash entry, no conflict markers | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| `merge.autoStash=true` and an unrelated file whose staged and unstaged text differ → fast-forwarded, both texts kept | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| `occupied` line, by exact text | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| `edited-files` lines, plain and failure-handover, by exact text | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| edit to a file the update changes: new `edited-files` wording (takes over the Task 2 test) | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 12 |
| index lock in the main checkout → git's error text in the log, `blocked: git-refused`, line unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 13 |
| edit in the way → git's error text with the file name in the log, `blocked: edited-files`, line unchanged | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 13 |
| ship close fast-forwards after `ship DONE` and ends `finalReturn` with the line | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close with an unmerged close PR → `pending`, nothing fetched | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close whose sync is blocked still exits 0 | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close whose frozen install fails exits 0 and names the re-run | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close starts the detached `min` disk clean-up and logs it | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| a fast-forward of the checked-out `dev` between reading `HEAD` and committing ledger rows → the landed file stays in `HEAD`, the run's rows are committed or refused | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 14 |
| a fast-forward of the checked-out `dev` during `retriggerCommit` → the landed file stays in `HEAD` | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 14 |
| an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 16 |
| a folder replaced by a link keeps the link when the update changes a file of that folder | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 16 |
| an install that outlives its time limit reports installed false | Unit | `.bkit/core/engine/commands/workflow/local-dev.test.ts` | 17 |
| the ship close posts its comment before the local dev install runs | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 17 |
| commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 18 |
| commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry | Unit | `.bkit/core/engine/commands/workflow/ledgers.test.ts` | 18 |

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
