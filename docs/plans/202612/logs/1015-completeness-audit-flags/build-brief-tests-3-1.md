# Brief: group 3 — Challenge round 1 findings (tests)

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
| Ending the false report for a takeover test round recorded after a pause (Step 7, challenge finding C1-1, was TASK 6) | `Exempt` — the owner's approvals for `status-holes.ts` name Steps 8, 9 and 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-takeover-round-step-7-false-holes` |
| Ending the false report for a holistic round cut off by a crash and run again (Step 10, challenge finding C1-3, was TASK 8) | `Exempt` — the owner's approval names two other false alarms at Step 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-holistic-round-cut-off-by-restart-false-holes` |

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
- Group 2: Verify Round Owed Again After a Code or Fix Step — done
  - TASK 5: Demand the verify step's calls on a gate-only visit when a code or fix step ran after the last pause or restart (manager's landing review of `1a437ce87..3450273f7`, answered `Fix now` by the manager of run #1147: https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347) — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: A fix step changes code, the session dies, the restarted run goes straight to the gate, and the skipped verify round is reported `CLEAN` — open
  - TASK 9: A developer's local `dev` is behind `origin/dev`, an unfinished log landed in between, and a run on an adopted `claude/*` branch loses every `bkit` call made without `--file` — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A fix step changes code, the session dies, the restarted run goes straight to the gate, and the skipped verify round is reported `CLEAN`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:930` · **Round:** 1
  - **DONE WHEN:** a code or fix row after the last verify row makes the verify calls owed again unless a `build-decision` row follows it, so a restart alone never clears it; these orders stay free of holes: fix, pause, gate; fix, restart, pause, gate; fix, pause, restart, gate; verify, restart, gate; and `docs/testing.md` § Tier-3 fail-open advisory channel states the corrected rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a fix step` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when the run restarted after a fix step` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 7 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A developer's local `dev` is behind `origin/dev`, an unfinished log landed in between, and a run on an adopted `claude/*` branch loses every `bkit` call made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Round:** 1
  - **DONE WHEN:** `changedLogs` measures from the merge base nearest `HEAD` among the trunk branches that exist, so a log that is already on `dev` or `origin/dev` never counts as changed by the checkout, and the existing changed-log test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 9 end -->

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
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-gaps-remediate` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-gaps-remediate` ran after a restart | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 8 gate-only visit when `build-plan-tasks` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| `check` reports the verify calls of a Step 10 gate-only visit when `build-plan-gaps-remediate-holistic` ran after the pause | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 5 |
| reports the verify calls of a group gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| reports the verify calls of a holistic gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between | Unit | `.bkit/core/engine/commands/lib.test.ts` | 9 |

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

Answers of the run's manager (not the owner) of 30 December 2026 on challenge round 1:

- TASK 7: fix now, with the `DONE WHEN` as it stands in the plan. A code or fix step after the last verify row makes the verify calls owed again, unless a pause (`build-decision`) follows it. A restart alone does not clear it. A visit with no change since the last verify round stays exempt, after a restart too.
- TASK 9: build it. It repairs this build's own new code in `lib.ts`.
- Tasks 6 and 8 are left out: do not build them, also not in part.
- Keep every existing test name and assertion.
