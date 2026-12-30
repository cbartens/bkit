# Brief: group 5 — Every other `dev`-pushing verb reports `localDev` (tests)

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
- Group 5: Every other `dev`-pushing verb reports `localDev` — this group
  - TASK 5: Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build` — open
  - TASK 6: Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — open
  - TASK 7: Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger — open
  - TASK 8: Add the reachability contract test and declare `localDev` in every reached verb's output spec — open
- Group 6: Workflow display, ship Step 11 retirement and generated files — next
  - TASK 9: Show `localDev.line` in the workflows' final messages and Failure Paths — open
  - TASK 10: Retire ship Step 11 and renumber Close Workflow to Step 11 — open
  - TASK 11: Update `docs/testing.md`, rebuild `dist/`, refresh mirrors and snapshots, and run the static gates — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build`
  - **UPDATE:** `PushOutcome` in `.bkit/core/engine/commands/workflow/branches.ts`: `out.localDev: LocalDevSync | null` (`:973`); `notPushed` defaults it to `null`
  - **UPDATE:** `pushBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: when the branch is `dev` and the route reached `pushOwnCommits` or the shared plain push (`:1018`), set `out.localDev` from `syncLocalDev(…, { runtimeDevPushes: true, landed, replayedOwn }, log)` after the outcome's code is fixed
  - **UPDATE:** `forceBuildVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: emit `localDev: pushed.out.localDev` (`:1876`, `:1944-1952`; always `null` on a feature branch because `isSharedBranch` refuses `dev`/`main` with exit 21 at `:1893-1896`)
  - **UPDATE:** `pushVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: the `--commit --require-ci` `skip-ci` output (`:1471`) gains `localDev: null`
  - **READ:** `pushOwnCommits` in `.bkit/core/engine/commands/workflow/branches.ts`: the record's `pushed` list that gives `replayedOwn` (`:1285`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: the exact-shape `toEqual` assertions on the `branches push` JSON at `:1789` (feature push) and `:1952` (abort push, exit 7) gain `localDev: null`, because `toEqual` does not ignore a `null` field; the push cases that push `dev` run under `useGateRunner` or a fixture without `package.json`, so the new sync never spawns a real `pnpm install` or exceeds its timeout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: any exact-shape assertion on the handover-abort JSON (`workflows.ts:1126`) or the land PR-branch pushes (`branches.ts:3103`, `:3164`) that spreads `PushOutcome.out` gains `localDev`; the handover cases that push `dev` follow the same fixture rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: any exact-shape assertion on the dispatch JSON that spreads `PushOutcome.out` (`runs.ts:1148`) gains `localDev`; the dispatch cases that push `dev` follow the same fixture rule
  - **DEPENDS ON:** 4, 12, 13
  - **DONE WHEN:** `branches push` on `dev` emits a `LocalDevSync`; a feature-branch `branches push` and `branches force-build` emit `localDev: null`; exit codes are unchanged; the 5 tests below pass; the rest of `branches.test.ts`, `workflows.test.ts` and `runs.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev replay emits localDev with the routine debug wording` fails on `localDev` missing or its line lacking "expected after a debug run on dev"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev plain push emits localDev equal` fails on `localDev` missing or not "equal"
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev with nothing to push still emits localDev` fails on the "no-run-commits" skip emitting no `localDev`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches force-build > emits localDev null on a feature branch` fails on the force-build JSON lacking `localDev: null`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > a feature-branch push emits localDev null and fetches no dev` fails on a sync running for a feature branch

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn`
  - **UPDATE:** `closePr` in `.bkit/core/engine/commands/workflow/workflows.ts`: return `prNumber: number` alongside `{ ref, via, sha }` (`:1883`, `:1963`), covering both fresh PRs and #1042's reused open PRs after leftover-branch merges
  - **UPDATE:** `shipClose` in `.bkit/core/engine/commands/workflow/workflows.ts`: after `releaseLock` (`:2071`) succeeded, `syncLocalDev(…, { runtimeDevPushes: true, landed })`, where `landed` is the `pushToDev` result's `sha` on a head-push landing and absent for a merged close PR (including #1042's reused open PR, passing `fetched: true` when its `fetchDev(root)` at `:2060` succeeded); an open close PR → `pendingPr: pr.prNumber`; return `localDev` beside the existing output, exit code computed first; then call `maybePruneDisk(root, ctx.log)` whatever the sync's `state` is
  - **UPDATE:** `maybePruneDisk` in `.bkit/core/engine/commands/workflow/branches.ts`: export it, behaviour unchanged
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: § Disk prune, the `Wiring` bullet names `bkit workflows close --flush` beside `bkit branches sync-dev` / `bkit branches land`
  - **READ:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: `schedules a detached disk prune sweep when step files exist without blocking sync-dev`, the environment and stamp assertions the new ship test reuses
  - **UPDATE:** `finalReturnText` in `.bkit/core/engine/commands/workflow/workflows.ts`: take an optional `localDevLine` (`:2397`) and place it after the summary parts (summary, `--line`s, issue link) and before `## Suggested Replies`; never fold a `not-applicable` line
  - **UPDATE:** `finalReturnParts` in `.bkit/core/engine/commands/workflow/workflows.ts`: at its call in the `close` verb's `run` (`:3042`, `:3052`, `:3058`), pass ship's `localDev.line`; for non-flush `build` / `debug` closes derive `runtimeDevPushes` from the run's `runtime-resolved` status row when present, falling back to `classifyAt(root)` (`runtime.ts:132`: `LOCAL | GITHUB_ACTION | CLOUD_CURSOR`, never calling `detect()` so `close` does not spawn `gh auth status`), run `syncLocalDev(root, { runtimeDevPushes })` and pass its line — EXCEPT when `input.publish === false || input.ending === "held"` (a held local-only build close, `bkit-build.md:1335-1340`), which skips `syncLocalDev` so it pushes and fetches nothing and emits `localDev: null`; design / plan / ship non-flush closes also emit `localDev: null`
  - **READ:** `classifyAt` in `.bkit/core/engine/commands/workflow/runtime.ts`: runtime classification without spawning `gh auth status` (`:132`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: keep existing `repo()` (`:79-95`) / `closable()` (`:4832`) non-sync `build` / `debug` close tests (~38 calls across `:1827-2469`, `:4423`, `:4853-4970`, whose `origin` points at `https://github.com/cbartens/bkit.git` with no `BKIT_RUNTIME` override) offline and deterministic (set `BKIT_RUNTIME=CLOUD_CLAUDE` in `repo()` / `closable()` or point `origin` at a local bare remote) so zero unit tests ever hit live GitHub; use a local bare remote fixture with `BKIT_RUNTIME=LOCAL` for the new `syncLocalDev` close tests; keep the `close --final-return` assertions at `:4875` (exact `toBe` sequence), `:4897` (`startsWith("# Build Summary\n\nAll green.\n\n## Suggested Replies\n\n")`) and `:4916` (`startsWith("…First.\n\nSecond.\n\n## Suggested Replies")`) deterministic (no `Local dev:` line when `CLOUD_CLAUDE` yields `not-applicable`, or the fixture's `Local dev:` line under `LOCAL` before `## Suggested Replies`)
  - **DEPENDS ON:** 5
  - **DONE WHEN:** a ship close's `finalReturn` holds a `Local dev:` line after its summary parts and before `## Suggested Replies`; a held local-only build close (`--publish=false` / `--ending=held`) fetches nothing, emits `localDev: null` and adds no `Local dev:` line; a blocked sync or failed install leaves the close's exit 0; a ship close starts the detached `min` disk clean-up; the 8 tests below and the rest of `workflows.test.ts` and `workflows-close.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line` fails on local `dev` staying behind the `ship DONE` commit or `finalReturn` lacking "Local dev: synced to origin/dev"
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing` fails on the reason "close-pr-open" not being reported
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > a blocked local dev sync still exits 0` fails on the close exiting non-zero or `localDev` not `blocked`
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run` fails on exit 16 or the line lacking "the dependency install failed"
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close` fails on no `disk-prune-min-*.stamp` in the test's cache folder, or stderr lacking "disk prune"
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn` fails on `finalReturn` lacking a "Local dev:" line, or holding it after `## Suggested Replies`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null` fails on `localDev` not being `null`, `origin/dev` being fetched, or `finalReturn` carrying a `Local dev:` line
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn` fails on a debug close's `finalReturn` lacking a "Local dev:" line, or holding it after `## Suggested Replies`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger
  - **UPDATE:** `landFailedRecord` in `.bkit/core/engine/commands/workflow/workflows.ts`: return `via` and `prNumber` from #811's `closePr` fallback (`ship-failed/{FID}` at `:967`, including #1042's leftover-branch merge and PR reuse) alongside its direct `pushToDev` result
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: hoist `landedSha` whenever `r.sha !== undefined` (independent of `r.carried`, because `landFailedRecord` only populates `carried` when `o.shared === true` at `:977-989`, whereas ship's direct-push `--flush` from a feature worktree sets `r.sha` with `carried === undefined` at `:1019`) and keep `handed` strictly for `handBack` (`:1164-1166`); a second `landFailedRecord` (`receipt`, run when posting the comment changed the status log) with `code` 0 and `pushed` true replaces `landedSha`, `via` and `prNumber` with its own; once, after the last `handBack` and `removeRecord` (`:1168`): on direct landing (`landedSha !== undefined`), call `syncLocalDev(…, { runtimeDevPushes: true, landed: landedSha, routine: shared ? "failure-handover" : undefined })` (so ship's `--flush` from a feature worktree gets the plain wordings, and an `IN_PROGRESS` debug Stop on `dev` under #971 leaves pre-Stop fix commits and the parked copy intact); on a merged `ship-failed/{FID}` PR (`r.via === "close-pr"`), call `syncLocalDev(…, { runtimeDevPushes: true })`; on an open `ship-failed/{FID}` PR (`r.via === "close-pr-open"`), call `syncLocalDev(…, { runtimeDevPushes: true, pendingPr: r.prNumber })`; the abort-mode `pushBranch` route (`:1126`) forwards `r.out.localDev`; emit `localDev`
  - **UPDATE:** `mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`: when `mirrored`, `syncLocalDev(root, { runtimeDevPushes: true, landed })`; else `null`; emit `localDev`
  - **UPDATE:** `DispatchResult` in `.bkit/core/engine/commands/workflow/runs.ts`: a nullable `localDev` field (`:779`)
  - **UPDATE:** `ciDispatchGate` in `.bkit/core/engine/commands/workflow/runs.ts`: set `res.localDev` from `syncLocalDev(repoRoot(o.cwd), { runtimeDevPushes: true, landed: empties.sha }, deps.log)` when `landEmptyOwnCommits` (`:815`, called at `:1140`) lands on `dev`, or from the fallback `pushBranch` (`:1148`)'s `out.localDev`, and `null` otherwise; emit `localDev: r.localDev` at BOTH manual `ctx.emit({ … })` sites in `dispatchVerb` (`:2280` on cross-check failure and `:2302` on normal exit)
  - **READ:** `handBack` in `.bkit/core/engine/commands/workflow/workflows.ts`: what is handed back before the sync (`:847`)
  - **READ:** `landEmptyOwnCommits` in `.bkit/core/engine/commands/workflow/runs.ts`: the direct `push` to `dev` for empty re-trigger commits (`:815`, `:854`)
  - **READ:** `useGateRunner` in `vitest.gate-fixture.ts`: the landing fixture the new handover tests run under from the start, so the hook gate stays out of their 30 s budget (open failure row on the existing test at `:3531`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the existing case `bkit workflows handover > --push on dev hands the landed record back, so local dev fast-forwards onto it` (`:3531`) keeps passing: its own fetch and `merge --ff-only` become no-ops once the engine has levelled local `dev`; new `handover` cases go beside it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/roadmap.test.ts`: new `mirror` case for `localDev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: new `dispatch` cases for both re-trigger paths' `localDev`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `workflows handover`, `roadmap mirror` and `runs dispatch` emit `localDev`; a handover that lands twice syncs once, after the second landing; their exit codes are unchanged; the 10 tests below and the rest of `workflows.test.ts`, `roadmap.test.ts` and `runs.test.ts` pass; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing` fails on the handover JSON lacking `localDev` "fast-forwarded", local `dev` stopping at the first landing, or the line naming the first landing's SHA
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0` fails on the line lacking "expected after a failure handover on dev" or a non-zero exit
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording` fails on the handover JSON lacking `localDev`, or its line naming "expected after a failure handover on dev"
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded` fails on a merged `ship-failed/{FID}` PR (including a #1042 reused leftover PR) emitting no `localDev` or leaving local `dev` behind
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing` fails on an open `ship-failed/{FID}` PR not reporting reason "close-pr-open" or fetching `origin/dev`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched` fails on `localDev` not reporting "divergent", or local `dev` or the parked commits file changing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > abort-mode --push on a feature branch emits localDev null` fails on the handover JSON lacking the `localDev` field or a sync running for the feature branch
    - `.bkit/core/engine/commands/workflow/roadmap.test.ts` `bkit roadmap mirror > emits localDev after landing the row` fails on the mirror JSON lacking `localDev`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev` fails on the dispatch JSON lacking `localDev` after `landEmptyOwnCommits` lands on `dev`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev` fails on the dispatch JSON lacking `localDev` after the `pushBranch` fallback

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Add the reachability contract test and declare `localDev` in every reached verb's output spec
  - **CREATE:** `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`: parse `.bkit/core/engine/commands/**/*.ts` (tests excluded) with prettier's TypeScript parser; walk callers up from `pushToDev`, `runPush` and every `runGit(…, ["push", …])` call (which reaches `landEmptyOwnCommits` → `runs dispatch` too) to verb specs; assert each reached verb's `output` has `localDev` (`branches force-build` is reached via `pushBranch` at `branches.ts:1943` and passes through `localDev: pushed.out.localDev`, always `null` due to its `isSharedBranch` guard at `:1893-1896`); named exemptions (`pushCurrentBranch` at `runs.ts:797`, `pushPlain` at `branches.ts:1162`, `closePr` at `workflows.ts:1883` pushing `ship-close/*` or `ship-failed/*` only, `deleteBranch` remote-branch delete at `worktrees.ts:1715`), each checked against its guard in source and against still existing
  - **READ:** `.bkit/core/engine/audits/repo/json-parse-owner.test.ts`: the parser setup
  - **UPDATE:** `pushBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: the `push` and `force-build` verb specs that report it gain `output.localDev`
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `handover` and `close` verb specs gain `output.localDev`
  - **UPDATE:** `mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`: its verb spec gains `output.localDev`
  - **UPDATE:** `ciDispatchGate` in `.bkit/core/engine/commands/workflow/runs.ts`: the `dispatch` verb spec gains `output.localDev`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated with `pnpm cli:sync`
  - **DEPENDS ON:** 7
  - **DONE WHEN:** the 2 tests below pass; `pnpm cli:sync` leaves no diff on a second run; `pnpm vitest run .bkit/core/engine/commands/conventions.test.ts` passes; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > every verb reachable from a push to dev declares localDev in its output spec` fails on push, force-build, handover, close, mirror or dispatch missing `localDev` in its spec
    - `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > the walk reaches the known dev pushes` fails on the walk not reaching `branches land`, `roadmap mirror`, `branches push` and `runs dispatch`

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 4 (group 2, done): Drop `git pull --rebase` from the own-commit replay log, reword the four "publish `dev`" advice sites, and close deferral `849-publish-dev-advice-stays-with-842` — `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts`, `docs/deferrals.jsonl`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/branches.test.ts`, `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`
- TASK 12 (group 3, done): Keep ignored files and stashed edits safe in the fast-forward, and correct the `occupied` and `edited-files` advice — `.bkit/core/engine/commands/workflow/local-dev.ts`
- TASK 13 (group 4, done): Log git's error text when it refuses the fast-forward, and cover the sync call of `branches land` — `.bkit/core/engine/commands/workflow/local-dev.ts`, `docs/observability.md`, `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| own-commit replay log names a manual step, not `git pull --rebase` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 4 |
| `branches push --mode=dev` replay emits `localDev` with the routine debug wording | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` plain push emits `localDev` equal | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches push --mode=dev` with nothing to push still emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches force-build` on a feature branch emits `localDev: null` (`dev`/`main` refused before push) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| a feature-branch push emits `localDev: null` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| ship close fast-forwards after `ship DONE` and ends `finalReturn` with the line | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close with an unmerged close PR → `pending`, nothing fetched | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close whose sync is blocked still exits 0 | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close whose frozen install fails exits 0 and names the re-run | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| ship close starts the detached `min` disk clean-up and logs it | Unit | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | 6 |
| build close re-observes local `dev` and adds the line to `finalReturn` before `## Suggested Replies` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| held local-only build close (`--publish=false` / `--ending=held`) skips `syncLocalDev`, emits `localDev: null` and adds no `Local dev:` line to `finalReturn` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| debug close re-observes local `dev` and adds the line to `finalReturn` before `## Suggested Replies` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| `workflows handover --push` on `dev` that lands a second time for its comment receipt fast-forwards onto the second landing and emits `localDev` with its SHA | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --push` on `dev` with a kept staged ledger → routine failure-handover line, exit 0 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` (ship) from a feature worktree emits `localDev` with the plain wording, not the failure-handover one | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` via merged `ship-failed/{FID}` PR (#811 / #1042) fast-forwards local `dev` and emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --flush` via unmerged `ship-failed/{FID}` PR (#811 / #1042) emits `localDev` `pending: close-pr-open` and fetches nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `workflows handover --push` on `dev` for an `IN_PROGRESS` debug Stop (#971) reports `divergent`, keeps pre-Stop fix commits and parked copy untouched, exits 0 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| abort-mode `workflows handover --push` on a feature branch emits `localDev: null` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| `roadmap mirror` emits `localDev` after landing the row | Unit | `.bkit/core/engine/commands/workflow/roadmap.test.ts` | 7 |
| `runs dispatch` re-trigger on `dev` through `landEmptyOwnCommits` emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 7 |
| `runs dispatch` re-trigger on `dev` through the `pushBranch` fallback emits `localDev` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 7 |
| every verb reachable from a push to `dev` declares `localDev` in its output spec | Unit | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | 8 |
| the reachability walk finds the known `dev` pushes (sanity: `branches land`, `roadmap mirror`, `branches push`, `runs dispatch`) | Unit | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | 8 |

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
