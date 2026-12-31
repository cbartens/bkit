Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202611/849-keep-local-dev-plan.md` (20 of 20 tasks ticked). Checked at `ade706c74`; engine sources and `dist/` are unchanged since `58c12299e`.

How the evidence was obtained:

- **Read in this sweep:** the source and the diff against `dev` for every engine file and workflow named below.
- **Run in this sweep:** `bkit branches sync-dev` from this branch's `dist/`, in throwaway repositories; `bkit-check-dist.mjs --ref=HEAD` (exit 0); `bkit:text:ceiling check` (exit 0); the text searches in the `DONE WHEN` lines.
- **Taken from the run's records, not run again:** test results. `run-tests-1.md` records `pnpm bkit:gate:changed` with "Test Files 182 passed", "Tests 11844 passed | 3 skipped" and "every stage passed". `build-tests-green-final.md` lists all 86 `TEST FIRST` entries as passed. All 86 titles were found in the current test files.

Short paths: `W/` = `.bkit/core/engine/commands/workflow/`, `A/` = `.bkit/core/engine/audits/`.

### Success Criteria

<!-- prettier-ignore -->
| Deliverable | Status | Evidence |
| --- | --- | --- |
| After every push to `dev`, a clean local `dev` that is only behind ends equal to `origin/dev`; equal is a no-op | Delivered | One sync call per path: `W/branches.ts:1109` (push), `:3072` (`sync-dev`), `:3724` (`land`); `W/workflows.ts:1658` (handover), `:3304` (ship close), `:3744` (build / debug close); `W/roadmap.ts:528` (mirror); `W/runs.ts:952` (re-trigger). Guarded by `A/repo/local-dev-reachability.test.ts:293`. Observed: `fast-forwarded`, and `git rev-parse dev origin/dev` printed one SHA twice. |
| Each path reports one result; a blocked sync never fails a landing | Delivered | States and reasons `W/local-dev.ts:22-40`; catch-all `:360-366`. `land` fixes its exit code before the sync (`W/branches.ts:3722-3728`). Tests `W/workflows-close.test.ts:3547`, `A/workflows/close-squash.integration.test.ts:179`. |
| A failed frozen install leaves the close at exit 0 and names the re-run; `sync-dev` keeps exit 16; no `friction` row | Delivered | Line `W/local-dev.ts:188-193`; exit 16 `W/branches.ts:3070-3079`. Tests `W/workflows-close.test.ts:3561`, `W/branches-sync.test.ts:1479`, `:1776`, `W/local-dev.test.ts:448`. |
| Local commits, staged changes, edits, the active branch and other worktrees are never changed, including a debug Stop on `dev` | Delivered | Refusals and flags `W/local-dev.ts:308-326`. Tests `W/local-dev.test.ts:260`, `:279`, `:296`, `:313`, `:434`, `:596`, `:622`, `W/workflows.test.ts:4152`. Observed: an edit in the way stayed byte for byte with no stash entry, and `dev` held by another checkout was not moved. |
| The ahead / divergent message gives counts and a manual step, without `git pull --rebase` | Delivered | `W/local-dev.ts:194-199`; `pull --rebase` has no hit in `W/branches.ts`. Observed line: `Local dev: not moved — 1 ahead of origin/dev. See them with git log --oneline origin/dev..dev, then bring local dev level by hand.` |
| All four "publish `dev`" advice strings are reworded, and the deferral is closed | Delivered | `W/branches.ts:3552-3557`, `W/worktrees.ts:603`, `:616`, `:2323`; the `DONE WHEN` search of Task 4 finds nothing. `849-publish-dev-advice-stays-with-842` reads `TRIAGED`, then `CLOSED`. |

### Tasks (`DONE WHEN`)

<!-- prettier-ignore -->
| Task | Status | Evidence |
| --- | --- | --- |
| 1, 2 — sync core, reasons, never throws | Delivered | `W/local-dev.ts:142`, `:351`; `branchTree` only at `W/worktrees.ts:2032`; no reason is read from git's error text (`:333-342`). The one `throw` (`:251`) is a helper inside the catch-all. `docs/observability.md` § Local dev sync lines. |
| 3 — `sync-dev` and `land` on the sync | Delivered | `fastForwardDev` and `devLocal` have no hit in `W/branches.ts` or its `dist/` file; `.bkit/core/.bkit/cli.md:96` reads `by hand`. |
| 4 — reworded advice | Delivered | See the last Success Criterion. |
| 5 — `branches push` and `force-build` report `localDev` | Delivered | `W/branches.ts:1106-1130`, `:2002`; tests `W/branches.test.ts:1995`, `:2012`, `:2023`, `:2037`, `:3112`. |
| 6 — ship, build and debug closes | Delivered | `W/workflows.ts:3210-3329`, `:3708-3745`; tests `W/workflows-close.test.ts:3526`, `:3699`, `:3984`, `W/workflows.test.ts:5355`, `:5365`, `:5457`. |
| 7 — handover, mirror, re-trigger | Delivered | `W/workflows.ts:1656-1668`, `W/roadmap.ts:520-530`, `W/runs.ts:950-957`; tests `W/workflows.test.ts:4050-4178`, `W/roadmap.test.ts:754`, `W/runs.test.ts:2983`, `:2992`. |
| 8 — reachability contract | Delivered | `A/repo/local-dev-reachability.test.ts:293`, `:298`; four exemptions, each tied to its guard (`:221-237`). |
| 9 — workflows show the line | Delivered | `bkit-design.md:128`, `:699`, `:722`; `bkit-plan.md:128`, `:606`, `:628`; `bkit-debug.md:154`, `:896`, `:963`, `:1037`; `bkit-build.md:204`; `bkit-ship.md:147`, `:905`. Tests `A/workflows/workflow-shape.test.ts:1076`, `:2696`, `:3369`. |
| 10 — ship Step 11 retired | Delivered | `sync-dev`, `ship-switch-to-dev` and `Step 12` have no hit in `bkit-ship.md`; `W/step-table.ts:201`, `:216`; `.bkit/core/engine/checks/status-holes.ts:58`. Both named decisions read `SUPERSEDED`. |
| 11 — docs, `dist/`, mirrors | Delivered | `docs/testing.md:891-892`; `bkit-check-dist.mjs --ref=HEAD` exit 0; no old ship step in any installed copy. Mirror state (`bkit check`, 0 writes) is from `build-plan-verify-holistic-1-6.md`. |
| 12, 13 — ignored files, stash, git's own reason | Delivered | `W/local-dev.ts:325`, `:340`; tests `W/local-dev.test.ts:279-346`, `:560`, `:577`. Observed: git's error text in the log. The one hit for "committed or moved" (`W/plans.ts:1347`) came from `dev` and is not the old advice. |
| 14, 18 — own commit keeps what landed | Delivered | `W/ledgers.ts:791`, `:857`, `:976`; `TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S` = 30. Tests `W/ledgers.test.ts:782`, `:889`, `:910`, `:1160`, `:1195`. |
| 15 — debug in place reports once | Delivered | `W/workflows.ts:3735`; test `W/workflows.test.ts:5375`. |
| 16, 17 — unstaged deletion, install limit, comment first | Delivered | `W/local-dev.ts:259-267`, `:148-176`; `TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S` = 300. Tests `W/local-dev.test.ts:596`, `:622`, `:644`, `W/workflows-close.test.ts:3580`. |
| 19 — a stopped `land` is recognised | Delivered | `W/branches.ts:3331`; tests `A/workflows/close-squash.integration.test.ts:293`, `:361`. |
| 20 — ship close cleans up last | Delivered | `W/workflows.ts:3303-3328` and the `--flush` branch of `close`; tests `A/workflows/close-squash.integration.test.ts:741`, `W/workflows-close.test.ts:3651`, `:3667`, `:4007`. |

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` completed (exit 1, `found: true`) with 13 hits, all removed assertions. It found no added disabling marker, and a separate search of the added test lines for `.skip`, `.todo`, `.only`, `.fixme`, `skipIf` and `runIf` found none either. The scan ran in a scratch clone of this branch, so it wrote no row to this run's log.

**Runner:** every test below is a Vitest case that `pnpm bkit:gate:changed` (`vitest related`) runs, as do `pnpm test` and, for `*.integration.test.ts`, `pnpm test:integration`. The recorded run is `run-tests-1.md`.

**Approvals used for `Retired`:**

- **P1:** the owner's ticks of 2026-12-27 on § Acceptance Scenario and § Breaking Changes of the plan (commit `c66544344`).
- **P2:** the owner's answer "Q36 A" of 2026-12-30 in `build-decision-1-1.md`. It names `workflow-shape.test.ts`, `ship-invariants.test.ts` and `skip-ci-subject-audit.test.ts`, for the assertions that state the old ship step or its number.

Coordinates are the scanner's.

<!-- prettier-ignore -->
| # | Hit and removed assertion | Disposition | Evidence |
| --- | --- | --- | --- |
| 1 | `close-squash.integration.test.ts:173`: stderr contains "local dev not fast-forwarded" | Preserved | Same fixture and edit at `:179`: exit 0, `localDev` is `blocked` / `edited-files` (`:186-188`), `dev` unmoved (`:189`), edit kept (`:190`). |
| 2 | `ship-invariants.test.ts:757`: a fence runs `branches sync-dev` | Retired | P1 (row "Ship Step 11 — Update Local Dev") and P2. The replacement duty is asserted at `:757-764` and `:769-777`. |
| 3 | `skip-ci-subject-audit.test.ts:202`: ship runs `branches sync-dev` | Retired | P1 and P2. The same case now asserts that ship does not run it and that `workflows close … --flush` is there. |
| 4 | `workflow-shape.test.ts:2381`: ship steps are 1 to 12 | Retired | P1 and P2. The exact list 1 to 11 is asserted at `:2381`. |
| 5 | `workflow-shape.test.ts:2381`: Step 12 is Close Workflow | Retired | P1 and P2. Step 11 is Close Workflow at `:2382`. |
| 6 | `workflow-shape.test.ts:2381`: Step 11 is Update Local Dev | Retired | P1 and P2. The step is gone; `:2412` asserts that ship names no `branches sync-dev`. |
| 7 | `workflow-shape.test.ts:2409`: Step 11 holds `branches sync-dev \|\| exit 1` | Retired | P1 and P2. The close is asserted at `:2411`; its behaviour at `workflows-close.test.ts:3526`. |
| 8 | `workflow-shape.test.ts:2409`: Step 11 has no `cd "{REPO_ROOT}"` | Retired | P1 and P2. It described the removed step. "Never a checkout" is asserted at `:2413`. |
| 9 | `branches-sync.test.ts:1458`: `devLocal` is `skipped` | Preserved | Same test and input at `:1458`, now stricter: `localDev` is `divergent`, 1 ahead, 1 behind. `dev` and the remote are unmoved (`:1461-1462`). |
| 10 | `branches-sync.test.ts:1458`: stderr lists the commit title "feat: local code" | Retired | P1 (row "`pushOwnCommits` replay log and the old `fastForwardDev` ahead log": the line gives counts and `git log --oneline origin/dev..dev`). Both are asserted at `:1458-1459`. |
| 11 | `branches-sync.test.ts:1458`: stderr names `git pull --rebase origin dev && git push origin dev` | Retired | P1 (fifth Success Criterion and the same row). The opposite is asserted at `:1460`. |
| 12 | `branches-sync.test.ts:2272`: `localDev` is `current` | Preserved | Same test and input: `localDev.state` is `equal` (`:2272`), and `dev` equals the remote (`:2274`). |
| 13 | `workflows.test.ts:3188`: the main checkout's `HEAD` does not move on `--flush` | Retired | P1 (first Success Criterion: local `dev` follows after a failure-record handover). `:3188-3189` assert that `HEAD` equals the remote's `dev` and is exactly one commit past the old one; the branch is unchanged (`:3190`). |

The other changed test lines were read too. They rename a step number, reword advice, or follow the same first Success Criterion, and each has a replacement in the same test.

## Exempt Deferrals

`bkit ledgers triage` ran on a scratch clone of this branch: 24 rows for this feature, all `Exempt`, 0 written.

### Declared out of scope (`reason` `scope-declared`)

Declared in the plan's § Out of Scope, which rests on the issue's Scope decision of 2026-11-10 and on the design. All four rows are `OPEN` in `docs/deferrals.jsonl` and already on `dev`.

<!-- prettier-ignore -->
| Key | What it leaves uncovered | Tests that did not hold |
| --- | --- | --- |
| `849-local-dev-recovery-tool` | A tool that repairs a local `dev` that has already diverged; the line names a manual step instead. | in-scope-surface, own-declaration |
| `849-local-dev-locale-tests` | Refusal tests under a non-English git. Reasons come from git state, so only the reason could degrade. | in-scope-surface, own-declaration |
| `849-local-dev-sync-outcome-telemetry` | No count of how often a sync ends `blocked` or `divergent`. | in-scope-surface, own-declaration |
| `849-debug-on-dev-prefer-plain-push` | A debug run on `dev` can still create copied commits; the sync only reports it. | own-declaration |

### Low review findings (`reason` `low-severity`, `OPEN`)

Declared during the build, 2026-12-30 and 2026-12-31. The triage counts `LOW` rows as settled and tests none of them. This sweep read each row; none contradicts a Success Criterion for an ordinary clean close.

- `849-local-dev-sync-low-review-points`: fetch without a time limit, and rare wrong or unhelpful reasons.
- `849-sync-commit-race-and-dispatch-wording`: somebody's slow commit can be refused during a sync; a re-trigger lacks the debug wording.
- `849-failure-path-line-and-old-ship-log-unattributable`: the Failure Path shows only the handover's line; old ship logs list two extra entries.
- `849-own-commit-rare-limits-beside-another-git-process`: three forced races around the run's own commit.
- `849-install-limit-rare-leftovers`: processes that can outlive the install's time limit.
- `849-handover-labels-after-the-sync`: a stop during the sync can leave the `bkit:question` label unset.
- `849-land-rerun-recognition-limits`: six narrow cases of a repeated `branches land`.
- `849-ship-comment-failure-row-can-block-the-sync`: a failing tracker can leave local `dev` behind after a ship close.
- `849-lock-reclaimable-while-the-ship-close-syncs`: another run can take the lock while the close still syncs.
- `849-close-help-order-and-test-row-wording`: wording of one help text and one test row.
- Nine build-challenge findings, each with its own "Done when". Their keys start with `849-keep-local-dev-challenge-low-bkit-core-engine-commands-workflow-`:
  - `ledgers-ts-895-80195261`, `ledgers-ts-854-99927ec7`
  - `local-dev-ts-240-5aa8734c`, `local-dev-ts-225-66bcef6f`, `local-dev-ts-208-76a2deae`, `local-dev-ts-318-07212d27`, `local-dev-ts-306-4632e096`
  - `branches-ts-3336-146c0443`, `branches-ts-3338-6213b061`

### Closed

- `849-publish-dev-advice-stays-with-842`: `CLOSED` by Task 4.

### Open process steps in the plan (advisory)

- **Manual Verification Steps 1 to 4:** open on purpose, because they need a real landing on `dev`. Not run in this sweep.
  1. `bkit branches sync-dev` on a clean `dev` that is one commit behind.
  2. The same command with one local-only commit on `dev`.
  3. A real `/bkit-ship` whose final message ends its summary with the `Local dev:` line.
  4. A real `/bkit-plan` close while another checkout holds `dev`.
- **Full Local Gate Suite:** the plan names `pnpm bkit:gate:static-unit-integration`. The final recorded run is `pnpm bkit:gate:changed` over 95 changed files.
- **Packed package check:** `.agents/rules.md` § Repo Authoring asks for it after a workflow, prompt or hook change. The plan does not name it, and no record of it was found in the plan, the build summary, the verify and challenge reports or `status.jsonl`.
- **Gates 1 to 4 and the Mandatory Tasks:** their checkboxes are unticked in the plan.
- **Assumed answers:** the build took two verify questions of Task 19 as "Accept" without the owner (`build-decision-1-2.md`). Commits `37d67daeb` and `3312fd9f5` closed both gaps, so no deferral row is missing for them.

## Lazy Deferrals

None

## Handover Notes

None
