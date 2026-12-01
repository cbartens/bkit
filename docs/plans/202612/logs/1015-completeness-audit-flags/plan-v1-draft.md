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

- `resolveActiveRun` resolves `--file`-less and `--fid`-less commands to the current `feat/{FID}` branch's `IN_PROGRESS` run (or the checkout's single actively locked or checkout-modified `IN_PROGRESS` run on non-`feat/*` branches) even when unrelated `IN_PROGRESS` `status.jsonl` files exist in the checkout, and never journals into another feature's log when the current `feat/{FID}` run is not `IN_PROGRESS`.
- The three stale committed build runs in `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`, and `docs/plans/202611/logs/895-one-question-format/status.jsonl` end with terminal `workflow-failed` rows and no longer fold to `IN_PROGRESS`.
- In `status-holes.ts`, Step 8 attributes `build-plan-verify` calls (`counters derive`, `status route`, `context diff`, `steps finish`, `tasks tick`) to `build-plan-verify` and `build-group-gate` calls (`tests run`, `steps finish`) to `build-group-gate`, so a standalone `build-group-gate` gate-rerun visit is `CLEAN` when its gate ran and `HOLEY` when `tests run` was skipped.
- Repeat `build-plan-verify` rounds for the same `group` in one build run do not report a false `status route` evidence hole once `status route` already ran for an earlier verify round of that group.
- `bkit completeness check` and workflow close remain fail-open and advisory (exit `0` on both `CLEAN` and `HOLEY` runs) per `384-tier3-promotion`.

### Process Sketch

- **WHEN** a workflow on `feat/{FID}` (or holding a single live workflow `.lock` on a non-`feat/*` branch) runs a `bkit` command without `--file` or `--fid` alongside stale committed `IN_PROGRESS` status logs **→ THEN** `resolveActiveRun` returns that feature's `status.jsonl` and `engineJournal` appends the `engine-call` row to it.
- **IF** a command without `--file` or `--fid` runs on `feat/{FID}` after `{FID}`'s own run has finished, or on a malformed `feat/` branch name, while another feature's log is `IN_PROGRESS` **→ THEN** `resolveActiveRun` returns `undefined` (or ignores the malformed branch slug) and never writes to another feature's `status.jsonl`.
- **WHEN** `bkit-build` Step 8 runs `build-plan-verify` followed by `build-group-gate`, or runs a standalone `build-group-gate` after `build-decision` **Gate rerun** **→ THEN** `status-holes.ts` checks each step key against its own required calls (`tasks tick` on `build-plan-verify`, `tests run` on `build-group-gate`) and reports `CLEAN`.
- **WHEN** `bkit-build` Step 8 re-runs `build-plan-verify` for the same `group` after `build-plan-gaps-remediate` while holding `GROUP_BASE` from round 1 **→ THEN** `status-holes.ts` treats `status route` as satisfied for that group and reports no evidence hole.
- **IF** a build run genuinely skips a required call (such as `tasks tick` in `build-plan-verify` or `tests run` in `build-group-gate`) **→ THEN** `bkit completeness check` reports `verdict: "HOLEY"` naming the missing call and still exits `0`.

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
| Checkout is on a nested or non-slug branch such as `feat/1-x/nested` | Branch-slug extraction rejects the invalid FID suffix instead of constructing a nested log path |
| Worktree or main checkout runs on an adopted non-`feat/*` branch (such as `claude/fix-x` or `dev`) with one active `.lock` alongside unlocked stale `IN_PROGRESS` logs | `resolveActiveRun` selects the single locked `IN_PROGRESS` run in that checkout |
| Two non-stale workflow `.lock` files match `IN_PROGRESS` logs in the same checkout on a non-`feat/*` branch with no `--file` or `--fid` | `resolveActiveRun` treats the checkout as ambiguous and returns `undefined` |
| Standalone `build-group-gate` visit runs after `build-decision` **Gate rerun** and skips `tests run` | `status-holes.ts` flags an `evidenceHole` on `build-group-gate` for missing `tests run` (and does not list `build-plan-verify` calls) |
| Combined `build-plan-verify` + `build-group-gate` visit skips `tasks tick` between the two `steps finish` calls | `status-holes.ts` flags an `evidenceHole` on `build-plan-verify` for missing `tasks tick` |
| Group 2's first `build-plan-verify` visit skips `status route` even though Group 1 ran `status route` earlier | `status-holes.ts` flags `build-plan-verify` Group 2 for missing `status route`, because `GROUP_BASE` is per-group |
| `bkit completeness check` evaluates a `HOLEY` run | Reports `holey: true` and `verdict: "HOLEY"` while still returning exit code `0` (advisory posture preserved) |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveActiveRun` selects the `feat/{FID}` branch's `IN_PROGRESS` run when stale `IN_PROGRESS` logs exist for other features | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` returns `undefined` on `feat/{FID}` when `{FID}`'s own run is finished or absent even if another feature's log is `IN_PROGRESS` | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` ignores a `feat/` branch suffix that fails FID slug validation (such as `feat/1-x/nested`) | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `resolveActiveRun` selects the single actively locked `IN_PROGRESS` run on a non-`feat/*` branch when unlocked stale `IN_PROGRESS` logs exist, and returns `undefined` when two active locks match | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| `runCommand` journals a `--file`-less command into the active `feat/{FID}` run's `status.jsonl` when three stale `IN_PROGRESS` logs exist in the checkout | Unit | `.bkit/core/engine/commands/lib.test.ts` | 1 |
| Historical logs `803-close-codex-opencode`, `887-review-doc-starters` and `895-one-question-format` fold to terminal `FAILED` rather than `IN_PROGRESS` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 2 |
| `check` reports `CLEAN` on a standalone `build-group-gate` visit after `build-decision` without demanding `build-plan-verify` calls | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-group-gate` for missing `tests run` when a standalone `build-group-gate` visit skips the gate command | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` flags `build-plan-verify` for missing `tasks tick` on a combined `build-plan-verify` + `build-group-gate` visit when `tasks tick` is omitted | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `check` accepts a repeat `build-plan-verify` round of the same group without a second `status route` once round 1 resolved `GROUP_BASE`, while still requiring `status route` on a new group's first round | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 3 |
| `bkit completeness check` emits `CLEAN` (`holey: false`) on a complete build log with a standalone `build-group-gate` rerun and still exits `0` when `holey: true` | Unit | `.bkit/core/engine/commands/workflow/completeness.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None — no new files, CLI flags, routes, database tables or public contract changes. `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` and `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` preserve their existing exported signatures and JSON output shapes.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** On a `feat/{FID}` branch, commands invoked without `--file` or `--fid` belong exclusively to `{FID}` and should return `undefined` when `{FID}` itself has no `IN_PROGRESS` run rather than falling back to another feature's log → if a caller ever ran another feature's workflow inside `{FID}`'s feature branch without passing `--file` or `--fid`, its calls would not be journaled.
- **Assumption:** A workflow lock file in the main checkout is active only while its timestamp or last recorded step is within the existing 30-minute idle window (`WORKFLOW_LOCK_IDLE_S` in `.bkit/core/engine/commands/workflow/locks.ts`) and its matching `status.jsonl` in the current checkout folds to `IN_PROGRESS` → if a workflow sat idle for longer than 30 minutes without pausing and then ran a `--file`-less command on a non-`feat/*` branch alongside multiple other `IN_PROGRESS` logs, lock-based disambiguation would not select it (checkout-changed disambiguation still covers uncommitted or branch-committed runs).
- **Assumption:** In `bkit-build` Step 8, `GROUP_BASE` is the `parentSha` of `build-group-start` for that `group`, which never moves across verify rounds of the same group in one build run → if `build-group-start` ran again for the same group number within one run, the new `build-group-start` row resets the requirement so `status route` is required again after it.
- **Q1 — Closing the three abandoned unfinished build logs:** Three old build logs from November 2026 were committed to the integration branch while still marked in progress, and never finished. Should this change append a failed-run closing line to each of those three logs in addition to hardening active-run lookup? → Owner confirms at Gate 1 (or accepts the default).
  - A) Append a failed-run closing line to each of the three abandoned logs — clears the unfinished state on the integration branch while keeping every earlier line intact under the append-only rule.
  - B) Leave the three abandoned logs unchanged — relies solely on branch and lock scoping, leaving three permanently unfinished historical runs in repository scans unless every future reader also filters them out.
  - Recommended: A) Append a failed-run closing line to each of the three abandoned logs — both the three abandoned logs (`docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`, `887-review-doc-starters/status.jsonl`, `895-one-question-format/status.jsonl`) and `.bkit/issues.jsonl` confirm those November 2026 build runs stopped mid-run without closing, and appending `{"type":"workflow-failed","workflow":"build",...}` preserves append-only history while restoring clean checkout-scan hygiene on `dev`.
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Recognize numbered `N. **Run only if**` / `N. **Skip if**` sub-steps in `branchLines` and multi-writer Step 10 (`build-plan-verify-holistic` vs `build-plan-gaps-remediate-holistic` `branches scan-diff`) | Corpus inspection during `#1015` planning (`914`, `915`, `918`, `930` holistic verify rows) | `.bkit/core/engine/checks/status-holes.ts` (`branchLines` and multi-writer step attribution) | Needs an owner scope call: fold into `#1015` if holistic Step 10 false positives should close in the same PR, else file a dedicated follow-up issue |
| Validate `feat/{FID}` branch suffix against a slug allowlist in `step-base.ts` (`branchFid`) | `docs/deferrals.jsonl` (`1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-step-base-ts-19`) | Branch-slug parsing pattern in `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/commands/workflow/step-base.ts` | Keep deferred unless the owner asks to share the validated helper in `step-base.ts` |
| Reject path-traversal `--fid` values before `engineJournal` resolves a path | `docs/deferrals.jsonl` (`1035-ledger-commit-outbox-challenge-low-bkit-core-engine-commands-lib-ts-575`) | `.bkit/core/engine/commands/lib.ts` (`resolveActiveRun` `--fid` branch) | Keep deferred (`LOW` challenge deferral) unless the owner folds it into TASK 1 |
| Move mechanical bookkeeping calls inside `bkit steps finish` | `#910 — Bookkeeping: the engine keeps what the orchestrator remembers` | `.bkit/core/engine/commands/workflow/` and `.bkit/core/workflows/bkit-build.md` | Keep in `#910`'s own cycle |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Branch-derived `{FID}` suffixes in `resolveActiveRun` are checked against a strict lowercase slug pattern (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) before constructing any filesystem path under `docs/plans/`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no packages added or removed; `package.json` and `pnpm-lock.yaml` remain in sync.
- [ ] **Dependency Versions:** checked with `node -v` (`v24.16.0`), `pnpm -v` (`10.34.9`) and `pnpm bkit:deps:outdated` (8 dev-only minor/major updates available: `@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite`; none blocks engine TypeScript or Vitest execution).
- [ ] **Existing-Solution Search (reuse over duplicate):** in-repo symbol/text searches (`resolveActiveRun`, `branchFid`, `ownChangedRun`, `workflowLockPath`, `contractUnits`, `sectionCalls`), `docs/capabilities.md` and Node/Git built-ins recorded in `Reuse Inventory`.
- [ ] **User Context:** confirmed read access to `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/checks/status-holes.ts`, `.bkit/core/engine/commands/workflow/completeness.ts`, `.bkit/core/engine/commands/workflow/locks.ts`, `.bkit/core/engine/commands/workflow/step-base.ts`, `.bkit/core/workflows/bkit-build.md`, and the three stale `status.jsonl` logs; `Q1` recorded in `Open Questions & Assumptions`.
- [ ] **Project Context:** read `docs/decisions.jsonl` rows `1015-fix-resolve-active-run-keep-advisory-one-release`, `384-tier3-promotion` and `699-completeness-check-no-watermark`, active `docs/knowledge.jsonl` rows, and open `docs/deferrals.jsonl` / `docs/failures.jsonl` entries.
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
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. Rebuild `dist/` in TASK 4 so `bkit:check:dist` passes. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation | covered | None. Validate the `feat/{FID}` branch suffix against a strict lowercase slug pattern before building any `docs/plans/` path. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Tier-3 fail-open advisory channel (lines 854-868), `commands/lib.test.ts` row (line 950) | covered | Update `docs/testing.md` lines 856, 868 and 950 in TASK 4 to reflect branch/lock active-run resolution and Step 8 per-writer attribution. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Import-time side effects | covered | None. No capability marker or module-scope side effect is added. |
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
| Branch, lock and checkout-diff scoped active-run lookup for command journaling | `.bkit/core/engine/commands/lib.ts` | `git grep -n "resolveActiveRun\|branchFid\|ownChangedRun\|workflowLockPath" .bkit/core/engine/`, read `docs/capabilities.md`, `commands/workflow/step-base.ts` and `commands/workflow/locks.ts` | `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` (owns journal active-run lookup; lacks branch/lock/diff narrowing before full scan); `stepRun` in `step-base.ts` and `workflowLockPath` in `locks.ts` (in `commands/workflow/`, which `lib.ts` never imports per `lib.ts:547`) | EXTEND | Extend `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts` using `lib.ts`'s own `git`, `repoRoot`, `fs` and `ledgers/status.ts` helpers so `lib.ts` keeps zero `commands/**` imports |
| Per-writer call ownership and group-scoped `status route` satisfaction in Step 8 completeness checks | `.bkit/core/engine/checks/status-holes.ts` | `git grep -n "contractUnits\|sectionCalls\|readCompleteness" .bkit/core/engine/`, read `docs/capabilities.md`, `checks/status-holes.ts` and `commands/workflow/completeness.ts` | `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` — already derive workflow contracts and visit boundaries, missing per-writer call partitioning in multi-write Step 8 and same-group `GROUP_BASE` carry-forward | EXTEND | Extend `sectionCalls`, `contractUnits` and `check` in `.bkit/core/engine/checks/status-holes.ts` so `bkit completeness check`, workflow close and the CI sweep all share one fix |

## Architecture & Component Changes

All implementation changes stay inside the CLI engine layer (`.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/checks/status-holes.ts`), compiled `dist/` output, unit test suites, the three historical `status.jsonl` logs, and `docs/testing.md` / `docs/observability.md`.

**Ledger rows:** `1015-per-writer-step-attribution-and-branch-lock-resolution`, `384-promote-status-hole-detector-from-advisory-to-gate`

### Database Migrations

None

### CLI Engine — Active Run Resolution & Historical Log Hygiene

Scopes `resolveActiveRun` to the current checkout's own active feature run before scanning unrelated historical logs, and closes the three abandoned November 2026 `IN_PROGRESS` build logs.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.ts` exists.
- In `resolveActiveRun`, keep `--file` (`status.jsonl`) and explicit `--fid` handling first, then resolve unflagged calls in order before the unrestricted checkout scan:
  1. **Validated `feat/{FID}` branch:** read `git rev-parse --abbrev-ref HEAD`; when it matches `feat/{fid}` and `{fid}` matches `^[a-z0-9]+(?:-[a-z0-9]+)*$`, scan only `docs/plans/*/logs/{fid}/status.jsonl` under `top` and return the matching `IN_PROGRESS` run, or `undefined` when `{fid}` itself has no `IN_PROGRESS` run (never falling back to another feature's log on a valid `feat/{FID}` branch).
  2. **Single live workflow `.lock`:** inspect `docs/plans/{month}/logs/{fid}/.lock` under the main checkout root (`repoRoot(opts.cwd)`), keeping locks whose holder/run activity is within the 30-minute active window (`1800` seconds, matching `WORKFLOW_LOCK_IDLE_S` without importing `commands/workflow/locks.ts`) and whose `docs/plans/{month}/logs/{fid}/status.jsonl` in `top` folds to `IN_PROGRESS`; return the run when exactly one matches, or `undefined` when two or more active locks match in `top`.
  3. **Single checkout-changed `IN_PROGRESS` log:** inspect `docs/plans/*/logs/*/status.jsonl` changed since merge-base with `dev` / `origin/dev` / `main` / `origin/main` or dirty/untracked in `top`; return the run when exactly one folds to `IN_PROGRESS`.
  4. **Checkout-wide single-`IN_PROGRESS` fallback:** preserve the existing capped scan (`found.length === 1 ? found[0] : undefined`) for lockless, branchless single-run fixtures.

#### [MODIFY] `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF without modifying any prior line.

#### [MODIFY] `docs/plans/202611/logs/895-one-question-format/status.jsonl`

- **Existence Check:** `docs/plans/202611/logs/895-one-question-format/status.jsonl` exists.
- Append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` line at EOF without modifying any prior line.

#### [MODIFY] `.bkit/core/engine/commands/lib.test.ts`

- **Existence Check:** `.bkit/core/engine/commands/lib.test.ts` exists.
- Add unit tests for `feat/{FID}` scoping alongside stale `IN_PROGRESS` logs, non-fallback when `feat/{FID}`'s own run is finished, invalid `feat/` slug rejection, active `.lock` selection and ambiguity on non-`feat/*` branches, and end-to-end `runCommand` journaling of `--file`-less commands.

### CLI Engine — Completeness Step 8 Multi-Step Attribution

Partitions multi-writer Step 8 call requirements between `build-plan-verify` and `build-group-gate`, and carries group-scoped `GROUP_BASE` resolution across repeat verify rounds of the same group while keeping completeness fail-open.

#### [MODIFY] `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.ts` exists.
- Tag calls in a multi-writer step section (`ContractStep` / `Unit` where `writes` holds both `build-plan-verify` and `build-group-gate`) with the writer key they belong to:
  - Calls up to `steps finish --step=build-plan-verify` plus plain calls immediately following it before the conditional gate sub-steps (`tasks tick`) bind to `build-plan-verify`.
  - Calls in the group-gate sub-steps ending at `steps finish --step=build-group-gate` (`tests run`, `steps finish`, and optional `status route`) bind to `build-group-gate`, with `tests run` and `steps finish` required whenever `build-group-gate` itself is written in the visit.
  - Trailing branch calls (`counters route`) remain optional post calls of the visit.
- In `check`, evaluate each visit's missing calls only across the writer keys actually present in `v.rows`, so:
  - A standalone `build-group-gate` visit (after `build-decision` **Gate rerun**) requires `tests run` and `steps finish` and never requires `build-plan-verify`'s calls, and reports missing calls under `step: "build-group-gate"`.
  - A combined `build-plan-verify` + `build-group-gate` visit checks each key's required calls and attributes any missing call to the step key that owns it (`tasks tick` → `build-plan-verify`, `tests run` → `build-group-gate`).
- Track group-scoped `status route` satisfaction across `build-plan-verify` visits within a run (reset on any new `build-group-start` row for that `group`): once a `build-plan-verify` visit for `group = G` journals `status route`, repeat `build-plan-verify` visits for `group = G` treat `status route` as already satisfied, while a different group (`group = H`) still requires its own `status route`.
- Keep `bkit completeness check` and `check` advisory (`EXIT.OK` / `0` on both `CLEAN` and `HOLEY` runs).

#### [MODIFY] `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** `.bkit/core/engine/checks/status-holes.test.ts` exists.
- Add unit tests for standalone `build-group-gate` reruns (`CLEAN` with `tests run`, `HOLEY` without `tests run`), combined `build-plan-verify` + `build-group-gate` visits missing `tasks tick`, same-group repeat `build-plan-verify` rounds reusing `GROUP_BASE` vs new-group rounds requiring `status route`, and terminal status of the three closed November 2026 `status.jsonl` logs.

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
| `docs/testing.md` | Update § Tier-3 fail-open advisory channel (lines 856 and 868) for per-writer Step 8 call attribution and same-group `GROUP_BASE` carry-forward, and update the `commands/lib.test.ts` row (line 950) for `feat/{FID}` and `.lock` active-run scoping. |
| `docs/observability.md` | Update § `[bkit-telemetry]` prefix (line 126) to note that `resolveActiveRun` scopes `--file`-less dispatch journaling by `feat/{FID}` branch and active workflow lock before scanning checkout logs. |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Active-Run Scoping, Historical Log Hygiene and Step 8 Attribution

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Scope `resolveActiveRun` by `feat/{FID}` branch, active workflow lock and checkout diff before the full scan
  - **UPDATE:** `resolveActiveRun` in `.bkit/core/engine/commands/lib.ts`: after `--file` (`status.jsonl`) and `--fid`, resolve unflagged calls first from a validated `feat/{FID}` branch slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) across `docs/plans/*/logs/{FID}/status.jsonl` without falling back to another feature's log when `{FID}` has no `IN_PROGRESS` run, second from a single non-stale main-checkout `docs/plans/{month}/logs/{fid}/.lock` (`1800`s idle window) whose `status.jsonl` in `top` folds to `IN_PROGRESS` (returning `undefined` when multiple active locks match), third from a single `IN_PROGRESS` `status.jsonl` changed since trunk merge-base or dirty/untracked in `top`, and finally from the existing single-`IN_PROGRESS` checkout scan
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: add unit tests covering `feat/{FID}` scoping alongside stale logs, non-fallback on `feat/{FID}` when its own run is closed, invalid `feat/` slug rejection, active `.lock` selection and ambiguity on non-`feat/*` branches, and `runCommand` dispatch journaling of `--file`-less commands
  - **READ:** `workflowLockPath` in `.bkit/core/engine/commands/workflow/locks.ts`: main-checkout `.lock` layout and 30-minute idle semantics (reimplemented with `lib.ts` primitives so `lib.ts` imports no `commands/**` module)
  - **READ:** `stepRun` in `.bkit/core/engine/commands/workflow/step-base.ts`: `feat/{FID}` and checkout-changed `status.jsonl` precedence
  - **READ:** `docs/architecture.md`: CLI engine and journal dependency boundaries
  - **READ:** `docs/security.md`: branch and identifier input validation before path construction
  - **READ:** `docs/testing.md`: unit-tier temporary Git checkout conventions
  - **DONE WHEN:** `resolveActiveRun` and `runCommand` pass all existing and new cases in `.bkit/core/engine/commands/lib.test.ts`, journaling `--file`-less commands into the active `feat/{FID}` or single locked run even when three stale `IN_PROGRESS` logs exist in the checkout, and returning `undefined` on `feat/{FID}` when `{FID}`'s own run is not `IN_PROGRESS` or when two active locks collide on a non-`feat/*` branch
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features` fails on `resolveActiveRun` scanning all four `IN_PROGRESS` files and returning `undefined`
    - `.bkit/core/engine/commands/lib.test.ts` `returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS` fails on `resolveActiveRun` falling back to the checkout scan and returning the other feature's `IN_PROGRESS` run
    - `.bkit/core/engine/commands/lib.test.ts` `ignores a feat/ branch suffix that fails FID slug validation` fails on an unvalidated `feat/1-x/nested` branch suffix matching a nested directory path under `logs/`
    - `.bkit/core/engine/commands/lib.test.ts` `selects the single actively locked IN_PROGRESS run on a non-feat branch and returns undefined when two active locks match` fails on `resolveActiveRun` ignoring `.lock` files and returning `undefined` when unlocked stale `IN_PROGRESS` logs are also present
    - `.bkit/core/engine/commands/lib.test.ts` `journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist` fails on `engineJournal` writing no `engine-call` row to the active run's `status.jsonl`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Close the three abandoned November 2026 `IN_PROGRESS` build logs on `dev`
  - **UPDATE:** `docs/plans/202611/logs/803-close-codex-opencode/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/887-review-doc-starters/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF without editing earlier lines
  - **UPDATE:** `docs/plans/202611/logs/895-one-question-format/status.jsonl`: append one terminal `{"type":"workflow-failed","workflow":"build","at":"..."}` row at EOF without editing earlier lines
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a test asserting that the three November 2026 logs fold to `FAILED` rather than `IN_PROGRESS`
  - **READ:** `docs/data-schema.md`: append-only `status.jsonl` record rules
  - **READ:** `docs/testing.md`: status-log unit test conventions
  - **DONE WHEN:** `git diff` on each of the three `docs/plans/202611/logs/{803-close-codex-opencode,887-review-doc-starters,895-one-question-format}/status.jsonl` files shows only one appended `workflow-failed` line, and `.bkit/core/engine/checks/status-holes.test.ts` passes confirming none of the three folds to `IN_PROGRESS`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `historical logs 803, 887 and 895 fold to FAILED rather than IN_PROGRESS` fails on the last build run in each of the three files still folding to `IN_PROGRESS`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Partition Step 8 call attribution between `build-plan-verify` and `build-group-gate` and reuse group-scoped `GROUP_BASE` in `status-holes.ts`
  - **UPDATE:** `sectionCalls` in `.bkit/core/engine/checks/status-holes.ts`: associate calls in a multi-writer step section with the writer key (`build-plan-verify` vs `build-group-gate`) whose segment owns them so `tasks tick` stays required on `build-plan-verify` and `tests run` + `steps finish` are required on `build-group-gate`
  - **UPDATE:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: preserve per-writer call ownership on multi-key units (`Unit 8`)
  - **UPDATE:** `check` in `.bkit/core/engine/checks/status-holes.ts`: evaluate each visit's required calls only for the writer keys recorded in `v.rows`, report missing calls against the owning step key, and treat `status route` on repeat `build-plan-verify` rounds of the same `group` as satisfied once an earlier `build-plan-verify` round since that group's latest `build-group-start` journaled `status route`, keeping advisory exit `0`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add unit tests for standalone `build-group-gate` reruns (`CLEAN` and missing `tests run`), combined `build-plan-verify` + `build-group-gate` visits missing `tasks tick`, and repeat same-group vs new-group `build-plan-verify` `status route` checks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: add a unit test verifying `bkit completeness check` emits `CLEAN` (`holey: false`, exit `0`) on a complete build run containing a standalone `build-group-gate` rerun after `build-decision`, and still exits `0` when `holey: true`
  - **READ:** `.bkit/core/engine/commands/workflow/completeness.ts`: CLI wrapper and fail-open `EXIT.OK` contract
  - **READ:** `.bkit/core/workflows/bkit-build.md`: Step 8 (`Plan Verify`) and **Gate rerun** routing into `build-group-gate`
  - **READ:** `docs/testing.md`: Tier-3 fail-open advisory contract
  - **READ:** `docs/observability.md`: `[bkit-status-holes]` report lines and advisory posture
  - **DONE WHEN:** `.bkit/core/engine/checks/status-holes.test.ts` and `.bkit/core/engine/commands/workflow/completeness.test.ts` pass, standalone `build-group-gate` visits are `CLEAN` when `tests run` ran and `HOLEY` when `tests run` was skipped, combined Step 8 visits require `tasks tick` on `build-plan-verify`, repeat `build-plan-verify` rounds of the same group do not report false `status route` holes while a new group's first round still requires `status route`, and `bkit completeness check` exits `0` in all cases
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/status-holes.test.ts` `reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls` fails on `check` flagging `build-group-gate` for missing `counters derive`, `status route`, `context diff` and `tasks tick`
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command` fails on `tests run` being treated as an optional branch call rather than required when `build-group-gate` is written
    - `.bkit/core/engine/checks/status-holes.test.ts` `flags build-plan-verify for missing tasks tick on a combined build-plan-verify and build-group-gate visit` fails on `tasks tick` being dropped or misattributed to `build-group-gate` when both Step 8 rows appear in one visit
    - `.bkit/core/engine/checks/status-holes.test.ts` `accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while still requiring status route on a new group` fails on `check` reporting a `status route` evidence hole on round 2 of group 1
    - `.bkit/core/engine/commands/workflow/completeness.test.ts` `emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey` fails on `verdicts[0].verdict` being `HOLEY` instead of `CLEAN` for the complete build run

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update project documentation and rebuild compiled `dist/` output
  - **UPDATE:** `docs/testing.md`: update § Tier-3 fail-open advisory channel (lines 856 and 868) and the `commands/lib.test.ts` row (line 950) to describe per-writer Step 8 attribution, same-group `GROUP_BASE` carry-forward, and branch/lock active-run resolution
  - **UPDATE:** `docs/observability.md`: update § `[bkit-telemetry]` prefix (line 126) to state that `resolveActiveRun` scopes `--file`-less command journaling by `feat/{FID}` branch and live workflow lock before scanning checkout logs
  - **UPDATE:** `dist/commands/lib.js`: recompile from `.bkit/core/engine/commands/lib.ts` with `pnpm build`
  - **UPDATE:** `dist/checks/status-holes.js`: recompile from `.bkit/core/engine/checks/status-holes.ts` with `pnpm build`
  - **READ:** `docs/technology.md`: `dist/` freshness and formatting rules
  - **READ:** `docs/architecture.md`: `dist/` output placement
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `docs/testing.md` and `docs/observability.md` accurately describe the new active-run and Step 8 behaviour, and `pnpm build`, `pnpm bkit:check:dist`, `pnpm format:check`, `pnpm format:tables:check` and `pnpm bkit:lint:prose` all exit `0`
  - **TEST FIRST:** n/a — documentation updates and compiled `dist/` output checked by Static tier drift, formatting and prose checks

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
- [ ] **Test Synchronization:** existing `resolveActiveRun`, `status-holes` and `completeness` suites pass alongside the 11 new unit cases.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` from `dist/`, and `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/commands/lib.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts` passes across temporary Git repositories and multi-step `status.jsonl` fixtures.
- [ ] **Status-Hole Corpus Sweep:** `pnpm bkit:audit:status` exits `0` and emits `[bkit-status-holes] sweep:`.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js completeness check --file="docs/plans/202611/logs/915-min-push-ignores/status.jsonl" --workflow=build --json` and confirm that Step 8 no longer reports `build-group-gate#3` or `build-plan-verify#2` evidence holes while the CLI still exits `0`.
- [ ] **Step 2:** Inside a `feat/{FID}` worktree with an active run, run a `--file`-less `bkit` read command (such as `node dist/cli.js tasks open --plan="docs/plans/{YYYYMM}/{FID}-plan.md"`) and confirm one `engine-call` row is appended to that feature's own `status.jsonl`.
