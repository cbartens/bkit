# Brief: group 4 — Git's own reason for a refused fast-forward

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
- Group 4: Git's own reason for a refused fast-forward — this group
  - TASK 13: Log git's error text when it refuses the fast-forward, and cover the sync call of `branches land` — open
- Group 5: Every other `dev`-pushing verb reports `localDev` — next
  - TASK 5: Sync after every push of `dev` in `pushBranch`, and report `localDev` from `branches push` and `branches force-build` — open
  - TASK 6: Sync in ship's close after `ship DONE`, start the disk clean-up there, re-observe in published build / debug closes (skipping held local-only builds), and fold the line into `finalReturn` — open
  - TASK 7: Report `localDev` from failure-record handovers (including #811/#1042 `ship-failed` PRs and #971 debug Stop), `roadmap mirror` and the `runs dispatch` re-trigger — open
  - TASK 8: Add the reachability contract test and declare `localDev` in every reached verb's output spec — open
- Group 6: Workflow display, ship Step 11 retirement and generated files — later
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
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Log git's error text when it refuses the fast-forward, and cover the sync call of `branches land`
  - **UPDATE:** `bringLevel` in `.bkit/core/engine/commands/workflow/local-dev.ts`: after the parallel-sync check and the `occupied` report, and before the reports `edited-files` and `git-refused`, make one `log` call: `warning: local dev sync: git refused the fast-forward: {git's error text}`. The text is only logged: the reason still comes from git state and the disk. The result, its line and every exit code stay as they are
  - **UPDATE:** `docs/observability.md`: add the new line under § Local dev sync lines
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: an existing `branches land` case also asserts `Local dev:` on stderr; one new case makes the fetch after the landing fail and asserts `localDev` `unavailable` with reason `fetch-failed` and exit 0. The code is right today, so neither can fail first: show in the log that the first fails with `ctx.log(localDev.line)` removed from `landVerb`, and the second with `fetched: true` always passed, then restore the code
  - **DEPENDS ON:** 12
  - **DONE WHEN:** the 2 tests below, the rest of `local-dev.test.ts` and `branches-sync.test.ts` pass; the log shows both `landVerb` cases failing on the broken code and passing on the restored code; `pnpm typecheck` passes; `pnpm build` has rebuilt `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an index lock in the main checkout logs git's own error text and reports blocked: git-refused` fails on the log lacking "local dev sync: git refused the fast-forward:" with git's text naming `index.lock`, or the state, reason or line changing
    - `.bkit/core/engine/commands/workflow/local-dev.test.ts` `syncLocalDev > an edit in the way logs git's error text with the file name and reports blocked: edited-files` fails on the log lacking git's text naming the edited file, or the state, reason or line changing

<!-- bkit:task 13 end -->

### Earlier tasks this group depends on

- TASK 12 (group 3, done): Keep ignored files and stashed edits safe in the fast-forward, and correct the `occupied` and `edited-files` advice — `.bkit/core/engine/commands/workflow/local-dev.ts`

### Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/observability.md` | New `### Local dev sync lines` subsection under § Log Format: the sync logs through the calling verb's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`); grep patterns `Local dev:` for the result line and `local dev sync` for the warn-level refusal (`warning: local dev sync: git refused the fast-forward: {git's error text}`) and stack lines. |

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Fast-forward-only move of local `dev` with an honest result (`syncLocalDev`, `LocalDevSync`), including its ahead / behind count | `.bkit/core/engine/commands/workflow/local-dev.ts` | `grep -rln -e syncLocalDev -e LocalDevSync .bkit/core/engine` (no hit); `grep -n -e fastForwardDev -e devLocal` in `.bkit/core/engine` (callers `syncDevVerb` `branches.ts:2832`, `landVerb` `:3355`); `docs/capabilities.md` (no local-`dev` row); imports of `branches.ts` and `roadmap.ts` read; for the count, `grep -rln -e '--left-right' .bkit/core/engine --include='*.ts'` (no hit) and `grep -n 'rev-list'` in `branches.ts` (`unpushedDevCause` counts one side only) | `fastForwardDev` (`branches.ts:3248`) — covers the two move commands; missing the counts, `blocked` reasons, `pending` / `not-applicable` / `unavailable`, the line and the never-throw wrapper. `unpushedDevCause` (`branches.ts:3299`) — a one-sided `rev-list --count`; WS-1's classifier is dropped | NEW | Reason (b): extending it in `branches.ts` breaks the module contract for its new caller — `branches.ts:79` imports `appendFeature` from `roadmap.ts`, and `mirror` in `roadmap.ts` must call the sync, so a `roadmap.ts` → `branches.ts` import closes a cycle. Its move commands are carried over, and `fastForwardDev` is deleted (`Supersession Inventory`). The count is one `git rev-list --left-right --count dev...<tip>` inside `syncLocalDev`, per the issue; `unpushedDevCause`'s advice wording is updated in place (Task 4). |

Reuse Inventory rows left out: 0; Architecture entries left out: 1 — read them in docs/plans/202611/849-keep-local-dev-plan.md § Reuse Inventory and § Architecture & Component Changes.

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
