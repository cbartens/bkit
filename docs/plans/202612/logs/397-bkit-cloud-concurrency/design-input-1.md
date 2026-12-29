## Session Prompt — this run's, newer than everything below

Background (from the session that started this one):
The owner approved preparing the v6.5 milestone while v6.4 finishes; the decision is recorded in the 17 December comment on #1146 (https://github.com/cbartens/bkit/issues/1146#issuecomment-7787557765). This session runs the bkit design workflow on #397 — bkit-cloud concurrency: global ship lock, FID arbitration. Only one half is still open: two cloud ship runs for different features can start at once, because the `concurrency` group in `bkit-cloud.yml` keys each run by feature; one feature dispatched two ways is already handled by the per-feature workflow lock. Its earlier design doc was deleted in `c9a58f73`. #939 (Batch push support) edits the same `concurrency` block, so this design must settle before #939 builds. Work in this shared checkout as the workflow says; do not push.

Task:
/bkit-design https://github.com/cbartens/bkit/issues/397

## Issue description — oldest

> Surfaced while scoping #363's dev-CD-failure auto-route. #363 makes the `bkit-cloud` concurrency model load-bearing for post-merge debug; reviewing it exposed two pre-existing gaps in the model that #363 doesn't introduce but should be addressed in their own cycle.

## Target concurrency model

<!-- prettier-ignore -->
| Phase | Cross-FID | Same-FID |
| --- | --- | --- |
| Design / Plan / Build | unlimited | one workflow at a time |
| Debug (`feat/**`) | unlimited (per-FID isolation) | one workflow at a time |
| Debug (`dev`, post-merge) | one at a time globally (queue, not cancel) | n/a — `dev` is the convergence point |
| Ship | **one at a time globally** | one workflow at a time |

Today's `bkit-cloud.yml:73` group expression `bkit-auto-${{ inputs.issue || github.event.workflow_run.head_branch }}` enforces some of this and contradicts the rest.

### Problem

#### Problem — two gaps

### Gap 1: Ship is not global at the GHA level

Two green `feat/**` PRs landing within the CI window dispatch two `/bkit-ship` runs concurrently (different groups: `bkit-auto-feat/{FID-A}` vs `bkit-auto-feat/{FID-B}`). Both boot, both attempt merge — they serialise via the in-workflow `.dev.lock` (`bkit-ship.md:27`) and the per-FID lock, but:

- Both sessions burn runner minutes while one waits up to the 600s lock deadline.
- Both attempt `gh pr update-branch` / `gh pr merge` against their own PR; the second one's PR may no longer merge cleanly after the first lands on `dev` (race-window for "PR-head-stale" failures).
- The `.dev.lock` prevents corruption, just wastefully.

Target policy is one ship globally at any time.

### Gap 2: Cross-surface same-FID is not enforced

A `/bkit-debug` dispatched for FID 363 (concurrency group `bkit-auto-363` via `workflow_dispatch`) does **not** collapse with a `/bkit-ship` dispatched from `feat/363-*` CI success (group `bkit-auto-feat/363-*`). Already called out at `bkit-cloud.yml:62-72`: GHA concurrency evaluates from trigger-payload context before any step runs, and the dispatch payload exposes only `{ISSUE}` while the `workflow_run` payload exposes `feat/{FID-with-slug}` — no expression-function combination normalises the two tokens.

Today this is arbitrated by the orchestrator's per-FID `.lock` file (`docs/plans/{YYYYMM}/logs/{FID}/.lock`) + stale-run guard (`bkit-auto.md:86-92`). Both sessions boot, one acquires the lock, the other hits the **Failure Path** with "lock held by …". Same shape as Gap 1: data-safe, runner-minute-wasteful, plus a spurious `bkit:failed` label on the loser.

Target policy is one workflow per FID at a time, across all surfaces.

## Requirements

1. **Ship-global**: at most one `/bkit-ship` dispatched by `bkit-cloud` runs at any time, across all FIDs. Second ship **queues**, does not cancel, does not boot-then-wait on `.dev.lock`.
2. **Same-FID cross-surface**: a dispatch (`/bkit-design`|`/bkit-plan`|`/bkit-build`|`/bkit-debug`) for FID N and a CI-triggered dispatch (`/bkit-ship`|`/bkit-debug`) for the same FID N cannot run concurrently. Second one queues or no-ops cleanly, does not boot-then-fail on the per-FID `.lock`.
3. **No regression** to today's enforced semantics: design/plan/build per-FID isolation (✅ today); `feat/**` debug per-FID isolation (✅ today); `dev` debug one-at-a-time (✅ today via collapse, but `cancel-in-progress: true` must change to queue per #363).
4. **No data-surface change**: the in-workflow `.dev.lock` and per-FID `.lock` remain as belt-and-braces; the GHA-level concurrency becomes the primary gate, the locks become the corruption-backstop (not the serialiser).
5. **Observability**: a queued/cancelled run is visible in the GHA Actions UI with a reason; the orchestrator should not see "lock held" as a routine path.

### Outcome

#### Suggested solution (for the design pass to validate)

### Gap 1 — ship-global

Phase-aware group expression:

```yaml
concurrency:
  group: >-
    ${{ (inputs.phase == 'ship' || github.event.workflow_run.conclusion == 'success')
        && 'bkit-ship-global'
        || format('bkit-auto-{0}', inputs.issue || github.event.workflow_run.head_branch) }}
  cancel-in-progress: false
```

- Ship dispatches (manual or CI success on `feat/**`) collapse to `bkit-ship-global`; second ship queues.
- Debug/design/plan/build keep today's per-FID `bkit-auto-{…}` isolation.
- `cancel-in-progress: false` everywhere — queue, don't cancel. Matches the "wait your turn" semantic.

Caveat for design to resolve: a CI-success ship and a manual ship dispatch for the same FID would both route to `bkit-ship-global` — that's correct (one ship at a time globally, including same-FID), but means the second always queues even if it's the "right" one. Acceptable per the target policy.

### Gap 2 — cross-surface same-FID

GHA expression functions cannot normalise `{ISSUE}` (numeric, e.g. `363`) and `feat/{FID-with-slug}` (e.g. `feat/363-route-post-merge`) into one token (already analysed at `bkit-cloud.yml:62-72`). Two paths for design to choose:

- **(a) Accept + document.** Rely on the orchestrator's per-FID `.lock` + stale-run guard as the cross-surface arbiter. Document that "two sessions boot, one acquires, one Failure-Paths with `bkit:failed`" is the rare-path cost of GHA's concurrency-evaluation timing. Add an orchestrator-side early-exit (detect lock held before invoking the skill → emit a `bkit:queued` comment, no `bkit:failed` label, exit 0) so the loser doesn't look like a failure. Smallest diff.
- **(b) External state.** A pre-job that recovers the FID from either payload and writes/reads a sentinel (GitHub Actions cache, a `bkit-cloud-locks` branch ref, etc.) to enforce same-FID exclusion. Heavier; introduces a new state surface.

Recommend **(a)** unless the boot-then-fail rate proves noisy in practice.

### Interaction with #363

#363's dev-debug "one at a time, queue not cancel" is the same `cancel-in-progress: false` flip this issue needs for ship-global. Land them together or land #363 first with `cancel-in-progress: false` only on the dev-triggered branch and this issue generalises it.

## Best next step

1. **Defer until #363 lands** (or land concurrently if the design pass finds the `cancel-in-progress` flip is the single shared change). #363 is narrower and already in flight; this issue is the broader model.
2. `/bkit-design` to validate the phase-aware group expression (especially the CI-success-vs-manual-ship collapse in Gap 1's solution) and choose between (a) and (b) for Gap 2.
3. `/bkit-plan` → `/bkit-build`.
4. Acceptance: ship two PRs to green CI simultaneously and observe the second queue (not boot-then-wait, not cancel); dispatch `/bkit-debug` for an in-flight FID and observe queue/no-op (not boot-then-fail with `bkit:failed`).

## Relationships

- **#363** — narrower dev-debug concurrency question; shares the `cancel-in-progress: false` flip.
- **#324** — self-healing audit loop; will rely on the concurrency model this issue settles.
- **#260** — milestone orchestrator; same multi-FID concurrency substrate.
- **#59** — original auto-router design; concurrency group expression dates from here.

## Issue comment — posted 2026-07-29T07:32:13.000Z

## Design Workflow
### Step 1 — Start Workflow
[cbartens/bkit/tree/dev](https://github.com/cbartens/bkit/tree/dev)

## Issue comment — posted 2026-07-29T07:33:49.000Z

### Step 2 — Worktree Setup
[cbartens/bkit/tree/dev](https://github.com/cbartens/bkit/tree/dev)
[docs/plans/202607/logs/397-cloud-concurrency-arbitration/status.jsonl](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/status.jsonl)

## Issue comment — posted 2026-07-29T07:42:40.000Z

### Step 3 — Brainstorm & Ideate

## Issue comment — posted 2026-07-29T07:54:02.000Z

### Step 4 — Generate Design
[design-v1-draft.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v1-draft.md)

## Issue comment — posted 2026-07-29T08:04:52.000Z

### Step 5 — Design Review - Verdict: CONCERNS

## Issue comment — posted 2026-07-29T08:15:47.000Z

### Step 6 — Apply Review - Verdict: CONCERNS
[design-v2-reviewed.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v2-reviewed.md)

## Issue comment — posted 2026-07-29T08:20:59.000Z

### Step 7 — Design Organise - Verdict: CONCERNS
[design-v3-organised.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v3-organised.md)

## Issue comment — posted 2026-07-29T08:25:47.000Z

### Step 8 — Summary - Verdict: PASS
[design-summary.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-summary.md)

# Design Summary: #397 Cloud Concurrency Arbitration

## Overview

Issue #397 proposed per-FID `.lock` files to serialize cloud runs. Design corrects six false premises (C1–C6): both file locks are gitignored (runner-local, no cross-run visibility); there is no cloud-side arbiter today; "second ship queues" is not a platform constant but depends on `concurrency.queue` (defaulting to `single`, holding one pending run and displacing the next).

The design delivers repo-wide ship capacity-1 via two orthogonal concurrency lanes: (1) **Phase lane** at workflow level (allowlist discriminator on branch: `feat/**` / `fix/**`, excludes green `dev`), preventing second ship boot; (2) **FID lane** at job level (resolver job outputs `bkit-fid-{FID}` group), closing cross-payload-shape same-FID collision. Both set `cancel-in-progress: false` uniformly (required for `queue: max` legal syntax). No new state surface; existing `.lock` files unchanged, re-scoped as same-filesystem-only.

## Design Quality

Well-reasoned, addresses all corrected premises, separates concerns by evaluation time. Acceptance Scenario matches template spec: narrative (setup + desire + concern), five measurable success criteria, six-cell process sketch, seven edge cases with liveness and triage detail. Risks identified (10 listed, 2 resolved with evidence), trade-offs explicit (queued-run staleness cleared; dual-agent double-ship deferred). Approaches table shows synthesis: two-tier was independently reached by two of three exploration passes; `queue: max` is new insight from corrected V-2; peer-run probe retired as contingency after V-1 verified. No content-level violations.

## Acceptance Scenario

Maintainer running parallel `bkit:auto` issues wants repo-wide capacity-1 ship, per-FID isolation, and visibility into waits/yields/evictions. Five success criteria: (1) one ship executes, N–1 queue without booting; (2) dispatched and CI-triggered same-issue never concur; (3) green post-merge branch (`dev`/`main`) never ships; (4) per-FID isolation, no mid-flight cancel; (5) every wait/yield/displacement visible in Actions UI, no `bkit:failed` on waits. Process sketch covers both lanes, edge cases (three concurrent ships, head-of-line blocking, moved `dev`, cross-payload shapes, branch prefixes). Adheres to template spec § Acceptance Scenario.

## Breaking Changes

None to shipped surface. `.github/workflows/bkit-cloud.yml` is already Tier-1, force-overwritten on install/upgrade. New `resolve` job, refactored phase-lane expression, job-level `concurrency` blocks on agent jobs, ~55 lines of duplicated derivation collapse into `resolve`. Per-consumer blast radius: silent scope narrowing for repos not using `feat/**`/`fix/**` branches; mitigated by mandatory `cloud.md` callout and postinstall advisory.

## Feasibility

Actionlint 1.7.12 (pinned in ci.yml) **does not** recognize `concurrency.queue` (V-6: FALSE, confirmed by direct probe). **Decision gate at Build start** (WS-2): (i) if newer actionlint released → bump version and ship `queue: max` at both levels (arm adopted); (ii) else ship without `queue` key (default `single`, arm deferred), record deferrals row, keep four runbook deliverables mandatory. Job-level concurrency reading `needs` is **verified** (V-1: GitHub context table + three-way actionlint probe). All five resolved risks carry evidence; two remain: V-3 (skipped jobs holding workflow-level group) requires live run; V-6 actionlint release is actionlint team's call.

## Synthesis Coverage

Three exploratory passes distilled to: phase lane (Lane 1) + FID lane (Lane 2) kept separable; `queue: max` adopted (arm-dependent); peer-run probe recorded as alternative (V-1 verified, contingency retired); corrected-lock scope; restored requirement 1 to N>=3 under arm (i). Rejected: issue's premise-driven lock backstop (false premise), its `conclusion == 'success'` discriminator (admits green `dev`), denylist form (breaks on `main` re-add), external CAS lock (leaked-lock recovery), router/executor split now (premature, deferred to #260/#324). Kept from alternatives: allowlist from "corrected expression" approach, resolver from "peer probe" machinery, matrix test from "routing drift" risk.

## Scope Alignment

Original brief: serialize concurrent ships. Design delivers that plus cross-payload-shape same-FID isolation (requirement 2) and eliminates green-`dev` mis-routing (dominant eviction source). Adds `resolve` job (~150 lines, no checkout, `gh` calls only) and test rewrites (T3.1 matrix; T2.7 semantic fixes). Defers: dual-agent double-ship (R-4, pre-existing), router/executor split (target shape for #260/#324), reconciler/sweeper (belongs to #260 when N>2 needs queue), postinstall advisory on parsed semantics (closes open question 4). Blocks: #363 landing order (both edit same four lines of Tier-1 render-compared file; #363 already at `bkit:build`).

## Risks

CRITICAL (conditional): R-1 eviction under deferred arm (N>=3, middle ship displaced, issue keeps stale label, zero automated signal) — mitigated by allowlist removing dominant eviction source, four runbook deliverables (recovery command, tracker consequence, triage threshold, branch-prefix callout), and conditional breadcrumb probe under arm (ii). Other notable: R-5 knowledge concentration (five non-obvious facts load-bearing; mitigated by comment rewrite, resolver removal test, `GH_REPO` inline comment); R-9 head-of-line blocking of ship-global by pending FID job (accepted, bounds latency under arm (i), eviction risk under arm (ii), justifies `queue: max`); R-10 silent scope-narrowing for non-standard branches (documented limitation, not invisible). All risks either resolved with evidence, accepted with rationale, or deferred with home.

## Action Items

None. Design is complete and ready for planning. Two decision gates require Build-phase action: WS-2 (V-6 actionlint gate, decision rule provided), WS-8 (V-3 live-run gate, acceptance criteria defined). Workstreams 1–8 are sequenced with explicit `Requires` dependencies and rationale.

## Outstanding Questions

**Q:** Should ship-lane runs skip the job-level FID lane to avoid double queuing? — **Recommended:** No. Skipping reopens Gap 2 for the pair requirement 2 exists to exclude (dispatched phase for N racing CI-triggered ship for N, both concurrent on same FID). Stall (ship holds `bkit-ship-global` while agent job pending on FID lane) is real, bounded by workflow timeout, and accepted. Closed in § Decisions.

**Q:** Does resolver's `::notice::` need a durable `status.jsonl` row or is Actions run record sufficient? — **Recommended:** Actions run record is sufficient (run name encodes phase+FID, `display_title` includes decision path). Durable row adds cloud-to-dev noise and carries no new facts. Deferred to Plan if experience shows otherwise.

**Q:** YAML parser for routing-matrix test: `yq` (CI step, no devDependency) or `yaml` (eemeli, devDependency, comment-preserving)? — **Recommended:** `yaml` (eemeli). Bundled TS types; comment-preservation relevant (marker tests index on `# bkit:start`); devDependency never reaches packed tarball (avoids ERR_MODULE_NOT_FOUND class). Closed in § Decisions.

**Q:** Postinstall advisory: parsed semantics or string presence? — **Recommended:** Parsed semantics. Catches hand-edited `cancel-in-progress: true` reintroduced on one lane, dropped `queue` key, branch-prefix drift. Doctrine-aligned. Closed in § Decisions.

**Q:** What is #363's final landed shape (trigger filter, cancel-in-progress expression)? — **Recommended:** Confirm at rebase time (WS-1). Plan v4 is baseline; `main` inclusion and conditional expression are explicitly still moving in #363. Record #363's form as transitional and hard blocker for queue arm.

## Suggested Workstreams

**WS-1:** #363 landing-order gate and rebase baseline (confirm filter, expression, land stall fallback). Requires: none.

**WS-2:** Queue-arm gate — re-probe actionlint for `concurrency.queue` support at Build start; arm (i) bumps version and ships `queue: max`; arm (ii) ships default `single`, records deferrals, hands #363 residual-risk pointer. Requires: none (parallel to WS-1).

**WS-3:** Lane 1 — allowlist discriminator, routing matrix (10 cells), workflow-level `concurrency:` block, ship-global key. Requires: WS-1, WS-2.

**WS-4:** Lane 2 — `resolve` job (first, no concurrency, `GH_REPO` mandatory, six outputs, `::notice::`, ordering invariant), agent-job refactor, FID-lane group. Requires: WS-2, WS-3.

**WS-5:** Test rewrites (T3.1 matrix parse, T2.7 output refs), resolver removal + ordering assertions, validator choice (yq vs yaml), mirror regeneration. Requires: WS-3, WS-4.

**WS-6:** Consumer surface — `.bkit/cloud.md` (falsified `:430`, lock re-scope, four runbook deliverables: eviction recovery command, tracker consequence, triage threshold, branch-prefix callout) and postinstall advisory (parsed semantics, branch-naming check). Arm (ii) keeps items 1–4 mandatory; arm (i) shrinks 1–2 to historical note. Requires: WS-2, WS-3, WS-4.

**WS-7:** Ledgers and cross-issue handoffs — deferrals row (arm ii), failures row (R-8: `gh workflow run` 403), #363 pointer, correct `bkit-auto.md` citation, record deferred shapes (router/executor, reconciler, dual-agent), open-question hygiene. Requires: WS-2, WS-3, WS-4, WS-6.

**WS-8:** Live verification — V-3 (skipped-job concurrency group hold), validate five success criteria on real runs, exercise edge cases (both secrets, moved `dev`, head-of-line blocking), real-tool actionlint validation. Requires: WS-3, WS-4, WS-5.

## Recommended Next Step

`/bkit-plan 397`

Brief: Two-lane concurrency model (phase lane + FID lane) for repo-wide ship capacity-1 and per-FID isolation. Actionlint gate (V-6) determines `queue: max` arm at Build start; live-run gate (V-3) required in WS-8. Land strictly after #363 (WS-1). Eight workstreams with Requires dependencies; T3.1/T2.7 rewrites budgeted alongside workflow edits. Four runbook deliverables (eviction recovery, triage threshold, branch callout) mandatory under deferred arm, historical note under adopted arm.

## Issue comment — posted 2026-07-29T08:32:45.000Z

### Step 10 — Close Workflow
#### Artifacts
- [397-cloud-concurrency-arbitration-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/397-cloud-concurrency-arbitration-design.md)
- [design-brainstorm-ideate-1.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-brainstorm-ideate-1.md)
- [design-brainstorm-ideate-2.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-brainstorm-ideate-2.md)
- [design-brainstorm-ideate-3.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-brainstorm-ideate-3.md)
- [design-input.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-input.md)
- [design-review-1.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-review-1.md)
- [design-review-2.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-review-2.md)
- [design-summary.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-summary.md)
- [design-v1-draft.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v1-draft.md)
- [design-v2-reviewed.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v2-reviewed.md)
- [design-v3-organised.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v3-organised.md)

#### Telemetry

**design close** · cbartens/bkit

<!-- prettier-ignore -->
| metric | this run | med·5 |
| --- | --- | --- |
| durationSeconds | 39447 (10h57m) | 39184 (10h53m) |
| linesChanged | 12259 (+12259/-0) | 8428 |
| filesChanged | 29 | 19 |
| frictionAdded | 0 | 0 |
| deferralsAdded | 11 | 6 |
| failuresAdded | 0 | 0 |
| compliance | 2 pass · 0 fail · 0 n/a (100%) | — |
| attempts | DESIGN_ATTEMPT 1 | — |

`med·5` = median of the previous 5 design runs (— if < 3) · ledger 51 rows, 0 malformed

## Issue comment — posted 2026-10-07T11:15:46.000Z

## Design check against `dev` @ `3a6561b6` (2026-10-07)

**The two-lane idea still holds, but the design isn't ready for `/bkit-plan`.** One flaw was already there when the design was written in July. The rest comes from code that changed after it.

### What breaks the design

1. **The per-issue lane never matches, so requirement 2 isn't met.** The design names the job-level lane `bkit-fid-{FID}` (design doc line 122). But a manually started run and a CI-started run for the same issue get different FIDs:
   - Manual start: `FID="$IN_ISSUE"` (`bkit-cloud.yml:194`), e.g. `363`.
   - CI start: the full slug from `bkit:fid=` in the PR body, or from the branch name (`:440-460`), e.g. `363-widen-bkit-cloud-trigger`. The code comment there says the full slug is deliberate.

   The two group names never match, so a manual `/bkit-debug` and a CI-started `/bkit-ship` for the same issue would still run at the same time. **Fix:** name the lane by the issue number, `bkit-fid-{ISSUE}`.

2. **#363 landed, but not in the shape the design assumed.**
   - It merged via #407 (`fbd46ad0`) on 2026-07-30, one day after the design closed.
   - `f1b3ac25` (2026-08-20) then stopped routing `fix/**` branches. The trigger is now `branches: ['feat/**', 'dev']` (`:34`).
   - So the list of branches that can ship becomes `feat/` only, routing-table cells 5 and 6 go away, and WS-1's fallback for "if #363 stalls" can be deleted.
   - `cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}` at `:90` is as the design expected; #397 still turns it into a plain `false`.

3. **`resolve` can't be a read-only job.** The design calls it about 150 lines that only make `gh` calls and never check out the repo. The code it would take over is now about 288 lines (`:203-490`) plus a 212-line copy in the second agent job (`:598-809`). That code reads `docs/plans/**/status.jsonl` from a checkout, loads `.bkit/scripts/bkit-counter-bus-config.sh`, and commits and pushes a `dev-dispatch` counter row to `dev` (`:276-300`). So `resolve` needs `actions/checkout` (`ref: dev`, `fetch-depth: 0`) and `contents: write`. The upside: today both agent jobs push that same counter row, and a single resolver ends that race.

4. **A test from #363 isn't in the plan.** `.bkit/src/bkit-cloud-ctx-step.integration.test.ts` pulls the "Resolve phase + brief context" step out of the claude job and the opencode job by position. Moving that step into `resolve` breaks it, so it belongs in WS-5.

### The actionlint gate (WS-2, V-6) may never open by itself

- **Upstream hasn't moved.** `ci.yml:396/:399` pins actionlint 1.7.12, which is still the newest official release, and it still rejects the setting: `unexpected key "queue" for "concurrency" section`. The upstream PR (#654) is still open, and upstream issue #719 says the maintainer has been inactive for months.
- **A fork has it.** `kjanat/actionlint` supports `queue` from v1.8.0 (2026-08-19).
- **So the trigger may never fire.** WS-2 waits for "a newer actionlint release" with `queue` support, and that may never happen upstream. The real choice is one of:
  - (a) pin the fork, which means deciding to trust it;
  - (b) turn off that one check for `bkit-cloud.yml` only;
  - (c) ship without `queue` and add a deferral row naming upstream PR #654 as the trigger.

  (c) is the least risky, because it doesn't trust a fork.
- V-1 still holds: `needs.resolve.outputs.lane` in a job-level group passes actionlint.
- The script is now `bkit:lint:workflows` (`package.json:55`), not `lint:workflows`.

### Still true

- **C1–C3:** both lock files are gitignored (`.gitignore:47`, `:54`), and nothing arbitrates between cloud runs. The shipped comment at `bkit-cloud.yml:73-75` still makes the false claim that the orchestrator stale-run guard and status.json lock handle this.
- **C5:** GitHub documents `queue: single | max`. `max` holds up to 100 waiting runs in first-in, first-out order, and is rejected alongside `cancel-in-progress: true`.
- **C6:** `bkit-auto.md:86-92` is FID derivation, with no lock logic.
- **`bkit-ship.md:27`:** the `.dev.lock` rule is unchanged.
- **Nothing from #397 has been built yet:** no `resolve` job, no allowlist, no `bkit-ship-global`. The group is still `bkit-auto-${{ inputs.issue || github.event.workflow_run.head_branch }}` (`:76`).
- **Green `dev` runs:** the job condition at `:111` now skips them, so no agent job boots. The run still enters `bkit-auto-dev`, though, so the V-3 live check still matters.

### Ledgers and line numbers

- **Only 4 deferrals were written, not 11.** The design commit `31ccd3ac` added 4 rows to `docs/deferrals.jsonl`, all open. The reconciler row still says the queue holds a single waiting run and that requirement 1 is met only for N=2, which contradicts the `queue: max` decision.
- **No R-8 row** (`gh workflow run` 403) was written to `docs/failures.jsonl`. The call is now at `bkit-ship.md:659`, and the cloud jobs still have only `actions: read`.
- **Moved line references:**
  - `.bkit/cloud.md:430` is now `:473`, and still makes the false claim that a mid-run cancel can't corrupt a ship. The Cursor row `:382` is now `:411`.
  - In `bkit-modules.integration.test.ts`: T3.1 is now `:791`, render-compare `:840`, T2.7(b) `:887/:890`, Challenge Finding 1 `:2001`.
  - `bkit-manifest.ts:344/:350` is now `:685/:691`.
- **#260 and #324**, where several items were deferred to, are both still open.
- **The YAML parser choice** (`yaml` as a devDependency) hasn't been made yet.

### Suggested changes

1. **Revise the design before planning:**
   - Start from what actually landed: `['feat/**','dev']`, only `feat/` can ship.
   - Name the lane `bkit-fid-{ISSUE}`.
   - Give `resolve` a checkout, `contents: write` and the counter push.
   - Add `bkit-cloud-ctx-step.integration.test.ts` to WS-5.
   - Remove WS-1's stall fallback.
   - Refresh the line numbers.
2. **Rewrite WS-2** as the (a)/(b)/(c) choice above.
3. **Fix the reconciler deferral row** so it matches `queue: max`.
4. **Note the issue body is out of date.** It still states C1–C3 as fact, uses `conclusion == 'success'` as the ship test, lists `feat/**` + `fix/**`, and says to wait for #363. The design is the source of truth.
5. **Board status** is "In progress"; the design close step sets "In Review" (`bkit-design.md:966`).

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-10-11T11:04:36.000Z

## Re-verification of the 2026-10-07 design check against `dev` @ `a2385da2` (2026-10-11)

**Headline: the check's verdict still stands — the design is not ready for `/bkit-plan` — but its evidence has rotted. Three findings remain valid, one was already fixed by an unrelated change, and the design document it critiques has been deleted from `dev`.**

### 1. The design document is gone (new, blocking)

Commit `c9a58f73` (2026-10-09, "delete: remove outdated audit workflow and cloud app plans") deleted **all of `docs/plans/`** — 933 files, ~194k lines — including `docs/plans/202607/397-cloud-concurrency-arbitration-design.md` and every log under `logs/397-cloud-concurrency-arbitration/`. The directory does not exist in the tree at HEAD.

- Everything is recoverable from git history (design committed in `31ccd3ac`; intact at `3a6561b6`).
- All four `docs/deferrals.jsonl` rows for #397 (`:59-:62`) reference `docs/plans/202607/logs/397-cloud-concurrency-arbitration/design-v1-draft.md` — now dangling.
- **Action: restore the design doc from history before any further review pass; update the deferral references at the same time.**

### 2. Findings from 2026-10-07 that still hold

**Finding 1 — per-issue lane never matches (STILL VALID).** The design names the job-level lane `bkit-fid-{FID}` (design doc :122). Today: manual dispatch sets `FID="$IN_ISSUE"` (bare issue number, `bkit-cloud.yml:184`); the CI path keeps the full slug from the PR-body marker or branch name (`:375`, `:386`). A dispatched `/bkit-debug` and a CI-triggered `/bkit-ship` for the same issue still produce different group names and run concurrently. Fix unchanged: **key the lane on the issue number, `bkit-fid-{ISSUE}`**, not the slug.

**Finding 2 — #363 landed, shape differs from design's assumption (STILL VALID, one date wrong).**
- Merged via #407 (`fbd46ad0`) on 2026-07-30 ✓.
- `f1b3ac25` retired `fix/**` routing — **committed 2026-08-25** (check said 2026-08-20). Trigger is now `branches: ['feat/**', 'dev']` (`:34`), so routing cells 5/6 are gone and WS-1's stall fallback can be deleted ✓.
- `cancel-in-progress: ${{ github.event.workflow_run.head_branch != 'dev' }}` now at `:78` (was `:90`) — #397 still flattens it to `false`.

**Green `dev` runs (STILL VALID).** The `context` job `if:` (`:96-103`) excludes `dev`+success; the ctx step also no-ops at `:280-283`. The run still enters `bkit-auto-dev`, so the V-3 live check (does a skipped-job run hold the workflow-level group?) still matters.

**C1–C3 (STILL VALID).** Both locks gitignored (`.gitignore:54` per-FID, `:61` `.dev.lock` — line numbers moved from :47/:54); nothing arbitrates across cloud runs; group is still `bkit-auto-${{ inputs.issue || github.event.workflow_run.head_branch }}` (`:69`, was `:76`); no `bkit-ship-global`, no allowlist, no job-level concurrency. **Nothing from #397 has been built.** `.dev.lock` rule unchanged in substance (now `.bkit/core/workflows/bkit-ship.md:24`, was `:27`). Note: `bkit-auto.md:86-92` no longer holds FID derivation — FID is now derived by `bkit runs context` (`:63-67`); the stale-run guard lives in the workflow's ctx step.

**cloud.md false claim (STILL VALID).** `.bkit/cloud.md:480` (was `:473`, originally `:430`) still says "Ship squash-merge atomic — mid-run cancels cannot corrupt PR state."

### 3. Finding 3 ("resolve can't be read-only") — SUPERSEDED by #467

The check said the design's new `resolve` job would absorb ~288 duplicated lines (`:203-490` + `:598-809`) and therefore needs checkout + `contents: write`. **#467 (`f7879e34`, 2026-10-10) already collapsed the two copies into a single `context` job** (`bkit-cloud.yml:94-441`) that checks out `dev` with `fetch-depth: 0`, holds `contents: write`, and owns the dev-dispatch counter commit/push/verify (`:253-262`). Workflow shrank 849 → 566 lines.

Consequences for the design:
- The `resolve` job is ~80% built — as the `context` job. **Extend `context` with `lane`/`issue` outputs instead of adding a new job**; the design's "second 212-line copy" and the "both agent jobs push the same counter row" race no longer exist (the context job does it once).
- WS-4's agent-job refactor shrinks accordingly; the "no checkout, gh calls only" design constraint for resolve is moot — the job that resolves already has a checkout and write scope, for the counter.

### 4. Finding 4 (ctx-step test) — moved and already adapted

`.bkit/src/bkit-cloud-ctx-step.integration.test.ts` no longer exists; the test is now `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`. Extraction is **marker-based** (`- name: Resolve phase + brief context`), not positional, and it pulls occurrence 0 from the single `context` job (`:83`). It still belongs in WS-5's scope, but the breakage mode is narrower: it breaks only if the design renames the step or moves it out of the file — not merely on job reshuffles.

### 5. Actionlint gate (WS-2 / V-6) — still blocked upstream; fork moved on

- **Upstream (`rhysd/actionlint`):** latest release is still **v1.7.12** (2026-03-30); `bkit-ci.yml:505` still pins it (path moved from `ci.yml:396/:399`). PR #654 ("concurrency: Add support for `queue` key") is **still open** as of today (created 2026-04-22, last updated 2026-09-29); upstream `main` was last pushed 2026-07-16. The trigger "a newer official release supports `queue`" still has not fired.
- **GitHub docs:** `queue: single | max` is officially documented — `max` holds up to 100 pending runs FIFO and is invalid with `cancel-in-progress: true`. C5 confirmed.
- **Fork:** `kjanat/actionlint` is now at **v1.17.0** (2026-09-13; check said v1.8.0) and explicitly validates `queue`, including the `queue: max` + `cancel-in-progress: true` conflict.
- The (a)/(b)/(c) choice is unchanged: (a) pin the fork, (b) suppress the one check for `bkit-cloud.yml` only, (c) ship without `queue` + deferral naming PR #654. (c) remains the least risky.

### 6. Ledgers and references

- **4 deferral rows** confirmed (`docs/deferrals.jsonl:59-62`), all OPEN. The reconciler row (`:59`) still states GHA holds a single pending run and requirement 1 is met for N=2 only — **still contradicts the `queue: max` arm** the design adopted. Update it whichever way WS-2 lands.
- **No R-8 row** in `docs/failures.jsonl` — confirmed. The `gh workflow run` call has since moved behind `bkit runs wait --dispatch-if-absent` (`.bkit/core/engine/commands/workflow/runs.ts:1165` logs "gh workflow run failed (403 = actions:write scope)"); cloud jobs still have only `actions: read`. The risk is real but now one indirection away from `bkit-ship.md`.
- **Stale line refs:** T3.1/T2.7 now in `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` (`:53-71` / `:121-135`); `bkit-modules.integration.test.ts` no longer exists. `bkit-manifest.ts` moved to `.bkit/core/engine/install/manifest.ts` (old `:344/:350` and `:685/:691` refs both dead).
- **`yaml` devDependency now present** (`package.json:82`, `^2.9.1`) — the open question the check flagged as undecided is settled in the design's recommended direction.
- **#260 and #324 still open** ✓.

### Suggested next steps

1. **Restore the design doc from `31ccd3ac`** (or `3a6561b6`) and rebase it onto post-#467 reality: extend the existing `context` job (new `lane`/`issue` outputs + job-level `concurrency` on the agent jobs) instead of proposing a new `resolve` job.
2. Key the FID lane on `{ISSUE}`, not `{FID}`.
3. Rewrite WS-2 as the (a)/(b)/(c) fork decision; treat (c) as default.
4. Fix deferral `:59` to drop the N=2/depth-1 language (or scope it explicitly to the deferred arm); repair the four rows' dangling `docs/plans/` references after restoring the doc.
5. Write the R-8 `docs/failures.jsonl` row against `runs.ts:1165` (cloud jobs are `actions: read`-only).
6. Keep cloud.md :480 and the V-3 live-run gate in scope — both still open.

_Note for future checks: reference the commit SHA each claim was verified against (as above). The previous check (`3a6561b6`) was accurate for 3 days before #467 and the docs/plans purge invalidated large parts of it._

## Issue comment — posted 2026-11-14T00:38:07.000Z

**Related: #924 — Let every workflow land on local dev without pushing — https://github.com/cbartens/bkit/issues/924**

#924 queues local landings behind a repo-wide landing lock. Cloud and Actions runs always publish, so this issue's cloud ship arbitration is unchanged. #924 also edits the `dev` arm of `bkit-cloud.yml`: it reads every feature ID in a pushed range and starts one `/bkit-debug` covering every feature since the last green `dev` run. That edit has to respect the `bkit-auto-*` concurrency group discussed here. It is planned in #939 — Batch push support — https://github.com/cbartens/bkit/issues/939.

Also related: #639 — Land parallel workflow closes on dev without colliding — https://github.com/cbartens/bkit/issues/639

## Issue comment — posted 2026-11-24T06:39:52.000Z

2026-11-24 · Tracker organisation

Filed as a **Task** under [#753](https://github.com/cbartens/bkit/issues/753) in [Future Releases](https://github.com/cbartens/bkit/milestone/17).

Former parent: [#750](https://github.com/cbartens/bkit/issues/750).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:00:23.000Z

2026-11-25 · Aligned this description with the idea headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

Answers were relayed to this session by the owner's parent session (v6.5 preparation).

Fact checked before the interview: the per-feature workflow lock (`docs/plans/*/logs/**/.lock`) is gitignored (`.gitignore:54`) and `bkit locks acquire` (`.bkit/core/engine/commands/workflow/locks.ts`) reads only the local file and local `status.jsonl`, so it does not arbitrate between cloud runners. The claim at `.github/workflows/bkit-cloud.yml:79-82` that it handles the dispatch-vs-CI race is false in the cloud. Both gaps of #397 are open.

### Settled

- Q1 Scope: A) Fix both gaps at the GitHub Actions level — one ship at a time repo-wide, and a dispatched run and a CI-started run for the same issue never run at once.
- Q4 Proof it works: neither option as written. Live cloud runs are NOT part of this issue's scope. The build verifies with YAML checks (actionlint) and the existing workflow-template tests. The issue closes on merge with no live-run task and no deferral row for it; the owner runs a live check separately and reports back outside this issue.
- Q5 A ship that waited: A) It brings its PR branch up to date with `dev` through `/bkit-ship`'s existing update-branch step and carries on; on a conflict it stops on ship's normal conflict path.
- Q6 Can latest-wins cancel a ship: B) No. A running ship is never cancelled. While a ship for an issue runs, newer runs for that issue wait; latest-wins still applies to every other phase. Owner's reason: ship does bookkeeping after the merge (issue close, `bkit:ship` → `bkit:merged` label swap, archive); a cancel between merge and bookkeeping leaves a merged PR with an open issue and stale labels.
- Q7 Draft acceptance scenario: A) Accepted, with Q6 changed to B; success criterion 2 and the process sketch updated to match.

### Assumed, not confirmed

- Q2 Waiting-line depth: A) Use `queue: max` and add a narrow per-file actionlint ignore (`.github/actionlint.yaml` `paths:` entry for `unexpected key "queue" for "concurrency" section`) on `bkit-cloud.yml` only, shipped to consumers with the workflow — step 1: GitHub's default single pending slot drops a waiting ship once three or more arrive (breaks requirement 1), and pinning the `kjanat/actionlint` fork loosens security by trusting a third-party build; the per-file, per-rule opt-out is the form the rules allow but needs the owner's confirmation, so it stays in the design's open questions for the owner to override. Probe: actionlint 1.7.12 with that `paths:` ignore exits 0 on a workflow carrying `queue: max`.
- Q3 Two runs for the same issue: A) Latest wins within one issue, as #973 (`6bdafabc5`) restored; the repo-wide ship line never cancels another feature's ship — step 2: #973's fix is the standing decision and nothing since overturns it. Narrowed by Q6: a running ship is the exception.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

A maintainer has several issues running through the cloud router (`bkit-cloud.yml`). When two or more feature PRs turn green around the same time, they want exactly one ship running while the rest wait in line without booting a runner and without any being dropped. When the same issue gets both a dispatched run and a CI-started run, they want the two never to run side by side and no spurious `bkit:failed` label.

#### Success Criteria

1. With N ships arriving together (N up to 100), exactly one runs; the other N−1 show as waiting in the Actions UI, use no runner minutes, and each runs in turn. No ship is dropped, or cancelled by another feature's ship.
2. A dispatched run and a CI-started run for the same issue never run at the same time. Outside ship, the newer one replaces the older one (latest wins). A running ship is never cancelled: newer runs for that issue wait until it finishes.
3. `dev` keeps today's behaviour: one debug run at a time, queue not cancel; no-op starts still get their own `skip-{run id}` group and touch nobody.
4. Every wait or replacement is visible in the Actions UI with a readable group name; no `bkit:failed` label comes from a run that only waited.
5. actionlint passes on `bkit-cloud.yml` in this repo and in a fresh consumer install, and the existing workflow-template tests cover the new grouping. No live cloud run is part of this issue.

#### Key Edge Cases

- A dispatched run knows only the issue number (`363`); a CI-started run knows the branch (`feat/363-slug`). GitHub cannot normalise both before the run starts, so the same-issue line must live at job level, keyed on the issue number the `context` job resolves.
- A ship that waited starts after `dev` has moved: it updates its PR branch through ship's existing step, or stops on the normal conflict path; never a stale-PR-head failure.
- `queue: max` is invalid together with `cancel-in-progress: true`; the repo-wide ship line queues while the same-issue line is latest-wins outside ship, so the two lines are different groups at different levels.
- A running ship must not be cancelled by a newer same-issue run, even though latest-wins applies to every other phase.
- #939 (Batch push support) edits the same `concurrency` block; this design fixes the shape #939 builds on.

#### Process Sketch

- WHEN feature A's ship is running and feature B's PR turns green → THEN B's ship waits in the repo-wide ship line and starts when A's finishes.
- WHEN three or more ships arrive together → THEN all wait in arrival order and none is dropped.
- WHEN a dispatched `/bkit-debug` for issue 363 is running and a CI-started non-ship run for `feat/363-*` arrives → THEN the newer run replaces the older one on the issue-363 line.
- WHEN a ship for issue 363 is running and any newer run for issue 363 arrives → THEN the newer run waits until the ship finishes; the ship is never cancelled.
- WHEN a `dev` CI run fails → THEN one `/bkit-debug` runs on `dev` at a time, and the next waits.
- WHEN a CI run finishes with nothing to do → THEN it gets its own group and touches no other run.
