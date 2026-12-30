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

- **Unscoped `resolveActiveRun` fallback in `.bkit/core/engine/commands/lib.ts`:** Three abandoned November 2026 build logs committed on `dev` (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, and `895-one-question-format/status.jsonl`) still fold to `IN_PROGRESS`. Whenever a workflow runs a `bkit` command that omits `--file="{STATUS}"` and `--fid={FID}` (such as `tasks open`, `branches sync`, `branches anchor-read`, `tests plan-check`, or `prs probe`), `engineJournal()` falls through to a checkout-wide scan, sees four `IN_PROGRESS` logs instead of one, returns `undefined`, and drops the `engine-call` journal row.
- **Step 8 multi-step attribution in `.bkit/core/engine/checks/status-holes.ts`:** `bkit-build.md` Step 8 (`Plan Verify`) writes two distinct `step-done` keys (`build-plan-verify` and `build-group-gate`), and `status-holes.ts` groups both under one `Unit` whose required calls cover all of `build-plan-verify`. A standalone `build-group-gate` visit (such as a **Gate rerun** after `build-decision`) is therefore flagged for missing `build-plan-verify` calls (`counters derive`, `status route`, `context diff`), and repeat `build-plan-verify` rounds within the same task group are flagged when `GROUP_BASE` is held from round 1 instead of re-running `status route`.
- **Step 10 false alarms in `.bkit/core/engine/checks/status-holes.ts`:** the parser splits the workflow text at every `"{BKIT}"`, so it reads the flag value in `loops next … --bkit="{BKIT}"` as a second call with an empty noun and verb. No run can journal that call, so every Step 10 visit is flagged, and every Step 9 visit with it. A standalone `build-holistic-gate` visit after `build-decision` is also flagged for the calls of `build-plan-verify-holistic` (`counters derive`, `context diff`).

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
- In `status-holes.ts`, Step 8 attributes `build-plan-verify`'s segment calls (`counters derive`, `tests green`, `status route`, `context diff`, `steps finish`) to `build-plan-verify` and `build-group-gate`'s segment calls (`status route`, `tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped. In Step 10, a flag value that holds `"{BKIT}"` is never read as a call, and a standalone `build-holistic-gate` visit after `build-decision` is `CLEAN` without the calls of `build-plan-verify-holistic`. A skipped `tests run` or `loops next` in either kind of visit is still reported.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Process Sketch

- **WHEN** a workflow on `feat/{FID}` (or holding a single live workflow `.lock` or single checkout-changed `IN_PROGRESS` log on a non-`feat/*` branch) runs a `bkit` command without `--file` or `--fid` alongside stale committed `IN_PROGRESS` status logs **→ THEN** `resolveActiveRun` returns that feature's `status.jsonl` with `bookRoot` set to the current worktree and `engineJournal` appends the `engine-call` row to it.
- **IF** a command without `--file` or `--fid` runs on `feat/{FID}` after `{FID}`'s own run has finished, or on a `feat/*` branch whose suffix fails slug validation, while another feature's log is `IN_PROGRESS` **→ THEN** `resolveActiveRun` returns `undefined` immediately and never writes to another feature's `status.jsonl`.
- **WHEN** `bkit-build` Step 8 runs `build-plan-verify` followed by `build-group-gate`, or runs a standalone `build-group-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` checks each step key against its own required calls (`context diff` on `build-plan-verify`, `tests run` on `build-group-gate`) and reports `CLEAN`.
- **WHEN** `bkit-build` Step 10 runs in full, or runs a standalone `build-holistic-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` names no call with an empty noun, demands `build-plan-verify-holistic`'s calls only from the full visit, and reports `CLEAN`.
- **WHEN** `bkit-build` Step 8 re-runs `build-plan-verify` for the same `group` after `build-plan-gaps-remediate` while holding `GROUP_BASE` from round 1 **→ THEN** `status-holes.ts` treats `status route` as satisfied for that group and reports no evidence hole.
- **IF** a build run genuinely skips a required call (such as `context diff` in `build-plan-verify` or `tests run` in `build-group-gate`) **→ THEN** `bkit completeness check` reports `verdict: "HOLEY"` naming the missing call under its owning step key and still exits `0`.

### Concrete Example

**Setup:** A developer checkout has stale `IN_PROGRESS` logs in other feature directories, and an active build run for `feat/1015-completeness-audit-flags` in `.worktrees/1015-completeness-audit-flags` whose Group 1 runs `build-plan-verify` (attempt 1, `CONCERNS`), `build-plan-gaps-remediate`, `build-plan-verify` (attempt 2, holding `GROUP_BASE` from attempt 1, `PASS`), `build-group-gate` (`FAIL`), `build-decision` (**Gate rerun**), and a standalone `build-group-gate` (`tests run` + `steps finish`, `PASS`).

**Steps:**

1. Orchestrator runs `bkit tests plan-check --plan=... --existence=report` without `--file` → `resolveActiveRun` matches `feat/1015-completeness-audit-flags` and journals `{"type":"engine-call","workflow":"build","noun":"tests","verb":"plan-check",...}` into `docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl`.
2. Orchestrator completes the **Gate rerun** `build-group-gate` (`tests run` + `steps finish`) and closes the build → `status-holes.ts` evaluates `build-plan-verify` attempt 1, `build-plan-verify` attempt 2 (with `GROUP_BASE` carried from attempt 1), and the standalone `build-group-gate` visit against each key's own calls.
3. Operator runs `bkit completeness check --file="docs/plans/202612/logs/1015-completeness-audit-flags/status.jsonl" --workflow=build --json` → CLI emits `holey: false` and `verdict: "CLEAN"` with exit code `0`.

**Outcome:** Every `--file`-less engine call in the worktree is journaled to `1015-completeness-audit-flags/status.jsonl`, neither the repeat verify round nor the standalone group-gate rerun produces a false hole, and `completeness` closes `CLEAN`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Checkout is on `feat/{FID}`, `{FID}`'s own `status.jsonl` is `DONE` or absent, and another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` returns `undefined` and never attributes calls to the other feature's log |
| Checkout is on a nested or non-slug `feat/*` branch such as `feat/1-x/nested` while another feature's `status.jsonl` is `IN_PROGRESS` | `resolveActiveRun` rejects the invalid `feat/` suffix and returns `undefined` immediately without constructing a nested log path or falling back to the other feature's log |
| Linked worktree or main checkout runs on an adopted non-`feat/*` branch (such as `claude/fix-x` or `dev`) with one active main-checkout `.lock` alongside unlocked or expired (`>1800`s) `IN_PROGRESS` logs | `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run and sets `bookRoot` to the worktree holding `status.jsonl`, except a run whose `feat/{FID}` branch another worktree has checked out (TASK 11) |
| Two non-stale workflow `.lock` files match `IN_PROGRESS` logs in the same checkout on a non-`feat/*` branch with no `--file` or `--fid` | `resolveActiveRun` treats the checkout as ambiguous and returns `undefined` |
| Unlocked non-`feat/*` branch has one `IN_PROGRESS` `status.jsonl` modified or branch-committed since trunk merge-base alongside stale committed `IN_PROGRESS` logs | `resolveActiveRun` selects the single checkout-changed `IN_PROGRESS` run (and returns `undefined` when two changed `IN_PROGRESS` logs exist) |
| Standalone `build-group-gate` visit runs after `build-decision` **Gate rerun** and skips `tests run` | `status-holes.ts` flags an `evidenceHole` on `build-group-gate` for missing `tests run` (and does not list `build-plan-verify` calls) |
| Combined `build-plan-verify` + `build-group-gate` visit skips `context diff` on `build-plan-verify` and `tests run` on `build-group-gate` | `status-holes.ts` flags two distinct `evidenceHoles`: `build-plan-verify` for missing `context diff` and `build-group-gate` for missing `tests run` |
| A gate row (`build-group-gate` or `build-holistic-gate`) opens a visit with no pause or restart (`build-decision` or `build-start-workflow` row) since the last row of its verify step, or after a fresh `build-group-start` | `status-holes.ts` still demands the calls of the verify step, so a round that skipped its verify step is reported |
| A `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row after the last verify row with no pause (`build-decision` row) after it, then a visit that wrote only the gate's row | `status-holes.ts` demands the calls of the verify step again, also when the run restarted after the change, because `bkit-build.md` sends a run whose code changed to a new verify round and only an answered pause sends it to the gate alone |
| No code or fix row since the last verify row, then a restart, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: the verify round still covers the code |
| A fix row, then a pause, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: the pause's **Gate rerun** answer goes straight to the gate |
| A pause, then a `build-plan-tests` row alone, then a visit that wrote only the gate's row | `status-holes.ts` reports no hole: § Pending takeovers records a test before the gate runs again |
| Group 2's first `build-plan-verify` visit (or a group restarted after a fresh `build-group-start`) skips `status route` even though an earlier `build-plan-verify` ran `status route` | `status-holes.ts` flags `build-plan-verify` for missing `status route`, because `GROUP_BASE` satisfaction is per-group and resets on `build-group-start` |
| Step 10 journals every call its text names | `status-holes.ts` reports no hole and never names a call with an empty noun |
| Standalone `build-holistic-gate` visit runs after `build-decision` **Gate rerun** | `status-holes.ts` does not list `build-plan-verify-holistic`'s calls, and flags a skipped `tests run` or `loops next` |
| A Step 9 repair round skips `counters progress` | `status-holes.ts` flags the repair row for `counters progress` alone, with no nameless call beside it |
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
| `bkit completeness check` emits `CLEAN` (`holey: false`) on a complete build log with a standalone `build-group-gate` rerun and still exits `0` when `holey: true` | Unit | `.bkit/core/engine/commands/workflow/completeness.test.ts` | 3 |
| reports the verify calls of a group gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| reports the verify calls of a holistic gate rerun when the run restarted after a fix step | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between | Unit | `.bkit/core/engine/commands/lib.test.ts` | 9 |
| selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch | Unit | `.bkit/core/engine/commands/lib.test.ts` | 10 |
| returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree | Unit | `.bkit/core/engine/commands/lib.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None — no new files, CLI flags, routes, database tables or public contract changes. `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` and `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` preserve their existing exported signatures and JSON output shapes.

**Sensitive-file changes:**

- `.bkit/core/engine/checks/status-holes.ts`: counts the Step 8 calls under the right step, and ends the false alarms at Step 10, among them the nameless call read out of `--bkit="{BKIT}"`, which also clears it at Step 9. The built copy in `dist/` follows.
- `.bkit/core/engine/commands/lib.ts`: finds the active run by its branch and lock first. The built copy in `dist/` follows.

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
- **Owner answer (29 December) — corrected success criteria:** "Q21 A, Q22 A" (Q21 is this plan, https://github.com/cbartens/bkit/issues/1015#issuecomment-8202171899). Step 8 no longer expects `tasks tick`, and Step 10 loses its two false alarms of today in place of the repair-round rule.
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
| Fixing `branchLines` in `.bkit/core/engine/checks/status-holes.ts` matching cross-step `Step N sub-step M` references (such as `Step 4 sub-step 2` in `bkit-build.md` Step 8) as local `sub-step M` | `Exempt` — `#1015` scopes `status-holes.ts` to Step 8 (`build-plan-verify` vs `build-group-gate`) and Step 10 false alarms; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires changing `branchLines` cross-step parsing | Dedicated follow-up issue |
| Addressing non-Step-8 historical evidence-hole patterns observed on `915-min-push-ignores/status.jsonl` (0-test `build` Step 7 groups skipping `counters derive` / `tests red`, `build` Steps 13-14 `counters derive`, `build` Step 15 `prs probe`) | `Exempt` — `#1015` targets `resolveActiveRun` active-run scoping and Step 8 multi-step attribution while keeping completeness advisory for one clean release; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row covers Steps 7, 13, 14 or 15 | Post-release completeness evaluation under `docs/deferrals.jsonl` key `384-promote-status-hole-detector-from-advisory-to-gate` and `#910` |
| Ending the false report for a takeover test round recorded after a pause (Step 7, challenge finding C1-1, was TASK 6) | `Exempt` — the owner's approvals for `status-holes.ts` name Steps 8, 9 and 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-takeover-round-step-7-false-holes` |
| Ending the false report for a holistic round cut off by a crash and run again (Step 10, challenge finding C1-3, was TASK 8) | `Exempt` — the owner's approval names two other false alarms at Step 10; left out by the manager of run #1147 | `docs/deferrals.jsonl` key `1015-completeness-holistic-round-cut-off-by-restart-false-holes` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| End the Step 10 false alarms (nameless call, standalone `build-holistic-gate`) | Corpus inspection during `#1015` planning and at the build's plan review (`1360`, `1192`, `1155` holistic verify rows) | `.bkit/core/engine/checks/status-holes.ts` (call parsing and multi-writer step attribution) | Folded into TASK 3 (owner, 27 and 29 December) |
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
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:18Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:18Z`) without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/895-one-question-format/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/895-one-question-format/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF with a UTC ISO-8601 `at` strictly newer than the file's final row (`2026-12-29T12:51:19Z`) without modifying any prior line.

#### [MODIFY] `.bkit/core/engine/commands/lib.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.test.ts` exists.
- Add unit tests for `feat/{FID}` scoping alongside stale `IN_PROGRESS` logs, non-fallback when `feat/{FID}`'s own run is finished, malformed `feat/1-x/nested` rejection alongside a valid unrelated `IN_PROGRESS` log, active main-checkout `.lock` selection in a linked worktree (`bookRoot` equal to the worktree, base-committed `status.jsonl` files, expired `>1800`s lock ignored, two active locks returning `undefined`), single checkout-changed `IN_PROGRESS` selection on an unlocked non-`feat/*` branch, and end-to-end `runCommand` journaling of `--file`-less commands (`BKIT_ENGINE_JOURNAL="on"`).

### CLI Engine — Completeness Step 8 and Step 10 Attribution

Reads a `"{BKIT}"` flag value as an argument instead of a call, partitions the call requirements of Step 8 between `build-plan-verify` and `build-group-gate` and those of Step 10 between `build-plan-verify-holistic` and `build-holistic-gate`, and carries group-scoped `GROUP_BASE` resolution across repeat verify rounds of the same group while keeping completeness fail-open.

#### [MODIFY] `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.ts` exists.
- Extend `RequiredCall` / `Unit` with optional per-writer metadata only (preserving existing exported fields and JSON shapes), derived strictly from step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 7-8 and Step 10 sub-steps 4-5; Step 7/9 shared-row attribution and `replay("build", false)` stay untouched):
  - Calls up to the primary writer's `steps finish` plus calls following it before the route-targeted gate sub-steps bind to the primary writer (`build-plan-verify` or `build-plan-verify-holistic`), keeping each call's `branchLines` flag.
  - Calls in the secondary writer's route-targeted sub-steps ending at its `steps finish` bind to the secondary writer (`build-group-gate` or `build-holistic-gate`): unconditional sub-step calls (`tests run`, `steps finish`) become required whenever that row is present in `v.rows`, while a fence immediately preceded by an `**If** \`...\` is not held →` cache-miss guard (`status route` in Step 8 sub-step 7) stays optional.
  - Trailing calls (`loops next`) stay post calls of the visit with their present `branchLines` flag: optional in Step 8, required in Step 10.
- In `requiredCalls` and `inlineArms`, skip a `"{BKIT}"` that is the value of a flag (`--bkit="{BKIT}"`), so `loops next … --bkit="{BKIT}"` is one call and no call has an empty noun. This covers Steps 8, 9 and 10.
- Keep `build-group-gate`'s calls out of `freshSlots(v)` `slots.plain` when `build-group-gate` is absent from `v.rows` (so a `build-plan-verify`-only visit never steals Step 9's `tests run` or `steps finish`), and partition `owned` calls by writer call ownership within a combined multi-writer visit (never naive row-index partitioning): between-row calls after `build-plan-verify` matching the primary writer's `post` calls (`tests plan-check`) bind to `build-plan-verify`, while secondary-writer calls (`status route`, `tests run`, `steps finish`) bind to `build-group-gate`, so one writer segment's `status route` or `steps finish` cannot mask a missing call on the other.
- In `check`, evaluate each visit's missing calls per writer key recorded in `v.rows`, so:
  - A gate-only visit after `build-decision` **Gate rerun** or a restarted run requires the gate's own calls (`tests run`, `steps finish`, plus `loops next` in Step 10), does not demand the verify step's calls, and reports missing calls under the gate's step key.
  - A gate-only visit with no `build-decision` or `build-start-workflow` row since the last row of its verify step, or with a `build-group-start` row after it, still demands the verify step's calls. So does one with a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row after the last verify row, unless a `build-decision` row follows that change. A restart alone does not clear it.
  - A combined `build-plan-verify` + `build-group-gate` visit evaluates each present writer key independently and emits one `evidenceHoles` entry per writer with missing calls (`context diff` → `build-plan-verify`, `tests run` → `build-group-gate`).
- Track group-scoped `status route` satisfaction across `build-plan-verify` visits within a run keyed only on numeric `typeof group === "number"` (never `undefined`), resetting on any `build-group-start` row for that `group` before `beforeJournal` / `!writerInWindow` early `continue` checks: once a `build-plan-verify` visit for `group = G` journals `status route`, repeat `build-plan-verify` visits for `group = G` treat `status route` as satisfied, while a different group (`group = H`) or a restarted `group = G` after a fresh `build-group-start` still requires `status route`.
- Keep `bkit completeness check` and `check` advisory (`EXIT.OK` / `0` on both `CLEAN` and `HOLEY` runs).

#### [MODIFY] `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.test.ts` exists.
- Update `replay()` so `withBranches === false` omits branch-only secondary writer rows (`build-group-gate`) while `withBranches === true` keeps emitting both the branch calls and `build-group-gate`, preserving every existing test that replays without branches.
- Add unit tests for standalone `build-group-gate` reruns (`CLEAN` with `tests run`, `HOLEY` without `tests run`), combined `build-plan-verify` + `build-group-gate` visits omitting both `context diff` and `tests run` (two per-writer holes), same-group repeat `build-plan-verify` rounds reusing `GROUP_BASE` vs new-group or post-`build-group-start` rounds requiring `status route`, full and gate-only Step 10 visits with and without a skipped call, a gate-only visit with no pause before it, a Step 9 repair round, and terminal `FAILED` status of the November 2026 build runs in the three closed `status.jsonl` logs.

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
| `docs/testing.md` | Update § Tier-3 fail-open advisory channel for per-writer Step 8 and Step 10 call attribution and same-group `GROUP_BASE` carry-forward, and update the `commands/lib.test.ts` row for `feat/{FID}`, `.lock` and checkout-diff active-run scoping. |
| `docs/observability.md` | Update § `[bkit-telemetry]` prefix (line 126) to note that `resolveActiveRun` scopes `--file`-less dispatch journaling by `feat/{FID}` branch, active workflow lock and checkout diff before scanning checkout logs. |
| `docs/capabilities.md` | Refresh symbol counts via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` if TASK 1 or TASK 3 adds top-level helpers in `lib.ts` or `status-holes.ts` so `pnpm bkit:graph:check` stays green. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan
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

- [x] **TASK 2:** Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev`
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

- [x] **TASK 3:** Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate`, reuse group-scoped `GROUP_BASE`, and end Step 10's false alarms, in `status-holes.ts`
  - **UPDATE:** `requiredCalls` in `.bkit/core/engine/checks/status-holes.ts`: here and in `inlineArms`, skip a `"{BKIT}"` that is the value of a flag (`--bkit="{BKIT}"`), so `loops next` in Steps 8, 9 and 10 adds no call with an empty noun
  - **UPDATE:** `sectionCalls` in `.bkit/core/engine/checks/status-holes.ts`: in step sections with a single unconditional primary writer and a post-finish (`position: "post"`) secondary `steps finish` / `steps done` writer below `lastFinish` inside route-targeted numbered sub-steps (`build` Step 8 sub-steps 7-8 and Step 10 sub-steps 4-5), tag each call with its writer key (`build-plan-verify` vs `build-group-gate`, `build-plan-verify-holistic` vs `build-holistic-gate`), marking unconditional calls inside the secondary writer's sub-steps (`tests run`, `steps finish`) as required when that writer is present while keeping `**If** \`...\` is not held →` cache-miss guard fences (`status route`) optional and leaving the trailing `loops next` a call of the whole visit
  - **UPDATE:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: preserve optional per-writer call metadata on `Unit` only for single-primary-writer + post-finish secondary-writer sections, leaving Step 7/9 shared-row handling and `replay("build", false)` untouched
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: keep unrecorded secondary-writer calls out of `freshSlots` `slots.plain`, partition `owned` calls by writer call ownership within combined visits (never naive row-index partitioning: between-row calls matching `build-plan-verify`'s `post` call `tests plan-check` bind to `build-plan-verify`, while `status route` / `tests run` / `steps finish` bind to `build-group-gate`), evaluate missing calls per writer key present in `v.rows`, drop the verify step's calls from a gate-only visit only when a `build-decision` or `build-start-workflow` row follows the last row of that verify step with no `build-group-start` row after it (TASKS 5 and 7 narrow this: a code or fix row after the last verify row makes the calls owed again unless a `build-decision` row follows it), and track group-scoped `status route` satisfaction keyed on numeric `typeof group === "number"` (reset on `build-group-start` before early `continue` checks), keeping advisory exit `0`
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

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update project documentation, sync capability register if needed, and rebuild compiled `dist/` output
  - **UPDATE:** `docs/testing.md`: update § Tier-3 fail-open advisory channel and the `commands/lib.test.ts` row to describe per-writer Step 8 and Step 10 attribution, same-group `GROUP_BASE` carry-forward, and branch/lock/diff active-run resolution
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

<!-- bkit:group 2 start -->

### TASK GROUP 2: Verify Round Owed Again After a Code or Fix Step

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Demand the verify step's calls on a gate-only visit when a code or fix step ran after the last pause or restart (manager's landing review of `1a437ce87..3450273f7`, answered `Fix now` by the manager of run #1147: https://github.com/cbartens/bkit/issues/1015#issuecomment-8204780347)
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: a visit that wrote only the gate's row (`build-group-gate` or `build-holistic-gate`) after a pause or restart (`build-decision` or `build-start-workflow` row) owes no verify calls, unless a `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last pause or restart; then the verify calls are owed again (TASK 7 narrows this: a restart alone does not clear a change)
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add the four `TEST FIRST` tests, and two regression guards beside them that already pass before the code change and must keep passing: `reports no hole on a gate rerun when the fix step ran before the pause` (fix, pause, gate) and `reports no hole on a gate rerun when only a takeover test was recorded after the pause` (pause, `build-plan-tests` alone, gate). Derive every contract from the real `bkit-build.md`, as the neighbouring tests do
  - **UPDATE:** `docs/testing.md`: correct the sentence of § Tier-3 fail-open advisory channel that says when a visit with only the gate's row owes no verify-step calls
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the four planned tests and the two regression guards pass, each of the four orders reports exactly the required calls of the verify step it skipped (`counters derive`, `context diff` and `steps finish`, in Step 8 and in Step 10), no existing test loses an assertion, the checker reports the same holes as before this task on every build run recorded in this repository's `status.jsonl` files, `docs/testing.md` states the corrected rule, and `pnpm build` leaves `dist/` in step with the source
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a fix step ran after a restart` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when a code step ran after the pause` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when a fix step ran after the pause` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 5 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** A fix step changes code, the session dies, the restarted run goes straight to the gate, and the skipped verify round is reported `CLEAN`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/status-holes.ts:930` · **Round:** 1
  - **DONE WHEN:** a code or fix row after the last verify row makes the verify calls owed again unless a `build-decision` row follows it, so a restart alone never clears it; these orders stay free of holes: fix, pause, gate; fix, restart, pause, gate; fix, pause, restart, gate; verify, restart, gate; and `docs/testing.md` § Tier-3 fail-open advisory channel states the corrected rule
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a group gate rerun when the run restarted after a fix step` fails on `check` reporting nothing for the skipped verify round
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports the verify calls of a holistic gate rerun when the run restarted after a fix step` fails on `check` answering `CLEAN` for the skipped holistic verify round

<!-- bkit:task 7 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** A developer's local `dev` is behind `origin/dev`, an unfinished log landed in between, and a run on an adopted `claude/*` branch loses every `bkit` call made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Round:** 1
  - **DONE WHEN:** `changedLogs` measures from the merge base nearest `HEAD` among the trunk branches that exist, so a log that is already on `dev` or `origin/dev` never counts as changed by the checkout, and the existing changed-log test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** A developer's local `dev` holds an unpushed commit, build Step 3 merges `origin/dev` with an unfinished log into the adopted `claude/*` branch, and the run still loses its `bkit` calls made without `--file`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:643` · **Round:** 2
  - **DONE WHEN:** a log counts as changed by the checkout only when it differs from the merge base with every trunk branch that exists (or is untracked), so a log that landed on `dev` or on `origin/dev` alone never counts, also when both are merged into the branch, and the two existing changed-log tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch` fails on `resolveActiveRun` returning `undefined`

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 3 findings

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** A ship has merged and synced local `dev` but is still open in its feature worktree, a second session starts a workflow in the main checkout, and that session's `bkit` calls are written into the ship's log on `dev`, which then blocks the fast-forward of local `dev`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:630` · **Round:** 3
  - **DONE WHEN:** a live workflow lock selects a run only in the checkout that runs it: when another worktree of the repository has `feat/{FID}` checked out, the lock route skips that run everywhere else, so with a second unfinished log `resolveActiveRun` returns `undefined` in the main checkout and no row is written there. A run that works in the main checkout itself, and a run in a linked worktree on an adopted branch, are still found by their lock, and the existing lock test still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree` fails on `resolveActiveRun` returning the main checkout's copy of the locked run

<!-- bkit:task 11 end -->
<!-- bkit:group 5 end -->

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
- [ ] **Test Synchronization:** `replay()` in `.bkit/core/engine/checks/status-holes.test.ts` omits branch-only secondary writer rows when `withBranches === false` so every existing case that replays without branches stays green alongside the existing `resolveActiveRun`, `status-holes` and `completeness` suites and the 16 new unit cases.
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
