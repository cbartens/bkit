# Brief: group 2 — Verify Round Owed Again After a Code or Fix Step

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

- Group 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution — done
  - TASK 1: Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan — done
  - TASK 2: Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev` — done
  - TASK 3: Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts` — done
  - TASK 4: Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output — done
- Group 2: Verify Round Owed Again After a Code or Fix Step — this group
  - TASK 5: Demand the verify step's calls on a gate-only visit when a code or fix step ran after the last pause or restart (manager's landing review of `1a437ce87..3450273f7`, answered `Fix now` by the manager of run #1147: https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347) — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Demand the verify step's calls on a gate-only visit when a code or fix step ran after the last pause or restart (manager's landing review of `1a437ce87..3450273f7`, answered `Fix now` by the manager of run #1147: https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347)
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: a visit that wrote only the gate's row (`build-group-gate` or `build-holistic-gate`) after a pause or restart (`build-decision` or `build-start-workflow` row) owes no verify calls, unless a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last pause or restart; then the verify calls are owed again
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add the four `TEST FIRST` tests, and two regression guards beside them that already pass before the code change and must keep passing: `reports no hole on a gate rerun when the fix step ran before the pause` (fix, pause, gate) and `reports no hole on a gate rerun when only a takeover test was recorded after the pause` (pause, `build-plan-tests` alone, gate). Derive every contract from the real `bkit-build.md`, as the neighbouring tests do
  - **UPDATE:** `docs/testing.md`: correct the sentence of § Tier-3 fail-open advisory channel that says when a visit with only the gate's row owes no verify-step calls
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the four planned tests and the two regression guards pass, each of the four orders reports exactly the verify calls it skipped (`counters derive`, `tests green` and `context diff` in Step 8, `counters derive` and `context diff` in Step 10), no existing test loses an assertion, the checker reports the same holes as before this task on every build run recorded in this repository's `status.jsonl` files, `docs/testing.md` states the corrected rule, and `pnpm build` leaves `dist/` in step with the source
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after a restart` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a code step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when a fix step ran after the pause` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 5 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts` — `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/engine/checks/status-holes.test.ts`, `.bkit/core/engine/commands/workflow/completeness.test.ts`
- TASK 4 (group 1, done): Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output — `docs/testing.md`, `docs/observability.md`, `docs/capabilities.md`, `dist/commands/lib.js`, `dist/checks/status-holes.js`

### Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | Update § Tier-3 fail-open advisory channel for per-writer Step 8 and Step 10 call attribution and same-group `GROUP_BASE` carry-forward, and update the `commands/lib.test.ts` row for `feat/{FID}`, `.lock` and checkout-diff active-run scoping. |

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Per-writer call ownership and group-scoped `status route` satisfaction in Step 8 completeness checks | `.bkit/core/engine/checks/status-holes.ts` | `git grep -n "contractUnits\|sectionCalls\|readCompleteness" .bkit/core/engine/`, read `docs/capabilities.md`, `checks/status-holes.ts` and `commands/workflow/completeness.ts` | `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` — already derive workflow contracts and visit boundaries, missing per-writer call partitioning in multi-write Step 8 and same-group `GROUP_BASE` carry-forward | EXTEND | Extend `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` so `bkit completeness check`, workflow close and the CI sweep all share one fix |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.test.ts` exists.
- Update `replay()` so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` keeps emitting both the branch calls and `build-group-gate`, preserving every existing test that replays without branches.
- Add unit tests for standalone `build-group-gate` reruns (`CLEAN` with `tests run`, `HOLEY` without `tests run`), combined `build-plan-verify` + `build-group-gate` visits omitting both `context diff` and `tests run` (two per-writer holes), same-group repeat `build-plan-verify` rounds reusing `GROUP_BASE` vs new-group or post-`build-group-start` rounds requiring `status route`, full and gate-only Step 10 visits with and without a skipped call, a gate-only visit with no pause before it, a Step 9 repair round, and terminal `FAILED` status of the November 2026 build runs in the three closed `status.jsonl` logs.

#### [MODIFY] `dist/commands/lib.js` and `dist/checks/status-holes.js`

- **Existence Check:** `dist/commands/lib.js` and `dist/checks/status-holes.js` exist.
- Regenerated by `pnpm build` from `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`.

Reuse Inventory rows left out: 0; Architecture entries left out: 1 — read them in docs/plans/202612/1015-completeness-audit-flags-plan.md § Reuse Inventory and § Architecture & Component Changes.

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
