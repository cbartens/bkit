## Session Prompt — this run's, newer than everything below

/bkit-build #1015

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

## Issue description — oldest

From [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012), finding E2. First wave of its order of work: move work from workflow prose into the engine (the `bkit` command line tool the workflows call).

### Failing test or CI run

none yet

### What happened

At each workflow close the engine writes a `completeness` row to the run's status log (`docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`). The row compares the engine calls each step should have made with the calls recorded in the journal (`.bkit/core/engine/commands/workflow/completeness.ts`).

- Of 73 rows, 39 are `HOLEY` (calls missing). For build it is 29 of 30. **[re-counted]**
- The rows list 762 missing calls. The most common: `status route` 139, `counters derive` 107, `tasks tick` 97. **[re-counted]**
- Decision `699-completeness-check-no-watermark` and its sibling `699-*` rows in `docs/decisions.jsonl` make the check advisory, so a flagged close changes nothing.

One of two things is true, and the data cannot say which: agents skip mechanical engine calls in nearly every build, or the table of expected calls is wrong.

### What should happen

A flagged close means a call was really skipped, and a build that made its calls is not flagged.

A run that is not closed yet is judged against the workflow version it started on, so a run that spans an upgrade gets no holes for calls its workflow text did not have (deferral `894-completeness-contract-version-gating`).

### Steps to reproduce

1. Count the `completeness` rows in the status logs under `docs/plans/*/logs/*/status.jsonl`, by workflow and by state.
2. Pick three flagged build runs. For `status route`, `counters derive` and `tasks tick`, compare the step where the call is expected with the `engine-call` rows of that step.

### How often

29 of 30 build runs; 39 of 73 runs over all workflows.

### Affected area

`.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/workflows/bkit-build.md`.

### Evidence

`docs/plans/202611/logs/914-build-planned-test/status.jsonl:626` is one flagged row.

### References

- Proposed fix, per call: where the skip is real, move the call inside `bkit steps finish` so no agent can skip it; where the table is wrong, correct the table.
- Owner's call once the rows are trustworthy: let a flagged close fail, or delete the audit. A check that flags 97% of builds teaches everyone to ignore it. Changing it from advisory needs a new decision row.
- [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910)
- [#905 — Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905)

**Audit provenance:** [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012).

## Issue comment — posted 2026-11-19T06:32:25.000Z

Moved to milestone v6.4 (2026-11-19, agreed with the owner).

Why: this issue needs a diagnosis before anything can be built. The body says so itself: either agents skip the engine calls in nearly every build, or the table of expected calls is wrong, "and the data cannot say which". Finding out is the debug workflow's job, and that workflow is not used in the v6.3 run until "Ship and debug in local mode" (https://github.com/cbartens/bkit/issues/938) lands, which is also in v6.4. The label stays `next:debug`.

First step when it is picked up (read-only, from the body's steps to reproduce): take three flagged build runs and, for `status route`, `counters derive` and `tasks tick`, compare the step where each call is expected with that step's `engine-call` rows.

## Issue comment — posted 2026-11-24T07:46:18.000Z

2026-11-24 · Tracker organisation

Filed [#1015 — Completeness audit flags 29 of 30 builds and nothing follows](https://github.com/cbartens/bkit/issues/1015) as a **Bug** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#1012](https://github.com/cbartens/bkit/issues/1012).

Former parent: [#1012](https://github.com/cbartens/bkit/issues/1012).

Status: Backlog · Priority: High · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-01T07:33:31.000Z

2026-12-01 · Opening-round owner decision (v6.4 #1094, decision `1015-fix-resolve-active-run-keep-advisory-one-release`)

Relabeled `next:debug` → `next:plan` after read-only triage diagnosed both root causes behind the 70/71 `HOLEY` build rows:
1. **`resolveActiveRun()` poisoned by 3 stale `IN_PROGRESS` `status.jsonl` files committed on `dev`** (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`): every `--file`-less command falls back to scanning all committed logs, sees `found.length >= 4`, and returns `undefined` (`.bkit/core/engine/commands/lib.ts:602`), silently dropping journaling.
2. **`status-holes.ts` Step 8 attribution mismatch:** `build-group-gate` and `build-plan-verify` share Step 8 in `bkit-build.md`, causing Step 8 calls to be demanded on `build-group-gate` / repeat rounds.

**Owner decisions:**
- Scope `resolveActiveRun` by current branch `feat/{FID}` / active worktree lock first before scanning committed logs (and handle/clean the 3 stale committed logs if appropriate).
- Fix `status-holes.ts` Step 8 attribution.
- Keep completeness **advisory for one clean release** per `384-tier3-promotion` to prove zero false positives before promoting.

## Issue comment — posted 2026-12-01T09:45:42.000Z

Landed the reviewed `/bkit-plan` for [#1015 — Completeness audit flags 70 of 71 build rows as missing steps, and is advisory](https://github.com/cbartens/bkit/issues/1015) locally on `dev` (`224dbb0ca`, logs path fix `HEAD`, unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/1015-completeness-audit-flags-plan.md` (1 cohesive group / 4 tasks / 12 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-1015-2`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM, 1 non-blocking LOW on Manual Verification Step 1 wording: `verdicts[0].sourceSha` / `verdicts[0].evidenceHoles`); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Question `Q1`:** Recommended Option A (append terminal `workflow-failed` rows to the 3 abandoned Nov 2026 `IN_PROGRESS` logs `803`/`887`/`895`) is the plan default — please confirm at Gate 1 before `/bkit-build #1015`.

## Issue comment — posted 2026-12-21T05:07:36.000Z

Ledger check, 2026-12-21: a sweep of every open deferral and failure found 2 rows that this issue covers. They now point at this issue with status `TRIAGED` (local `dev` commit 3e752d2a8, not pushed yet). Close them in the change that lands this issue.

**Already described in this issue**

- `engine-journal-misattributes-calls-to-stale-run` (`docs/failures.jsonl`, MEDIUM): Engine journal files unrelated bkit calls made without --fid under a finished run whose local status.jsonl copy is behind origin/dev and still folds as IN_PROGRESS

**Proposed additions to this issue's scope** (not yet in the issue text)

- `894-completeness-contract-version-gating` (`docs/deferrals.jsonl`, LOW): Judge a run that is not closed against the workflow version it started on, so a run that spans an upgrade gets no false holes.

## Issue comment — posted 2026-12-21T05:46:07.000Z

## Plan revision: ledger rows written into the issue (2026-12-21)

The owner approved writing the additions proposed in the [ledger check comment](https://github.com/cbartens/bkit/issues/1015#issuecomment-7902225634) into this issue's description. One item was added. Nothing else in the description changed, and no task was renumbered.

### Changed items

- **What should happen**, new paragraph at the end: a run that is not closed yet is judged against the workflow version it started on, so a run that spans an upgrade gets no holes for calls its workflow text did not have. Deferral `894-completeness-contract-version-gating`.

### Plan file

The plan file `docs/plans/202612/1015-completeness-audit-flags-plan.md` was not edited. It still lacks the item above, so the next plan revision or build has to pick it up from this description.

## Issue comment — posted 2026-12-27T03:13:39.000Z

## Owner sign-off, 27 December 2026

The owner confirmed the acceptance scenario, the breaking changes, and the open questions and assumptions in `docs/plans/202612/1015-completeness-audit-flags-plan.md`, and added build Step 10 to its scope. The plan is ready to build.

**Owner's answers:**

1. **Three abandoned November logs:** A. Add a failed-run closing line to `803-close-codex-opencode`, `887-review-doc-starters` and `895-one-question-format`.
2. **False alarm in build Step 10:** fix it in this plan.
3. **Runs that span a bkit upgrade:** not in this plan. Judging an unclosed run by the workflow version it started on stays deferred (`894-completeness-contract-version-gating`), because run logs do not record the starting version yet. This replaces that sentence in the issue's "What should happen".

### Changed items

- **Success criteria and edge cases:** the calls of Step 10's repair round, `branches scan-diff` among them, are required only when a repair round ran.
- **Test matrix:** two new tests, one for a run without a repair round and one for a repair round that skips `branches scan-diff`.
- **Task 3:** covers Step 10 as well as Step 8.
- **Out of Scope and Suggested Scope Expansion:** Step 10 is no longer listed as left out.

### Dropped

None. No task was renumbered. The plan file edit is not on GitHub yet.

## Plan — docs/plans/202612/1015-completeness-audit-flags-plan.md — last committed 2026-12-27T03:15:18.000Z

<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Completeness Audit Trustworthiness Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At workflow close, `bkit workflows close` and `bkit completeness check` evaluate the run's `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` against the command contract derived from `.bkit/core/workflows/bkit-{workflow}.md`. Across historical build runs, 29 of 30 early runs (and 70 of 71 by triage) recorded `verdict: "HOLEY"`, making the completeness signal unusable for distinguishing skipped mechanical commands from false positives.

Read-only triage for `#1015` (owner decision `1015-fix-resolve-active-run-keep-advisory-one-release`) isolated two engine root causes:

- **Unscoped `resolveActiveRun` fallback in `.bkit/core/engine/commands/lib.ts`:** Three abandoned November 2026 build logs committed on `dev` (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, and `895-one-question-format/status.jsonl`) still fold to `IN_PROGRESS`. Whenever a workflow runs a `bkit` command that omits `--file="{STATUS}"` and `--fid={FID}` (such as `tasks tick`, `tasks open`, `branches sync`, `branches anchor-read`, `tests plan-check`, or `prs probe`), `engineJournal()` falls through to a checkout-wide scan, sees four `IN_PROGRESS` logs instead of one, returns `undefined`, and drops the `engine-call` journal row.
- **Step 8 multi-step attribution in `.bkit/core/engine/checks/status-holes.ts`:** `bkit-build.md` Step 8 (`Plan Verify`) writes two distinct `step-done` keys (`build-plan-verify` and `build-group-gate`), and `status-holes.ts` groups both under one `Unit` whose required calls cover all of `build-plan-verify`. A standalone `build-group-gate` visit (such as a **Gate rerun** after `build-decision`) is therefore flagged for missing `build-plan-verify` calls (`counters derive`, `status route`, `context diff`, `tasks tick`), and repeat `build-plan-verify` rounds within the same task group are flagged when `GROUP_BASE` is held from round 1 instead of re-running `status route`.

Per decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion`, this plan fixes both root causes, closes the three abandoned `IN_PROGRESS` status logs, and keeps completeness fail-open and advisory for one clean release before any promotion to a blocking gate.

**Related Issues:**

- #1015 — Completeness audit flags 29 of 30 builds and nothing follows (open) — https://github.com/cbartens/bkit/issues/1015
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #938 — Ship and debug in local mode (open) — https://github.com/cbartens/bkit/issues/938
- #1082 — Area: Workflow reviews, gates and checks (open) — https://github.com/cbartens/bkit/issues/1082
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1094 — Manage: v6.4 milestone (open) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When an operator or orchestrator finishes a workflow run and inspects its `completeness` status row or runs `bkit completeness check`, a run that executed every required command for the steps it visited is reported `CLEAN`, and a `HOLEY` verdict means a required command or step was genuinely skipped while still exiting `0` in advisory mode.

### Success Criteria

- `resolveActiveRun` resolves `--file`-less and `--fid`-less commands to the current `feat/{FID}` branch's `IN_PROGRESS` run (or the checkout's single actively locked or checkout-modified `IN_PROGRESS` run on non-`feat/*` branches) even when unrelated `IN_PROGRESS` `status.jsonl` files exist in the checkout, and never journals into another feature's log when the current `feat/{FID}` run is not `IN_PROGRESS` or when a `feat/*` branch suffix fails slug validation.
- The three stale committed build runs in `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`, and `docs/plans/202611/logs/895-one-question-format/status.jsonl` end with terminal `workflow-failed` rows and no longer fold to `IN_PROGRESS`.
- In `status-holes.ts`, Step 8 attributes `build-plan-verify`'s segment calls (`counters derive`, `tests green`, `status route`, `context diff`, `steps finish`, `tasks tick`) to `build-plan-verify` and `build-group-gate`'s segment calls (`status route`, `tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped. In Step 10, the calls of the repair round (sub-steps 8-11, `branches scan-diff` among them) are required only in a visit that holds a `build-plan-gaps-remediate-holistic` row.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Process Sketch

- **WHEN** a workflow on `feat/{FID}` (or holding a single live workflow `.lock` or single checkout-changed `IN_PROGRESS` log on a non-`feat/*` branch) runs a `bkit` command without `--file` or `--fid` alongside stale committed `IN_PROGRESS` status logs **→ THEN** `resolveActiveRun` returns that feature's `status.jsonl` with `bookRoot` set to the current worktree and `engineJournal` appends the `engine-call` row to it.
- **IF** a command without `--file` or `--fid` runs on `feat/{FID}` after `{FID}`'s own run has finished, or on a `feat/*` branch whose suffix fails slug validation, while another feature's log is `IN_PROGRESS` **→ THEN** `resolveActiveRun` returns `undefined` immediately and never writes to another feature's `status.jsonl`.
- **WHEN** `bkit-build` Step 8 runs `build-plan-verify` followed by `build-group-gate`, or runs a standalone `build-group-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` checks each step key against its own required calls (`tasks tick` on `build-plan-verify`, `tests run` on `build-group-gate`) and reports `CLEAN`.
- **WHEN** `bkit-build` Step 8 re-runs `build-plan-verify` for the same `group` after `build-plan-gaps-remediate` while holding `GROUP_BASE` from round 1 **→ THEN** `status-holes.ts` treats `status route` as satisfied for that group and reports no evidence hole.
- **IF** a build run genuinely skips a required call (such as `tasks tick` in `build-plan-verify` or `tests run` in `build-group-gate`) **→ THEN** `bkit completeness check` reports `verdict: "HOLEY"` naming the missing call under its owning step key and still exits `0`.

### Concrete Example

**Setup:** A developer checkout has stale `IN_PROGRESS` logs in other feature directories, and an active build run for `feat/1015-completeness-audit-flags` in `.worktrees/1015-completeness-audit-flags` whose Group 1 runs `build-plan-verify` (attempt 1, `CONCERNS`), `build-plan-gaps-remediate`, `build-plan-verify` (attempt 2, holding `GROUP_BASE` from attempt 1, `PASS` + `tasks tick`), `build-group-gate` (`FAIL`), `build-decision` (**Gate rerun**), and a standalone `build-group-gate` (`tests run` + `steps finish`, `PASS`).

**Steps:**

1. Orchestrator runs `bkit tasks tick --plan=... --group=1 --tasks="1"` without `--file` → `resolveActiveRun` matches `feat/1015-completeness-audit-flags` and journals `{"type":"engine-call","workflow":"build","noun":"tasks","verb":"tick",...}` into `docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl`.
2. Orchestrator completes the **Gate rerun** `build-group-gate` (`tests run` + `steps finish`) and closes the build → `status-holes.ts` evaluates `build-plan-verify` attempt 1, `build-plan-verify` attempt 2 (with `GROUP_BASE` carried from attempt 1), and the standalone `build-group-gate` visit against each key's own calls.
3. Operator runs `bkit completeness check --file="docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl" --workflow=build --json` → CLI emits `holey: false` and `verdict: "CLEAN"` with exit code `0`.

**Outcome:** Every `--file`-less engine call in the worktree is journaled to `1015-completeness-audit-flags/status.jsonl`, neither the repeat verify round nor the standalone group-gate rerun produces a false hole, and `completeness` closes `CLEAN`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Checkout is on `feat/{FID}`, `{FID}`'s own `status.jsonl` is `DONE` or absent, and another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` returns `undefined` and never attributes calls to the other feature's log |
| Checkout is on a nested or non-slug `feat/*` branch such as `feat/1-x/nested` while another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` rejects the invalid `feat/` suffix and returns `undefined` immediately without constructing a nested log path or falling back to the other feature's log |
| Linked worktree or main checkout runs on an adopted non-`feat/*` branch (such as `claude/fix-x` or `dev`) with one active main-checkout `.lock` alongside unlocked or expired (`>1800`s) `IN_PROGRESS` logs | `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run and sets `bookRoot` to the worktree holding `status.jsonl` |
| Two non-stale workflow `.lock` files match `IN_PROGRESS` logs in the same checkout on a non-`feat/*` branch with no `--file` or `--fid` | `resolveActiveRun` treats the checkout as ambiguous and returns `undefined` |
| Unlocked non-`feat/*` branch has one `IN_PROGRESS` `status.jsonl` modified or branch-committed since trunk merge-base alongside stale committed `IN_PROGRESS` logs | `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run (and returns `undefined` when two changed `IN_PROGRESS` logs exist) |
| Standalone `build-group-gate` visit runs after `build-decision` **Gate rerun** and skips `tests run` | `status-holes.ts` flags an `evidenceHole` on `build-group-gate` for missing `tests run` (and does not list `build-plan-verify` calls) |
| Combined `build-plan-verify` + `build-group-gate` visit skips `tasks tick` on `build-plan-verify` and `tests run` on `build-group-gate` | `status-holes.ts` flags two distinct `evidenceHoles`: `build-plan-verify` for missing `tasks tick` and `build-group-gate` for missing `tests run` |
| Group 2's first `build-plan-verify` visit (or a group restarted after a fresh `build-group-start`) skips `status route` even though an earlier `build-plan-verify` ran `status route` | `status-holes.ts` flags `build-plan-verify` for missing `status route`, because `GROUP_BASE` satisfaction is per-group and resets on `build-group-start` |
| Step 10 passes with no repair round, so no `build-plan-gaps-remediate-holistic` row exists | `status-holes.ts` does not ask for `branches scan-diff` and reports no hole on `build-plan-verify-holistic` |
| Step 10 ran a repair round but skipped `branches scan-diff` | `status-holes.ts` flags `build-plan-gaps-remediate-holistic` for missing `branches scan-diff` |
| `bkit completeness check` evaluates a `HOLEY` run | Reports `holey: true` and `verdict: "HOLEY"` while still returning exit code `0` (advisory posture preserved) |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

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
| `check` flags `build-plan-verify` for missing `tasks tick` and `build-group-gate` for missing `tests run` when both calls are omitted on a combined Step 8 visit | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a repeat `build-plan-verify` round of the same group without a second `status route` once round 1 resolved `GROUP_BASE`, while still requiring `status route` on a new group or after a fresh `build-group-start` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` reports no `branches scan-diff` hole on a Step 10 visit with no repair round | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-plan-gaps-remediate-holistic` for missing `branches scan-diff` when a Step 10 repair round skips it | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `bkit completeness check` emits `CLEAN` (`holey: false`) on a complete build log with a standalone `build-group-gate` rerun and still exits `0` when `holey: true` | Unit | `.bkit/core/engine/commands/workflow/completeness.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None — no new files, CLI flags, routes, database tables or public contract changes. `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` and `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` preserve their existing exported signatures and JSON output shapes.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** On any `feat/*` branch, commands invoked without `--file` or `--fid` belong exclusively to that feature branch and return `undefined` when the branch suffix fails slug validation or when `{FID}` itself has no `IN_PROGRESS` run rather than falling back to another feature's log → if a caller ever ran another feature's workflow inside a `feat/*` branch without passing `--file` or `--fid`, its calls would not be journaled.
- **Assumption:** A workflow lock file in the main checkout is active only while the newer of its lock timestamp and the run's latest recorded step or start timestamp is within the existing 30-minute idle window (`WORKFLOW_LOCK_IDLE_S` in `.bkit/core/engine/commands/workflow/locks.ts`) and its matching `status.jsonl` in the current checkout folds to `IN_PROGRESS` → if a workflow sat idle for longer than 30 minutes without pausing and then ran a `--file`-less command on a non-`feat/*` branch alongside multiple other `IN_PROGRESS` logs, lock-based disambiguation would not select it (checkout-changed disambiguation still covers uncommitted or branch-committed runs).
- **Assumption:** In `bkit-build` Step 8, `GROUP_BASE` is the `parentSha` of `build-group-start` for that `group`, which never moves across verify rounds of the same group in one build run → if `build-group-start` ran again for the same group number within one run, the new `build-group-start` row resets the requirement so `status route` is required again after it.
- **Q1 — Closing the three abandoned unfinished build logs:** Three old build logs from November 2026 were committed to the integration branch while still marked in progress, and never finished. Should this change append a failed-run closing line to each of those three logs in addition to hardening active-run lookup? → Owner confirms at Gate 1 (or accepts the default).
  - A) Append a failed-run closing line to each of the three abandoned logs — clears the unfinished state on the integration branch while keeping every earlier line intact under the append-only rule.
  - B) Leave the three abandoned logs unchanged — relies solely on branch and lock scoping, leaving three permanently unfinished historical runs in repository scans unless every future reader also filters them out.
  - Recommended: A) Append a failed-run closing line to each of the three abandoned logs — both the build logs and the issue ledger show those three November 2026 runs aborted mid-run and were later merged by hand without closing, so appending a failed-run closing event clears the unfinished state on the integration branch while keeping every earlier line intact (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`, `.bkit/issues.jsonl`, `workflow-failed` on `dev`).
  - Owner answer (Owner, 27 December): A — append the closing line to each of the three logs.
- **Owner answer (27 December) — Step 10:** the false alarm in build Step 10 is fixed in this plan, in TASK 3.
- **Owner answer (27 December) — runs that span an upgrade:** judging an unclosed run against the workflow version it started on stays out of this plan (deferral `894-completeness-contract-version-gating`). Run logs do not record the starting version yet.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-27)_

---

## Alternative Approaches & Recommendations

- **Add `--file="{STATUS}"` to every omitted call in `.bkit/core/workflows/bkit-build.md` and split Step 8 into two numbered workflow steps:** Rejected. Editing workflow prose triggers `.bkit/instructions.md` synchronization, five host-mirror renders and unstaged word-ceiling checks while still leaving non-build workflows and ad-hoc commands vulnerable whenever stale `IN_PROGRESS` logs exist on `dev`.
- **Promote `bkit completeness check` to a blocking gate immediately, or delete the completeness check:** Rejected per owner decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion`. Keeping the check fail-open for one clean release proves zero false positives on real runs before gating workflow close or CI.
- **Future-phase recommendation:** After one release of clean, unmuted fail-open completeness verdicts across real runs, promote `bkit completeness check` and the CI sweep to fail non-zero on `stepHoles` or `evidenceHoles` under deferral `384-promote-status-hole-detector-from-advisory-to-gate`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Promoting `status-holes.ts` and `bkit completeness check` from fail-open advisory (`exit 0`) to a blocking gate (`exit != 0`) | `Exempt` — decisions `1015-fix-resolve-active-run-keep-advisory-one-release` and `384-tier3-promotion` hold the check advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires a non-zero exit | `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` |
| Consolidating `branchFid` and `ownChangedRun` in `.bkit/core/engine/commands/workflow/step-base.ts` onto the hardened `resolveActiveRun` | `Exempt` — `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` satisfies all `#1015` journaling `Success Criteria`, `Acceptance Scenario` and `Derived Test Matrix` rows without refactoring `step-base.ts` callers | `docs/deferrals.jsonl` key `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19` |
| Fixing `branchLines` in `.bkit/core/engine/checks/status-holes.ts` matching cross-step `Step N sub-step M` references (such as `Step 4 sub-step 2` in `bkit-build.md` Step 8) as local `sub-step M` | `Exempt` — `#1015` scopes `status-holes.ts` to Step 8 (`build-plan-verify` vs `build-group-gate`) and Step 10 repair-round attribution; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires changing `branchLines` cross-step parsing | Dedicated follow-up issue |
| Addressing non-Step-8 historical evidence-hole patterns observed on `915-min-push-ignores/status.jsonl` (0-test `build` Step 7 groups skipping `counters derive` / `tests red`, `build` Steps 13-14 `counters derive`, `build` Step 15 `prs probe`) | `Exempt` — `#1015` targets `resolveActiveRun` active-run scoping and Step 8 multi-step attribution while keeping completeness advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row covers Steps 7, 13, 14 or 15 | Post-release completeness evaluation under `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` and `#910` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Recognize numbered `N. **Run only if**` / `N. **Skip if**` sub-steps in `branchLines` and multi-writer Step 10 (`build-plan-verify-holistic` vs `build-plan-gaps-remediate-holistic` `branches scan-diff`) | Corpus inspection during `#1015` planning (`914`, `915`, `918`, `930` holistic verify rows) | `.bkit/core/engine/checks/status-holes.ts` (`branchLines` and multi-writer step attribution) | Folded into TASK 3 (owner, 27 December) |
| Validate `feat/{FID}` branch suffix against a slug allowlist in `step-base.ts` (`branchFid`) | `docs/deferrals.jsonl` (`1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`) | Branch-slug parsing pattern in `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/commands/workflow/step-base.ts` | Keep deferred unless the owner asks to share the validated helper in `step-base.ts` |
| Reject path-traversal `--fid` values before `engineJournal` resolves a path | `docs/deferrals.jsonl` (`1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575`) | `.bkit/core/engine/commands/lib.ts` (`resolveActiveRun` `--fid` branch) | Keep deferred (`LOW` challenge deferral) unless the owner folds it into TASK 1 |
| Judge an unclosed run's completeness against the workflow version it started on rather than current workflow markdown | `docs/deferrals.jsonl` (`894-completeness-contract-version-gating`) | `.bkit/core/engine/checks/status-holes.ts` (`deriveContract`) | Keep deferred to its own cycle (owner, 27 December) |
| Move mechanical bookkeeping calls inside `bkit steps finish` | `#910 — Bookkeeping: the engine keeps what the orchestrator remembers` | `.bkit/core/engine/commands/workflow/` and `.bkit/core/workflows/bkit-build.md` | Keep in `#910`'s own cycle |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Branch-derived `{FID}` suffixes in `resolveActiveRun` are checked against a strict lowercase slug pattern (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) before constructing any filesystem path under `docs/plans/`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no packages added or removed; `package.json` and `pnpm-lock.yaml` remain in sync.
- [ ] **Dependency Versions:** checked with `node -v` (`v24.16.0`), `pnpm -v` (`10.34.9`) and `pnpm bkit:deps:outdated` (8 dev-only minor/major updates available: `@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite`; none blocks engine TypeScript or Vitest execution).
- [ ] **Existing-Solution Search (reuse over duplicate):** in-repo symbol/text searches (`resolveActiveRun`, `branchFid`, `ownChangedRun`, `workflowLockPath`, `contractUnits`, `sectionCalls`), `docs/capabilities.md` and Node/Git built-ins recorded in `Reuse Inventory`.
- [ ] **User Context:** confirmed read access to `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/commands/workflow/locks.ts`, `.bkit/core/engine/commands/workflow/step-base.ts`, `.bkit/core/workflows/bkit-build.md`, and the three stale `status.jsonl` logs; `Q1` recorded in `Open Questions & Assumptions`.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1015-fix-resolve-active-run-keep-advisory-one-release`, `384-tier3-promotion` and `699-completeness-check-no-watermark`, active `docs/knowledge.jsonl` rows, and open `docs/deferrals.jsonl` / `docs/failures.jsonl` entries (`plan-related-issues.md` recorded `Search unavailable.`, so open-blocker verification relied on `plan-input-1.md`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` — no open blocker among `#1012`, `#910`, `#938`, `#1082`, `#1080`, `#1094`).
- [ ] **Project Documents:** assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md` and supporting docs through `.agents/docs.md`; recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** `None`.

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no secrets, tokens or environment variables added or read.
- [ ] **Schema State:** confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — `status.jsonl` event schema (`engine-call`, `workflow-failed`, `completeness`) is unchanged.
- [ ] **Architecture & UI:** confirmed against `docs/architecture.md` (`commands/lib.ts` and `checks/status-holes.ts` stay within CLI engine boundaries; `ledgers/journal.ts` keeps zero imports from `commands/**`); no UI.
- [ ] **Observability:** confirmed against `docs/observability.md` — `[bkit-status-holes]` prefix and advisory `completeness` status-row signals stay unchanged.
- [ ] **Deployments & Setup:** compiled `dist/` output is rebuilt via `pnpm build` in TASK 4 per `docs/technology.md` § Build & Output.
- [ ] **Notifications:** not applicable — no user alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. Changes stay inside `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Rebuild working-tree `dist/` via `pnpm build` in TASK 4 (`scripts/gate/bkit-check-dist.mjs` validates the staged or committed tree). |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation | covered | None. Validate the `feat/{FID}` branch suffix against a strict lowercase slug pattern before building any `docs/plans/` path. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Tier-3 fail-open advisory channel (lines 856-870), `commands/lib.test.ts` row (line 952) | covered | Update `docs/testing.md` lines 858, 870 and 952 in TASK 4 to reflect branch/lock/diff active-run resolution and Step 8 per-writer attribution. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Import-time side effects | covered | No new capability marker or module-scope side effect is added; refresh `docs/capabilities.md` in TASK 4 if top-level helpers in `lib.ts` or `status-holes.ts` change symbol counts checked by `pnpm bkit:graph:check`. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/jsonl.md` § Read Idiom | covered | None. Existing `status.jsonl` row shapes (`engine-call`, `workflow-failed`, `completeness`) are reused unchanged. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Alerts, § Log Format, § `[bkit-telemetry]` prefix (line 126), § `[bkit-status-holes]` prefix | covered | Update `docs/observability.md` line 126 in TASK 4 to note branch/lock active-run scoping for `--file`-less journaled calls. |
| design | `docs/design.md` | no — CLI engine and status-log check with no UI surface | `none` | none | None. Not applicable. |
| deployments | `docs/deployments.md` | no — no CI workflow, release or deployment change | `none` | none | None. Not applicable. |
| setup | `docs/setup.md` | no — no local prerequisite or developer setup change | `none` | none | None. Not applicable. |
| noise | `docs/noise.md` | no — no log-level mute, alert threshold or signal downgrade | `none` | none | None. Not applicable. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit owns no database (`docs/data-schema.md` § Overview). This feature reads and appends checkout-persisted NDJSON workflow logs (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) and reads gitignored main-checkout workflow locks (`docs/plans/{YYYYMM}/logs/{FID}/.lock`), keeping every existing record schema unchanged.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`type`, `workflow`, `step`, `status`, `group`, `attempt`, `noun`, `verb`, `at`) and `docs/plans/{YYYYMM}/logs/{FID}/.lock` (`at`, `workflow`, `fid`, `token`)
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`engine-call` rows appended by `engineJournal`, and one terminal `workflow-failed` row appended to each of `803-close-codex-opencode`, `887-review-doc-starters`, and `895-one-question-format`)

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Branch, lock and checkout-diff scoped active-run lookup for command journaling | `.bkit/core/engine/commands/lib.ts` | `git grep -n "resolveActiveRun\|branchFid\|ownChangedRun\|workflowLockPath" .bkit/core/engine/`, read `docs/capabilities.md`, `commands/workflow/step-base.ts` and `commands/workflow/locks.ts` | `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` (owns journal active-run lookup; lacks branch/lock/diff narrowing before full scan); `stepRun` in `step-base.ts` and `workflowLockPath` in `locks.ts` (in `commands/workflow/`, which `lib.ts` never imports per `lib.ts:547`) | EXTEND | Extend `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` using `lib.ts`'s own `git`, `mainCheckoutRoot`, `fs` and `ledgers/status.ts` helpers so `lib.ts` keeps zero `commands/**` imports |
| Per-writer call ownership and group-scoped `status route` satisfaction in Step 8 completeness checks | `.bkit/core/engine/checks/status-holes.ts` | `git grep -n "contractUnits\|sectionCalls\|readCompleteness" .bkit/core/engine/`, read `docs/capabilities.md`, `checks/status-holes.ts` and `commands/workflow/completeness.ts` | `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` — already derive workflow contracts and visit boundaries, missing per-writer call partitioning in multi-write Step 8 and same-group `GROUP_BASE` carry-forward | EXTEND | Extend `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` so `bkit completeness check`, workflow close and the CI sweep all share one fix |

## Architecture & Component Changes

All implementation changes stay inside the CLI engine layer (`.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`), compiled `dist/` output, unit test suites, the three historical `status.jsonl` logs, and `docs/testing.md`, `docs/observability.md` and `docs/capabilities.md`.

**Ledger rows:** `1015-per-writer-step-attribution-and-branch-lock-resolution`, `384-promote-status-hole-detector-from-advisory-to-gate`, `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`

### Database Migrations

None

### CLI Engine — Active Run Resolution & Historical Log Hygiene

Scopes `resolveActiveRun` to the current checkout's own active feature run before scanning unrelated historical logs, and closes the three abandoned November 2026 `IN_PROGRESS` build logs.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.ts` exists.
- In `resolveActiveRun`, keep `--file` (`status.jsonl`) and explicit `--fid` handling first (returning `found.length === 1 ? found[0] : undefined` directly after the `opts.fid !== undefined` month-bucket scan so explicit `--fid` calls never enter unflagged tiers), then resolve unflagged calls in order before the unrestricted checkout scan:
  1. **`feat/*` branch (`git symbolic-ref --quiet --short HEAD`):** enter whenever the symbolic ref starts with `feat/` (supporting unborn branches and yielding `null` on detached HEAD); if the suffix after `feat/` fails `^[a-z0-9]+(?:-[a-z0-9]+)*$`, return `undefined` immediately without building any path or falling back; otherwise scan only `docs/plans/*/logs/{fid}/status.jsonl` under `top` and return `{ workflow, file, bookRoot: top }` when `{fid}` has a single `IN_PROGRESS` run, or `undefined` when `{fid}` has none (never falling back to another feature's log).
  2. **Single live workflow `.lock`:** inspect `docs/plans/{month}/logs/{fid}/.lock` under `mainCheckoutRoot(opts.cwd)` (non-throwing), keeping locks whose parsed holder matches `{ workflow, fid }`, whose activity timestamp (the newer of `holder.at` and the run's latest `step-done` or `workflow-started` timestamp) is within the `1800`-second idle window (`WORKFLOW_LOCK_IDLE_S` without importing `commands/workflow/locks.ts`), and whose `docs/plans/{month}/logs/{fid}/status.jsonl` in `top` folds to `IN_PROGRESS`; return `{ workflow, file, bookRoot: top }` (always `bookRoot: top`, never the main checkout root) when exactly one matches, ignore expired `>1800`s locks, and return `undefined` when two or more active locks match in `top`.
  3. **Single checkout-changed `IN_PROGRESS` log:** inspect `docs/plans/*/logs/*/status.jsonl` changed since merge-base with `dev` / `origin/dev` / `main` / `origin/main` or dirty/untracked in `top`; return `{ workflow, file, bookRoot: top }` when exactly one changed log folds to `IN_PROGRESS`, or `undefined` when two or more changed logs fold to `IN_PROGRESS`.
  4. **Checkout-wide single-`IN_PROGRESS` fallback:** preserve the existing capped scan (`found.length === 1 ? found[0] : undefined`) for lockless, branchless single-run fixtures.

#### [MODIFY] `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-11-15T02:43:35Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-11-16T11:03:21Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/895-one-question-format/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/895-one-question-format/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-11-15T02:29:07Z`) without modifying any prior line.

#### [MODIFY] `.bkit/core/engine/commands/lib.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.test.ts` exists.
- Add unit tests for `feat/{FID}` scoping alongside stale `IN_PROGRESS` logs, non-fallback when `feat/{FID}`'s own run is finished, malformed `feat/1-x/nested` rejection alongside a valid unrelated `IN_PROGRESS` log, active main-checkout `.lock` selection in a linked worktree (`bookRoot` equal to the worktree, base-committed `status.jsonl` files, expired `>1800`s lock ignored, two active locks returning `undefined`), single checkout-changed `IN_PROGRESS` selection on an unlocked non-`feat/*` branch, and end-to-end `runCommand` journaling of `--file`-less commands (`BKIT_ENGINE_JOURNAL="on"`).

### CLI Engine — Completeness Step 8 Multi-Step Attribution

Partitions multi-writer Step 8 call requirements between `build-plan-verify` and `build-group-gate`, and carries group-scoped `GROUP_BASE` resolution across repeat verify rounds of the same group while keeping completeness fail-open.

#### [MODIFY] `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.ts` exists.
- Extend `RequiredCall` / `Unit` with optional per-writer metadata only (preserving existing exported fields and JSON shapes), derived strictly from step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 8-9; Step 10 follows its own rule below, and Step 7/9 shared-row attribution and `replay("build", false)` stay untouched):
  - Calls up to `steps finish --step=build-plan-verify` plus plain calls immediately following it before the route-targeted gate sub-steps (`tasks tick`) bind to `build-plan-verify`, keeping each call's `branchLines` flag.
  - Calls in the secondary writer's route-targeted sub-steps ending at `steps finish --step=build-group-gate` bind to `build-group-gate`: unconditional sub-step calls (`tests run`, `steps finish`) become required whenever `build-group-gate` is present in `v.rows`, while a fence immediately preceded by an `**If** \`...\` is not held →` cache-miss guard (`status route` in sub-step 8) stays optional.
  - Trailing branch calls (`counters route`) remain optional post calls of the visit.
- In Step 10, treat the numbered sub-step that opens with `**Run only if**` (sub-step 8) as the start of the repair round, and bind the calls from there to the end of the section to `build-plan-gaps-remediate-holistic`: `steps finish` and `branches scan-diff` are required only when that row is in `v.rows`, and the guarded `status route` and `counters derive` read-backs stay optional. The calls of `build-plan-verify-holistic` and `build-holistic-gate` keep their present rules.
- Keep `build-group-gate`'s calls out of `freshSlots(v)` `slots.plain` when `build-group-gate` is absent from `v.rows` (so a `build-plan-verify`-only visit never steals Step 9's `tests run` or `steps finish`), and partition `owned` calls by writer call ownership within a combined multi-writer visit (never naive row-index partitioning): between-row calls after `build-plan-verify` matching the primary writer's `post` calls (`tasks tick`, `tests plan-check`) bind to `build-plan-verify`, while secondary-writer calls (`status route`, `tests run`, `steps finish`) bind to `build-group-gate`, so one writer segment's `status route` or `steps finish` cannot mask a missing call on the other.
- In `check`, evaluate each visit's missing calls per writer key recorded in `v.rows`, so:
  - A standalone `build-group-gate` visit (after `build-decision` **Gate rerun**) requires `tests run` and `steps finish`, never demands `build-plan-verify`'s calls, and reports missing calls under `step: "build-group-gate"`.
  - A combined `build-plan-verify` + `build-group-gate` visit evaluates each present writer key independently and emits one `evidenceHoles` entry per writer with missing calls (`tasks tick` → `build-plan-verify`, `tests run` → `build-group-gate`).
- Track group-scoped `status route` satisfaction across `build-plan-verify` visits within a run keyed only on numeric `typeof group === "number"` (never `undefined`), resetting on any `build-group-start` row for that `group` before `beforeJournal` / `!writerInWindow` early `continue` checks: once a `build-plan-verify` visit for `group = G` journals `status route`, repeat `build-plan-verify` visits for `group = G` treat `status route` as satisfied, while a different group (`group = H`) or a restarted `group = G` after a fresh `build-group-start` still requires `status route`.
- Keep `bkit completeness check` and `check` advisory (`EXIT.OK` / `0` on both `CLEAN` and `HOLEY` runs).

#### [MODIFY] `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.test.ts` exists.
- Update `replay()` (`lines 1219-1233`) so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` keeps emitting both the branch calls and `build-group-gate`, preserving the five existing `replay("build", false)` tests (`lines 1478, 1533, 1547, 1629, 1889`).
- Add unit tests for standalone `build-group-gate` reruns (`CLEAN` with `tests run`, `HOLEY` without `tests run`), combined `build-plan-verify` + `build-group-gate` visits omitting both `tasks tick` and `tests run` (two per-writer holes), same-group repeat `build-plan-verify` rounds reusing `GROUP_BASE` vs new-group or post-`build-group-start` rounds requiring `status route`, Step 10 visits with and without a repair round, and terminal `FAILED` status of the November 2026 build runs in the three closed `status.jsonl` logs.

#### [MODIFY] `.bkit/core/engine/commands/workflow/completeness.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/completeness.test.ts` exists.
- Add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, `code: 0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and emits `HOLEY` (`holey: true`, `code: 0`) when a required call is omitted.

#### [MODIFY] `dist/commands/lib.js` and `dist/checks/status-holes.js`

- **Existence Check:** `dist/commands/lib.js` and `dist/checks/status-holes.js` exist.
- Regenerated by `pnpm build` from `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/testing.md` | Update § Tier-3 fail-open advisory channel (lines 858 and 870) for per-writer Step 8 call attribution and same-group `GROUP_BASE` carry-forward, and update the `commands/lib.test.ts` row (line 952) for `feat/{FID}`, `.lock` and checkout-diff active-run scoping. |
| `docs/observability.md` | Update § `[bkit-telemetry]` prefix (line 126) to note that `resolveActiveRun` scopes `--file`-less dispatch journaling by `feat/{FID}` branch, active workflow lock and checkout diff before scanning checkout logs. |
| `docs/capabilities.md` | Refresh symbol counts via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` if TASK 1 or TASK 3 adds top-level helpers in `lib.ts` or `status-holes.ts` so `pnpm bkit:graph:check` stays green. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution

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
  - **UPDATE:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-11-15T02:43:35Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-11-16T11:03:21Z` without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/895-one-question-format/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF with a UTC ISO-8601 `at` newer than `2026-11-15T02:29:07Z` without editing earlier lines
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a test asserting that the November 2026 build run in each of the three logs folds to `FAILED` rather than `IN_PROGRESS`
  - **READ:** `docs/data-schema.md`: append-only `status.jsonl` record rules
  - **READ:** `docs/testing.md`: status-log unit test conventions
  - **DONE WHEN:** `git diff` on each of the three `docs/plans/202611/logs/{803-close-codex-opencode,887-review-doc-starters,895-one-question-format}/status.jsonl` files shows only one appended `workflow-failed` line with `at` strictly newer than the prior final row, and `.bkit/core/engine/checks/status-holes.test.ts` passes confirming each November 2026 build run folds to `FAILED` (not `IN_PROGRESS`)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS` fails on the November 2026 build run in each of the three files still folding to `IN_PROGRESS`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and require Step 10's repair-round calls only when a repair round ran, in `status-holes.ts`
  - **UPDATE:** `sectionCalls` in `.bkit/core/engine/checks/status-holes.ts`: in step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 8-9), tag each call with its writer key (`build-plan-verify` vs `build-group-gate`), marking unconditional calls inside the secondary writer's sub-steps (`tests run`, `steps finish`) as required when that writer is present while keeping `**If** \`...\` is not held →` cache-miss guard fences (`status route`) optional; in Step 10, tag the calls from the `**Run only if**`sub-step 8 to the end of the section with`build-plan-gaps-remediate-holistic`
  - **UPDATE:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: preserve optional per-writer call metadata on `Unit` only for single-primary-writer + post-finish secondary-writer sections and for Step 10's repair round, leaving Step 7/9 shared-row handling and `replay("build", false)` untouched
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: keep unrecorded secondary-writer calls out of `freshSlots` `slots.plain`, partition `owned` calls by writer call ownership within combined visits (never naive row-index partitioning: between-row calls matching `build-plan-verify`'s `post` calls `tasks tick` / `tests plan-check` bind to `build-plan-verify`, while `status route` / `tests run` / `steps finish` bind to `build-group-gate`), evaluate missing calls per writer key present in `v.rows`, and track group-scoped `status route` satisfaction keyed on numeric `typeof group === "number"` (reset on `build-group-start` before early `continue` checks), keeping advisory exit `0`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: update `replay()` (`lines 1219-1233`) so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` emits both the branch calls and `build-group-gate`, and add unit tests for standalone `build-group-gate` reruns (`CLEAN` and missing `tests run`), combined Step 8 visits omitting both `tasks tick` and `tests run` (two per-writer holes), and repeat same-group vs new-group / post-`build-group-start` `build-plan-verify` `status route` checks, and Step 10 visits with and without a repair round
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, exit `0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and still exits `0` when `holey: true`
  - **READ:** `.bkit/core/engine/commands/workflow/completeness.ts`: CLI wrapper and fail-open `EXIT.OK` contract
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 8 (`Plan Verify`) and **Gate rerun** routing into `build-group-gate`
  - **READ:** `docs/testing.md`: Tier-3 fail-open advisory contract
  - **READ:** `docs/observability.md`: `[bkit-status-holes]` report lines and advisory posture
  - **DONE WHEN:** `.bkit/core/engine/checks/status-holes.test.ts` (including all five `replay("build", false)` cases and Step 7/9/10 regression tests) and `.bkit/core/engine/commands/workflow/completeness.test.ts` pass, standalone `build-group-gate` visits are `CLEAN` with `tests run` and `HOLEY` without it, combined Step 8 visits report distinct per-writer holes on `build-plan-verify` (`tasks tick`) and `build-group-gate` (`tests run`), repeat same-group `build-plan-verify` rounds reuse `GROUP_BASE` while new groups or fresh `build-group-start` rows require `status route`, a Step 10 visit with no repair round reports no `branches scan-diff` hole while a repair round that skips it does, and `bkit completeness check` exits `0`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls` fails on `check` flagging `build-group-gate` for missing `build-plan-verify` segment calls (such as `counters derive`, `status route`, `context diff` or `tasks tick`)
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command` fails on `tests run` being treated as an optional branch call rather than required when `build-group-gate` is written
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-plan-verify for missing tasks tick and build-group-gate for missing tests run on a combined Step 8 visit` fails on `check` omitting the `build-group-gate` hole for `tests run` when both Step 8 rows appear in one visit
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start` fails on `check` reporting a `status route` evidence hole on round 2 of group 1
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports no scan-diff hole on a holistic verify that needed no repair round` fails on `check` flagging `build-plan-verify-holistic` for missing `branches scan-diff`
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags the holistic repair round when it skips scan-diff` fails on `check` naming `build-plan-verify-holistic` instead of `build-plan-gaps-remediate-holistic`
    - `.bkit/core/engine/commands/workflow/completeness.test.ts` `emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey` fails on `verdicts[0].verdict` being `HOLEY` instead of `CLEAN` for the complete build run

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output
  - **UPDATE:** `docs/testing.md`: update § Tier-3 fail-open advisory channel (lines 858 and 870) and the `commands/lib.test.ts` row (line 952) to describe per-writer Step 8 attribution, same-group `GROUP_BASE` carry-forward, and branch/lock/diff active-run resolution
  - **UPDATE:** `docs/observability.md`: update § `[bkit-telemetry]` prefix (line 126) to state that `resolveActiveRun` scopes `--file`-less command journaling by `feat/{FID}` branch, live workflow lock and checkout diff before scanning checkout logs
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` if TASK 1 or TASK 3 changed top-level symbol counts in `lib.ts` or `status-holes.ts`
  - **UPDATE:** `dist/commands/lib.js`: recompile from `.bkit/core/engine/commands/lib.ts` with `pnpm build`
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **READ:** `scripts/gate/bkit-check-dist.mjs`: staged-index / `--ref` `dist/` verification semantics vs working-tree `pnpm build`
  - **READ:** `docs/technology.md`: `dist/` freshness and formatting rules
  - **READ:** `docs/architecture.md`: `dist/` output placement
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `docs/testing.md`, `docs/observability.md` and `docs/capabilities.md` match the implementation, `pnpm build` updates working-tree `dist/commands/lib.js` and `dist/checks/status-holes.js` cleanly (`pnpm bkit:check:dist` passes once staged/committed), and `pnpm bkit:graph:check`, `pnpm format:check`, `pnpm format:tables:check` and `pnpm bkit:lint:prose` all exit `0`
  - **TEST FIRST:** n/a — documentation updates, capability-register sync and compiled `dist/` output checked by Static tier drift, graph, formatting and prose checks

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` exit `0`.
- [ ] **Test Synchronization:** `replay()` in `.bkit/core/engine/checks/status-holes.test.ts` omits branch-only secondary writer rows when `withBranches === false` so all five `replay("build", false)` cases stay green alongside existing `resolveActiveRun`, `status-holes` and `completeness` suites and the 12 new unit cases.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` from `dist/`, and `pnpm bkit:check:dist` confirms staged/committed `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts` passes across temporary Git repositories, linked worktrees and multi-step `status.jsonl` fixtures.
- [ ] **Status-Hole Corpus Sweep:** `pnpm bkit:audit:status` exits `0` and emits `[bkit-status-holes] sweep:`.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Copy `docs/plans/202611/logs/915-min-push-ignores/status.jsonl` to `tmp/915-status.jsonl` with its stored `"type":"completeness"` row stripped (`command grep -v '"type":"completeness"' docs/plans/202611/logs/915-min-push-ignores/status.jsonl > tmp/915-status.jsonl`), run `node dist/cli.js completeness check --file="tmp/915-status.jsonl" --workflow=build --json`, and confirm that `report.sourceSha` matches the stripped file (recomputed, not cached) and `report` no longer lists `build-group-gate#3` or `build-plan-verify#2` evidence holes while the CLI still exits `0`.
- [ ] **Step 2:** Inside a `feat/{FID}` worktree with an active run, run a `--file`-less `bkit` read command (such as `node dist/cli.js tasks open --plan="docs/plans/{YYYYMM}/{FID}-plan.md"`) and confirm one `engine-call` row is appended to that feature's own `status.jsonl`.
