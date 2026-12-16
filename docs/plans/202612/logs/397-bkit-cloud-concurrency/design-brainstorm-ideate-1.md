# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

## Shared base (all three approaches)

Every approach below keeps this base. It follows the settled grill answers (Q1 GHA-level, Q4 no live runs, Q5 waiting ship updates its branch, Q6 running ship never cancelled) and the assumed Q2:

- **Workflow-level lane (the ship line), evaluated from the trigger payload before any job boots.** In the existing `concurrency:` block of `.github/workflows/bkit-cloud.yml:70-101` (and the identical template `.bkit/templates/.github/workflows/bkit-cloud.yml:70-101`), the group becomes three-armed:
  - `bkit-ship` when `inputs.phase == 'ship'`, or when the run passes today's four route conditions (`:85-89`) and is a green `feat/**` run (trigger is `['feat/**','dev']`, `:43`, so green non-`dev` = green `feat/**`).
  - `bkit-auto-dev` for a routed red `dev` run (today's arm, unchanged).
  - `format('skip-{0}', github.run_id)` (renamed per-run key, e.g. `bkit-run-{run_id}`) for every other run, including non-ship dispatches and red `feat/**` runs: their same-issue control moves to job level.
  - `cancel-in-progress: false` (constant) and `queue: max` (constant). That makes N ships wait first-in, first-out with no runner booted (criterion 1), and fixes the dropped-pending-run hole that decision `363-dev-concurrency-queue-not-cancel` records for `bkit-auto-dev` as a side effect.
  - actionlint 1.7.12 rejects `queue` (`unexpected key "queue" for "concurrency" section`). Q2's narrow ignore goes in `.github/actionlint.yaml`, which does not exist today, as a `paths:` entry for `bkit-cloud.yml` and that one message only. It ships with the workflow.
- **Job-level lane (the same-issue line), evaluated after `context` resolves the issue.** The `context` job (`:112-139`) already computes `ISSUE` on the CI path (`:583`, `:645`) and has `IN_ISSUE` on dispatch (`:345`). It gains two outputs, `lane` and `cancel`:
  - `lane` is `bkit-issue-{ISSUE}`, keyed on the bare issue number, never on the FID slug (2026-10-07 check, finding 1). For the `dev` arm it is a per-run key, because `dev` is already serialised one level up and is n/a in the target model; that leaves the `dev` arm free for #939's multi-feature batch.
  - The `run` (`:698`), `opencode` (`:773`) and `codex` (`:842`) jobs each get `concurrency: { group: needs.context.outputs.lane, cancel-in-progress: needs.context.outputs.cancel == 'true' }`, with no `queue` key, so the default `single` applies. This replaces the codex job's own `-codex` block (`:855-857`). Only one agent job runs per run, so sharing one group name across the three jobs is safe. V-1 (job-level group reading `needs`) already passed actionlint.
- **What stays:** the in-workflow `.dev.lock` (`bkit-ship.md`) and the per-feature `.lock` stay unchanged as corruption backstops (req 4). The false claims at `bkit-cloud.yml:79-82`, `.bkit/cloud.md` (the "mid-run cancels cannot corrupt" line, ~`:480`) and `docs/deployments.md:718` get rewritten, and two decision rows are superseded: `cloud-concurrency-keys-per-trigger-surface` and `363-dev-concurrency-queue-not-cancel` (dropped-run clause).
- **Verification (Q4):** actionlint plus the existing workflow-template tests (`.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts`, render-compare, `cloud-ctx-step.integration.test.ts` by step-name marker). No live run, and no deferral row for one.

The three approaches differ in one thing only: **how the `cancel` output is set, so that a newer non-ship run replaces an older non-ship run (latest wins, Q3 / #973) but never cancels a running ship (Q6).** The difficulty is that GitHub decides `cancel-in-progress` from the *arriving* run's setting, and the arriving run does not know what is already running.

## Approach A — Ship-aware cancel flag from a run probe in `context` ⭐ Recommended

Summary:

- **Rule:** the `context` job sets `cancel=true` for a ship and `cancel=false` for a non-ship run when a ship run for the same issue is `in_progress` (otherwise `cancel=true`). Latest wins holds everywhere except over a running ship.
- **How the probe finds a ship:** the ctx step already calls `gh run list` with `actions: read` (stale-run guard, `:593`). The probe uses the same call on `bkit-cloud.yml` runs (`--status in_progress`, excluding `github.run_id`) and matches the run name.
  - The dispatch run name is already `bkit auto ship({issue})` (`:65-68`).
  - The CI-started run name is extended so a green `feat/**` run reads `bkit auto ship({head_branch})`. The issue is then recovered with the existing `bkit workflow fids parse` (decision `719-cloud-router-issue-id-via-workflow-fids-parse`).
  - The probe can sit inline in the ctx step, or as a small `bkit runs` verb reusing `runs.ts` API helpers (`Engine over agents`). That choice is left to the plan.
- **Why the probe sees every ship that matters:** the probe runs as the last step of `context`, so only seconds pass before the agent job enters the line. A ship's own `context` job (checkout, install) runs for minutes, and its run shows `in_progress` throughout. So any ship already holding the issue line was visible when the probe ran.
- **Safe failure:** if the probe errors, it sets `cancel=false`, because waiting can never cancel a ship.
- **Ship arriving while a non-ship run for the same issue runs:** the ship cancels it (latest wins, ship is the newer arrival). Ship therefore never stalls on the line while holding `bkit-ship`, which removes the old head-of-line risk R-9.

<!-- prettier-ignore -->
| Field | Value |
| --- | --- |
| `Complexity` | `MEDIUM` |
| Extensibility | Exceptions to latest wins become one more rule in one probe. A future "never cancel" phase is one more name match. #939's batch debug rides the unchanged `bkit-auto-dev` arm and per-run lane. |
| Risk | The probe misreads a ship run (run-name drift, a new title format, a `gh` API hiccup), and a newer non-ship run cancels a running ship between merge and bookkeeping. Mitigations: match on one fixed run-name prefix asserted by a template test; fail-safe to `cancel=false`. Not verified: whether anything reads today's CI-started run name `bkit auto {commit message}` (plan must grep). |
| Maintenance | One probe (about 10-20 lines of shell, or one engine verb with a unit test) and one run-name rule. Both are pinned by the workflow-template tests. |
| Reuse vs new | Reuses the `context` job, the `gh run list` pattern and `actions: read` scope, `bkit workflow fids parse`, the existing run-name expression and the existing `skip-{run_id}` arm. Net-new: two `context` outputs, three job-level `concurrency` blocks, a ship arm in the workflow-level group, the `queue: max` key, `.github/actionlint.yaml`, the probe, and test assertions. |

## Approach B — Queue on the same-issue line, ship alone cancels

Summary:

- **Rule:** `cancel` is set from the run's own phase only, `cancel = (phase == 'ship')`, with no probe.
- **Outcomes:**
  - A ship replaces a running non-ship run for its issue.
  - Every non-ship run waits for the running run of its issue to finish.
  - Among waiting runs, GitHub's single pending slot keeps the newest one, so latest wins among waiters.
- **Why ships are safe:** a running ship is never cancelled, because nothing on the line has `cancel=true` except ships, and two ships for one issue are already serialised by `bkit-ship`. A ship never waits on the line, so it can never be displaced from the single slot.
- **The departure:** this moves away from latest wins for a *running* non-ship run. A stale `/bkit-debug` finishes before the newer one starts, which is data-safe but costs runner minutes. That departs from #973's restored latest wins (Q3, assumed) and goes to the owner (`Decision order` step 1).

<!-- prettier-ignore -->
| Field | Value |
| --- | --- |
| `Complexity` | `LOW` |
| Extensibility | Static rule from the phase; any future phase rule is a one-line expression change. No run-history dependency. |
| Risk | A superseded non-ship run keeps working and pushing until it ends. The newer run then starts on a branch the stale run moved, so wasted minutes and an occasional rebase or conflict stop are possible. Data stays safe: the locks backstop, and ship's existing update-branch path handles a moved `dev`. |
| Maintenance | Lowest: one expression, no probe, no run-name change. |
| Reuse vs new | Same reuse as A minus the probe and run-name change. Net-new: two `context` outputs (or `cancel` derived inline from `needs.context.outputs.phase`), three job-level blocks, the workflow-level ship arm, `queue: max`, `.github/actionlint.yaml` and test assertions. |

## Approach C — Gate jobs: a ship-hold line plus a claim job

Summary:

- **Rule:** no probe and no run-name change; two tiny jobs per run do the work, using two job-level groups per issue.
  - `bkit-ship-hold-{ISSUE}` has `cancel-in-progress: false`.
  - `bkit-issue-{ISSUE}` has `cancel-in-progress: true`.
- **A ship run** first runs a `claim` job in `bkit-issue-{ISSUE}`, which cancels any running non-ship agent job (latest wins). Its agent job then holds `bkit-ship-hold-{ISSUE}`.
- **A non-ship run** first runs a `ship-wait` job in `bkit-ship-hold-{ISSUE}`, which waits while a ship holds it. Its agent job then enters `bkit-issue-{ISSUE}` with cancel on.

<!-- prettier-ignore -->
| Field | Value |
| --- | --- |
| `Complexity` | `HIGH` |
| Extensibility | Each new exception needs another hold group and gate job. The cancel and wait rules live in the group topology, not in a readable rule. |
| Risk | Handoff races. After a ship's `claim` job ends and before its agent job takes `ship-hold`, a non-ship `ship-wait` can pass the free hold group, and its agent job can then run beside the ship. A pending ship agent job in `ship-hold` needs `queue: max` (a second actionlint-ignored key) or a newer `ship-wait` displaces it and the ship is dropped. Two extra jobs per run bill at least one runner-minute each. |
| Maintenance | Highest: four interacting groups per issue, two jobs that do nothing but hold a slot, and tests that must pin the ordering of `needs:` chains. |
| Reuse vs new | Reuses `context` outputs and GitHub concurrency only (no API reads). Net-new: two gate jobs, two group families, `needs:` rewiring on three agent jobs, plus everything in the shared base. |

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A (ship-aware cancel flag from a probe in `context`). | B (queue on the issue line); C (gate jobs). | `Decision order` step 2: #973's latest wins (Q3) stands and B departs from it for running non-ship runs, so B goes to the owner as a choice rather than a default (step 1, departure from an owner decision). Step 5: between A and C, A has fewer moving parts (one probe against two gate jobs and four groups per issue), lower running cost (no extra runner-minutes per run) and no handoff race. Goal: `Runs finish unattended` (no spurious `bkit:failed`, no dropped ship). |
| Put the ship line at workflow level as `bkit-ship` with `cancel-in-progress: false` and `queue: max`. | The issue body's `conclusion == 'success'` discriminator; ship line at job level. | Step 3: the payload carries `inputs.phase` and the route conditions at `bkit-cloud.yml:85-89`, so a ship can be identified before a runner boots (criterion 1, "use no runner minutes"). The 2026-10-07 check showed the bare `conclusion == 'success'` admits green `dev`, while today's `!(dev && success)` arm already excludes it. Step 3: GitHub documents `queue: max` (up to 100 pending, first-in-first-out) as invalid only with `cancel-in-progress: true`, hence the constant `false`. |
| Same-issue line at job level, keyed `bkit-issue-{ISSUE}` from new `context` outputs. | Key on the FID slug; external sentinel (issue option (b): cache, `bkit-cloud-locks` ref); accept and document (issue option (a)). | Step 3: decision `cloud-concurrency-keys-per-trigger-surface` records that the payload cannot normalise `363` and `feat/363-slug`, so the line must sit after `context`. The slug key never matches across surfaces (2026-10-07 check, finding 1). Step 1: option (a) contradicts settled Q1, which asks for a GHA-level fix. Option (b) adds a state surface with leaked-lock recovery, which no approach beats it by needing. |
| Extend the existing `context` job (`:112`), no new `resolve` job. | The July design's separate `resolve` job. | Step 2: #467 (`f7879e34`) already collapsed the derivation into `context`, which has checkout, `contents: write` and the counter push (2026-10-11 re-verification, section 3). Prefer reuse over new code. |
| `queue: max` with a per-file, per-message actionlint ignore in a new `.github/actionlint.yaml`, shipped with the workflow (Q2, assumed). | Pin the `kjanat/actionlint` fork; ship without `queue` and add a deferral naming upstream PR #654. | Step 1: pinning the fork loosens security by trusting a third-party build. Without `queue`, the single pending slot drops a waiting ship once 3 or more arrive, which breaks requirement 1. Stays an open question for the owner, as the grill records. |
| `dev` keeps `bkit-auto-dev` at workflow level, now with `queue: max`; its job-level lane is per run. | Put `dev` debug on the issue line. | Step 2: decision `363-dev-concurrency-queue-not-cancel` stands (one at a time, queue not cancel), and `queue: max` removes the older-pending-run drop it records. The target model marks same-issue as n/a for `dev`, and #939's batch debug covers several features, so it cannot key on one issue. |
| A ship that arrives while a non-ship run for its issue runs cancels that run (ship `cancel=true`). | Ship waits on the issue line (`cancel=false`). | Step 6, `Runs finish unattended`: waiting would hold `bkit-ship` while stalled (old R-9 head-of-line), blocking every other feature's ship. Criterion 2 says latest wins outside a running ship, and the arriving ship is the newer run. Flag for the design: this cancels a dispatched build or debug the ship outran, which `cloud-feat-dispatch-skips-while-build-owns-branch` already makes rare. |
| Probe fails safe to `cancel=false`. | Fail open to `cancel=true`. | Step 1: failing open can cancel a running ship between merge and bookkeeping, which Q6 forbids. Failing safe costs only a wait. |
