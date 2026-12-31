Verdict: CONCERNS
Affected: 11

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

Short names used below: `W/` = `.bkit/core/engine/commands/workflow/`, `A/` = `.bkit/core/engine/audits/workflows/`, `WF/` = `.bkit/core/workflows/`. A pair `old → new` is the line in the plan and the line at `HEAD`. "Plan gap" marks a point that no landed change caused, but that the builder still needs.

### 1. TASK 7 — `localDev` from handover, `roadmap mirror` and `runs dispatch`

- **Class:** `Reword`
- **Landed change:** `cb716083a` "fix(1211-unattended-runs-wait): hand over unattended open questions and resume cleanly" changed `handoverVerb` (`W/workflows.ts:1454`): the `question` flag writes a `question-handover` row before the landing (`:1492`, `:1512-1517`), and the feature-branch route gained a second abort-mode `pushBranch` for the comment receipt (`:1665-1680`).
- **A re-run must resolve:** which of the two abort-mode pushes supplies `localDev`, and how `runs dispatch` reports `localDev` when it does not land in the same process.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `W/workflows.ts` | `handBack` 847 → 1225; `landFailedRecord` starts at 1296; its `closePr` call 967 → 1345; `if (o.shared)` 977 → 1355; direct-landing return 1019 → 1397; the refused/PR return is `:1399-1412`; abort `pushBranch` 1126 → 1544; `handed` hand-back 1164 → 1611; `removeRecord` 1168 → 1640; the verb's one emit follows `:1713` |
| `W/runs.ts` | `DispatchResult` 779 → 781; `landEmptyOwnCommits` 815 → 817; its push 854 → 856; its call 1140 → 1142; fallback `pushBranch` 1148 → 1150; emits 2280 → 2282 and 2302 → 2304 |
| `W/roadmap.ts` | `mirror` `:477`, `pushToDev` `:495`, landed case `:517-518`, spec `:609` |
| Tests | `--push on dev hands the landed record back` 3531 → 3981 in `W/workflows.test.ts` (`handover` describe `:3051`, "keeps a staged ledger" `:4006`, `ship-failed` PR cases `:3213-3880`); `W/roadmap.test.ts` `mirror` describe `:698`; `W/runs.test.ts` describe `bkit runs dispatch on dev (a debug run in place)` `:2873` |

The builder does differently:

- `handoverVerb`: `--push --question` on `dev` takes the same `push && shared` route (`:1526`), then the receipt landing (`:1615-1637`). Sync once, after `removeRecord` (`:1640`), as planned. With `--no-comment` there is no post, so no receipt landing, and the first landing's SHA stands. When the receipt landing fails (`receipt.code` not 0), the first landing still happened, so sync with the first SHA.
- `handoverVerb`: forward `localDev` from the receipt push at `:1665` as well as from `:1544`. Both run only on a feature branch, so both give `null`.
- `landFailedRecord`: the types of `pr` (`:1333`) and `landedPr` (`:1399`) are written out as `{ ref; via; sha }` and need `prNumber`.
- `ciDispatchGate`, `held` path (plan gap): `:1132-1141` sets `empties = { kind: "landed", sha: earlier }` without calling `landEmptyOwnCommits`. Set `res.localDev` where `empties.kind === "landed"` is read (`:1147`), not inside `landEmptyOwnCommits`.
- `ciDispatchGate`, resume (lead confirmed, plan gap): a run resumed from saved state `push-completed` (`:1167`) skips both push paths, and one resumed from `receipt-completed` (`:1209`) skips `handoffRetrigger`. With the plan's wiring both report `localDev: null` although the re-trigger is on `dev`. At `:1236-1237`, where `landed = curRt.remote` for a shared branch, sync when the branch is `dev` and `res.localDev` is still null, with `landed: curRt.remote`.

### 2. TASK 4 — reworded advice

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files" moved the `branches land` tests from `branches.test.ts` to `W/branches-sync.test.ts`.
- **A re-run must resolve:** the task's five TEST FIRST tests now span four files (`branches`, `branches-sync`, `worktrees`, `worktrees.integration`), over `maxTestFilesPerTask` = 3 (`package.json:194`, counted by `taskSizes`, `W/tests.ts:1357`, over TEST FIRST lines only).

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `W/branches.ts` | replay log 1382 → 1401; `unpushedDevCause` starts at 3524, text 3304 → 3529 |
| `W/worktrees.ts` | `assertShipEligible` text 391 → 603; `inheritedDevRefusal` text 404 → 616; `EXIT_REFUSED` help 1940 → 2313 |
| `.bkit/core/.bkit/workflows.md` | `Close squash` row 271 → 279 |
| Replay-log assertion | `W/branches.test.ts` 2065 → 1999 |
| `unpushedDevCause` assertion | `W/branches.test.ts:4280` → `W/branches-sync.test.ts:1741` |
| `inheritedDevRefusal` assertion | `W/worktrees.integration.test.ts` 796 → 933 |

The builder does differently (settled by the manager: use a file that already covers the code, keep the cap):

- Replay-log test stays in `branches.test.ts`, in the own-commit describe (`:1968`).
- `unpushedDevCause` test goes to `branches-sync.test.ts`, `branches land` (`:1561`), beside `:1725`.
- `inheritedDevRefusal` test goes to `worktrees.test.ts`, which already covers that refusal at `:1992-2010`. `worktrees.integration.test.ts:933` is then only an UPDATE of an existing assertion, and the count is three files.
- `assertShipEligible` and the help-text tests stay in `worktrees.test.ts` (ship refusals `:1075-1106`; no test runs `setup --help` today).
- `.bkit/instructions.md:10994` quotes the `Close squash` row. Change it together with `workflows.md:279` (plan gap: the copy existed at the base).
- `DONE WHEN` must also run `branches-sync.test.ts`.

### 3. TASK 6 — sync in ship's close and in published build / debug closes

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files" moved the ship-close tests to `W/workflows-close.test.ts` and `repo()` to `vitest.workflows-fixture.ts:37`.
- **A re-run must resolve:** the file of four of the eight new tests, and the place of the offline runtime setting.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `W/workflows.ts` | `closePr` 1883 → 3083, return 1963 → 3163; `shipClose` starts at 3175; its `fetchDev` 2060 → 3260; `releaseLock` 2071 → 3271; return `:3280`; `finalReturnParts` `:3608`; `finalReturnText` 2397 → 3656; calls 3042 → 4396, 3052 → 4406, 3058 → 4412 |
| `W/branches.ts` | `maybePruneDisk` `:3019`, still private |
| `W/runtime.ts` | `classifyAt` 132 → 152 |
| `WF/bkit-build.md` | held local-only close 1335-1340 → block ending at 1400 |
| `.bkit/core/.bkit/templates.md` | § Disk prune, `Wiring` `:1035` |
| Tests | `closable()` 4832 → 5113; `--final-return` assertions 4875 → 5156, 4897 → 5178, 4916 → 5197 (all `W/workflows.test.ts`) |

The builder does differently:

- The four `close --flush (ship)` tests that the plan puts in `workflows.test.ts` go to `workflows-close.test.ts`: describe `:3480`, and `close PR (dev refused the push)` `:3708` for the unmerged-PR test. The disk clean-up test is already planned there. The three `--final-return` tests stay in `workflows.test.ts:5112`. That is two files.
- Set `BKIT_RUNTIME=CLOUD_CLAUDE` with `vi.stubEnv` in the `beforeEach` (`:18`) or `repo()` (`:37`) of `vitest.workflows-fixture.ts`. Its `afterEach` calls `vi.unstubAllEnvs()`. One place then covers the build / debug closes of both test files (46 calls in `workflows-close.test.ts`, 7 in `workflows.test.ts`). `vitest.setup.ts` deletes `BKIT_RUNTIME` once at load, so without this a close test classifies as `LOCAL` and would fetch from GitHub.
- Keep two further `startsWith` assertions deterministic: `workflows.test.ts:5223` and `:5246` (plan gap).
- `finalReturnParts` returns one array that already holds `## Suggested Replies`, so `finalReturnText` has to insert the line before that element, not append it.
- The written-out types need `prNumber`: `closePr`'s return type (`:3087`), and `viaPr` (`:3188`), `landed` (`:3226`) and `pr` (`:3232`) in `shipClose`. The `landed` case of `shipClose` sets no `sha` today, so take it from `res.sha`.
- `DONE WHEN` must also run `workflows-close.test.ts`.

### 4. TASK 10 — retire ship Step 11

- **Class:** `Reword`
- **Landed change:** `01d6c55c9` "feat(1369-step-15-automatic): automatic pre-fix test replay and test-proof review at Step 15" added two more ship `/12` assertions, `W/step-table.test.ts:175` and `:181`, that the plan's list lacks. The other named lines moved.
- **A re-run must resolve:** the two extra assertions, the assertion that the retired step is mandatory, and the second list of unexpected steps.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `WF/bkit-ship.md` | Step 12 mentions `:50`, `:52` unchanged; MERGED routes 326 → 364, 789 → 812; Step 11 block 872-885 → 921-934; Step 12 heading 889 → 938; `--number=12` 905 → 958; Gate 12 920 → 975 |
| `W/step-table.ts` | 193 → 201, 194 → 202, `RETIRED_STEPS` 203 → 211 |
| `.bkit/core/engine/checks/status-holes.ts` | `SHIP_STEP_ORDER` `:43-56` and the key `:54`, unchanged |
| `A/ship-invariants.test.ts` | keys 337-350 → 397-410; 934-935 → 993-994; 1120 → 1181 |
| `A/workflow-shape.test.ts` | 1769-1780 → 2345-2356; 1783 → 2359; 1790 → 2366; 1797 → 2373; 1806 → 2382; 1831 → 2407 |
| `A/skip-ci-subject-audit.test.ts` | 173 → 202 |
| `W/step-table.test.ts` | 62-64 → 101-103; 120 → 159; 131 → 171; 134 → 177; 158 → 204; 161 → 207; 163 → 209 |
| `W/progress.integration.test.ts` | 468 → 519 (design, stays `12/12`); 496 → 547; 522 → 573; 535 → 586; 536 → 587 |
| `.bkit/core/.bkit/workflows.md` | 29 → 31; 146 → 153; 154 → 162; 224 → 232; 316 → 326; 714 → 735; 1106 → 1227; 1162 → 1283; 1163 → 1284; 1164 → 1285; 1419 → 1544; 1454 → 1594; 1465 → 1606; 1467 → 1608; 1540 → 1681; 1565 → 1706; 1634 → 1775 |
| `.bkit/core/.bkit/pipeline.md` | 267 → 271 |
| `.bkit/instructions.md` | `bkit-ship.md` block 10965 → 11947; retired lines 11070-11071 → 12051-12052 |

The builder does differently:

- `W/step-table.test.ts:175` `25% · Step 3/12` → `27% · Step 3/11`, and `:181` `75% · Step 9/12` → `82% · Step 9/11`.
- `.bkit/core/engine/checks/status-holes.test.ts:393` (lead confirmed): `expect(mandatory.has("ship-switch-to-dev")).toBe(true)` → `toBe(false)`. The plan says only "fixtures" (plan gap; the manager named it as one of the approved assertions). The fixtures with the key are at `:92`, `:110`, `:124`, `:300`, `:318`, `:328`, `:343`, `:426`, `:445`, `:465`, `:485`, `:586`, `:603`, `:693`.
- `status-holes.ts` reports unexpected steps in two places: `detectHoles` (`:1072`) and the completeness check (`:905-908`), which filters by `unitOf` and `pauseRows`. Accept the retired key in both (plan gap: the second list existed at the base).
- `status-holes.test.ts:149` compares `SHIP_STEP_ORDER` with the ship keys of `step-table.ts`, so both change in one step.
- `A/ship-invariants.test.ts`: the text "canonical 12" at `:389`, `:694`, `:697` and `:698` becomes 11, with `docs/testing.md:887`.
- Settled by the manager: `.bkit/core/.bkit/README.md:56` ship steps `12` → `11`; the installed copy follows by `upgrade`.
- More docs with ship's old number (plan gap): `.bkit/core/.bkit/templates.md:333` ("§ `/bkit-ship` — 12 steps"), `docs/deployments.md:658` and `:681` ("Step 12 waits …").
- Do not edit without approval: comments in `.bkit/templates/.husky/pre-push:193` and `.husky/pre-push:250` also cite "§ `/bkit-ship` — 12 steps". Both are protected hook files and neither is in the plan's list of approved edits. Report them to the manager.

### 5. TASK 5 — sync after every push of `dev` in `pushBranch`

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files" moved the lines of `branches.test.ts` that the task names; `pushBranch` moved to `W/branches.ts:1037`.
- **A re-run must resolve:** the new lines, and one emit site that the task does not name.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `W/branches.ts` | `PushOutcome` 973 → 978; `pushBranch` 1018 → 1037; `notPushed` `:1059`; `pushOwnCommits` 1285 → 1304; `forceBuildVerb` 1876 → 1895; its guard 1893 → 1912; its `pushBranch` call 1943 → 1962; its emit 1944-1952 → 1963-1971; land PR pushes 3103 → 3328, 3164 → 3389 |
| `W/branches.test.ts` | exact `toEqual` shapes 1789 → 1611 (feature push) and 1952 → 1886 (abort, exit 7); `branches push` describe `:1593`; own-commit describe `:1968`; `push --commit` `:2202`; `force-build` `:2883` |
| Other emits | handover abort 1126 → 1544 (`W/workflows.ts`), dispatch fallback 1148 → 1150 (`W/runs.ts`) |

The builder does differently:

- `pushVerb` (lead confirmed, plan gap: `pushVerb` is unchanged since the base): `branches push --commit --require-ci` with a CI-suppressing message emits its own object at `W/branches.ts:1471-1480` (`skipped: "skip-ci"`) and returns before `pushBranch`. Add `localDev: null` there. I saw no exact-shape assertion on it in the `push --commit` describe.
- The handover cases stay in `workflows.test.ts` (`workflows-close.test.ts` runs only `handover --list-stray`, `:1388`, which reports no push).

### 6. TASK 3 — `sync-dev` and `land` onto `syncLocalDev`

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files" moved both describes to `W/branches-sync.test.ts`; `f417203e0` "feat(1242): prune bkit-outbox, trigger disk prune on merge, and tip machine setup" put `maybePruneDisk` into `syncDevVerb` and into `landVerb`'s `try` (`W/branches.ts:3652`).
- **A re-run must resolve:** the test file of the six new `sync-dev` / `land` tests, and the end of `landVerb`.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `W/branches.ts` | `syncDevVerb` `:3039`; `fastForwardDev` 3248 → 3473; `landVerb` `:3549`; audit `fetchDev` 3354 → 3585; the call to delete 3355 → 3586; `use` 3971 → 4210; `devLocal` 3974 → 4213; `landedSha` 4019 → 4258 (its `localDev` is at `:4263`) |
| `branches sync-dev` block | `W/branches.test.ts:3931-4004` → `W/branches-sync.test.ts:1372`; `devLocal` assertions `:1386`, `:1418`, `:1421`, `:1432`, `:1445`, `:1447`, `:1456`; fetch failure `:1463`; disk clean-up `:1391` |
| `branches land` `localDev` strings | `W/branches-sync.test.ts` `:1644`, `:1677`, `:1688`, `:2068`, `:2071-2096` (describe `:1561`) |
| `A/close-squash.integration.test.ts` | `:147` and `:156`, unchanged |

The builder does differently:

- All six new unit tests go to `branches-sync.test.ts`; `DONE WHEN` runs that file beside `branches.test.ts`. That is two test files with `close-squash.integration.test.ts`.
- The old values `current` and `skipped` become the states `equal` and `ahead` / `divergent` / `blocked`, depending on the case. `:1447` asserts the `git pull --rebase … && git push origin dev` text that goes away.
- `landVerb` emits and returns inside the `try` (`:3653-3664`). Move the sync, `maybePruneDisk` and the emit after the `try`, so that no exception of the sync can change the exit code.
- The comment "Ship Step 11:" above `syncDevVerb` (`:3035`) becomes wrong with Task 10. Fix it in the function that this task rewrites.
- Keep logging `localDev.line` from `branches land`: `WF/bkit-design.md:730`, `WF/bkit-plan.md:640` and the shared clause at `.bkit/instructions.md:8218` say that "`branches land` logged why it did not fast-forward".

### 7. TASK 9 — show `localDev.line` in the workflows

- **Class:** `Reword`
- **Landed change:** `cb716083a` "fix(1211-unattended-runs-wait): hand over unattended open questions and resume cleanly" gave the Stop routes of debug, build and ship a `--question` handover and a second one with `--question --no-comment` (`WF/bkit-debug.md:220` and `:224`, `WF/bkit-build.md:415` and `:419`, `WF/bkit-ship.md:896` and `:900`).
- **A re-run must resolve:** that the line is shown after both forms, and where it goes in ship's last lines.

<!-- prettier-ignore -->
| Place | Old → new |
| --- | --- |
| `WF/bkit-design.md` | Failure Path handover 104 → 124, STOP 109 → 129; `branches land` 587 → 696; final return 608 → 722 |
| `WF/bkit-plan.md` | 104 → 124, 109 → 129, 496 → 607, 517 → 632 |
| `WF/bkit-debug.md` | 129 → 150, 134 → 155; Stop 187 → 220 / 224, route `:226`, STOP 194 → 231; `branches push --mode=dev` 799 → 894; in-place `runs dispatch --sha` 864 → 959; final return 935 → 1035 |
| `WF/bkit-build.md` | 156 → 200, 161 → 205; Stop 394 → 415 / 419, STOP 401 → 426 |
| `WF/bkit-ship.md` | `--flush` 118 → 141, STOP 123 → 148; Stop 855 → 896 / 900, route 858 → 904 |
| `.bkit/core/.bkit/workflows.md` | 155 → 163, 222 → 230, 834 → 856 |
| `.bkit/instructions.md` blocks | build 10308 → 11269, debug 10671 → 11626, design 10840 → 11811, plan 10909 → 11885, ship 10965 → 11947 |
| `A/workflow-shape.test.ts` describes | `design and plan close` `:2578`, `debug on dev` `:3259`, `Failure Path` `:1075` |

The builder does differently:

- One sentence on the shared route covers both handover forms, because each block has one `Route`. In debug and build that route points back to **Failure Path** step 5, so the line can live in the step 5 route.
- The routes already say "add `message` to the final message when it is not empty". Add `localDev.line` in the same sentence. The sentence is the shared clause `workflow-keep-record-comment` (`.bkit/instructions.md:6396`, all workflows except `bkit-auto`), which is outside the five `- source:` blocks that the task names (plan gap: the clause existed at the base). Change the clause, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, and sync only when its report shows the expected change. ship's `--flush` block (`:139-148`) has no such route sentence and needs its own.
- In ship the final message ends with `Next step: {NEXT_STEP}` when it is held (`:148`, `:910`). The `localDev` line goes before it.
- The `--ref` handovers of build (`:196`, `:411`) push nothing and give no line.
- In debug, hold a non-null `localDev.line` from every `runs dispatch` call, also from one that hands off with exit 80 or 81, because the resumed call can report `null`.
- `DONE WHEN` greps for "`:155`, `:222` and `:834`": read `:163`, `:230` and `:856`.

### 8. TASK 2 — `blocked` reasons, `branchTree` beside `worktreeHolding`

- **Class:** `Reword`
- **Landed change:** `028a97089` "feat(1257-feature-unblock-bkit): unblock bkit worktrees in Codex CLI and Desktop": `worktreeHolding` (`W/worktrees.ts` 1674 → 2032) now calls the shared `parseWorktreeHolding(list, branch, rootCommon, { includeMain: true })` from `.bkit/core/engine/commands/lib.ts:1390`.
- **A re-run must resolve:** the note "both may share the porcelain parser helper". The helper exists now, and it does not behave like `branchTree`.

The builder does differently:

- `branchTree` is at `W/branches.ts:3294`, called at `:3313` and `:3357`. Move it beside `worktreeHolding` at `:2032`.
- `parseWorktreeHolding` skips prunable worktrees and also reports a worktree in the middle of a rebase of the branch. Today's `branchTree` does neither. Moving `branchTree` unchanged keeps `landPr`'s behaviour. For the `occupied` reason, a rebase in progress on `dev` is a real holder, so a test decides if the builder reuses the helper.
- Keep `null` on a git failure in `branchTree`, and the throw in `worktreeHolding`.

### 9. TASK 8 — reachability contract test

- **Class:** `Reword`
- **Landed change:** `cb716083a` "fix(1211-unattended-runs-wait): hand over unattended open questions and resume cleanly" added a `pushBranch` caller inside `handoverVerb` (`W/workflows.ts:1665`). Every line that the exemptions name has moved.
- **A re-run must resolve:** the line references. The exemptions stay right.

The builder does differently:

- Exemptions: `pushCurrentBranch` `W/runs.ts` 797 → 799 (guard `shared && rec === null` at `:1220`); `pushPlain` `W/branches.ts` 1162 → 1181; `closePr` `W/workflows.ts` 1883 → 3083; `deleteBranch` push `W/worktrees.ts` 1715 → 2070 (function at `:2050`). `force-build`: call 1943 → 1962, guard 1893 → 1912.
- Identify exemptions by function name in the test, not by line.
- No new push site has landed: `git push` calls are at `commands/land.ts:250`, `W/workflows.ts:3121`, `W/worktrees.ts:2070`, `W/branches.ts:1134`, `:1208`, `:1354` and `W/runs.ts:804-805`, `:856`; `pushToDev` callers are `W/workflows.ts:1336`, `:3191`, `W/branches.ts:1386`, `:3260` and `W/roadmap.ts:495`.
- Specs: `push` `W/branches.ts:3960`, `force-build` `:4118`, `mirror` `W/roadmap.ts:609`, `dispatch` `W/runs.ts:3301`.

### 10. TASK 1 — create `syncLocalDev`

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files" moved the `branches sync-dev` tests, which exercise the moved `install`, to `W/branches-sync.test.ts:1372`.
- **A re-run must resolve:** `DONE WHEN` names only "the rest of `branches.test.ts`", which no longer runs any `sync-dev` case.

The builder does differently:

- Also run `branches-sync.test.ts` after moving `install`.
- The `install` to move is the private one at `W/branches.ts:3055`, called at `:3048`. `W/worktrees.ts:1754` exports another `install` (used by `worktrees setup` and `W/tests-base.ts`; it existed at the base). It stays, so "`install` exists only in `local-dev.ts`" speaks of the `branches.ts` copy only.
- Everything else that the task reads is unchanged: `fastForwardDev` `W/branches.ts:3473`, and `fetchDev`, `devRefRace` and `landBackoffMs` in `commands/land.ts` `:42`, `:49` and `:62`.

### 11. TASK 11 — docs, `dist/`, mirrors

- **Class:** `Reword`
- **Landed change:** `11cb9e7e0` "test(speed): run a repeated check once and split the two longest unit files": `docs/testing.md` now lists the split test files in shared rows.
- **A re-run must resolve:** the row references in `docs/testing.md`.

The builder does differently:

- Rows: 852 → 875 (`runs`), 864 → 887 (`ship-invariants`, with "canonical 12"), 970 → 1008 (`workflows.test.ts` and `workflows-close.test.ts`), 973 → 1011 (`branches.test.ts` and `branches-sync.test.ts`), 978 → 1016 (`runs.test.ts`), 989 → 1027 (`workflow-shape`).
- Describe the moved coverage under the file that now holds it: `sync-dev` and `land` under `branches-sync.test.ts`, ship's close under `workflows-close.test.ts`.
