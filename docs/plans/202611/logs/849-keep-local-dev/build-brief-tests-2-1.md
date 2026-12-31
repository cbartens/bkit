# Brief: group 2 — The two existing sync verbs and stale advice rewording (tests)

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
- Group 2: The two existing sync verbs and stale advice rewording — this group
  - TASK 3: Move `branches sync-dev` and `branches land` onto `syncLocalDev` and delete `fastForwardDev` — open
  - TASK 4: Drop `git pull --rebase` from the own-commit replay log, reword the four "publish `dev`" advice sites, and close deferral `849-publish-dev-advice-stays-with-842` — open
- Group 3: Every other `dev`-pushing verb reports `localDev` — next
  - TASK 5: Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build` — open
  - TASK 6: Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — open
  - TASK 7: Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger — open
  - TASK 8: Add the reachability contract test and declare `localDev` in every reached verb's output spec — open
- Group 4: Workflow display, ship Step 11 retirement and generated files — later
  - TASK 9: Show `localDev.line` in the workflows' final messages and Failure Paths — open
  - TASK 10: Retire ship Step 11 and renumber Close Workflow to Step 11 — open
  - TASK 11: Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates — open

### Skills to read

- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Move `branches sync-dev` and `branches land` onto `syncLocalDev` and delete `fastForwardDev`
  - **UPDATE:** `syncDevVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: async; no fetch of its own; `localDev` `unavailable: fetch-failed` maps to `EXIT_FETCH_FAILED`; keeps the `maybePruneDisk` call after the sync, except on a failed fetch; emits `{ localDev, branch, installed }`; `installed === false` keeps `EXIT_INSTALL_FAILED` (16)
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: delete the `fastForwardDev` call inside the `try` (`:3355`); call `syncLocalDev(root, { runtimeDevPushes: devPushes, landed: landed.sha, fetched }, ctx.log)` after the audit, the cross-check and the worktree removal, outside the `try`, once the exit code is fixed; `fetched` is the result of the audit's `fetchDev(root).ok` (`:3354`), which stays as the one fetch; an audit `Stop(EXIT_LANDED_UNVERIFIED)` exits before the sync
  - **UPDATE:** `devLocal` in `.bkit/core/engine/commands/workflow/branches.ts`: the `sync-dev` spec's `output.devLocal` (`:3974`) becomes `output.localDev`
  - **UPDATE:** `use` in `.bkit/core/engine/commands/workflow/branches.ts`: the `sync-dev` spec's `use: "workflow"` (`:3971`) becomes `use: "by-hand"`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync` (the `sync-dev` row reads `by hand`)
  - **UPDATE:** `landedSha` in `.bkit/core/engine/commands/workflow/branches.ts`: in the `land` spec's `output` beside it (`:4019`), `localDev` describes the `LocalDevSync` object
  - **DELETE:** `fastForwardDev` in `.bkit/core/engine/commands/workflow/branches.ts`: replaced by `syncLocalDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: the `branches sync-dev` block (`:1372`) asserts `localDev` objects in place of `devLocal` strings; the `branches land` cases asserting a `localDev` string assert the object
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: the existing case `bkit-design.md local close squash > lands past another session's uncommitted edit to a file the close changes, and keeps the edit` (`:147`) drops its stderr assertion "local dev not fast-forwarded" (`:156`), which `fastForwardDev`'s removal retires, and keeps asserting the landing and the kept edit
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `grep -n 'fastForwardDev\|devLocal' .bkit/core/engine/commands/workflow/branches.ts` finds nothing; `sync-dev` and `land` emit a `LocalDevSync`; `.bkit/core/.bkit/cli.md` lists `sync-dev` as `by hand` and `pnpm cli:sync` leaves no diff on a second run; `pnpm build` has rebuilt `dist/` before the integration test runs; the 8 tests below, the rest of `branches.test.ts` and `branches-sync.test.ts` and the rest of `close-squash.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches sync-dev > emits localDev and keeps exit 16 when the install fails` fails on `devLocal` still being emitted or the exit not being 16
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches sync-dev > ahead: reports the counts and no git pull --rebase advice` fails on stderr or the line naming `git pull --rebase`
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev` fails on local `dev` stopping at the landed SHA when `origin/dev` moved after the landing
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > a runtime that cannot push dev emits localDev not-applicable` fails on `localDev` being `null` instead of the reason "no-dev-push-runtime"
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false` fails on a non-zero exit, `localDev.installed` not being false, or the line lacking "the dependency install failed"
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > the landPr fallback on a runtime that pushes dev emits localDev` fails on the PR-route landing emitting no `localDev` or leaving local `dev` behind the merged tip
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0` fails on the close's JSON lacking `localDev` `blocked` with reason "edited-files", or a non-zero exit
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install` fails on the gate fixture's `fixture-install-runs` not holding exactly one run, or its args lacking `--frozen-lockfile`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Drop `git pull --rebase` from the own-commit replay log, reword the four "publish `dev`" advice sites, and close deferral `849-publish-dev-advice-stays-with-842`
  - **UPDATE:** `pushOwnCommits` in `.bkit/core/engine/commands/workflow/branches.ts`: the `landed` replay log (`:1382`) says local `dev` still holds the originals and that the `localDev` line reports what to do; no `git pull --rebase`
  - **UPDATE:** `unpushedDevCause` in `.bkit/core/engine/commands/workflow/branches.ts`: drop `publish ${DEV} (git push ${REMOTE} ${DEV})` (`:3304`) and point at `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before `${then}`
  - **UPDATE:** `assertShipEligible` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `Publish ${DEV} separately (git push origin ${DEV})` (`:391`) and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them) before re-running ship
  - **UPDATE:** `inheritedDevRefusal` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `Publish ${DEV} (git push origin ${DEV})` (`:404`) and advise inspecting them with `git log --oneline origin/dev..dev` and bringing local `dev` level with `origin/dev` by hand (publish or drop them), then re-running
  - **UPDATE:** `EXIT_REFUSED` in `.bkit/core/engine/commands/workflow/worktrees.ts`: in the `setup` spec's `exitCodes[EXIT_REFUSED]` help text (`:1940`), replace `(publish dev, then re-run)` with `(bring local dev level with origin/dev by hand, then re-run)`
  - **UPDATE:** `docs/deferrals.jsonl`: close `849-publish-dev-advice-stays-with-842` by appending a `status: "CLOSED"` row with `bkit ledgers append --ledger=deferrals`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the `Close squash` row at `:271` to retire `git push origin dev` and the old `fastForwardDev` / `current` / "skip it with a log line" wording in favour of `syncLocalDev` / `localDev` and the reworded advice
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: update the existing replay-log assertion at `:1999` (`push after a replay reports the pushToDev sha not HEAD`, which asserts `git pull --rebase origin dev`), and in `branches-sync.test.ts` the existing `unpushedDevCause` assertion at `:1741` (`publish dev (git push origin dev)`) to the reworded advice
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: update the existing `inheritedDevRefusal` assertion at `:933` (its new test is in `worktrees.test.ts`, which already covers the refusal, so the task stays within 3 test files) from `git push origin dev` to the reworded advice
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `grep -n 'pull --rebase' .bkit/core/engine/commands/workflow/branches.ts` finds nothing; `grep -nE 'git push .*\$\{DEV\}|publish \$\{DEV\}|Publish \$\{DEV\}|publish dev, then re-run' .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/worktrees.ts` finds nothing; `bkit ledgers query --ledger=deferrals --key=849-publish-dev-advice-stays-with-842` shows `CLOSED`; the 5 tests below and the rest of `branches.test.ts`, `branches-sync.test.ts`, `worktrees.test.ts` and `worktrees.integration.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > the own-commit replay log names a manual step, not git pull --rebase` fails on stderr naming `git pull --rebase`
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on stderr still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on the thrown refusal still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up` fails on the help text still reading `publish dev, then re-run`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev` fails on stderr still naming `git push origin dev` or lacking `git log --oneline origin/dev..dev`

<!-- bkit:task 4 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Read `blocked` reasons from git state, report install failure, never throw, and pin the routine wordings — `.bkit/core/engine/commands/workflow/local-dev.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `docs/observability.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `branches sync-dev` emits `localDev` and keeps exit 16 on install failure | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| `branches sync-dev` ahead output has no `git pull --rebase` advice | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| `branches land` fast-forwards to the fetched tip and emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| `branches land` on a runtime that cannot push `dev` emits `not-applicable` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| `branches land` with the main checkout on `dev` and a failing frozen install → exit 0, `localDev.installed === false`, line names the re-run | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| `branches land` through the `landPr` fallback (the `dev` push refused, the PR merged) on a runtime that pushes `dev` emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 3 |
| full design / plan close from the workflow: an edit the update would overwrite → `localDev` `blocked: edited-files`, exit 0, edit kept | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 3 |
| full design / plan close from the workflow with the main checkout on `dev` and behind → the gate fixture records one `install --frozen-lockfile` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 3 |
| own-commit replay log names a manual step, not `git pull --rebase` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `unpushedDevCause` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 4 |
| `assertShipEligible` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 4 |
| `worktrees setup` `EXIT_REFUSED` help text drops `publish dev, then re-run` for manual level-up | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 4 |
| `inheritedDevRefusal` points at `git log --oneline origin/dev..dev` and manual level-up, not `git push origin dev` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 4 |
| `branches push --mode=dev` replay emits `localDev` with the routine debug wording | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` plain push emits `localDev` equal | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` with nothing to push still emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches force-build` on a feature branch emits `localDev: null` (`dev`/`main` refused before push) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| a feature-branch push emits `localDev: null` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |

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
