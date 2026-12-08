# Design and Plan Close-to-Land Resume and Exit Routing Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

At the end of `/bkit-design` and `/bkit-plan`, Close Workflow runs `bkit workflows promote` and `bkit workflows close` (marking the run `DONE` and committing the close record on `{BRANCH}` before the squash) and then runs `bkit branches land` (squashing onto `origin/dev` or squash-merging a PR). Today two failure modes exist across that seam:

1. **Lost finished run on mid-close stop:** If a session stops after `workflows close` writes `workflow-done` and before `branches land` lands the canonical document on `origin/dev`, the next invocation sees `status === "DONE"`, opens a brand-new run in `workflows start`, and restarts from Step 3 (`Grill` or `Generate Plan`) instead of resuming at `branches land`.
2. **Misrouted `branches land` exit codes:** Close Workflow only routes exit `0` and exit `80` (`stage` = `open` or `merge`); every other exit enters **Failure Path** and adds `bkit:failed`. Exit `18` (`EXIT_LANDED_UNVERIFIED`) and exit `19` (`EXIT_LOCK_LEFT`) both occur *after* the canonical document is already on `origin/dev` (yet `landVerb` currently emits no `canonicalRef` on stdout and skips lock release on exit `18`), while tests-lock contention inside `landPr`'s `pushBranch` or `pushToDev`'s `runPushGate` is collapsed into exit `8` or `1` instead of returning exit `81` (`EXIT.AGENT_WAIT`) to end the turn and re-run the block.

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

- **WHEN** an operator re-invokes `/bkit-design` or `/bkit-plan` after a run recorded `workflow-done` without `close-transport` (or with its canonical doc absent from `origin/dev`) **→ THEN** `workflows start` and `status resume` preserve the closed run (`pendingLand = true`), skip new setup rows, and jump straight to Close Workflow's `branches land` sub-step.
- **WHEN** `branches land` exits `0` **→ THEN** the canonical document is on `origin/dev`, the workflow lock is released, the tracker moves to review, `workflows links` posts the artifact and telemetry comment, and `FINAL_RETURN` is displayed.
- **IF** `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) or `19` (`EXIT_LOCK_LEFT`) **→ THEN** `branches land` still emits `canonicalRef` and `warning` (and attempts lock release on `18`), and the workflow completes the landed close with the warning surfaced and without entering **Failure Path** or adding `bkit:failed`.
- **IF** `branches land` exits `81` (`EXIT.AGENT_WAIT`) because the tests lock stayed held during the PR-branch push or throwaway landing gate **→ THEN** the orchestrator ends the turn and re-runs the `branches land` block.
- **IF** `branches land` exits `80` (`stage` = `open` or `merge`) **→ THEN** the orchestrator completes the PR open or squash-merge via GitHub MCP and re-runs `branches land` with `--pr` / `--merged-sha`.
- **IF** `branches land` exits `8`, `10`, or `17` (nothing landed on `origin/dev`) **→ THEN** the branch and worktree stay intact and the workflow enters **Failure Path**.

### Concrete Example

**Setup:** Maintainer running `/bkit-design #981` locally (`RUNTIME_WORKTREES=true`, `RUNTIME_DEVPUSHES=true`). Run 1 completes Steps 1–11 and Step 12 sub-step 1 (`workflows promote` + `workflows close --record-step`), committing `docs/plans/202612/981-design-stop-between-design.md` and `workflow-done` on `feat/981-design-stop-between`, then the session terminates before `branches land` runs.

**Steps:**

1. Maintainer invokes `/bkit-design #981` again → Step 1 resolves `FID = 981-design-stop-between` and reclaims the finished workflow lock; Step 2 `worktrees setup` resumes `.worktrees/981-design-stop-between`.
2. Step 2 runs `workflows start`, which sees `workflow-done` on `feat/981-design-stop-between` with `981-design-stop-between-design.md` absent from `origin/dev`, leaves `status.jsonl` untouched (`resumed: true`, `pendingLand: true`), refreshes `{OUTBOX}/close-telemetry.md`, builds `finalReturn`, and removes `{SESSION_DIR}`.
3. `status resume` emits `number: 12`, `step: "design-close-workflow"`, `pendingLand: true` → the orchestrator skips Steps 3–11 and Step 12 sub-step 1, executing `branches land` directly.
4. `branches land` squashes `feat/981-design-stop-between` onto `origin/dev`, fast-forwards local `dev`, removes `.worktrees/981-design-stop-between`, releases the lock, and exits `0` with `canonicalRef: "origin/dev"`; Step 12 posts the close links comment and displays `FINAL_RETURN`.

**Outcome:** `docs/plans/202612/981-design-stop-between-design.md` and Run 1's `status.jsonl` are on `origin/dev` with a single `workflow-started` / `workflow-done` pair, no interview questions were re-asked, and no `bkit:failed` label was applied.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session stops after `workflows close` and before `branches land` (first run, canonical doc absent from `origin/dev`) | `workflows start` and `status resume` report `pendingLand: true` without appending a new `workflow-started` or `step-done` row, and Close Workflow resumes directly at `branches land`. |
| Run 1 already landed via local direct push (`devPushes = true`, where no `close-transport` row is written to `status.jsonl`), and the owner starts a fresh Run 2 | `origin/dev` already holds both the canonical doc and Run 1's `workflow-done` row, so `pendingLand` is `false`; `workflows start` opens Run 2 and starts at Step 3 (`Grill` / `Generate Plan`). |
| Run 2 re-designs or re-plans an already-landed Run 1, finishes `workflows close`, and stops before `branches land` | Although `origin/dev` holds Run 1's older canonical doc, `origin/dev`'s `status.jsonl` lacks Run 2's `workflow-done` row and no `close-transport` row follows it, so Run 2 is detected as `pendingLand: true` and resumes at `branches land`. |
| Issue-less `/bkit-design` or `/bkit-plan` run stops between `workflows close` and `branches land`, then is re-invoked with the same prompt | `freeFid` treats an unlanded closed run like `IN_PROGRESS` and reuses the same minted `FID` instead of suffixing `-b`. |
| `workflows close` or `workflows promote` is invoked again on an already-closed unlanded run | Both act as idempotent replays: no duplicate `step-done`, `completeness`, `workflow-done`, or `.bkit/stats.jsonl` rows and no extra commit are written, while `{OUTBOX}` files and `finalReturn` are returned cleanly. |
| `branches land` exits `18` (`EXIT_LANDED_UNVERIFIED`) because `notOnDev` or post-land body/transport check flagged a loose end | `landVerb` keeps `.worktrees/{FID}` and `{BRANCH}` when files remain unlanded, releases the workflow lock, and emits `canonicalRef: "origin/dev"` plus `warning`; the workflow surfaces the warning, posts close links, and never enters **Failure Path**. |
| `branches land` exits `19` (`EXIT_LOCK_LEFT`) because `.lock` survived `fs.rmSync` after landing and auditing | `landVerb` emits `canonicalRef: "origin/dev"` and `warning: "Lock removal failed"`; the workflow surfaces the warning, finishes Close Workflow, and never enters **Failure Path**. |
| Machine-wide tests lock stays held past the wait budget during `landPr`'s `pushBranch` or `landDirect`'s `runPushGate` | `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) without landing or mutating `origin/dev`; the workflow ends the turn and re-runs the `branches land` block. |
| `branches land` exits `8` (push failed / exhausted), `10` (`git fetch origin dev` failed), or `17` (guard stopped before landing) | Nothing landed on `origin/dev`, `{BRANCH}` and its worktree remain intact, and the workflow routes to **Failure Path**. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `status resume` resumes a closed `design` or `plan` run lacking `close-transport` at Close Workflow (`pendingLand: true`) | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `status resume` returns Step 1 (`active: false`, `pendingLand: false`) once `close-transport` follows `workflow-done` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| `workflows start` on an unlanded closed `design` or `plan` run sets `resumed: true` and `pendingLand: true`, writes `{OUTBOX}/close-telemetry.md` and `finalReturn`, and appends no rows to `status.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` opens a new Run 2 when the prior closed `design` or `plan` run's canonical doc and `workflow-done` row are already on `origin/dev` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` detects an unlanded Run 2 re-design/re-plan even when `origin/dev` still carries Run 1's canonical doc | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows close` and `fids resolve` (`freeFid`) replay idempotently and reuse the minted FID on an unlanded closed `design` or `plan` run | Unit | `.bkit/core/engine/commands/workflow/fids.test.ts` | 1 |
| `branches land` exit `18` (`EXIT_LANDED_UNVERIFIED`) emits `canonicalRef: "origin/dev"` and `warning`, retains the branch/worktree when work is unlanded, and releases the workflow lock | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| `branches land` exit `19` (`EXIT_LOCK_LEFT`) emits `canonicalRef: "origin/dev"` and `warning` when lock removal fails after a verified land | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) when `landPr`'s `pushBranch` waits on the held tests lock | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| `branches land` propagates exit `81` (`EXIT.AGENT_WAIT`) when `landDirect`'s throwaway gate (`runPushGate`) waits on the held tests lock | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| `branches land` exits `8`, `10`, and `17` on push failure, fetch failure, and pre-land guard stops without emitting `canonicalRef` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 2 |
| `bkit-design.md` and `bkit-plan.md` carry byte-aligned `pendingLand` resume handling and explicit routes for `branches land` exits `0`, `8`, `10`, `17`, `18`, `19`, `80`, and `81` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Installed host mirrors and `none`-tracker snapshots stay drift-free after updating `bkit-design.md` and `bkit-plan.md` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| End-to-end seeded closed-but-not-landed `design` run resumes at `branches land` and lands its canonical design and status log on `origin/dev` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 4 |
| End-to-end seeded closed-but-not-landed `plan` run resumes at `branches land` and lands its canonical plan and status log on `origin/dev` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 4 |
| End-to-end Close Workflow execution routes `branches land` exits `18` and `19` as landed with `canonicalRef` and warning and without Failure Path | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 4 |
| End-to-end Close Workflow execution re-runs `branches land` after exit `81` once the tests lock releases and lands cleanly on `origin/dev` | Integration | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes to CLI flags, exit codes, or `status.jsonl` row formats. Additive CLI output keys and workflow placeholders introduced:

- `pendingLand` (`boolean`) on `bkit workflows start` and `bkit status resume` stdout (`PENDING_LAND` in `bkit-design.md` and `bkit-plan.md`): `true` when the latest `design` or `plan` run recorded `workflow-done` without `close-transport` and has not yet landed on `origin/dev`, else `false`.
- `finalReturn` (`string`, conditional) on `bkit workflows start` stdout when `pendingLand` is `true`: carries the closed run's formatted summary and reply suggestions so Close Workflow displays `FINAL_RETURN` after skipping `workflows close`.
- `warning` (`string | null`) on `bkit branches land` stdout (`LAND_WARNING` in `bkit-design.md` and `bkit-plan.md`): populated with the unverified-audit or lock-left detail when returning exit `18` (`EXIT_LANDED_UNVERIFIED`) or exit `19` (`EXIT_LOCK_LEFT`), `null` on exit `0`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (owner-settled on 2026-12-01):** Fix `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` together with byte-aligned close/land blocks → if `bkit-plan.md` had to stay untouched, `/bkit-plan` would retain the exact same lost-run and false-`bkit:failed` defects.
- **Assumption (owner-settled on 2026-12-01):** Keep `workflows close` before `branches land` (before the squash) and resume a closed-but-unlanded run directly at `branches land` by checking `workflow-done` without `close-transport` alongside `origin/dev` canonical-doc and `workflow-done` presence → if #937 instead expected `workflows close` to move after `branches land`, #937 would need to reorder Close Workflow during its rebase.
- **Assumption (owner-settled on 2026-12-01):** Land `#981` before [#937 — Local landing target with design / plan local close](https://github.com/cbartens/bkit/issues/937) so `#937` rebases onto a clean close/land seam → if `#937` landed first, the close/land blocks in `bkit-design.md`, `bkit-plan.md`, and `branches.ts` would conflict and need re-pointing.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Swap the order so `branches land` runs before `workflows close` (Rejected):** In both direct-push and PR close shapes, `workflows close` writes `step-done` (`{workflow}-close-workflow`), `completeness`, `workflow-done`, and `.bkit/stats.jsonl` telemetry onto `{BRANCH}` *before* the squash so they ride the single landed commit onto `dev`, and post-close owner answers rely on that landed `status.jsonl`. Reversing the order breaks `.bkit/workflows.md` § Per-Phase Workflows, duplicates commits on `dev`, and collides with #937.
2. **Check `workflow-done` without `close-transport` alone, ignoring `origin/dev` (Rejected):** In local direct-push mode (`runtimeDevPushes = true`), `branches land` never writes `close-transport` to disk (`onDisk` is `false` so the main checkout stays untouched). When a maintainer later starts a genuine Run 2 re-design or re-plan from `origin/dev`, `status.jsonl` inherited from `origin/dev` contains Run 1's `workflow-done` with no `close-transport`. Verifying `origin/dev` (canonical doc presence plus whether `origin/dev`'s `status.jsonl` already carries that exact `workflow-done` row) separates an unlanded close from an already-landed Run 1 cleanly, while still falling back to `!hasCloseTransport` when `origin/dev` does not exist (standalone unit logs).
3. **Add prose-only routes for exits `18`, `19`, and `81` without updating `branches.ts` / `land.ts` (Rejected):** Today `landVerb` throws `Stop(18)` and `Stop(19)` before calling `ctx.emit`, leaving `{CANONICAL_REF}` empty for `workflows links` and skipping `releaseLock` on exit `18`, while `landPr` and `checkLanding` swallow tests-lock wait codes into exit `8` and exit `1` instead of returning `81`. Fixing the engine emission and exit propagation makes every workflow route executable.

## Out of Scope

None.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Local landing target with design / plan local close | `#937` — https://github.com/cbartens/bkit/issues/937 | `bkit-design.md` Step 12, `bkit-plan.md` Step 8, `branches.ts` (`landVerb`) | Keep separate; owner-approved sequencing lands `#981` first so `#937` rebases onto this clean seam. |
| Owner Answers post on Run 2 when `branches land` skipped fast-forwarding local `dev` binds to Run 1's `status.jsonl` | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-532` | `bkit-design.md` Step 12 sub-step 8 and `bkit-plan.md` Step 8 sub-step 8 | Keep deferred (`low-severity`); touches post-close Owner Answers rather than the close-to-land resume and `branches land` exit routes. |
| After `tests plan-check` fails twice in `bkit-plan.md` Step 8 Owner Answers, stop route says "commit nothing" without explicitly skipping the tracker comment bullet | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554` | `bkit-plan.md` Step 8 sub-step 8 | Keep deferred (`low-severity`); isolated to Owner Answers check failure prose. |
| Pre-push timeout flakes in `land.test.ts` (`pushToDev` cases) | `docs/failures.jsonl` keys `.bkit/core/engine/commands/land.test.ts pushToDev > *` | `.bkit/core/engine/commands/land.ts` | Keep separate; pre-push load timeouts belong to test-timeout/fixture tuning, not `branches land` routing. |

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. Existing git subprocess calls in `branches.ts`, `workflows.ts`, and `status.ts` continue to pass ref and path arguments via `runGit` / `spawnSync` argv arrays (`docs/security.md` § Shell Injection) and leave private outbox permissions unchanged (`docs/security.md` § Workflow comment ownership).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (only minor/dev updates on `vitest`, `oxlint`, `prettier`, `lint-staged`, `@types/node`, `vite`; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/engine/commands/land.ts`, `.bkit/core/workflows/`, and `docs/capabilities.md`; every change extends existing owners (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, doc, and test files in the worktree is confirmed; all 3 prior open questions from `#981` were settled by the owner in the 2026-12-01 prep comment.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`384-status-hole-detector-derives-expected-set-from-source-md`, `467-bkit-noun-verb-commands-json-stdout-exit-codes`, `467-compliance-graded-inside-workflows-close`, `d24-close-guard-scan-must-match-all-5-github-skip-tokens`).
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/capabilities.md`, and `docs/components.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#981` has zero v6.3 blockers and lands before `#937`).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — no new JSONL ledger kind or persistent store; `status resume`, `workflows start`, and `branches land` extend transient CLI stdout fields only, preserving `status.jsonl` schema compatibility.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI mechanics stay in `.bkit/core/engine/commands/`, workflow sources in `.bkit/core/workflows/`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — logs keep existing `[bkit-branches]` and `[bkit-workflows]` stderr prefixes, `completeness` rows stay valid (`readCompleteness` untouched by post-close resume), and `close-transport` / `close-telemetry.md` contracts are preserved.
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
| Observability | `docs/observability.md` | yes — `[bkit-*]` prefixes, `completeness`, `close-transport` | `docs/observability.md` § Log Format, § `[bkit-status-holes]` prefix, § Runtime capability row | covered | None. |
| Deployments | `docs/deployments.md` | yes — design/plan autonomous close prerequisites | `docs/deployments.md` § Autonomous phase-close prerequisites | covered | None. |
| Data schema | `docs/data-schema.md` | yes — `status.jsonl` and outbox record contracts | `docs/data-schema.md` § Checkout records, § Private outbox records; `.bkit/jsonl.md` | covered | None. |
| Capabilities & Components | `docs/capabilities.md` | yes — single-owner capability and workflow breakdown check | `docs/capabilities.md` § Register; `docs/components.md` § Primary workflows | covered | None. |
| Workflows & CLI catalogs | `.bkit/workflows.md`, `.bkit/cli.md` | yes — Close Workflow, Resume, Locks, and `branches land` / `status resume` / `workflows start` specs | `.bkit/core/.bkit/workflows.md` § Tracker Blocks, `.bkit/core/.bkit/cli.md` § Workflow commands, `.bkit/authoring.md` § Workflows Only | covered | Update `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in TASK 3 to reflect `pendingLand` resume and `branches land` exit routes. |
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
| Unlanded-close detection and resume target resolution | `.bkit/core/engine/commands/workflow/step-table.ts` | `git grep -l "resumePoint" .bkit/`, `git grep -n "close-transport" .bkit/core/engine/`, `docs/capabilities.md` | `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts` and `resume` verb in `.bkit/core/engine/commands/workflow/status.ts` — compute active-run resume step, missing closed-but-unlanded `design`/`plan` check | EXTEND | Add shared unlanded-close predicate (`workflow-done` without `close-transport` + `origin/dev` doc/status check) and `pendingLand` output on `ResumePoint` / `status resume`. |
| Preserving closed run state, outbox telemetry, `finalReturn`, and minted FID on resume | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "workflows start\|closeWorkflow\|promoteVerb" .bkit/core/engine/`, `git grep -n "freeFid" .bkit/core/engine/commands/workflow/fids.ts` | `workflowsCommand` (`start`), `closeWorkflow`, `promoteVerb` in `workflows.ts` and `freeFid` in `fids.ts` — handle `IN_PROGRESS` resume and close artifacts, missing `pendingLand` preservation and replay idempotency | EXTEND | Extend `workflows start` to treat `pendingLand` as resumed without writing status rows while refreshing `{OUTBOX}/close-telemetry.md` and `finalReturn`, make `closeWorkflow` / `promoteVerb` idempotent on unlanded closed runs, and extend `freeFid` in `fids.ts`. |
| `branches land` exit `18`/`19` stdout emission, lock release, and exit `81` tests-lock wait propagation | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "EXIT_LANDED_UNVERIFIED\|EXIT_LOCK_LEFT\|pushBranch" .bkit/core/engine/`, read `land.ts` and `ci/push-gate.ts` | `landVerb`, `landPr`, `mergeDevIntoPrBranch` in `branches.ts`, `pushToDev` / `checkLanding` in `land.ts`, `runPushGate` in `ci/push-gate.ts` — implement close landing and lock wrapper, missing stdout emit on `18`/`19` and `81` propagation | EXTEND | Emit landed payload + `warning` and release lock before returning `18`/`19` in `landVerb`, and propagate `EXIT.AGENT_WAIT` (`81`) from `pushBranch` and `runPushGate` / `pushToDev`. |
| Byte-aligned Close Workflow resume and exit routing in Design and Plan workflows | `.bkit/core/workflows/bkit-design.md` | `git grep -n "branches land" .bkit/core/workflows/`, `pnpm instructions:show --file bkit-design.md` | `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` — carry Step 2 and Close Workflow blocks, missing `PENDING_LAND` jump and routes for `8`/`10`/`17`/`18`/`19`/`81` | EXTEND | Update `**Resume:**`, `**Locks:**`, Step 2 sub-step 3, and Close Workflow in both workflow sources in lockstep, plus `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `dist/`, and host mirrors. |

## Architecture & Component Changes

Changes span the workflow engine (`step-table.ts`, `status.ts`, `workflows.ts`, `fids.ts`, `branches.ts`, `land.ts`, `ci/push-gate.ts`), the two docs-phase workflow definitions (`bkit-design.md`, `bkit-plan.md`), and their CLI/workflow catalogs and generated mirrors.

**Ledger rows:** `981-unlanded-close-resume-and-land-exit-routing`

### Database Migrations

None.

### Workflow Engine & Definitions

Summary: Detect closed-but-unlanded `design` and `plan` runs in the engine so `workflows start`, `status resume`, and `fids resolve` preserve the closed run and resume directly at `branches land` without duplicating close rows or commits; emit `canonicalRef` and `warning` (and release the workflow lock) on `branches land` exits `18` and `19`, propagate tests-lock wait exit `81` from both PR-branch pushes and throwaway direct landings, and align `bkit-design.md` and `bkit-plan.md` Close Workflow blocks byte-for-byte.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/step-table.ts` exists.
- Add `pendingLand: boolean` to `ResumePoint` and accept an `unlandedClose?: boolean` option in `resumePoint`: when `workflow` is `design` or `plan` and `unlandedClose` is `true`, return the workflow's Close Workflow step (`design-close-workflow` Step 12 / `plan-close-workflow` Step 8) with `after: "{workflow}-close-workflow"`, `active: true`, and `pendingLand: true`; otherwise `pendingLand: false`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/status.ts` exists.
- Export an `isUnlandedClose(file, workflow)` helper: returns `true` for `design` or `plan` when the latest run in `file` ended in `workflow-done`, has no `close-transport` row after that `workflow-done` row, and either `origin/dev` does not exist in git, `origin/dev:docs/plans/{YYYYMM}/{FID}-{workflow}.md` is absent, or `origin/dev:docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` lacks that `workflow-done` row (also returns `true` if `origin/dev` exists and lacks the canonical doc even with a stale row). Wire `isUnlandedClose` into `bkit status resume` and declare `pendingLand` in its output spec.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists.
- In `workflowsCommand` (`start`): compute `pendingLand = isUnlandedClose(file, workflow)`. When `pendingLand` is `true`, set `resumed = true`, skip appending `workflow-started` and `session` rows so `status.jsonl` and its stored `completeness` verdict remain untouched and clean in the worktree, write `{OUTBOX}/close-telemetry.md` from `.bkit/stats.jsonl`, build `finalReturn` from `docs/plans/{YYYYMM}/logs/{FID}/{workflow}-summary.md` (including the open-questions `--suggest` prompt when `## Open Questions` holds items, `{SESSION_DIR}/issue-facts.json`, and tips), remove `{SESSION_DIR}`, and emit `pendingLand: true` plus `finalReturn`.
- In `closeWorkflow` and `promoteVerb`: make re-entry on an already-closed unlanded `design` or `plan` run an idempotent replay (write no duplicate `step-done`, `completeness`, `workflow-done`, or `stats.jsonl` rows and make no extra commit; refresh outbox files and return the existing close metadata).

#### [MODIFY] `.bkit/core/engine/commands/workflow/fids.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/fids.ts` exists.
- Update `freeFid` so an issue-less `design` or `plan` run whose log is `isUnlandedClose` continues that minted `FID` (matching `IN_PROGRESS`) instead of advancing to `-b`.

#### [MODIFY] `.bkit/core/engine/commands/ci/push-gate.ts`

- **Existence Check:** `.bkit/core/engine/commands/ci/push-gate.ts` exists.
- Export or return the lock-wait outcome from `runPushGate` (`EXIT.AGENT_WAIT` / `81` when `lock.run?.lock === "lock-wait"` under a caller opt-in or distinct status) while keeping `bkit ci push-gate` CLI exit-code parity documented in `.bkit/cli.md`.

#### [MODIFY] `.bkit/core/engine/commands/land.ts`

- **Existence Check:** `.bkit/core/engine/commands/land.ts` exists.
- Add `{ kind: "lock-wait" }` to `DevPush` and update `checkLanding` / `pushToDev` so a tests-lock wait during the throwaway landing gate returns `{ kind: "lock-wait" }` immediately without consuming `LAND_ATTEMPTS` or reporting a gate failure.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- In `landDirect`, `landPr`, and `mergeDevIntoPrBranch`: when `pushToDev` returns `{ kind: "lock-wait" }` or `pushBranch` returns `pushed.code === EXIT.AGENT_WAIT` (`81`), return `EXIT.AGENT_WAIT` (`81`) cleanly instead of throwing `Stop(EXIT_PUSH_FAILED)`.
- In `landVerb`: evaluate post-land audit checks (`bodySkipToken`, `crossCheckRows`, `missing`, `notLanded`) into an `unverified` warning string rather than throwing before cleanup and lock release. Preserve `.worktrees/{fid}` and `{branch}` whenever `missing` or `notLanded` is non-empty, still run `releaseLock`, emit `{ shape, transport, landedSha, prNumber, canonicalRef: UPSTREAM, scanResult, pushAttempts, localDev, worktree, warning }` via `ctx.emit`, and return `EXIT_LANDED_UNVERIFIED` (`18`), `EXIT_LOCK_LEFT` (`19`), or `EXIT.OK` (`0`). Update `land` output spec with `warning`.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`

- **Existence Check:** `.bkit/core/workflows/bkit-design.md` exists.
- Update `**Resume:**` and `**Locks:**` Contract bullets for `pendingLand` and post-land lock warning.
- In Step 2 sub-step 3, hold `pendingLand` as `PENDING_LAND` and `finalReturn` as `FINAL_RETURN`; when `PENDING_LAND` = `true`, run `runtime assert` and end Step 2 so **Resume** goes directly to Step 12.
- In Step 12 (`Close Workflow`), widen `**Run only if**` with `**or** PENDING_LAND = true`, jump past sub-step 1 to `branches land` when `PENDING_LAND` = `true`, and list explicit routes on `branches land` for exit `0`, exit `18` **or** `19` (hold `CANONICAL_REF` and `LAND_WARNING`, emit warning and prepend to `FINAL_RETURN`, continue without **Failure Path**), exit `80` (`stage` = `open` and `stage` = `merge`), exit `81` (end turn, re-run block), and exits `8` / `10` / `17` / **Else** (nothing landed → **Failure Path**).

#### [MODIFY] `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** `.bkit/core/workflows/bkit-plan.md` exists.
- Apply the exact byte-aligned `**Resume:**`, `**Locks:**`, Step 2 sub-step 3, and Step 8 (`Close Workflow`) changes matching `bkit-design.md`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** `.bkit/core/.bkit/workflows.md` exists.
- Update the **Resume**, **Locks**, and design/plan Close Workflow notes to document `pendingLand` resume at `branches land` and the full `branches land` exit-code routing (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`).

#### [MODIFY] `.bkit/core/.bkit/cli.md`

- **Existence Check:** `.bkit/core/.bkit/cli.md` exists.
- Regenerate the command reference block with `pnpm cli:sync` so `workflows start`, `status resume`, and `branches land` output keys and exit codes stay in sync, then rebuild `dist/` (`pnpm build`) and refresh installed host mirrors and render snapshots (`pnpm tsx .bkit/core/engine/cli.ts upgrade`).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `981-unlanded-close-resume-and-land-exit-routing` recording the `status.jsonl` + `origin/dev` unlanded-close detection and `branches land` exit routing contract. |
| `.bkit/core/.bkit/workflows.md` | Document `pendingLand` resume to `branches land` and explicit `branches land` exit routes (`0`, `8`, `10`, `17`, `18`, `19`, `80`, `81`) for `/bkit-design` and `/bkit-plan` (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Sync `workflows start`, `status resume`, and `branches land` CLI help/output tables via `pnpm cli:sync` (mirrored to `.bkit/cli.md` via `upgrade`). |

## Rollback Strategy

Code-only — `git revert` sufficient (reverting the squash commit restores engine source, `dist/`, workflow definitions, catalog docs, and rendered host mirrors together with no data migration).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Unlanded-close resume, `branches land` exit routing, and workflow parity

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Detect closed-but-unlanded `design` and `plan` runs in `status resume`, `workflows start`, `fids resolve`, and idempotent `workflows close` / `promote`
  - **UPDATE:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `pendingLand` to `ResumePoint` and route an unlanded closed `design` or `plan` run to Close Workflow (`design-close-workflow` Step 12 / `plan-close-workflow` Step 8) with `active: true` and `pendingLand: true`
  - **UPDATE:** `readStatusRowsAt` in `.bkit/core/engine/commands/workflow/status.ts`: add and export `isUnlandedClose` checking `workflow-done` without a subsequent `close-transport` row alongside `origin/dev` canonical-doc and `workflow-done` presence, and wire `pendingLand` into `bkit status resume`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: preserve `status.jsonl` on `pendingLand` in `workflows start` while refreshing `{OUTBOX}/close-telemetry.md`, emitting `finalReturn` from `{workflow}-summary.md` and `{SESSION_DIR}/issue-facts.json`, and removing `{SESSION_DIR}`; make `closeWorkflow` and `promoteVerb` idempotent replays on an already-closed unlanded run
  - **UPDATE:** `freeFid` in `.bkit/core/engine/commands/workflow/fids.ts`: reuse a minted issue-less `FID` when its latest `design` or `plan` run is `isUnlandedClose`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: add unit tests for `status resume` on closed `design` and `plan` logs with and without `close-transport`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add unit tests for `workflows start` and `workflows close` across unlanded Run 1, landed Run 1 starting Run 2, and unlanded Run 2 re-design/re-plan
  - **UPDATE:** `.bkit/core/engine/commands/workflow/fids.test.ts`: add unit test proving `fids resolve` reuses an unlanded closed `design` or `plan` mint and replays `workflows close` without duplicate rows
  - **READ:** `docs/architecture.md`: CLI engine and ledger ownership boundaries
  - **READ:** `docs/testing.md`: Vitest unit test conventions and temporary git repository isolation
  - **READ:** `docs/observability.md`: `completeness` row validity (`readCompleteness`) and `close-transport` contract
  - **READ:** `docs/data-schema.md`: `status.jsonl` and `bkit-outbox` record contracts
  - **DONE WHEN:** `bkit status resume`, `bkit workflows start`, `bkit workflows close`, `bkit workflows promote`, and `bkit fids resolve` detect closed-but-unlanded `design` and `plan` runs without appending duplicate status or telemetry rows, and all 6 unit tests pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resumes a closed design or plan run with no close-transport row at Close Workflow` fails on `status resume` returning Step 1 with `active` false instead of Close Workflow with `pendingLand` true
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `starts fresh at Step 1 once a closed design or plan run records close-transport` fails on `pendingLand` missing from `status resume` output or misclassifying a transported close
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `resumes an unlanded closed design or plan run in workflows start with pendingLand and finalReturn without appending rows` fails on `workflows start` appending a second `workflow-started` row and omitting `pendingLand` and `finalReturn`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `starts a fresh run 2 when the closed design or plan run is already on origin/dev` fails on a landed direct-push run without `close-transport` being misclassified as `pendingLand` true
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `resumes a closed re-design run 2 whose updated canonical doc has not landed on origin/dev` fails on `origin/dev` holding Run 1's older doc masking Run 2's unlanded `workflow-done` row
    - `.bkit/core/engine/commands/workflow/fids.test.ts` `reuses the minted FID for an issue-less design or plan run that closed without landing` fails on `freeFid` suffixing `-b` for a closed unlanded run

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Emit `canonicalRef` and `warning` (with lock release) on `branches land` exits 18 and 19, and propagate tests-lock wait exit 81
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: surface tests-lock wait (`lock === "lock-wait"`) to callers that distinguish lock contention from a gate failure while keeping `bkit ci push-gate` CLI exit codes intact
  - **UPDATE:** `pushToDev` in `.bkit/core/engine/commands/land.ts`: return `{ kind: "lock-wait" }` from `checkLanding` / `pushToDev` when the throwaway gate waits on the tests lock
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: propagate `EXIT.AGENT_WAIT` (`81`) from `landDirect`, `landPr`, and `mergeDevIntoPrBranch`; on post-land audit loose ends (`EXIT_LANDED_UNVERIFIED = 18`) and lock-removal failure (`EXIT_LOCK_LEFT = 19`), retain the branch and worktree when `missing` or `notLanded` is non-empty, still release the workflow lock on exit `18`, and emit the full landed object (`canonicalRef`, `landedSha`, `warning`, `worktree`, `localDev`) on stdout before returning `18` or `19`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.test.ts`: add unit tests covering exits `8`, `10`, `17`, `18`, `19`, and `81` on `bkit branches land`
  - **READ:** `docs/architecture.md`: CLI command exit-code and lock boundaries
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary repositories and stubbed binaries
  - **READ:** `docs/observability.md`: `[bkit-branches]` diagnostics and non-blocking post-land warnings
  - **READ:** `docs/deployments.md`: autonomous design and plan phase-close direct-push and PR landing paths
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit branches land` emits `canonicalRef: "origin/dev"` and `warning` on exits `18` and `19` (releasing the workflow lock on `18`), returns exit `81` on tests-lock wait in both direct and PR close modes, keeps exits `8`/`10`/`17` clean on unlanded failures, and all 5 unit tests in `branches.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `emits canonicalRef and warning and releases the workflow lock on exit 18` fails on `branches land` returning 18 with empty stdout and leaving `.lock` behind
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `emits canonicalRef and warning on exit 19 when lock removal fails after landing` fails on `branches land` returning 19 with empty stdout and no `canonicalRef` or `warning`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 81 when the PR close branch push waits on the tests lock` fails on `landPr` collapsing `pushBranch`'s exit 81 into exit 8 (`EXIT_PUSH_FAILED`)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 81 when the direct dev landing gate waits on the tests lock` fails on `pushToDev` / `checkLanding` collapsing a tests-lock wait into exit 1
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `returns exit 8, 10, and 17 on unlanded push, fetch, and guard stops without canonicalRef` fails on any unlanded failure emitting `canonicalRef` or mutating `origin/dev`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `bkit-design.md` and `bkit-plan.md` in lockstep, sync `.bkit/workflows.md` and `.bkit/cli.md`, rebuild `dist/`, and refresh host mirrors
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: update `**Resume:**`, `**Locks:**`, Step 2 sub-step 3 (`PENDING_LAND` / `FINAL_RETURN`), and Step 12 (`Close Workflow`) to jump past sub-step 1 on `PENDING_LAND` = `true` and explicitly route `branches land` exits `0`, `8`, `10`, `17`, `18`, `19`, `80` (`open` and `merge`), and `81`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: apply byte-aligned `**Resume:**`, `**Locks:**`, Step 2 sub-step 3, and Step 8 (`Close Workflow`) updates matching `bkit-design.md`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `pendingLand` resume at `branches land` and the full `branches land` exit table for design and plan closes
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync generated CLI flag/output/exit docs via `pnpm cli:sync`, then run `pnpm build` (`dist/`) and `pnpm tsx .bkit/core/engine/cli.ts upgrade` (refreshing `.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`, and render snapshots if needed)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add shape and parity assertions pinning `PENDING_LAND` resume and byte-aligned `0`/`8`/`10`/`17`/`18`/`19`/`80`/`81` `branches land` routes across `bkit-design.md` and `bkit-plan.md`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, and § Docs
  - **READ:** `docs/architecture.md`: canonical source vs rendered host mirror boundaries
  - **READ:** `docs/technology.md`: `dist/` freshness and mirror conventions
  - **READ:** `docs/testing.md`: workflow shape guard rules (assert mechanism and parity)
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit-design.md` and `bkit-plan.md` have byte-aligned close/land resume and exit routes, `pnpm cli:sync`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `node dist/cli.js check` exit 0 with zero drift, and the new shape tests in `workflow-shape.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan keep byte-aligned close-to-land resume and exit routes for 0, 8, 10, 17, 18, 19, 80, and 81` fails on `bkit-design.md` and `bkit-plan.md` lacking `PENDING_LAND` handling and named routes for exits 8, 10, 17, 18, 19, and 81
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan Locks and Resume contract bullets match unlanded-close resume and exit 19 warning routing` fails on `Locks` still routing a leftover lock after `branches land` to Failure Path and `Resume` omitting `pendingLand`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Prove end-to-end closed-but-unlanded resume and `branches land` exit 18, 19, and 81 routing in `close-squash.integration.test.ts`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: add integration tests seeding closed-but-not-landed `design` and `plan` runs (verifying `workflows start` + `status resume` + extracted `branches land` resume cleanly onto `origin/dev`), verifying exits `18` and `19` emit `canonicalRef` and `warning` without failing the run, and verifying exit `81` re-runs `branches land` cleanly once a held tests lock is released
  - **READ:** `.bkit/core/workflows/bkit-design.md`: Step 2 and Step 12 CLI lines executed by the integration harness
  - **READ:** `.bkit/core/workflows/bkit-plan.md`: Step 2 and Step 8 CLI lines executed by the integration harness
  - **READ:** `docs/testing.md`: integration tier boundaries against real temporary repositories and built `dist/cli.js`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** all 4 new integration scenarios and all existing cases in `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` pass against built `dist/cli.js`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `resumes a closed-but-not-landed design run at branches land and lands on origin/dev` fails on a seeded closed design run opening Run 2 instead of reporting `pendingLand` true and landing Run 1
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `resumes a closed-but-not-landed plan run at branches land and lands on origin/dev` fails on a seeded closed plan run opening Run 2 instead of reporting `pendingLand` true and landing Run 1
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `routes exits 18 and 19 as landed with canonicalRef and warning and without bkit:failed` fails on exits 18 or 19 lacking `canonicalRef` or `warning` output from the built CLI
    - `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` `re-runs branches land after exit 81 when the tests lock releases and lands cleanly` fails on `branches land` failing instead of exiting 81 while the tests lock is held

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

- [ ] **Plan & Ledger Validation:** `node dist/cli.js tests plan-check --plan=docs/plans/202612/logs/981-design-stop-between/plan-v1-draft.md --existence=refuse --ledger-rows` passes.
- [ ] **Unit Tests (`.bkit/core/engine/commands/workflow/{step-table,workflows,fids,branches}.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** run each changed file via `pnpm bkit:test:file` to verify unlanded-close detection, `branches land` exit `0`/`8`/`10`/`17`/`18`/`19`/`80`/`81` handling, and `bkit-design.md` / `bkit-plan.md` parity.
- [ ] **Integration Tests (`.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`):** run via `pnpm bkit:test:file .bkit/core/engine/audits/workflows/close-squash.integration.test.ts` after `pnpm build` to verify seeded closed-but-unlanded resume and `branches land` exit `18`/`19`/`81` execution against real temporary Git repositories.
- [ ] **Build Configuration & Drift Checks:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/`; `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist`, and `node dist/cli.js check` pass cleanly.
- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script (`pnpm bkit:gate:static-unit-integration`) and `bkit check` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 (Dogfood closed-but-unlanded resume):** In a scratch consumer checkout with a bare `origin` remote, run `node dist/cli.js workflows promote` and `node dist/cli.js workflows close --record-step` on a `feat/1-demo` worktree without running `branches land`, then run `node dist/cli.js workflows start` and `node dist/cli.js status resume` and confirm `pendingLand: true`, `number: 12` (design) / `8` (plan), and a clean single-run `origin/dev` landing via `node dist/cli.js branches land`.
- [ ] **Step 2 (Dogfood exit 18 / 19 warning output):** Make `.lock` read-only (`chmod 500` on its parent directory after landing or simulate `notOnDev` extra commit on `feat/1-demo`), run `node dist/cli.js branches land`, and confirm stdout prints `canonicalRef: origin/dev` and `warning` with exit code `18` or `19`.
