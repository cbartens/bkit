<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Design and Plan Close-to-Land Resume and Exit Routing Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At the end of `/bkit-design` and `/bkit-plan`, Close Workflow runs `bkit workflows promote` and `bkit workflows close` (marking the run `DONE` and committing the close record on `{BRANCH}` before the squash) and then runs `bkit branches land` (squashing onto `origin/dev` or squash-merging a PR). Today two failure modes exist across that seam:

1. **Lost finished run on mid-close stop:** If a session stops after `workflows close` writes `workflow-done` and before `branches land` lands the canonical document on `origin/dev`, the next invocation sees `status === "DONE"`, opens a brand-new run in `workflows start`, and restarts from Step 3 (`Grill` or `Generate Plan`) instead of resuming at `branches land`.
2. **Misrouted `branches land` exit codes:** Close Workflow only routes exit `0` and exit `80` (`stage` = `open` or `merge`); every other exit enters **Failure Path** and adds `bkit:failed`. Exit `18` (`EXIT_LANDED_UNVERIFIED`) and exit `19` (`EXIT_LOCK_LEFT`) both occur _after_ the canonical document is already on `origin/dev` (yet `landVerb` currently emits no `canonicalRef` on stdout and skips lock release on exit `18`), while tests-lock contention inside `landPr`'s `pushBranch` or `pushToDev`'s `runPushGate` is collapsed into exit `8` or `1` instead of returning exit `81` (`EXIT.AGENT_WAIT`) to end the turn and re-run the block.

This plan fixes both `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` together with byte-aligned close/land blocks, keeps `workflows close` before the squash, detects unlanded closed runs in the engine to resume cleanly at `branches land`, and routes every `branches land` exit code (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`) explicitly before [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) rebases onto this seam.

**Related Issues:**

- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #937 — Local landing target with design / plan local close (open) — https://github.com/cbartens/bkit/issues/937
- #964 — Review since v6.1.1: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Workflow engine, dispatch and resume (open) — https://github.com/cbartens/bkit/issues/753
- #750 — Area: Design, Plan, Build, Debug and Ship (open) — https://github.com/cbartens/bkit/issues/750
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1094 — v6.4 opening-round coordination (open) — https://github.com/cbartens/bkit/issues/1094

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A design or plan run that is stopped after `workflows close` resumes at `branches land` on the next invocation instead of restarting from the interview or draft generation. A `branches land` exit that means the canonical document is already on `dev` emits a warning for the loose end and never puts `bkit:failed` on the issue, while every exit code `branches land` can return has a named route in both `bkit-design.md` and `bkit-plan.md`.

### Success Criteria

- A run whose record says closed (`workflow-done`) without a `close-transport` row (or whose canonical doc is absent from `origin/dev`) is detected on the next invocation and continues at `branches land`, keeping `workflows close` before the squash.
- Exits 18 and 19 are routed as landed (with a warning for the loose end and `canonicalRef` emitted), and exit 81 re-runs the block like the other workflows do.
- Every exit code `branches land` can return (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`) has a named route in both `bkit-design.md` and `bkit-plan.md` with byte-aligned close/land blocks.
- A test per exit code proves the route; a test seeds a closed-but-not-landed run for both design and plan and proves the resume point and landing.

### Process Sketch

- **WHEN** an operator re-invokes `/bkit-design` or `/bkit-plan` after a run recorded `workflow-done` without `close-transport` (and with its canonical doc present locally while absent or unrecorded on `origin/dev`) **→ THEN** `worktrees setup`, `workflows start`, and `status resume` preserve the closed run (`pendingLand = true`), skip rebase and new setup rows, and jump straight to Close Workflow's `branches land` sub-step.
- **WHEN** `branches land` exits `0` **→ THEN** the canonical document is on `origin/dev`, the workflow lock is released, the tracker moves to review, `workflows links` posts the artifact and telemetry comment, and `FINAL_RETURN` is displayed.
- **WHEN** `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) or `19` (`EXIT_LOCK_LEFT`) **→ THEN** `branches land` still emits `canonicalRef` and `warning` (and attempts lock release on `18`), and the workflow completes the landed close with the warning surfaced and without entering **Failure Path** or adding `bkit:failed`.
- **WHEN** `branches land` exits `81` (`EXIT.AGENT_WAIT`) because the tests lock stayed held during the PR-branch push or throwaway landing gate **→ THEN** the orchestrator ends the turn and re-runs the `branches land` block.
- **WHEN** `branches land` exits `80` (`stage` = `open` or `merge`) **→ THEN** the orchestrator completes the PR open or squash-merge via GitHub MCP and re-runs `branches land` with `--pr` / `--merged-sha`.
- **WHEN** `branches land` exits `8`, `10`, or `17` (nothing landed on `origin/dev`) **→ THEN** the branch and worktree stay intact and the workflow enters **Failure Path**.

### Concrete Example

**Setup:** Maintainer running `/bkit-design #981` locally (`RUNTIME_WORKTREES=true`, `RUNTIME_DEVPUSHES=true`). Run 1 completes Steps 1–11 and Step 12 sub-step 1 (`workflows promote` + `workflows close --record-step`), committing `docs/plans/202612/981-design-stop-between-design.md` and `workflow-done` on `feat/981-design-stop-between`, then the session terminates before `branches land` runs.

**Steps:**

1. Maintainer invokes `/bkit-design #981` again → Step 1 resolves `FID = 981-design-stop-between` and reclaims the finished workflow lock; Step 2 `worktrees setup` resumes `.worktrees/981-design-stop-between` without rebasing or dirtying `status.jsonl`.
2. Step 2 runs `workflows start`, which sees `workflow-done` on `feat/981-design-stop-between` with `981-design-stop-between-design.md` present locally and absent from `origin/dev`, leaves `status.jsonl` untouched (`resumed: true`, `pendingLand: true`), refreshes `{OUTBOX}/close-telemetry.md`, builds `finalReturn`, and removes `{SESSION_DIR}`.
3. `status resume` emits `number: 12`, `step: "design-close-workflow"`, `pendingLand: true` → the orchestrator skips Steps 3–11 and Step 12 sub-step 1, executing `branches land` directly.
4. `branches land` squashes `feat/981-design-stop-between` onto `origin/dev`, fast-forwards local `dev`, removes `.worktrees/981-design-stop-between`, releases the lock, and exits `0` with `canonicalRef: "origin/dev"`; Step 12 posts the close links comment and displays `FINAL_RETURN`.

**Outcome:** `docs/plans/202612/981-design-stop-between-design.md` and Run 1's `status.jsonl` are on `origin/dev` with a single `workflow-started` / `workflow-done` pair, no interview questions were re-asked, and no `bkit:failed` label was applied.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session stops after `workflows close` and before `branches land` (first run, canonical doc absent from `origin/dev`) | `workflows start` and `status resume` report `pendingLand: true` without appending a new `workflow-started`, `runtime-resolved`, or `step-done` row, and Close Workflow resumes directly at `branches land`. |
| `origin/dev` advances while a closed `design` or `plan` worktree is waiting for `branches land` | `worktrees setup` skips the resume rebase and `recordRebase` on an `isUnlandedClose` worktree so `status.jsonl` stays clean for `branches land` squash and worktree removal. |
| Run 1 already landed via local direct push (`devPushes = true`, where no `close-transport` row is written to `status.jsonl`), and the owner starts a fresh Run 2 | `origin/dev` already holds both the canonical doc and Run 1's exact `workflow-done` row, so `pendingLand` is `false`; `workflows start` opens Run 2 and starts at Step 3 (`Grill` / `Generate Plan`). |
| Run 2 re-designs or re-plans an already-landed Run 1, finishes `workflows close`, and stops before `branches land` | Although `origin/dev` holds Run 1's older canonical doc, `origin/dev`'s `status.jsonl` lacks Run 2's exact `workflow-done` row (`workflow`, `at`, `parentSha`) and no `close-transport` row follows it, so Run 2 is detected as `pendingLand: true` and resumes at `branches land`. |
| A landed run's canonical doc was later removed or archived on `dev`, so neither `origin/dev` nor a fresh worktree holds `docs/plans/{YYYYMM}/{FID}-{workflow}.md` | `isUnlandedClose` requires the canonical doc to exist in the local checkout tree holding `status.jsonl`, returning `pendingLand: false` so `workflows start` opens a new run instead of trapping in a `branches land` exit-`17` loop. |
| Issue-less `/bkit-design` or `/bkit-plan` run stops between `workflows close` and `branches land` in worktree mint mode (`RUNTIME_WORKTREES=true`), then is re-invoked with the same prompt | `freeFid` inspects `.worktrees/{FID}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` alongside `{REPO_ROOT}` and reuses the minted `FID` instead of suffixing `-b`, while preserving the Step 1 no-issue warning on `FINAL_RETURN`. |
| `workflows close` or `workflows promote` is invoked again on an already-closed unlanded run | Both act as idempotent replays: no duplicate `step-done`, `completeness`, `workflow-done`, or `.bkit/stats.jsonl` rows and no extra commit are written, while `{OUTBOX}` files and `finalReturn` are returned cleanly. |
| `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) because `notOnDev`, post-merge `fetchDev`, or post-land body/transport checks flagged a loose end | `landVerb` keeps `.worktrees/{FID}` and `{BRANCH}` when files remain unlanded, releases the workflow lock, and emits `canonicalRef: "origin/dev"` plus `warning` (combining lock-removal failure if `.lock` also survived); the workflow surfaces the warning, posts close links, and never enters **Failure Path**. |
| `branches land` exits `19` (`EXIT_LOCK_LEFT`) because `releaseLock` caught an `fs.rmSync` error or `.lock` survived after landing and auditing | `releaseLock` catches `fs.rmSync` `EACCES`/`EPERM` errors cleanly and `landVerb` emits `canonicalRef: "origin/dev"` and `warning: "Lock removal failed"`; the workflow surfaces the warning, finishes Close Workflow, and never enters **Failure Path**. |
| Machine-wide tests lock stays held past the wait budget during `landPr`'s `pushBranch` / `mergeDevIntoPrBranch` or `landDirect`'s `runPushGateDetailed` | `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) without landing or mutating `origin/dev` (and other `pushToDev` callers handle `{ kind: "lock-wait" }` exhaustively); the workflow ends the turn and re-runs the `branches land` block. |
| `branches land` exits `8` (push failed / exhausted), `10` (`git fetch origin dev` failed before landing), or `17` (guard stopped before landing) | Nothing landed on `origin/dev`, `{BRANCH}` and its worktree remain intact, and the workflow routes to **Failure Path**. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `status resume` resumes a closed `design` or `plan` run lacking `close-transport` (with local canonical doc present) at Close Workflow (`pendingLand: true`) | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `status resume` returns Step 1 (`active: false`, `pendingLand: false`) once `close-transport` follows `workflow-done` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `status resume` returns Step 1 (`pendingLand: false`) when the local canonical doc is absent so archived/deleted docs never loop into `branches land` exit `17` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `isUnlandedClose` returns `false` without throwing when `status.jsonl` is absent, malformed NDJSON, or outside `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `workflows start` on an unlanded closed `design` or `plan` run sets `resumed: true` and `pendingLand: true`, writes `{OUTBOX}/close-telemetry.md` and `finalReturn`, and appends no rows to `status.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` emits strict `pendingLand: false` and opens Run 2 when the prior closed `design` or `plan` run's canonical doc and exact `workflow-done` row are already on `origin/dev` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` detects an unlanded Run 2 re-design/re-plan (`pendingLand: true`) even when `origin/dev` still carries Run 1's canonical doc | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows close` and `workflows promote` replay idempotently on an already-closed unlanded `design` or `plan` run without duplicate status/telemetry rows or extra commits | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `fids resolve` (`freeFid`) inspects `.worktrees/{FID}/.../status.jsonl` in mint-mode layout and reuses an unlanded closed `design` or `plan` FID instead of suffixing `-b` | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 2 |
| `worktrees setup` skips the resume rebase and `recordRebase` on an unlanded closed `design` or `plan` worktree when `origin/dev` has advanced, keeping `status.jsonl` clean | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 2 |
| `runPushGateDetailed` surfaces `lockWait: true` on tests-lock wait (exit `75`) while `runPushGate` / `bkit ci push-gate` preserves CLI exit-code parity | Unit | `.bkit/core/engine/commands/ci/push-gate.test.ts` | 3 |
| `releaseLock` catches `fs.rmSync` `EACCES`/`EPERM` errors and returns `{ released: false, removeFailed: true }` instead of throwing | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 3 |
| `pushToDev` returns `{ kind: "lock-wait" }` immediately without consuming `LAND_ATTEMPTS` when the throwaway landing gate waits on the tests lock | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `roadmap mirror` fails open with `skipped: "tests lock held"` when `pushToDev` returns `{ kind: "lock-wait" }` | Unit | `.bkit/core/engine/commands/workflow/roadmap.test.ts` | 4 |
| `workflows fail` (`landFailedRecord`) and `ship` (`shipClose`) handle `pushToDev` `{ kind: "lock-wait" }` cleanly without unhandled switch branches | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `branches land` exit `18` (`EXIT_LANDED_UNVERIFIED`) emits `canonicalRef: "origin/dev"` and `warning` (`scanResult: "error"` when body scan fails), retains unlanded worktrees, and releases the workflow lock | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches land` maps a post-merge `fetchDev` failure in `landPr` to exit `18` (`EXIT_LANDED_UNVERIFIED`) with `canonicalRef` and `warning` instead of unlanded exit `17` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches land` exit `19` (`EXIT_LOCK_LEFT`) emits `canonicalRef: "origin/dev"` and `warning` (and combines both warnings when audit `18` and lock `19` co-occur) | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) when `landPr`'s initial `pushBranch` or `mergeDevIntoPrBranch` retry push (and `pushOwnCommits`) waits on the held tests lock | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) when `landDirect`'s throwaway gate (`pushToDev`) returns `{ kind: "lock-wait" }` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 5 |
| `bkit-design.md` and `bkit-plan.md` carry byte-aligned `PENDING_LAND` Step 2 / Close Workflow resume handling and explicit routes for `branches land` exits `0`, `8`, `10`, `17`, `18`, `19`, `80`, and `81` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` and `bkit-plan.md` `Locks` and `Resume` contract bullets match unlanded-close resume and exit-`19` post-land lock warning routing | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| End-to-end seeded closed-but-not-landed `design` run resumes at `branches land` (even after `origin/dev` advances), lands on `origin/dev`, and removes `.worktrees/{FID}` cleanly | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |
| End-to-end seeded closed-but-not-landed `plan` run resumes at `branches land` (even after `origin/dev` advances), lands on `origin/dev`, and removes `.worktrees/{FID}` cleanly | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |
| End-to-end Close Workflow execution routes `branches land` exits `18` and `19` (via real read-only `.lock` parent directory) as landed with `canonicalRef` and `warning` and without Failure Path | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |
| End-to-end Close Workflow execution re-runs `branches land` after exit `81` once the tests lock releases and lands cleanly on `origin/dev` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes to CLI flags, exit codes, or `status.jsonl` row formats. Additive CLI flags, output keys, and workflow placeholders introduced:

- `pendingLand` (`boolean`) on `bkit workflows start` and `bkit status resume` stdout (`PENDING_LAND` in `bkit-design.md` and `bkit-plan.md`): `true` only when `workflow` is `design` or `plan`, the latest run in `status.jsonl` (`runs.at(-1)`) recorded `workflow-done` without a subsequent `close-transport` row, the canonical document exists in the local checkout tree, and `origin/dev` either does not exist, lacks the canonical document, or lacks that exact `workflow-done` row; else `false`.
- `finalReturn` (`string`, conditional) on `bkit workflows start` stdout (with optional `--outbox` and `--warning` flags on `workflows start`) when `pendingLand` is `true`: carries the closed run's formatted summary (including any Step 1 no-issue warning and reply suggestions, falling back cleanly when `{workflow}-summary.md` is absent) so Close Workflow displays `FINAL_RETURN` after skipping `workflows close`.
- `warning` (`string | null`) and widened `scanResult` (`"clean" | "skip-token-found" | "error"`) on `bkit branches land` stdout (`LAND_WARNING` in `bkit-design.md` and `bkit-plan.md`): populated with the unverified-audit, post-merge fetch, or lock-left detail (combining both messages when audit loose ends and lock-removal failure co-occur) when returning exit `18` (`EXIT_LANDED_UNVERIFIED`) or exit `19` (`EXIT_LOCK_LEFT`), `null` on exit `0`.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (owner-settled on 2026-12-01):** Fix `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` together with byte-aligned close/land blocks → if `bkit-plan.md` had to stay untouched, `/bkit-plan` would retain the exact same lost-run and false-`bkit:failed` defects.
- **Assumption (owner-settled on 2026-12-01):** Keep `workflows close` before `branches land` (before the squash) and resume a closed-but-unlanded run directly at `branches land` by checking `workflow-done` without `close-transport` alongside `origin/dev` canonical-doc and `workflow-done` presence → if #937 instead expected `workflows close` to move after `branches land`, #937 would need to reorder Close Workflow during its rebase.
- **Assumption (owner-settled on 2026-12-01):** Land `#981` before [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) so `#937` rebases onto a clean close/land seam → if `#937` landed first, the close/land blocks in `bkit-design.md`, `bkit-plan.md`, and `branches.ts` would conflict and need re-pointing.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16)_

---

## Alternative Approaches & Recommendations

1. **Swap the order so `branches land` runs before `workflows close` (Rejected):** In both direct-push and PR close shapes, `workflows close` writes `step-done` (`{workflow}-close-workflow`), `completeness`, `workflow-done`, and `.bkit/stats.jsonl` telemetry onto `{BRANCH}` _before_ the squash so they ride the single landed commit onto `dev`, and post-close owner answers rely on that landed `status.jsonl`. Reversing the order breaks `.bkit/workflows.md` § Per-Phase Workflows, duplicates commits on `dev`, and collides with #937.
2. **Check `workflow-done` without `close-transport` alone, ignoring `origin/dev` (Rejected):** In local direct-push mode (`runtimeDevPushes = true`), `branches land` never writes `close-transport` to disk (`onDisk` is `false` so the main checkout stays untouched). When a maintainer later starts a genuine Run 2 re-design or re-plan from `origin/dev`, `status.jsonl` inherited from `origin/dev` contains Run 1's `workflow-done` with no `close-transport`. Verifying `origin/dev` (canonical doc presence plus whether `origin/dev`'s `status.jsonl` already carries that exact `workflow-done` row) separates an unlanded close from an already-landed Run 1 cleanly, while still falling back to `!hasCloseTransport` when `origin/dev` does not exist (standalone unit logs).
3. **Add prose-only routes for exits `18`, `19`, and `81` without updating `branches.ts` / `land.ts` (Rejected):** Today `landVerb` throws `Stop(18)` and `Stop(19)` before calling `ctx.emit`, leaving `{CANONICAL_REF}` empty for `workflows links` and skipping `releaseLock` on exit `18`, while `landPr` and `checkLanding` swallow tests-lock wait codes into exit `8` and exit `1` instead of returning `81`. Fixing the engine emission and exit propagation makes every workflow route executable.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Propagating `DevPush` `"lock-wait"` into `/bkit-ship` or **Failure Path** workflow prose (`bkit-ship.md`, `workflows fail`, `workflows close --flush`) | `#981` scopes close-to-land resume and `branches land` exit routing for `/bkit-design` and `/bkit-plan` only; `workflows.ts` (`landFailedRecord`, `shipClose`) handles `"lock-wait"` minimally to preserve current contracts | Separate follow-up issue if `/bkit-ship` or **Failure Path** should also route exit `81` |
| Post-close Owner Answers defects in `bkit-design.md` Step 12 sub-step 8 and `bkit-plan.md` Step 8 sub-step 8 (`1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-532`, `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554`, `1008-plan-design-owner-challenge-low-bkit-core-engine-commands-workflow-tracker-ts-1703`) | Post-close Owner Answers run on `dev` after `branches land` has already finished and do not affect close-to-land resume or `branches land` exit routing | Existing open `docs/deferrals.jsonl` rows (`low-severity`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Local landing target with design / plan local close | `#937` — https://github.com/cbartens/bkit/issues/937 | `bkit-design.md` Step 12, `bkit-plan.md` Step 8, `branches.ts` (`landVerb`) | Keep separate; owner-approved sequencing lands `#981` first so `#937` rebases onto this clean seam. |
| Owner Answers post on Run 2 when `branches land` skipped fast-forwarding local `dev` binds to Run 1's `status.jsonl` | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-532` | `bkit-design.md` Step 12 sub-step 8 and `bkit-plan.md` Step 8 sub-step 8 | Keep deferred (`low-severity`); touches post-close Owner Answers rather than the close-to-land resume and `branches land` exit routes. |
| After `tests plan-check` fails twice in `bkit-plan.md` Step 8 Owner Answers, stop route says "commit nothing" without explicitly skipping the tracker comment bullet | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554` | `bkit-plan.md` Step 8 sub-step 8 | Keep deferred (`low-severity`); isolated to Owner Answers check failure prose. |
| Owner Answers tracker comment deduplication when the owner answers Q1 with A, then B, then A again | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-engine-commands-workflow-tracker-ts-1703` | `bkit-design.md` Step 12 sub-step 8 and `bkit-plan.md` Step 8 sub-step 8 | Keep deferred (`low-severity`); isolated to post-close tracker comment hashing in `tracker.ts`. |
| Manual live-run verification across local direct-push (mode 1) and cloud PR (mode 3) close paths | `docs/deferrals.jsonl` key `341-live-run-verification-mode-1-and-mode-3` | `/bkit-design` and `/bkit-plan` Close Workflow paths | Keep separate (`TRIAGED` manual post-merge verification); automated integration tests cover local git and PR-fallback shapes here. |
| Pre-push timeout flakes in `land.test.ts` (`pushToDev` cases) | `docs/failures.jsonl` keys `.bkit/core/engine/commands/land.test.ts pushToDev > *` | `.bkit/core/engine/commands/land.ts` | Keep separate; pre-push load timeouts belong to test-timeout/fixture tuning, not `branches land` routing. |
| Orchestrator table role names in `.bkit/prompts.md` | `docs/failures.jsonl` key `prompts-orchestrator-table-role-names-agent-work` | `.bkit/core/workflows/bkit-design.md` and `bkit-plan.md` role references in `.bkit/prompts.md` | Keep separate; tracked under `#905`. |
| Multi-line clause support in `.bkit/instructions.md` | `docs/failures.jsonl` key `structured-result-file-clause-many-instructions-one-bullet` | `.bkit/instructions.md` clause store modified in TASK 6 | Keep separate; requires multi-line clause architecture and owner decision. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Existing git subprocess calls in `branches.ts`, `workflows.ts`, and `status.ts` continue to pass ref and path arguments via `runGit` / `spawnSync` argv arrays (`docs/security.md` § Shell Injection) and leave private outbox permissions unchanged (`docs/security.md` § Workflow comment ownership).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (only minor/dev updates on `vitest`, `oxlint`, `prettier`, `lint-staged`, `@types/node`, `vite`; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/commands/land.ts`, `.bkit/core/workflows/`, and `docs/capabilities.md`; every change extends existing owners (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, doc, and test files in the worktree is confirmed; all 3 prior open questions from `#981` were settled by the owner in the 2026-12-01 prep comment.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`384-status-hole-detector-derives-expected-set-from-source-md`, `467-bkit-noun-verb-commands-json-stdout-exit-codes`, `467-compliance-graded-inside-workflows-close`, `d24-close-guard-scan-must-match-all-5-github-skip-tokens`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`). Note: `plan-related-issues.md` reported tracker search unavailable during step setup, and `related-failures.md` was windowed at 4 of 13 lines (9 remaining failure rows unread in that snapshot).
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/capabilities.md`, and `docs/components.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#981` has zero v6.3 blockers and lands before `#937`).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — no new JSONL ledger kind or persistent store; `status resume`, `workflows start`, and `branches land` extend transient CLI stdout fields only, preserving `status.jsonl` schema compatibility.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI mechanics stay in `.bkit/core/engine/commands/`, workflow sources in `.bkit/core/workflows/`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — logs keep existing `[bkit-branches]`, `[bkit-workflows]`, and `[bkit-roadmap]` stderr prefixes, `completeness` rows stay valid (`readCompleteness` untouched by post-close resume), and `docs/observability.md` updates `[bkit-roadmap]` (`tests lock held`) and `branches land` `warning` diagnostics.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` § Autonomous phase-close prerequisites — direct-push and PR squash-merge landing semantics and `bkit [skip ci]` commit subjects remain unchanged.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI stderr and tracker comments.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — engine command vs workflow mirror boundaries | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest tiers, canonical sources | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — subprocess argv safety and outbox handling | `docs/security.md` § Input validation, § Shell Injection, § Workflow comment ownership | covered | None. |
| Testing | `docs/testing.md` | yes — Unit vs Integration tier selection and runners | `docs/testing.md` § Tiers this project has, § Where tests live, § Which tier does a behaviour need? | covered | None. |
| Observability | `docs/observability.md` | yes — `[bkit-*]` prefixes, `completeness`, `close-transport`, roadmap mirror skip reasons, and non-blocking `branches land` warnings | `docs/observability.md` § Log Format, § `[bkit-status-holes]` prefix, § `[bkit-roadmap]` prefix | covered | Update `docs/observability.md` in TASK 4 to add `tests lock held` to `[bkit-roadmap]` skip reasons and note `branches land` exit `18`/`19` `warning` diagnostics. |
| Deployments | `docs/deployments.md` | yes — design/plan autonomous close prerequisites | `docs/deployments.md` § Autonomous phase-close prerequisites | covered | None. |
| Data schema | `docs/data-schema.md` | yes — `status.jsonl` and outbox record contracts | `docs/data-schema.md` § Checkout records, § Private outbox records; `.bkit/jsonl.md` | covered | None. |
| Capabilities & Components | `docs/capabilities.md` | yes — single-owner capability and workflow breakdown check | `docs/capabilities.md` § Register; `docs/components.md` § Primary workflows | covered | None. |
| Workflows, instructions & CLI catalogs | `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/instructions.md` | yes — Close Workflow, Resume, Locks, shared clauses, text ceiling, and `branches land` / `status resume` / `workflows start` specs | `.bkit/core/.bkit/workflows.md` § Tracker Blocks, `.bkit/core/.bkit/cli.md` § Workflow commands, `.bkit/instructions.md` § Clauses & § Local Instructions, `.bkit/authoring.md` § Workflows Only | covered | Update `.bkit/instructions.md` (`pnpm instructions:sync`), `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`), and `none`-tracker render snapshots in TASK 6 while keeping `.bkit/core/workflows/*.md` word-neutral against `scripts/gate/bkit-text-ceiling.json`. |
| UI Design | `docs/design.md` | no — CLI and Markdown workflow change with no UI | `none` | none | None. |
| Setup & Noise | `docs/setup.md`, `docs/noise.md` | no — no local setup prerequisites or signal-mute changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database tables; persistent state lives in checkout JSONL ledgers and Git-common `bkit-outbox` files (`docs/data-schema.md`). No persistent JSONL row format changes: unlanded-close detection reads existing `workflow-done` and `close-transport` rows in `status.jsonl` plus Git refs on `origin/dev`, and adds transient CLI output fields (`pendingLand`, `finalReturn` on `workflows start`; `pendingLand` on `status resume`; `warning` on `branches land` exits `18`/`19`).

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-started`, `step-done`, `completeness`, `workflow-done`, `runtime-resolved`, `close-transport`), `.bkit/stats.jsonl` (for `close-telemetry.md` replay), `{SESSION_DIR}/issue-facts.json`.
- **Output (Write):** `{OUTBOX}/close-telemetry.md` and `{OUTBOX}/close-artifacts.md` (existing outbox artifacts refreshed on unlanded-close resume).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Unlanded-close detection and resume target resolution | `.bkit/core/engine/commands/workflow/step-table.ts` | `git grep -l "resumePoint" .bkit/`, `git grep -n "close-transport" .bkit/core/engine/`, `docs/capabilities.md` | `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts` and `resume` verb in `.bkit/core/engine/commands/workflow/status.ts` — compute active-run resume step, missing closed-but-unlanded `design`/`plan` check | EXTEND | Add shared `isUnlandedClose` predicate (`runs.at(-1)` `workflow-done` without `close-transport`, local canonical doc present, `origin/dev` doc/exact-row check) in `status.ts` and `pendingLand` output on `ResumePoint` / `status resume`. |
| Preserving closed run state, outbox telemetry, `finalReturn`, and replay idempotency | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "workflows start\|closeWorkflow\|promoteVerb" .bkit/core/engine/`, `docs/capabilities.md` | `workflowsCommand` (`start`), `closeWorkflow`, `promoteVerb` in `workflows.ts` — handle `IN_PROGRESS` resume and close artifacts, missing `pendingLand` preservation and replay idempotency | EXTEND | Extend `workflows start` to treat `pendingLand` (`design`/`plan` only) as resumed without writing status rows while refreshing `{OUTBOX}/close-telemetry.md` and `finalReturn`, and make `closeWorkflow` / `promoteVerb` idempotent replays on unlanded closed runs. |
| Mint-mode FID continuation and clean worktree resume before `branches land` | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "freeFid" .bkit/core/engine/commands/workflow/fids.ts`, `git grep -n "recordRebase" .bkit/core/engine/commands/workflow/worktrees.ts`, read `locks.ts` | `freeFid` in `fids.ts` and `worktreesCommand` (`setup`) in `worktrees.ts` — reuse `IN_PROGRESS` FIDs and rebase resumed worktrees, missing `.worktrees/{name}` inspection and `isUnlandedClose` rebase skip | EXTEND | Extend `freeFid` in `fids.ts` to inspect `.worktrees/{name}` and reuse `isUnlandedClose` FIDs, and skip resume rebase + `recordRebase` in `worktrees.ts` when `isUnlandedClose` holds so `status.jsonl` stays clean. |
| Backward-compatible tests-lock wait seam, safe `releaseLock`, and exhaustive `DevPush` propagation | `.bkit/core/engine/commands/land.ts` | `git grep -n "pushToDev" .bkit/core/engine/`, `git grep -n "runPushGate" .bkit/core/engine/`, `git grep -n "releaseLock" .bkit/core/engine/` | `runPushGate` in `ci/push-gate.ts`, `releaseLock` in `locks.ts`, `pushToDev` in `land.ts`, plus `roadmap.ts`, `workflows.ts`, and `branches.ts` callers — missing `lock-wait` discrimination and `fs.rmSync` `try/catch` | EXTEND | Add `runPushGateDetailed` in `push-gate.ts`, catch `fs.rmSync` errors in `locks.ts` `releaseLock`, add `{ kind: "lock-wait" }` to `DevPush` in `land.ts`, and handle `"lock-wait"` across all five `pushToDev` callers (`branches.ts`, `roadmap.ts`, `workflows.ts`). |
| `branches land` exit `18`/`19` stdout emission, lock release, and exit `81` propagation | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "EXIT_LANDED_UNVERIFIED\|EXIT_LOCK_LEFT\|pushBranch" .bkit/core/engine/` | `landVerb`, `landDirect`, `landPr`, `mergeDevIntoPrBranch`, `pushOwnCommits` in `branches.ts` — implement close landing, missing stdout emit + lock release on `18`/`19`, post-merge `fetchDev` -> `18`, and `81` propagation | EXTEND | Emit landed payload + combined `warning` and release lock before returning `18`/`19` in `landVerb`, map post-merge `fetchDev` failure in `landPr` to `18`, and propagate `EXIT.AGENT_WAIT` (`81`) across `landDirect`, `landPr`, `mergeDevIntoPrBranch`, and `pushOwnCommits`. |
| Byte-aligned Close Workflow resume, exit routing, instruction sync, and snapshots | `.bkit/core/workflows/bkit-design.md` | `git grep -n "branches land" .bkit/core/workflows/`, `pnpm instructions:show --file bkit-design.md` | `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/` — carry Step 2 and Close Workflow blocks and standing instruction clauses | EXTEND | Update `**Resume:**`, `**Locks:**`, Step 2 sub-step 3, Close Workflow, and Gate 12/8 in `bkit-design.md` and `bkit-plan.md` word-neutrally in lockstep, sync `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `none`-tracker snapshots, `dist/`, and host mirrors. |

## Architecture & Component Changes

Changes span the workflow engine (`step-table.ts`, `status.ts`, `workflows.ts`, `fids.ts`, `worktrees.ts`, `ci/push-gate.ts`, `locks.ts`, `land.ts`, `roadmap.ts`, `branches.ts`), observability docs (`docs/observability.md`), the two docs-phase workflow definitions (`bkit-design.md`, `bkit-plan.md`), the standing instruction store (`.bkit/instructions.md`), and their CLI/workflow catalogs, render snapshots, `dist/` bundle, and generated host mirrors.

**Ledger rows:** `981-unlanded-close-resume-and-land-exit-routing`

### Database Migrations

None.

### Workflow Engine & Definitions

Summary: Detect closed-but-unlanded `design` and `plan` runs in the engine so `worktrees setup`, `workflows start`, `status resume`, and `fids resolve` preserve the closed run and resume directly at `branches land` without rebasing or duplicating close rows or commits; surface tests-lock waits across `runPushGateDetailed` and all five `pushToDev` callers, catch `fs.rmSync` errors in `releaseLock`, emit `canonicalRef` and `warning` (releasing the workflow lock) on `branches land` exits `18` and `19`, propagate exit `81` across PR and direct landings, and align `bkit-design.md`, `bkit-plan.md`, `.bkit/instructions.md`, snapshots, and catalogs within the workflow text ceiling.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/step-table.ts` exists.
- Add `pendingLand: boolean` to `ResumePoint` and accept an `unlandedClose?: boolean` option in `resumePoint`: when `workflow` is `design` or `plan` and `unlandedClose` is `true`, return the workflow's Close Workflow step (`design-close-workflow` Step 12 / `plan-close-workflow` Step 8) with `after: "{workflow}-close-workflow"`, `active: true`, and `pendingLand: true`; otherwise `pendingLand: false`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/status.ts` exists.
- Export an `isUnlandedClose(file, workflow)` helper pinned to `runs.at(-1)` (not `lastRun(runs, workflow)`): returns `false` (never throwing `EXIT_NO_STATUS`) when `file` is absent, contains malformed NDJSON, or lies outside `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (matching lenient callers `freeFid` and `worktrees setup`); returns `true` only when `workflow` is `"design"` or `"plan"`, the latest run in `file` matches `workflow` with `status === "DONE"` (`workflow-done`) and no subsequent `close-transport` row, the canonical document `docs/plans/{YYYYMM}/{FID}-{workflow}.md` exists in the local checkout tree holding `file` (preventing exit-`17` loops when a previously landed doc was removed on `dev`), and either `origin/dev` does not exist in git, `origin/dev:docs/plans/{YYYYMM}/{FID}-{workflow}.md` is absent, or `origin/dev:docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` lacks that exact `workflow-done` row (`workflow`, `at`, `parentSha`). Wire `isUnlandedClose` into `bkit status resume` and declare `pendingLand` in its `output` spec.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists.
- In `workflowsCommand` (`start`): guard `pendingLand = (workflow === "design" || workflow === "plan") && isUnlandedClose(file, workflow)`, declare `pendingLand` and `finalReturn` in `start.output`, and accept optional `--outbox` and `--warning` flags (deriving `{OUTBOX}` via `path.join(outboxRoot(where.root), fid)` when `--outbox` and `--session-dir` are omitted). When `pendingLand` is `true`, set `resumed = true`, skip appending `workflow-started` and `session` rows so `status.jsonl` and its stored `completeness` verdict remain untouched and clean in the worktree, write `{OUTBOX}/close-telemetry.md` from `.bkit/stats.jsonl`, build `finalReturn` from `docs/plans/{YYYYMM}/logs/{FID}/{workflow}-summary.md` (falling back cleanly if `{workflow}-summary.md` is missing instead of throwing exit `13`, prepending `--warning` when passed, including the open-questions `--suggest` prompt when `## Open Questions` holds items, `{SESSION_DIR}/issue-facts.json`, and tips), remove `{SESSION_DIR}`, and emit `pendingLand: true` plus `finalReturn`; otherwise emit `pendingLand: false`.
- In `closeWorkflow` and `promoteVerb`: make re-entry on an already-closed unlanded `design` or `plan` run an idempotent replay (write no duplicate `step-done`, `completeness`, `workflow-done`, or `stats.jsonl` rows and make no extra commit; refresh outbox files and return the existing close metadata).
- In `landFailedRecord` and `shipClose`: add explicit `case "lock-wait":` branches on `pushToDev` results (`stop(EXIT_PUSH_FAILED, ...)` in `landFailedRecord` and `{ code: EXIT_PUSH_FAILED, out }` with log message in `shipClose`) so `DevPush` stays exhaustively handled across all callers while preserving current **Failure Path** and `/bkit-ship` contracts.

#### [MODIFY] `.bkit/core/engine/commands/workflow/fids.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/fids.ts` exists.
- Update `freeFid` so when checking candidate month buckets under each `root`, it inspects `path.join(root, ".worktrees", name, statusRelPath(month, name))` before `path.join(root, statusRelPath(month, name))` (matching `locks.ts` worktree layout, where `{REPO_ROOT}` holds `.lock` only and `.worktrees/{FID}` holds `status.jsonl` and the canonical doc), reusing a minted `FID` when its latest run is `IN_PROGRESS` or `isUnlandedClose(statusFile, workflow)` instead of advancing to `-b`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/worktrees.ts` exists.
- In `worktreesCommand` (`setup`): when `mode === "resumed"` and `DOCS_ONLY_WORKFLOWS.includes(workflow)`, check `isUnlandedClose(path.join(logDir, "status.jsonl"), workflow)` alongside the existing `workflow === "debug"` guard and skip the resume fetch/rebase and `recordRebase` when `true`, so `status.jsonl` never gains an uncommitted `engine-action` (`rebase`) row when `origin/dev` advances before `branches land`.

#### [MODIFY] `.bkit/core/engine/commands/ci/push-gate.ts`

- **Existence Check:** `.bkit/core/engine/commands/ci/push-gate.ts` exists.
- Add and export a backward-compatible `runPushGateDetailed(cwd, gate, log): { exitCode: number; lockWait: boolean }` helper (`lockWait: lock.run?.lock === "lock-wait"`), keeping `runPushGate(cwd, gate, log): number` delegating to `runPushGateDetailed(...).exitCode` so `ci.ts`, `workflows.ts` (`gateMerged`), `push-gate.test.ts`, and `bkit ci push-gate` CLI exit codes remain unchanged.

#### [MODIFY] `.bkit/core/engine/commands/workflow/locks.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/locks.ts` exists.
- In `releaseLock`: wrap `fs.rmSync(file, { force: true })` in `try/catch` so `EACCES` / `EPERM` (such as a read-only parent directory) sets `caught = true` and returns `{ ...result, existed: true, released: !left && !caught, removeFailed: left || caught }` instead of throwing an uncaught exception.

#### [MODIFY] `.bkit/core/engine/commands/land.ts`

- **Existence Check:** `.bkit/core/engine/commands/land.ts` exists.
- Add `{ kind: "lock-wait" }` to `DevPush` and update `checkLanding` / `pushToDev` (using `runPushGateDetailed`) so a tests-lock wait during the throwaway landing gate returns `{ kind: "lock-wait" }` immediately without consuming `LAND_ATTEMPTS` or reporting a gate failure.

#### [MODIFY] `.bkit/core/engine/commands/workflow/roadmap.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/roadmap.ts` exists.
- In `mirror`: handle `case "lock-wait":` on `pushToDev` fail-open via `return done(false, "tests lock held")`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- In `pushOwnCommits`, `landDirect`, `landPr`, and `mergeDevIntoPrBranch`: when `pushToDev` returns `{ kind: "lock-wait" }` or `pushBranch` returns `pushed.code === EXIT.AGENT_WAIT` (`81`), propagate `EXIT.AGENT_WAIT` (`81`) cleanly (`notPushed(EXIT.AGENT_WAIT)` in `pushOwnCommits`, `Stop(EXIT.AGENT_WAIT, ...)` / `return EXIT.AGENT_WAIT` in `landDirect`, `mergeDevIntoPrBranch`, and `landPr`) instead of collapsing into `EXIT_PUSH_FAILED` (`8`), keeping shared exit `81` out of verb-owned `exitCodes` (`3..79`) while documenting it in `branches land` help text.
- In `landPr`: if `fetchDev(root)` fails _after_ the PR has already merged (`branches.ts:3234-3235`), return the landed PR record with a `postMergeFetchFailed` flag so `landVerb` emits `canonicalRef: UPSTREAM` and `warning` and exits `EXIT_LANDED_UNVERIFIED` (`18`) rather than throwing pre-land `EXIT_LAND_STOPPED` (`17`).
- In `landVerb`: when `postMergeFetchFailed` stays unresolved after `landVerb`'s fetch retry (so `landed.sha` is absent locally and `origin/dev` is stale), guard remote-object reads (`readStatusRowsAt(status, landed.sha)`, `canonicalDocs`, `bodySkipToken`, `notOnDev`) so `readStatusRowsAt` cannot throw `CommandError(EXIT_NO_STATUS = 3)` and crash `landVerb` with empty stdout and `.lock` unreleased; set `scanResult = "error"` and record the post-merge fetch warning. Otherwise evaluate post-land audit checks (`bodySkipToken` setting `scanResult = "error"` when `token === undefined`, `crossCheckRows`, `missing`, `notLanded`) into the audit warning list rather than throwing before cleanup and lock release. Preserve `.worktrees/{fid}` and `{branch}` whenever `missing`, `notLanded`, or `postMergeFetchFailed` is present, always run `releaseLock`, combine audit warnings and `"Lock removal failed"` into `warning: string | null` when both `18` and `19` loose ends co-occur (returning `18` when any audit warning is present, else `19` on lock-left, else `0`), emit `{ shape, transport, landedSha, prNumber, canonicalRef: UPSTREAM, scanResult, pushAttempts, localDev, worktree, warning }` via `ctx.emit`, and update `land.output` (`warning` and `scanResult`).

#### [MODIFY] `docs/observability.md`

- **Existence Check:** `docs/observability.md` exists.
- Add `tests lock held` to the `[bkit-roadmap]` fail-open `{reason}` list and note non-blocking `branches land` exit `18`/`19` `warning` diagnostics alongside `[bkit-branches]`.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** `.bkit/core/workflows/bkit-design.md` exists.
- Update `**Resume:**` and `**Locks:**` Contract bullets for `pendingLand` resume and exit-`19` post-land lock warning.
- In Step 2 sub-step 3, wrap the conditional no-issue `--warning="<that warning>"` bullet in `<!-- bkit:tracker true start -->` / `<!-- bkit:tracker true end -->` (so it does not leak into `bkit-design.none.txt` and `bkit-plan.none.txt`), ensure Step 2 prose either omits the literal verb name `workflows start` or includes `--session-dir=` (satisfying `catalog-parity.test.ts`), split the fenced start invocation ahead of `runtime row`, gate `runtime row` on `PENDING_LAND` != `true` so `status.jsonl` stays untouched on `PENDING_LAND` = `true`, keep `runtime row` ordered before the first `"runtime assert"` substring after Step 1 (satisfying `runtime-prose-audit.test.ts`), hold `pendingLand` as `PENDING_LAND` and `finalReturn` as `FINAL_RETURN`, and route after the fence so `PENDING_LAND` = `true` skips sub-steps 4–5 (and Gate 2's `steps finish` check) straight to **Resume** → Step 12.
- In Step 12 (`Close Workflow`), widen `**Run only if**` with `**or** PENDING_LAND = true`, jump past sub-step 1 to `branches land` when `PENDING_LAND` = `true`, list explicit routes on `branches land` for exit `0`, exit `18` **or** `19` (hold `canonicalRef` as `CANONICAL_REF` and `warning` as `LAND_WARNING`, record `LAND_EXIT` = `18` or `19`, surface `LAND_WARNING` and prepend to `FINAL_RETURN`, continue without **Failure Path**), exit `80` (`stage` = `open` and `stage` = `merge`), exit `81` (end turn, re-run block), and exits `8` / `10` / `17` / **Else** (nothing landed → **Failure Path**). In Gate 12, add an explicit exit-`18` fallback: when `LAND_EXIT` = `18` left `origin/dev` unfetched or unverified (where `steps gate --ref=origin/dev` would exit `3` / `EXIT_NO_STATUS`), run `steps gate` against the local worktree `status.jsonl` without `--ref=origin/dev` (or `--ref=HEAD` in `{WORKTREE_PATH}`) so an already-merged PR never enters **Failure Path**, and clarify Gate 12's worktree checkbox when exit `18` keeps unlanded work. Keep net workflow word count neutral against `scripts/gate/bkit-text-ceiling.json` (`workflows.ceiling: 57135`).

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** `.bkit/core/workflows/bkit-plan.md` exists.
- Apply the exact byte-aligned `**Resume:**`, `**Locks:**`, Step 2 sub-step 3 (including the `<!-- bkit:tracker true start/end -->` guard on `--warning` and `catalog-parity.test.ts` compliance), Step 8 (`Close Workflow`), and Gate 8 (including the `LAND_EXIT` = `18` local-worktree `steps gate` fallback) changes matching `bkit-design.md`, keeping total `.bkit/core/workflows/*.md` word count neutral (`57135`).

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** `.bkit/instructions.md` exists.
- Keep `workflow-summary-only` in `## Clauses` narrowed to its 2 remaining carriers (`bkit-build.md:1328` and `bkit-design.md:540` Step 11 — Suggest Plans, which stays unchanged), add a new 2-carrier design/plan Close Workflow guard clause (`**Run only if** \`SUMMARY_VERDICT\` = PASS **or** CONCERNS **or** \`PENDING_LAND\` = true.`) alongside it, update `workflow-resume`and`workflow-locks`, and update `## Local Instructions`for`bkit-design`, `bkit-plan`, and `.bkit/workflows.md`, then run `pnpm instructions:sync`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** `.bkit/core/.bkit/workflows.md` exists.
- Update the **Resume**, **Locks**, and design/plan Close Workflow notes to document `pendingLand` resume at `branches land` and the full `branches land` exit-code routing (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`).

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** `.bkit/core/.bkit/cli.md` exists.
- Regenerate the command reference block with `pnpm cli:sync` so `workflows start`, `status resume`, and `branches land` flags, output keys, and exit codes stay in sync, update `.bkit/core/engine/render/__snapshots__/bkit-{design,plan}.none.txt` via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, rebuild `dist/` (`pnpm build`), and refresh installed host mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`).

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt` exists.
- Update rendered `none`-tracker snapshot for `bkit-design.md` via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`.

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`

- **Existence Check:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt` exists.
- Update rendered `none`-tracker snapshot for `bkit-plan.md` via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `981-unlanded-close-resume-and-land-exit-routing` recording the `status.jsonl` + `origin/dev` unlanded-close detection and `branches land` exit routing contract. |
| `docs/observability.md` | Add `tests lock held` to `[bkit-roadmap]` dev-side mirror skip reasons and document `branches land` exit `18`/`19` `warning` diagnostics in TASK 4. |
| `.bkit/instructions.md` | Sync shared clauses (`workflow-resume`, `workflow-locks`, `workflow-summary-only` narrowed to `bkit-build` + `bkit-design` Step 11 plus new 2-carrier design/plan Close Workflow guard clause) and `## Local Instructions` for `bkit-design`, `bkit-plan`, and `.bkit/workflows.md` via `pnpm instructions:sync` in TASK 6. |
| `.bkit/core/.bkit/workflows.md` | Document `pendingLand` resume to `branches land` and explicit `branches land` exit routes (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`) for `/bkit-design` and `/bkit-plan` (mirrored to `.bkit/workflows.md` via `upgrade`) in TASK 6. |
| `.bkit/core/.bkit/cli.md` | Sync `workflows start`, `status resume`, and `branches land` CLI help/output tables via `pnpm cli:sync` (mirrored to `.bkit/cli.md` via `upgrade`) in TASK 6. |

## Rollback Strategy

Code-only — `git revert` sufficient (reverting the squash commit restores engine source, `dist/`, workflow definitions, instruction store, catalog docs, snapshots, and rendered host mirrors together with no data migration).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine unlanded-close resume, lock-wait seam, and `branches land` exit contracts

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Detect closed-but-unlanded `design` and `plan` runs in `step-table.ts`, `status.ts`, and `workflows.ts` (`start`, `closeWorkflow`, `promoteVerb`)
  - **UPDATE:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `pendingLand` to `ResumePoint` and route an unlanded closed `design` or `plan` run to Close Workflow (`design-close-workflow` Step 12 / `plan-close-workflow` Step 8) with `active: true` and `pendingLand: true`
  - **UPDATE:** `readStatusRowsAt` in `.bkit/core/engine/commands/workflow/status.ts`: export `isUnlandedClose(file, workflow)` pinned to `runs.at(-1)` (`design`/`plan` only, returning `false` without throwing `EXIT_NO_STATUS` when `file` is absent, malformed NDJSON, or outside `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, requiring `workflow-done` with no subsequent `close-transport` row, the canonical doc present in the local checkout tree, and `origin/dev` absent or missing the canonical doc or exact `workflow-done` row), and wire `pendingLand` into `bkit status resume`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: guard `pendingLand` to `design`/`plan`, add `pendingLand` and `finalReturn` to `start.output` plus optional `--outbox` and `--warning` flags (deriving `{OUTBOX}` via `outboxRoot` when omitted), preserve `status.jsonl` untouched on `pendingLand` while writing `{OUTBOX}/close-telemetry.md`, building `finalReturn` with safe missing-summary fallback and `--warning` pass-through, and removing `{SESSION_DIR}`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: make re-entry on an already-closed unlanded `design` or `plan` run an idempotent replay without duplicate `step-done`, `completeness`, `workflow-done`, or `.bkit/stats.jsonl` rows or extra commits
  - **UPDATE:** `promoteVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: make re-entry on an already-closed unlanded `design` or `plan` run an idempotent replay
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: add unit tests for `status resume` on closed `design` and `plan` runs without `close-transport`, with `close-transport`, with a missing local canonical doc, and `isUnlandedClose` returning `false` without throwing on missing, malformed, or out-of-tree status files
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add unit tests for `workflows start` across unlanded Run 1, landed Run 1 starting Run 2 (`pendingLand: false`), unlanded Run 2 re-design/re-plan, and idempotent `workflows close` / `workflows promote` replay
  - **READ:** `docs/architecture.md`: CLI engine and ledger ownership boundaries
  - **READ:** `docs/testing.md`: Vitest unit test conventions and temporary git repository isolation
  - **READ:** `docs/observability.md`: `completeness` row validity (`readCompleteness`) and `close-transport` contract
  - **READ:** `docs/data-schema.md`: `status.jsonl` and `bkit-outbox` record contracts
  - **DONE WHEN:** `bkit status resume`, `bkit workflows start`, `bkit workflows close`, and `bkit workflows promote` detect closed-but-unlanded `design` and `plan` runs (requiring local canonical doc presence and returning `false` without throwing on absent/malformed/out-of-tree logs) without appending duplicate status or telemetry rows, and all 8 unit tests in `step-table.test.ts` and `workflows.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resumes a closed design or plan run with no close-transport row at Close Workflow` fails on `status resume` returning Step 1 with `active` false instead of Close Workflow with `pendingLand` true
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `starts fresh at Step 1 once a closed design or plan run records close-transport` fails on `pendingLand` missing from `status resume` output instead of strict false
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `returns pendingLand false when the local canonical doc is absent on a closed log` fails on `status resume` omitting `pendingLand` false or misclassifying a deleted canonical doc as pending land
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `isUnlandedClose returns false without throwing when status.jsonl is absent, malformed NDJSON, or outside docs/plans` fails on `isUnlandedClose` not exported or throwing `EXIT_NO_STATUS` on missing/malformed files
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `resumes an unlanded closed design or plan run in workflows start with pendingLand and finalReturn without appending rows` fails on `workflows start` appending a second `workflow-started` row and omitting `pendingLand` and `finalReturn`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `emits pendingLand false and starts run 2 when the closed design or plan run is already on origin/dev` fails on `workflows start` omitting `pendingLand` false on stdout when opening Run 2
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `resumes a closed re-design run 2 whose updated canonical doc has not landed on origin/dev` fails on `origin/dev` holding Run 1's older doc masking Run 2's unlanded `workflow-done` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `replays workflows close and workflows promote idempotently on an unlanded closed design or plan run` fails on `workflows close` or `workflows promote` writing duplicate `workflow-done` / `step-done` rows or failing on replay

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Preserve unlanded closed runs in mint-mode `fids resolve` (`fids.ts`) and `worktrees setup` (`worktrees.ts`) when `origin/dev` advances
  - **UPDATE:** `freeFid` in `.bkit/core/engine/commands/workflow/fids.ts`: inspect `.worktrees/{name}/docs/plans/{month}/logs/{name}/status.jsonl` before `{root}` and reuse a minted issue-less `FID` when its latest run is `IN_PROGRESS` or `isUnlandedClose`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: skip the resume rebase and `recordRebase` when `mode === "resumed"` and `isUnlandedClose(statusFile, workflow)` holds so `status.jsonl` stays clean in `.worktrees/{FID}`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/fids.test.ts`: add unit test seeding real mint-mode layout (`.lock` in `{REPO_ROOT}`, `status.jsonl` and canonical doc in `.worktrees/{FID}`) to verify `fids resolve` reuses the minted `FID`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: add unit test proving `worktrees setup` skips rebasing and leaves `status.jsonl` clean when resuming an unlanded closed `design` or `plan` worktree after `origin/dev` advances
  - **READ:** `docs/architecture.md`: worktree vs main-checkout state boundaries
  - **READ:** `docs/testing.md`: Vitest unit tests with real temporary git worktrees
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit fids resolve` reuses mint-mode unlanded closed `FID`s without suffixing `-b`, `bkit worktrees setup` leaves `status.jsonl` clean on resumed unlanded closed worktrees after `origin/dev` advances, and both new unit tests in `fids.test.ts` and `worktrees.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `reuses the minted FID in worktree layout when a design or plan run closed without landing` fails on `freeFid` reading only `{REPO_ROOT}` (where only `.lock` exists) and suffixing `-b`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `skips resume rebase and keeps status.jsonl clean on an unlanded closed design or plan worktree` fails on `worktrees setup` rebasing onto advanced `origin/dev` and appending an uncommitted `rebase` row to `status.jsonl`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add backward-compatible `runPushGateDetailed` lock-wait reporting in `push-gate.ts` and harden `releaseLock` against `fs.rmSync` errors in `locks.ts`
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: add and export `runPushGateDetailed(cwd, gate, log): { exitCode: number; lockWait: boolean }` while keeping `runPushGate` returning `number` for existing callers (`ci.ts`, `workflows.ts`, `bkit ci push-gate`)
  - **UPDATE:** `releaseLock` in `.bkit/core/engine/commands/workflow/locks.ts`: wrap `fs.rmSync(file, { force: true })` in `try/catch` so `EACCES` / `EPERM` returns `{ released: false, removeFailed: true }` instead of throwing an uncaught error
  - **UPDATE:** `.bkit/core/engine/commands/ci/push-gate.test.ts`: add unit test verifying `runPushGateDetailed` reports `lockWait: true` on tests-lock wait (exit `75`) while `runPushGate` preserves CLI exit-code parity
  - **UPDATE:** `.bkit/core/engine/commands/workflow/locks.test.ts`: add unit test verifying `releaseLock` catches `fs.rmSync` permission errors and sets `removeFailed: true`
  - **READ:** `docs/architecture.md`: lock and CI gate helper boundaries
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary directories and lock fixtures
  - **DONE WHEN:** `runPushGateDetailed` distinguishes tests-lock wait from gate failure without changing `runPushGate`'s signature, `releaseLock` returns `removeFailed: true` instead of throwing on `EACCES`/`EPERM`, and the new unit tests in `push-gate.test.ts` and `locks.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/ci/push-gate.test.ts` `runPushGateDetailed reports lockWait true on exit 75 tests-lock contention while runPushGate keeps numeric exit parity` fails on `runPushGateDetailed` not existing in `push-gate.ts`
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `releaseLock catches fs.rmSync permission errors and returns removeFailed true` fails on `releaseLock` throwing uncaught `EACCES` instead of returning `removeFailed` true

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Extend `DevPush` with `{ kind: "lock-wait" }` in `land.ts`, update exhaustive `pushToDev` callers (`roadmap.ts`, `workflows.ts`, `branches.ts`), and update `docs/observability.md`
  - **UPDATE:** `pushToDev` in `.bkit/core/engine/commands/land.ts`: add `{ kind: "lock-wait" }` to `DevPush` and update `checkLanding` / `pushToDev` (via `runPushGateDetailed`) to return `{ kind: "lock-wait" }` immediately without consuming `LAND_ATTEMPTS`
  - **UPDATE:** `mirror` in `.bkit/core/engine/commands/workflow/roadmap.ts`: handle `case "lock-wait":` fail-open via `done(false, "tests lock held")`
  - **UPDATE:** `landFailedRecord` in `.bkit/core/engine/commands/workflow/workflows.ts`: handle `case "lock-wait":` explicitly (`stop(EXIT_PUSH_FAILED, ...)`) so `DevPush` remains exhaustive
  - **UPDATE:** `shipClose` in `.bkit/core/engine/commands/workflow/workflows.ts`: handle `case "lock-wait":` explicitly (`{ code: EXIT_PUSH_FAILED, out }` with log line) so `landed` remains exhaustively assigned
  - **UPDATE:** `pushOwnCommits` in `.bkit/core/engine/commands/workflow/branches.ts`: handle `case "lock-wait":` by returning `notPushed(EXIT.AGENT_WAIT)` (and add `case "lock-wait":` in `landDirect`)
  - **UPDATE:** `docs/observability.md`: add `tests lock held` to `[bkit-roadmap]` fail-open `{reason}` values and document `branches land` exit `18`/`19` `warning` diagnostics
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: add unit test proving `pushToDev` returns `{ kind: "lock-wait" }` on first attempt without retrying `LAND_ATTEMPTS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/roadmap.test.ts`: add unit test proving `roadmap mirror` fails open with `skipped: "tests lock held"` on `lock-wait`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add unit test proving `workflows fail` / `ship` close callers handle `pushToDev` `{ kind: "lock-wait" }` cleanly
  - **READ:** `docs/observability.md`: `[bkit-roadmap]` and `[bkit-branches]` log prefix conventions
  - **READ:** `docs/testing.md`: Vitest unit test isolation rules
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `pnpm typecheck` passes across all five `pushToDev` callers, `docs/observability.md` reflects the new `[bkit-roadmap]` reason and `branches land` warning diagnostics, and all 3 new unit tests in `land.test.ts`, `roadmap.test.ts`, and `workflows.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `returns lock-wait immediately without consuming LAND_ATTEMPTS when runPushGateDetailed reports lockWait` fails on `pushToDev` throwing a generic exit-75 gate error instead of returning `{ kind: "lock-wait" }`
    - `.bkit/core/engine/commands/workflow/roadmap.test.ts` `fails open with skipped tests lock held when pushToDev returns lock-wait` fails on `mirror` having no `lock-wait` branch and returning `undefined`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handles pushToDev lock-wait cleanly in landFailedRecord and shipClose` fails on `landFailedRecord` and `shipClose` lacking `lock-wait` handling on `DevPush`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Emit `canonicalRef` and `warning` (with lock release and post-merge fetch warning) on `branches land` exits 18 and 19, and propagate tests-lock wait exit 81 in `branches.ts`
  - **UPDATE:** `landDirect` in `.bkit/core/engine/commands/workflow/branches.ts`: propagate `EXIT.AGENT_WAIT` (`81`) when `pushToDev` returns `{ kind: "lock-wait" }`
  - **UPDATE:** `mergeDevIntoPrBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: propagate `EXIT.AGENT_WAIT` (`81`) when `pushBranch` returns `EXIT.AGENT_WAIT` instead of collapsing into `EXIT_PUSH_FAILED` (`8`)
  - **UPDATE:** `landPr` in `.bkit/core/engine/commands/workflow/branches.ts`: propagate `EXIT.AGENT_WAIT` (`81`) from initial `pushBranch` and `mergeDevIntoPrBranch`, and map post-merge `fetchDev(root)` failure to a landed `postMergeFetchFailed` warning (`EXIT_LANDED_UNVERIFIED = 18`) instead of pre-land `EXIT_LAND_STOPPED` (`17`)
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: guard remote-object reads (`readStatusRowsAt`, `canonicalDocs`, `bodySkipToken`, `notOnDev`) when `postMergeFetchFailed` stays unresolved after `landVerb`'s fetch retry (preventing `CommandError(EXIT_NO_STATUS = 3)` crashes when `landed.sha` is absent locally, setting `scanResult = "error"`, recording the post-merge fetch warning, retaining `.worktrees/{fid}` and `{branch}`, releasing `.lock`, emitting `canonicalRef: UPSTREAM` and `warning`, and exiting `18`); otherwise collect post-land audit loose ends (`bodySkipToken` with `scanResult = "error"` on `undefined`, `crossCheckRows`, `missing`, `notLanded`) into warnings without skipping `releaseLock`, retain `.worktrees/{fid}` and `{branch}` when work is unlanded or unverified, combine audit and `"Lock removal failed"` messages into `warning`, emit the full landed payload (`canonicalRef: UPSTREAM`, `warning`, `scanResult`, `worktree`, `localDev`) before returning `18` or `19`, and update `land.output` and help text
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: add 5 unit tests covering exit `18` (audit loose ends + lock release + `scanResult: "error"`), post-merge `fetchDev` failure with missing local `landed.sha` -> exit `18` (no exit `3` crash, `scanResult: "error"`, lock released), exit `19` (lock-left + compound `18`+`19` warning), PR `pushBranch` / `mergeDevIntoPrBranch` / `pushOwnCommits` exit `81`, and `landDirect` `pushToDev` exit `81`
  - **READ:** `docs/architecture.md`: CLI command exit-code (`EXIT.AGENT_WAIT` shared vs verb-owned `3..79`) and lock boundaries
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary repositories and stubbed binaries
  - **READ:** `docs/deployments.md`: autonomous design and plan phase-close direct-push and PR landing paths
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit branches land` emits `canonicalRef: "origin/dev"` and `warning` on exits `18` and `19` (releasing `.lock` on `18` and combining `18`+`19` warnings when both occur), guards remote-object reads so unresolved post-merge `fetchDev` failures exit `18` with `scanResult: "error"` instead of crashing with exit `3`, propagates exit `81` across direct and PR pushes, keeps existing exit `8`/`10`/`17` regression tests green, and all tests in `branches.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `emits canonicalRef and warning and releases the workflow lock on exit 18` fails on `branches land` returning 18 with empty stdout and leaving `.lock` behind
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `maps post-merge fetchDev failure in landPr to exit 18 with canonicalRef and warning` fails on `landPr` returning exit 17 or `landVerb` crashing with `EXIT_NO_STATUS` (3) when `landed.sha` is absent locally after PR merge
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `emits canonicalRef and warning on exit 19 and combines warnings when audit and lock failures co-occur` fails on `branches land` returning 19 with empty stdout and dropping `warning`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 81 when PR close pushBranch, mergeDevIntoPrBranch, or pushOwnCommits waits on the tests lock` fails on `landPr` or `mergeDevIntoPrBranch` collapsing exit 81 into exit 8 (`EXIT_PUSH_FAILED`)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 81 when direct dev landing waits on the tests lock` fails on `landDirect` failing to propagate `pushToDev` `lock-wait` as exit 81

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow parity, instruction/catalog sync, build, and end-to-end verification

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Update `bkit-design.md` and `bkit-plan.md` word-neutrally in lockstep, sync `.bkit/instructions.md`, `.bkit/workflows.md`, `.bkit/cli.md`, render snapshots, `dist/`, and host mirrors
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: update `**Resume:**`, `**Locks:**`, Step 2 sub-step 3 (wrapping the conditional no-issue `--warning` bullet in `<!-- bkit:tracker true start/end -->` so it stays out of `none`-tracker renders, keeping Step 2 prose compliant with `catalog-parity.test.ts` `--session-dir=` line checks, gating `runtime row` on `PENDING_LAND` != `true`, keeping `runtime row` before `"runtime assert"`, and skipping sub-steps 4–5 on `PENDING_LAND` = `true`), Step 12 (`Close Workflow` `**Run only if**`, sub-step 1 skip, and explicit `0`/`8`/`10`/`17`/`18`/`19`/`80`/`81` routes), and Gate 12 (local-worktree `steps gate` fallback without `--ref=origin/dev` when `LAND_EXIT` = `18` left `origin/dev` unfetched/unverified, plus worktree note) while keeping workflow word count neutral (`57135`)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: apply byte-aligned `**Resume:**`, `**Locks:**`, Step 2 sub-step 3 (`<!-- bkit:tracker true start/end -->` guard + `catalog-parity.test.ts` compliance), Step 8 (`Close Workflow`), and Gate 8 (`LAND_EXIT` = `18` local-worktree `steps gate` fallback + worktree note) updates matching `bkit-design.md` within the word-neutral ceiling
  - **UPDATE:** `.bkit/instructions.md`: update `workflow-resume` and `workflow-locks`, keep `workflow-summary-only` in `## Clauses` narrowed to its 2 remaining carriers (`bkit-build.md:1328` and unchanged `bkit-design.md:540` Step 11), add the new 2-carrier design/plan Close Workflow guard clause alongside it, and update `## Local Instructions` for `bkit-design`, `bkit-plan`, and `.bkit/workflows.md`, then run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `pendingLand` resume at `branches land` and the full `branches land` exit table for design and plan closes
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync generated CLI flag/output/exit docs via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: refresh `none`-tracker snapshot via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: refresh `none`-tracker snapshot via `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, then run `pnpm build` (`dist/`) and `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add shape and parity assertions pinning `PENDING_LAND` resume, `Locks` / `Resume` contract bullets, and byte-aligned `0`/`8`/`10`/`17`/`18`/`19`/`80`/`81` `branches land` routes across `bkit-design.md` and `bkit-plan.md`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, and § Docs
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `workflows.ceiling` (`57135`) enforced by `pnpm bkit:text:ceiling check`
  - **READ:** `docs/architecture.md`: canonical source vs rendered host mirror boundaries
  - **READ:** `docs/technology.md`: `dist/` freshness and mirror conventions
  - **READ:** `docs/testing.md`: workflow shape guard rules (assert mechanism and parity)
  - **DEPENDS ON:** 1, 2, 5
  - **DONE WHEN:** `bkit-design.md` and `bkit-plan.md` have byte-aligned close/land resume and exit routes, `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `node dist/cli.js check` exit 0, and `workflow-shape.test.ts`, `runtime-prose-audit.test.ts`, `catalog-parity.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`, and `cli-doc.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan keep byte-aligned close-to-land resume and exit routes for 0, 8, 10, 17, 18, 19, 80, and 81` fails on `bkit-design.md` and `bkit-plan.md` lacking `PENDING_LAND` handling and named routes for exits 8, 10, 17, 18, 19, and 81
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan Locks and Resume contract bullets match unlanded-close resume and exit 19 warning routing` fails on `Locks` still routing a leftover lock after `branches land` to Failure Path and `Resume` omitting `pendingLand`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Prove end-to-end closed-but-unlanded resume (including advanced `origin/dev` and clean worktree teardown) and `branches land` exit 18, 19, and 81 routing in `close-squash.integration.test.ts`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: add integration tests seeding closed-but-not-landed `design` and `plan` runs (advancing `origin/dev` before resume, verifying `worktrees setup` + `workflows start` leave `.worktrees/{FID}` clean, `status resume` reports `pendingLand: true`, and extracted `branches land` lands on `origin/dev` and removes `.worktrees/{FID}`), verifying exits `18` and `19` (via real read-only `.lock` parent directory) emit `canonicalRef` and `warning` without failing the run, and verifying exit `81` re-runs `branches land` cleanly once a held tests lock releases
  - **READ:** `.bkit/core/workflows/bkit-design.md`: Step 2 and Step 12 CLI lines executed by the integration harness
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 2 and Step 8 CLI lines executed by the integration harness
  - **READ:** `docs/testing.md`: integration tier boundaries against real temporary repositories and built `dist/cli.js`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** all 4 new integration scenarios (including clean worktree teardown after `origin/dev` advances and real `EACCES` lock-removal exit `19`) and all existing cases in `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` pass against built `dist/cli.js`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `resumes a closed-but-not-landed design run after origin/dev advances, lands on origin/dev, and removes the worktree` fails on a seeded closed design run rebasing/dirtying `status.jsonl` and opening Run 2 instead of reporting `pendingLand` true and landing Run 1 cleanly
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `resumes a closed-but-not-landed plan run after origin/dev advances, lands on origin/dev, and removes the worktree` fails on a seeded closed plan run rebasing/dirtying `status.jsonl` and opening Run 2 instead of reporting `pendingLand` true and landing Run 1 cleanly
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `routes exits 18 and 19 as landed with canonicalRef and warning and without bkit:failed` fails on exits 18 or 19 crashing or lacking `canonicalRef` or `warning` output from the built CLI
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `re-runs branches land after exit 81 when the tests lock releases and lands cleanly` fails on `branches land` failing instead of exiting 81 while the tests lock is held

<!-- bkit:task 7 end -->

<!-- bkit:group 2 end -->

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

- [ ] **Plan & Ledger Validation:** `node dist/cli.js tests plan-check --plan=docs/plans/202612/981-design-stop-between-plan.md --existence=refuse --ledger-rows --log=docs/plans/202612/logs/981-design-stop-between/plan-update-check.md` passes.
- [ ] **Unit & Audit Tests (`.bkit/core/engine/commands/workflow/{step-table,workflows,fids,worktrees,locks,roadmap,branches}.test.ts`, `.bkit/core/engine/commands/ci/push-gate.test.ts`, `.bkit/core/engine/commands/land.test.ts`, `.bkit/core/engine/audits/workflows/{workflow-shape,runtime-prose-audit,catalog-parity}.test.ts`, `.bkit/core/engine/tools/{instructions,instructions-coverage,instructions-sources,cli-doc}.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, and `.bkit/core/engine/render/trackers.test.ts`):** run each changed or guarded file via `pnpm bkit:test:file` to verify unlanded-close detection, mint-mode FID/worktree handling, `DevPush` lock-wait propagation across all callers, `releaseLock` error handling, `branches land` exit `0`/`8`/`10`/`17`/`18`/`19`/`80`/`81` handling, instruction store sync, CLI docs, catalog parity, text ceiling, snapshots, and `bkit-design.md` / `bkit-plan.md` parity.
- [ ] **Integration Tests (`.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`):** run via `pnpm bkit:test:file .bkit/core/engine/audits/workflows/close-squash.integration.test.ts` after `pnpm build` to verify seeded closed-but-unlanded resume (after `origin/dev` advances, with clean worktree removal) and `branches land` exit `18`/`19`/`81` execution against real temporary Git repositories.
- [ ] **Build Configuration, Ceiling & Drift Checks:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/`; `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist`, and `node dist/cli.js check` pass cleanly.
- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `bkit check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Dogfood closed-but-unlanded resume):** In a scratch consumer checkout with a bare `origin` remote, run `node dist/cli.js workflows promote` and `node dist/cli.js workflows close --record-step` on a `feat/1-demo` worktree without running `branches land`, then run `node dist/cli.js workflows start` and `node dist/cli.js status resume` and confirm `pendingLand: true`, `number: 12` (design) / `8` (plan), and a clean single-run `origin/dev` landing via `node dist/cli.js branches land`.
- [ ] **Step 2 (Dogfood exit 18 / 19 warning output):** Make `.lock` read-only (`chmod 500` on its parent directory after landing or simulate `notOnDev` extra commit on `feat/1-demo`), run `node dist/cli.js branches land`, and confirm stdout prints `canonicalRef: origin/dev` and `warning` with exit code `18` or `19`.
