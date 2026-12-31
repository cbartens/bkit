# Brief: group 1 — Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution (tests)

Plan: Completeness Audit Trustworthiness Implementation Plan

## Why and what

### Narrative

When an operator or orchestrator finishes a workflow run and inspects its `completeness` status row or runs `bkit completeness check`, a run that executed every required command for the steps it visited is reported `CLEAN`, and a `HOLEY` verdict means a required command or step was genuinely skipped while still exiting `0` in advisory mode.

### Success Criteria

- `resolveActiveRun` resolves `--file`-less and `--fid`-less commands to the current `feat/{FID}` branch's `IN_PROGRESS` run (or the checkout's single actively locked or checkout-modified `IN_PROGRESS` run on non-`feat/*` branches) even when unrelated `IN_PROGRESS` `status.jsonl` files exist in the checkout, and never journals into another feature's log when the current `feat/{FID}` run is not `IN_PROGRESS` or when a `feat/*` branch suffix fails slug validation.
- The three stale committed build runs in `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`, and `docs/plans/202611/logs/895-one-question-format/status.jsonl` end with terminal `workflow-failed` rows and no longer fold to `IN_PROGRESS`.
- In `status-holes.ts`, Step 8 attributes `build-plan-verify`'s segment calls (`counters derive`, `tests green`, `status route`, `context diff`, `steps finish`) to `build-plan-verify` and `build-group-gate`'s segment calls (`status route`, `tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped. In Step 10, a flag value that holds `"{BKIT}"` is never read as a call, and a standalone `build-holistic-gate` visit after `build-decision` is `CLEAN` without the calls of `build-plan-verify-holistic`. A skipped `tests run` or `loops next` in either kind of visit is still reported.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Promoting `status-holes.ts` and `bkit completeness check` from fail-open advisory (`exit 0`) to a blocking gate (`exit != 0`) | `Exempt` — decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion` hold the check advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires a non-zero exit | `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` |
| Consolidating `branchFid` and `ownChangedRun` in `.bkit/core/engine/commands/workflow/step-base.ts` onto the hardened `resolveActiveRun` | `Exempt` — `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` satisfies all `#1015` journaling `Success Criteria`, `Acceptance Scenario` and `Derived Test Matrix` rows without refactoring `step-base.ts` callers | `docs/deferrals.jsonl` key `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19` |
| Fixing `branchLines` in `.bkit/core/engine/checks/status-holes.ts` matching cross-step `Step N sub-step M` references (such as `Step 4 sub-step 2` in `bkit-build.md` Step 8) as local `sub-step M` | `Exempt` — `#1015` scopes `status-holes.ts` to Step 8 (`build-plan-verify` vs `build-group-gate`) and Step 10 false alarms; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires changing `branchLines` cross-step parsing | Dedicated follow-up issue |
| Addressing non-Step-8 historical evidence-hole patterns observed on `915-min-push-ignores/status.jsonl` (0-test `build` Step 7 groups skipping `counters derive` / `tests red`, `build` Steps 13-14 `counters derive`, `build` Step 15 `prs probe`) | `Exempt` — `#1015` targets `resolveActiveRun` active-run scoping and Step 8 multi-step attribution while keeping completeness advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row covers Steps 7, 13, 14 or 15 | Post-release completeness evaluation under `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` and `#910` |

### Sensitive-file changes

**Sensitive-file changes:**

- `.bkit/core/engine/checks/status-holes.ts`: counts the Step 8 calls under the right step, and ends the false alarms at Step 10, among them the nameless call read out of `--bkit="{BKIT}"`, which also clears it at Step 9. The built copy in `dist/` follows.
- `.bkit/core/engine/commands/lib.ts`: finds the active run by its branch and lock first. The built copy in `dist/` follows.

## Where it fits

- Group 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution — this group
  - TASK 1: Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan — open
  - TASK 2: Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev` — open
  - TASK 3: Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts` — open
  - TASK 4: Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output — no tests to write (code step still open)

### Skills to read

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
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/typescript-advanced-types/SKILL.md`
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

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan
  - **UPDATE:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: return immediately after `--file` (`status.jsonl`) and explicit `--fid` handling, then resolve unflagged calls first on any `feat/*` branch read via `git symbolic-ref --quiet --short HEAD` (returning `undefined` immediately without falling back when the suffix fails `^[a-z0-9]+(?:-[a-z0-9]+)*$` or when `{FID}` has no `IN_PROGRESS` run across `docs/plans/*/logs/{FID}/status.jsonl` under `top`), second from a single active `.lock` under `mainCheckoutRoot(opts.cwd)` (`holder.workflow === workflow`, `holder.fid === fid`, newer of `holder.at` and latest `step-done` / `workflow-started` within `1800`s) whose `status.jsonl` in `top` folds to `IN_PROGRESS` with `bookRoot: top` (ignoring expired `>1800`s locks and returning `undefined` when multiple active locks match), third from a single `IN_PROGRESS` `status.jsonl` changed since trunk merge-base or dirty/untracked in `top` (returning `undefined` when multiple changed logs are `IN_PROGRESS`), and finally from the single-`IN_PROGRESS` checkout scan
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: add unit tests covering `feat/{FID}` scoping alongside stale logs, non-fallback on `feat/{FID}` when its own run is closed, malformed `feat/1-x/nested` rejection seeded with both `logs/1-x/nested/status.jsonl` and a valid unrelated `IN_PROGRESS` log, linked-worktree `.lock` selection on an adopted non-`feat/*` branch (all candidate `status.jsonl` files committed on the base branch, `.lock` in main checkout, `bookRoot` equal to the worktree, expired `>1800`s lock ignored, two active locks returning `undefined`), single checkout-changed `IN_PROGRESS` selection on an unlocked non-`feat/*` branch, and `runCommand` dispatch journaling of `--file`-less commands with `vi.stubEnv("BKIT_ENGINE_JOURNAL", "on")`
  - **READ:** `mainCheckoutRoot` in `.bkit/core/engine/commands/lib.ts`: non-throwing main-checkout root helper from linked worktrees
  - **READ:** `workflowLockPath` in `.bkit/core/engine/commands/workflow/locks.ts`: main-checkout `.lock` layout and 30-minute idle semantics (reimplemented with `lib.ts` primitives so `lib.ts` imports no `commands/**` module)
  - **READ:** `stepRun` in `.bkit/core/engine/commands/workflow/step-base.ts`: `feat/{FID}` and checkout-changed `status.jsonl` precedence
  - **READ:** `docs/architecture.md`: CLI engine and journal dependency boundaries
  - **READ:** `docs/security.md`: branch and identifier input validation before path construction
  - **READ:** `docs/testing.md`: unit-tier temporary Git checkout and linked-worktree conventions
  - **DONE WHEN:** `resolveActiveRun` and `runCommand` pass all existing and new cases in `.bkit/core/engine/commands/lib.test.ts`, journaling `--file`-less commands into the active `feat/{FID}`, single actively locked (`bookRoot: top`), or single checkout-changed `IN_PROGRESS` run even when stale `IN_PROGRESS` logs exist, and returning `undefined` on `feat/*` when the suffix is invalid or `{FID}` has no `IN_PROGRESS` run, or when multiple active locks or multiple checkout-changed `IN_PROGRESS` logs collide on a non-`feat/*` branch
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features` fails on `resolveActiveRun` scanning all four `IN_PROGRESS` files and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS` fails on `resolveActiveRun` falling back to the checkout scan and returning the other feature's `IN_PROGRESS` run
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log` fails on `resolveActiveRun` ignoring `feat/1-x/nested` and returning the unrelated valid feature's `IN_PROGRESS` run
    - `.bkit/core/engine/commands/lib.test.ts` `selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match` fails on `resolveActiveRun` ignoring main-checkout `.lock` files on base-committed logs and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs` fails on `resolveActiveRun` scanning both the changed and stale committed `IN_PROGRESS` logs together and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist` fails on `engineJournal` writing no `engine-call` row to the active run's `status.jsonl`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev`
  - **UPDATE:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:18Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:18Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/895-one-question-format/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-12-29T12:51:19Z` without editing earlier lines
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a test asserting that the November 2026 build run in each of the three logs folds to `FAILED` rather than `IN_PROGRESS`
  - **READ:** `docs/data-schema.md`: append-only `status.jsonl` record rules
  - **READ:** `docs/testing.md`: status-log unit test conventions
  - **DONE WHEN:** `git diff` on each of the three `docs/plans/202611/logs/{803-close-codex-opencode,887-review-doc-starters,895-one-question-format}/status.jsonl` files shows only one appended `workflow-failed` line with `at` strictly newer than the prior final row, and `.bkit/core/engine/checks/status-holes.test.ts` passes confirming each November 2026 build run folds to `FAILED` (not `IN_PROGRESS`)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS` fails on the November 2026 build run in each of the three files still folding to `IN_PROGRESS`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts`
  - **UPDATE:** `requiredCalls` in `.bkit/core/engine/checks/status-holes.ts`: here and in `inlineArms`, skip a `"{BKIT}"` that is the value of a flag (`--bkit="{BKIT}"`), so `loops next` in Steps 8, 9 and 10 adds no call with an empty noun
  - **UPDATE:** `sectionCalls` in `.bkit/core/engine/checks/status-holes.ts`: in step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 7-8 and Step 10 sub-steps 4-5), tag each call with its writer key (`build-plan-verify` vs `build-group-gate`, `build-plan-verify-holistic` vs `build-holistic-gate`), marking unconditional calls inside the secondary writer's sub-steps (`tests run`, `steps finish`) as required when that writer is present while keeping `**If** \`...\` is not held →` cache-miss guard fences (`status route`) optional and leaving the trailing `loops next` a call of the whole visit
  - **UPDATE:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: preserve optional per-writer call metadata on `Unit` only for single-primary-writer + post-finish secondary-writer sections, leaving Step 7/9 shared-row handling and `replay("build", false)` untouched
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: keep unrecorded secondary-writer calls out of `freshSlots` `slots.plain`, partition `owned` calls by writer call ownership within combined visits (never naive row-index partitioning: between-row calls matching `build-plan-verify`'s `post` call `tests plan-check` bind to `build-plan-verify`, while `status route` / `tests run` / `steps finish` bind to `build-group-gate`), evaluate missing calls per writer key present in `v.rows`, drop the verify step's calls from a gate-only visit only when a `build-decision` or `build-start-workflow` row follows the last row of that verify step with no `build-group-start` row after it, and track group-scoped `status route` satisfaction keyed on numeric `typeof group === "number"` (reset on `build-group-start` before early `continue` checks), keeping advisory exit `0`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: update `replay()` so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` emits both the branch calls and `build-group-gate`, and add unit tests for standalone `build-group-gate` reruns (`CLEAN` and missing `tests run`), combined Step 8 visits omitting both `context diff` and `tests run` (two per-writer holes), repeat same-group vs new-group / post-`build-group-start` `build-plan-verify` `status route` checks, full and gate-only Step 10 visits with and without a skipped call, a gate-only visit with no pause before it, and a Step 9 repair round
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, exit `0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and still exits `0` when `holey: true`
  - **READ:** `.bkit/core/engine/commands/workflow/completeness.ts`: CLI wrapper and fail-open `EXIT.OK` contract
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 8 (`Plan Verify`) and **Gate rerun** routing into `build-group-gate`
  - **READ:** `docs/testing.md`: Tier-3 fail-open advisory contract
  - **READ:** `docs/observability.md`: `[bkit-status-holes]` report lines and advisory posture
  - **DONE WHEN:** `.bkit/core/engine/checks/status-holes.test.ts` (including every existing case that replays without branches and the Step 7/9/10 regression tests) and `.bkit/core/engine/commands/workflow/completeness.test.ts` pass, standalone `build-group-gate` visits are `CLEAN` with `tests run` and `HOLEY` without it, combined Step 8 visits report distinct per-writer holes on `build-plan-verify` (`context diff`) and `build-group-gate` (`tests run`), repeat same-group `build-plan-verify` rounds reuse `GROUP_BASE` while new groups or fresh `build-group-start` rows require `status route`, a complete Step 10 visit and a gate-only one after `build-decision` report no hole while a skipped `tests run` or `loops next` in either is reported, a gate-only visit with no pause or restart before it still reports the verify step's calls, a Step 9 repair round reports a skipped `counters progress` and no call with an empty noun, and `bkit completeness check` exits `0`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls` fails on `check` flagging `build-group-gate` for missing `build-plan-verify` segment calls (such as `counters derive`, `status route` or `context diff`)
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command` fails on `tests run` being treated as an optional branch call rather than required when `build-group-gate` is written
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit` fails on `check` omitting the `build-group-gate` hole for `tests run` when both Step 8 rows appear in one visit
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start` fails on `check` reporting a `status route` evidence hole on round 2 of group 1
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing` fails on `check` flagging `build-plan-verify-holistic` for a call with an empty noun
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing` fails on `check` flagging `build-holistic-gate` for missing `counters derive` and `context diff`
    - `.bkit/core/engine/checks/status-holes.test.ts` `still demands the verify calls on a gate-only visit with no build-decision before it` fails on `check` flagging the same visit after a `build-decision` row, where the verify calls are not owed
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no nameless call on a Step 9 repair round and still flags a skipped counters progress` fails on `check` flagging the complete repair round for a call with an empty noun
    - `.bkit/core/engine/commands/workflow/completeness.test.ts` `emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey` fails on `verdicts[0].verdict` being `HOLEY` instead of `CLEAN` for the complete build run

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveActiveRun` selects the `feat/{FID}` branch's `IN_PROGRESS` run when stale `IN_PROGRESS` logs exist for other features | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` returns `undefined` on `feat/{FID}` when `{FID}`'s own run is finished or absent even if another feature's log is `IN_PROGRESS` | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` returns `undefined` on a malformed `feat/` branch suffix (such as `feat/1-x/nested`) without constructing a nested log path or falling back to another feature's `IN_PROGRESS` log | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run in a linked worktree on a non-`feat/*` branch with `bookRoot` set to the worktree (ignoring expired `>1800`s locks), and returns `undefined` when two active locks match | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run on an unlocked non-`feat/*` branch alongside stale committed `IN_PROGRESS` logs, and returns `undefined` when two changed `IN_PROGRESS` logs exist | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `runCommand` journals a `--file`-less command into the active `feat/{FID}` run's `status.jsonl` when three stale `IN_PROGRESS` logs exist in the checkout | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| November 2026 build runs in historical logs `803-close-codex-opencode`, `887-review-doc-starters` and `895-one-question-format` fold to terminal `FAILED` rather than `IN_PROGRESS` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 2 |
| `check` reports `CLEAN` on a standalone `build-group-gate` visit after `build-decision` without demanding `build-plan-verify` calls | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-group-gate` for missing `tests run` when a standalone `build-group-gate` visit skips the gate command | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-plan-verify` for missing `context diff` and `build-group-gate` for missing `tests run` when both calls are omitted on a combined Step 8 visit | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a repeat `build-plan-verify` round of the same group without a second `status route` once round 1 resolved `GROUP_BASE`, while still requiring `status route` on a new group or after a fresh `build-group-start` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports no hole on a Step 10 visit that journals every call, and names only the skipped call when `tests run` or `loops next` is missing | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a standalone `build-holistic-gate` visit after `build-decision`, and flags it when `tests run` or `loops next` is missing | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` still demands the verify calls on a gate-only visit with no `build-decision` before it, and accepts the same visit after one | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports no nameless call on a Step 9 repair round, and still flags a skipped `counters progress` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `bkit completeness check` emits `CLEAN` (`holey: false`) on a complete build log with a standalone `build-group-gate` rerun and still exits `0` when `holey: true` | Unit | `.bkit/core/engine/commands/workflow/completeness.test.ts` | 3 |

## Deviations

Run instructions from the manager of managed run #1147 (copied word for word from the session prompt; steps for the orchestrator only are left out):

The plan is from 1 December and was signed on 27 December. `lib.ts` and `bkit-build.md` have changed on `dev` since. Do the workflow's check of the plan against today's code with care: line numbers have moved, and new steps or commands in `bkit-build.md` may change which calls belong to Step 8 and Step 10. Two facts to use:

- The three November logs got `engine-call` rows on 29 December 2026 (12:51 UTC, lock releases). The closing rows of TASK 2 need an `at` later than every row in their file.
- The current plan template has a `Sensitive-file changes` line that this older plan lacks. Add it with the two protected files below.

What the owner decided:

- 27 December 2026, sign-off of the plan, with all three confirmation boxes ticked: https://github.com/cbartens/bkit/issues/1015#issuecomment-8110589207. It supersedes the sentence in the issue about runs that span an upgrade: that part stays out (deferral `894-completeness-contract-version-gating`).
- 29 December 2026, 12:56 UTC, in the manager's chat, in these words: "Q2 A, Q5 A, Q6 A". Q6 A approves these protected edits of this build (https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472), and nothing beyond them:
  - `.bkit/core/engine/checks/status-holes.ts`: counts the Step 8 calls under the right step, and ends the false alarm at Step 10.
  - `.bkit/core/engine/commands/lib.ts`: finds the active run by its branch and lock first.
  - Their built copies in `dist/`.
- 29 December 2026, 21:26 UTC, in these words: "Q17 A, Q18 A". Q18 A (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file and do not remove the lines. I remove them before the code lands. A reviewer who flags them: answer with that link.

Limits:

- The check stays advisory: `bkit completeness check` and the workflow close still exit 0 on `CLEAN` and `HOLEY`.
- Never make a real skipped call look clean. For each false alarm you remove, a test must show that a call that was really skipped in the same place is still reported.
- Append to the three November logs only. Never edit an earlier line.

Allowed files: those in the plan's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Close the ledger rows this build resolves, among them `engine-journal-misattributes-calls-to-stale-run` in `docs/failures.jsonl`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason. A higher word limit (`pnpm bkit:text:ceiling`) is not approved: stop and report the exact old and new counts.

This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399).

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`.

A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn. Start each test run once. If a check is red only from timeouts, rerun it once before a fix round. Report any refusal word for word, and never try the refused thing another way.

The owner answered the plan review on 29 December 2026, 22:54 UTC, with "Q21 A, Q22 A" (https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899; Q22 belongs to another build). The answer covers the corrected success criteria in the plan (Step 8 without `tasks tick`; the two false alarms of Step 10) and the fix for the nameless call in `status-holes.ts`, with its effect on Step 9. The protected files stay `status-holes.ts` and `lib.ts` with their built copies.
