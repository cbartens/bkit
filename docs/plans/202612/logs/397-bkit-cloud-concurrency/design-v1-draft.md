# Design: bkit-cloud concurrency — one ship at a time, one run per issue

## Related Issues

- #983 — Cloud: manual dispatch misreads the issue, early failures are silent (open) — https://github.com/cbartens/bkit/issues/983
- #973 — Cloud: a ship waiting on CI is cancelled when that CI finishes (closed) — https://github.com/cbartens/bkit/issues/973
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #842 — Ship fails when the local feature branch differs from GitHub's (closed) — https://github.com/cbartens/bkit/issues/842
- #1259 — Ship close fails when its checks log to one other active run (closed) — https://github.com/cbartens/bkit/issues/1259
- #74 — Ship workflow cancels feature CI run mid-flight (closed) — https://github.com/cbartens/bkit/issues/74
- #804 — Make #719's criteria say a cloud run starts exactly one agent job (closed) — https://github.com/cbartens/bkit/issues/804
- #1169 — Cut hardening that only stops deliberate bypass (closed) — https://github.com/cbartens/bkit/issues/1169
- #108 — GitHub issue status change launches a cloud agent (closed) — https://github.com/cbartens/bkit/issues/108
- #661 — Ship reruns CI after a dev sync with no code changes (closed) — https://github.com/cbartens/bkit/issues/661

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (grill Q7, accepted with Q6 = B). Changes to the draft are listed in `Decisions` (rows D11-D14).

### Narrative

A maintainer has several issues running through the cloud router (`bkit-cloud.yml`). When two or more feature PRs turn green around the same time, they want exactly one ship running while the rest wait in line, without booting a runner and without any being dropped. When the same issue gets both a dispatched run and a CI-started run, they want the two never to run side by side, a running ship never to be cut off between its merge and its bookkeeping, and no spurious `bkit:failed` label on a run that only waited.

### Success Criteria

1. With N ships arriving together (N up to 100), exactly one runs; the other N−1 show as waiting in the Actions UI, use no runner minutes, and each runs in turn. No ship is dropped, or cancelled by another feature's ship.
2. A dispatched run and a CI-started run for the same issue never run their agent jobs at the same time. The newer run replaces the older one (latest wins), with one exception: a running ship is never cancelled, so newer runs for that issue wait until it finishes.
3. `dev` keeps today's behaviour: one debug run at a time, queue not cancel, now with no older pending run dropped. Every run that is neither a ship nor a `dev` debug, no-op starts included, gets its own `bkit-run-{run id}` group at workflow level and touches nobody there.
4. Every wait or replacement is visible in the Actions UI with a readable group name and run name; no `bkit:failed` label comes from a run that only waited.
5. actionlint passes on `bkit-cloud.yml` in this repo and in a fresh consumer copy, the workflow-template tests cover the new grouping, and unit tests cover the cancel decision. No live cloud run is part of this issue.

### Key Edge Cases

- **Two payload shapes, one issue.** A dispatched run knows only the issue input (`363`, or a full FID such as `363-route-post-merge`); a CI-started run knows only the branch (`feat/363-route-post-merge`). GitHub cannot make the two equal before the run starts, so the same-issue lane lives at job level, keyed on the issue id the `context` job derives with the engine.
- **GitHub reads `cancel-in-progress` from the arriving run.** A running ship cannot protect itself. So the arriving run's `context` job checks whether a ship for its issue is in flight, and turns cancel off when one is, or when it cannot tell.
- **A CI run finishing on a ship's own branch.** Ship's sync-merge commit carries the `bkit [auto route]` marker and ship waits for that CI. When it goes green, the new run is a ship candidate and queues behind the running ship on the repo-wide line instead of cancelling it; when it starts, the PR is merged and its `context` job no-ops ("No open PR for branch").
- **A dispatched ship that waited.** It starts after a ship for the same issue already merged. Its `context` job finds no open PR for the issue and no-ops with a notice; it never boots an agent that then fails with `bkit:failed`.
- **A ship that waited for another feature.** It starts after `dev` moved: it updates its PR branch through ship's existing update-branch step, or stops on ship's normal conflict path (Q5).
- **`queue: max` is invalid with `cancel-in-progress: true`.** The repo-wide line queues while the issue lane is latest-wins, so the two are different groups at different levels.
- **#939 (Batch push support)** edits the same `concurrency` block. The `dev` arm keeps its workflow-level group and gets a per-run job-level lane, so a batch debug covering several features never has to pick one issue.

### Process Sketch

- WHEN feature A's ship is running and feature B's PR turns green → THEN B's run waits on `bkit-ship-global` without a runner and starts when A's run finishes.
- WHEN three or more ships arrive together → THEN all wait in arrival order and none is dropped.
- WHEN a dispatched `/bkit-debug` for issue 363 is running and a CI-started debug for `feat/363-*` arrives → THEN the newer run's agent job replaces the older one on the `bkit-issue-363` lane.
- WHEN a ship for issue 363 is running and any newer run for issue 363 arrives → THEN the newer run's agent job waits on the lane until the ship finishes; the ship is never cancelled.
- WHEN a ship for issue 363 arrives while a non-ship run for issue 363 is running → THEN the ship replaces it (latest wins).
- WHEN a `dev` CI run fails → THEN one `/bkit-debug` runs on `dev` at a time, and every later one waits in order.
- WHEN a CI run finishes with nothing to do → THEN it gets its own `bkit-run-{run id}` group and touches no other run.

## Out of Scope

- **Live cloud runs.** Settled by Q4: the build verifies with actionlint, the workflow-template tests and unit tests; the owner runs a live check separately. No live-run task and no deferral row for it.
- **Router and executor split** (a light router workflow that starts a second, single-trigger executor workflow). It needs `actions: write` on the cloud token and a second copy-and-own workflow file; it is the shape #260 and #324 want. Carried by deferral `397-router-executor-split-as-shared-dispatch-primitive`.
- **A cross-runner lock** (orphan git ref or issue-label compare-and-swap). It adds a durable state surface whose lock can outlive a killed runner. Carried by deferral `397-external-cross-runner-lock-primitive-ref-or-label-cas`.
- **Recovery for a ship cancelled by hand between merge and bookkeeping** (merged PR, open issue, stale `bkit:ship` label). This design never cancels a ship itself; a person cancelling a hung ship is a separate tool. Deferral `397-recover-hand-cancelled-ship-bookkeeping`.
- **A sweep for ships past the 100-run queue limit.** `queue: max` holds 100 waiting runs; a sweep that re-dispatches green PRs with no ship in flight belongs to #260. Deferral `397-ship-lane-reconciler-for-depth-1-queue-eviction` (updated to the `queue: max` shape).
- **Removing the actionlint ignore once upstream actionlint supports `queue`.** Blocked on upstream PR #654 shipping in a release. Deferral `397-actionlint-queue-ignore-retire-on-upstream-release`.
- **`timeout-minutes` on the agent jobs** to bound how long one ship holds the line. A timeout kills a running job, which is the same mid-bookkeeping cancel Q6 forbids. Not deferred: rejected (see `Approaches Considered`).
- **Renaming the `dev-dispatch-dropped` summary row.** Its text changes; its parsed type name stays, because tests and the job summary parse it.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | `Verdict` | Why |
| --- | --- | --- | --- |
| Repo-wide ship line (one ship at a time, FIFO, no runner while waiting) | Workflow-level `concurrency:` block, `.github/workflows/bkit-cloud.yml:70-101` and `.bkit/templates/.github/workflows/bkit-cloud.yml` (same lines); its four route conditions repeat the `context` job `if:` (`:114-121`). | `EXTEND` | The block already splits real routes from no-op starts with the same four conditions; it gains a ship arm, a `dev` arm and a per-run arm, `cancel-in-progress: false` and `queue: max`. |
| Same-issue lane across dispatch and CI runs | The codex job's job-level block (`bkit-cloud.yml:852-857`, group `bkit-auto-{issue or branch}-codex`). | `EXTEND` | Generalised to one identical block on `run`, `opencode` and `codex`, keyed on the `context` job's `lane` output instead of the payload. |
| Issue id for the lane | `context` job ctx step: `IN_ISSUE` (`:312`, `:345`), `ISSUE` from `bkit fids parse` (`:583`, `:645`); decision `719-cloud-router-issue-id-via-workflow-fids-parse`. | `EXTEND` | The value is already computed; the step passes it to the lane verb and publishes `lane` and `cancel` outputs (today only `phase`, `arg`, `skip`, `:136-138`). |
| Ship-in-flight check and cancel decision | `bkit runs` noun (`.bkit/core/engine/commands/workflow/runs.ts`: `gh` helpers, `runs wait`, `runs context`); parsers `fromMarker` / `fromBranch` / `issueIdOf` in `fids.ts`; the ctx step's `gh run list` stale-run guard (`:593`) with `actions: read`. | `EXTEND` | A new verb on the existing `bkit runs` noun (working name `bkit runs lane`) reusing its `gh` plumbing and the fids parsers. Searched `commands/workflow/` for an existing run-in-flight classifier: none. Engine, not shell, per `Engine over agents`. |
| Run name that marks a ship | `run-name` expression, `bkit-cloud.yml:65-68` (dispatch: `bkit auto <phase>(<issue>)`; CI: `bkit auto <commit message>`). `git grep "bkit auto"` outside plans: only the two workflow copies and the v6.0.0 fixture read it. | `EXTEND` | CI runs that enter `bkit-ship-global` get the prefix `bkit auto ship(<branch>)`; the probe reads it from one `gh run list` call. |
| No-op for a ship whose PR is already merged | Feat arm "No open PR for branch" no-op (`bkit-cloud.yml:624-628`); #983's planned issue-to-PR lookup for `bkit runs context --issue` (not yet in `runs.ts`). | `EXTEND` | The CI arm already no-ops. The dispatch-ship arm gains the same no-op, using one shared issue-to-PR lookup that #983 also uses (see `Risks & Open Questions`). |
| actionlint accepting `queue` on `bkit-cloud.yml` only | None. Searched `.github/actionlint.yaml`, `.github/actionlint.yml`: absent. `bkit-ci.yml:121` notes actionlint runs with no suppress config. | `NEW` | actionlint 1.7.12 rejects `queue`; a `paths:` ignore for that one file and that one message is the narrowest form. Ships as a copy-and-own template next to the workflow. |
| Warn consumers whose copied router lacks the new grouping | `buildCloudSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts:395+` (already emits a re-copy instruction). | `EXTEND` | New findings in the same function: router without `bkit-ship-global`, `queue: max` next to a non-`false` workflow-level `cancel-in-progress`, or `queue:` with no actionlint ignore. |
| Tests of the grouping | `workflow-templates.integration.test.ts:229-350` (T3.1 and the do-nothing-run suite, including the codex-only latest-wins assertion at `:348`); `cloud-ctx-step.integration.test.ts` (step-name marker); `runs.test.ts`. | `EXTEND` | Rewrite T3.1 for the three arms, replace `:348` with a three-job identity check, add a matrix for the new verb. |
| Docs of the concurrency model | `.bkit/core/.bkit/cloud.md:652-653`; `docs/deployments.md:718`; comments at `bkit-cloud.yml:70-101`, `:852-854`; `bkit-ci.yml:121`. | `EXTEND` | Rewritten in the same change; `.bkit/core/.bkit/templates.md` lists the new actionlint template. |

## Architecture

Two lines, at two levels, because GitHub decides them at two different times.

- **Workflow level — the repo-wide line.** GitHub evaluates it from the trigger payload, before any job boots. A run waiting here costs no runner minutes. It has three arms:
  - `bkit-ship-global`: a dispatched `ship`, or a CI run that passes the four route conditions with conclusion `success`. The trigger lists only `feat/**` and `dev`, and the route conditions already exclude a green `dev` run, so this arm admits green `feat/**` only.
  - `bkit-auto-dev`: a CI run that passes the route conditions on `dev` (a red `dev` run, so a post-merge debug).
  - `bkit-run-{run_id}`: every other run — dispatched design, plan, build and debug; red `feat/**` runs; and every no-op start.
  - Constant `cancel-in-progress: false` and `queue: max`: nothing on this level cancels anything, and up to 100 runs wait first-in, first-out.
- **Job level — the same-issue lane.** GitHub evaluates it when an agent job is about to start, after the `context` job finished, so it can read `needs.context.outputs`. The `run`, `opencode` and `codex` jobs carry one identical block: group `needs.context.outputs.lane` (fallback `bkit-run-{run_id}`), cancel `needs.context.outputs.cancel == 'true'`, no `queue` key (GitHub's single pending slot, which also gives latest wins among waiting runs). Only one agent job starts per run (decision `719-cloud-router-dispatches-recorded-agent-only`), so one shared key is safe.
- **The `context` job decides the lane.** Its ctx step already holds the issue id. A new engine verb turns phase, issue id and the list of in-flight `bkit-cloud.yml` runs into `lane` and `cancel`, and writes one `::notice::` naming its decision.
- **Backstops stay.** `.dev.lock` (`bkit-ship.md`) and the per-feature `.lock` are unchanged. They are runner-local (gitignored, `.gitignore:54`, `:61`), so they protect one runner's checkout and arbitrate nothing across runners; the docs and the YAML comment at `:79-82` stop claiming otherwise.

Integration points: `bkit-cloud.yml` (both copies), the `bkit runs` noun, `checks/after/github.ts`, the new `.github/actionlint.yaml` (both copies), and the docs listed in `Reuse & Prior Art`. #939 builds on the three workflow-level arm names and the per-run job-level lane on `dev`; #983 shares the issue-to-PR lookup.

## Data Model

No ledger, schema or stored state changes. The contracts are names and outputs:

<!-- prettier-ignore -->
| Item | Shape | Notes |
| --- | --- | --- |
| Workflow-level group | `bkit-ship-global` \| `bkit-auto-dev` \| `bkit-run-{run_id}` | Replaces `bkit-auto-{issue or branch}` and `skip-{run_id}`. Contract for #939. |
| Job-level group | `bkit-issue-{issue id, lower-case}`, or `bkit-run-{run_id}` | Never renders as `bkit-issue-` with an empty id. Replaces `bkit-auto-{…}-codex`. |
| `context` outputs | `lane: string`, `cancel: "true" \| "false"` | Added beside `phase`, `arg`, `skip`. |
| Lane verb stdout | one JSON object: `{ lane, cancel, issue, shipRunId, reason }` | camelCase per the command contract (decision `467-bkit-noun-verb-commands-json-stdout-exit-codes`); `reason` is one of a fixed set, e.g. `no-ship-in-flight`, `ship-in-flight`, `probe-failed`, `no-issue`, `dev-batch`. Exit 0 on every decided outcome, so a probe failure still yields a safe answer. |
| CI run name | `bkit auto ship(<head_branch>) <commit message>` on runs that enter `bkit-ship-global`; other CI runs unchanged | Dispatch run names stay `bkit auto <phase>(<issue>)`. The ship prefix uses the same expression as the ship arm. |
| `.github/actionlint.yaml` | `paths: { .github/workflows/bkit-cloud.yml: { ignore: ['unexpected key "queue" for "concurrency" section'] } }` | Probed today with actionlint 1.7.12: the ignore clears that error on `bkit-cloud.yml` only, and the same key in another workflow file still fails. |

## Components / Flows

**1. Workflow-level block** (illustrative; `ROUTE` stands for the four conditions the `context` job `if:` already uses):

```yaml
concurrency:
  group: >-
    ${{ (inputs.phase == 'ship' || (ROUTE && github.event.workflow_run.conclusion == 'success'))
        && 'bkit-ship-global'
        || (ROUTE && github.event.workflow_run.head_branch == 'dev') && 'bkit-auto-dev'
        || format('bkit-run-{0}', github.run_id) }}
  cancel-in-progress: false
  queue: max
```

**2. Job-level block** on `run`, `opencode` and `codex`, byte-identical (shape probed with actionlint 1.7.12 today):

```yaml
concurrency:
  group: ${{ needs.context.outputs.lane || format('bkit-run-{0}', github.run_id) }}
  cancel-in-progress: ${{ needs.context.outputs.cancel == 'true' }}
```

**3. Lane verb** (working name `bkit runs lane`), called at the end of the ctx step after every no-op exit:

<!-- prettier-ignore -->
| Case, checked in this order | `lane` | `cancel` |
| --- | --- | --- |
| CI run on `dev` | `bkit-run-{run_id}` | `false` |
| No issue id derivable (dispatch input or CI parse) | `bkit-run-{run_id}`, plus a `::warning::` | `false` |
| `gh run list` fails, or returns a shape the verb cannot read | `bkit-issue-{issue}` | `false` |
| Another in-progress `bkit-cloud.yml` run is named `bkit auto ship(<x>)` and `<x>` resolves to this issue, or cannot be resolved | `bkit-issue-{issue}` | `false` |
| Otherwise (ships included) | `bkit-issue-{issue}` | `true` |

- The probe is one call: `gh run list --workflow bkit-cloud.yml --status in_progress --json databaseId,displayTitle`, excluding its own run id. It selects by file name, as the stale-run guard already does (decision `cloud-stale-run-guard-selects-ci-by-filename`).
- `<x>` is an issue input or a `feat/` branch; the verb resolves both with the same parsers `bkit fids parse` uses, and lower-cases the result.
- Why `in_progress` is enough: a ship's agent job can only join the lane after its own `context` job ran (checkout of `dev` with full history, install), so the ship run has shown `in_progress` for minutes by then. A ship still queued on `bkit-ship-global` cannot be running on the lane.
- Ships get `cancel=true` under the same rule: `bkit-ship-global` guarantees no other ship is in flight, so a ship replaces a running non-ship run for its issue and never waits on the lane while holding the repo-wide line.

**4. Dispatch-ship no-op.** On the dispatch arm with phase `ship`, the ctx step looks up the open PR for the issue (the shared issue-to-PR lookup, see `Risks & Open Questions`). None open → `skip=true` with a `::notice::`, as the CI arm already does at `:624-628`.

**5. Flows.**

- *Two green PRs, A then B.* Both runs enter `bkit-ship-global`; B waits with no runner. A's `context` → lane `bkit-issue-A`, cancel `true` → A ships. B starts, updates its branch if `dev` moved (Q5), ships.
- *Ship S for 363 waits on its own sync-merge CI.* CI green → run R enters `bkit-ship-global` behind S. S merges and does its bookkeeping. R starts; "No open PR for branch" → no-op. CI red → R is a debug on `bkit-run-{id}`; R's probe sees S → cancel `false` → R's agent job waits on `bkit-issue-363` until S ends, then debugs.
- *Dispatched debug D for 363 running, CI-started debug E for `feat/363-*` arrives.* E's probe sees no ship → cancel `true` → E's agent job replaces D.
- *Red `dev` runs for two features.* Both enter `bkit-auto-dev` and run in order. The stale-run guard in the ctx step still no-ops the older one when `dev` CI has moved past its head, and still writes its `dev-dispatch-dropped` row; that row now means "superseded by a newer `dev` state", not "dropped by GitHub".

**6. Consumer reach.** The workflow is copy-and-own (`bkit-cloud.yml:1-2`); `bkit install` never rewrites it. `buildCloudSetupAdvisory` gains three findings with the re-copy command inline (`Advisories self-contained`): router lacks `bkit-ship-global`; workflow-level `queue: max` next to a non-`false` `cancel-in-progress`; `queue:` present with no actionlint ignore for the file.

**7. Verification (Q4).** actionlint on `.github/workflows/bkit-cloud.yml` and on a consumer copy with the placeholders filled; the workflow-template tests (three arms, three identical job blocks, the lane never empty, ship prefix and ship arm from one expression); a unit matrix for the lane verb (ship or not, ship in flight or not, unresolvable ship title, `gh` error, empty issue, `dev`).

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. Close both gaps with GitHub concurrency: a repo-wide ship line at workflow level and a same-issue lane at job level. | Issue option (a): accept boot-then-fail and document it; issue option (b): an external sentinel (cache, `bkit-cloud-locks` ref); router and executor split. | Step 1: settled Q1 asks for a GitHub Actions-level fix, which drops (a). (b) adds durable state that a killed runner can leave locked (deferral `397-external-cross-runner-lock-primitive-ref-or-label-cas`); the split needs `actions: write` and a second owned workflow, a scope change for the owner. |
| D2. Ship arm = dispatched `ship`, or a CI run passing the four route conditions with conclusion `success`; group `bkit-ship-global`, constant `cancel-in-progress: false`, `queue: max`. | The issue body's bare `conclusion == 'success'`; a ship line at job level. | Step 3: the route conditions at `bkit-cloud.yml:85-89` already exclude a green `dev` run, while bare `success` admits it (2026-10-07 check). A job-level ship line would boot a runner per waiting ship, against criterion 1. GitHub documents `queue: max` as up to 100 pending runs, first-in first-out, invalid only with `cancel-in-progress: true` (2026-10-11 re-verification, C5). |
| D3. Key the issue lane on the issue id the engine derives, lower-cased, as `bkit-issue-{id}`; never empty (fallback `bkit-run-{run_id}` plus a warning). | Key on the FID slug; key on raw `inputs.issue`. | Step 2: the 2026-10-07 and 2026-10-11 checks found the slug key never matches across a dispatched and a CI run. Step 3: the dispatch input may be a full FID (`bkit-cloud.yml:679-685`), and decision `719-cloud-router-issue-id-via-workflow-fids-parse` requires the engine parser. An empty key would put every issue in one group. |
| D4. Extend the existing `context` job; no new `resolve` job. | The July design's separate `resolve` job. | Step 2: #467 (`f7879e34`) already merged the derivation into `context`, which has the checkout, `contents: write` and the counter push. |
| D5. Latest wins on the issue lane, except over a running ship: the arriving run's `cancel` comes from an engine verb that checks for an in-flight ship for its issue. | Uniform `cancel-in-progress: false` on the lane (brainstorm 2's recommendation; also brainstorm 1 B and brainstorm 3 B); gate jobs with a ship-hold group (brainstorm 1 C); the check written as inline shell. | Step 1: uniform no-cancel departs from settled Q7 (criterion 2: the newer run replaces the older) and from the owner's #973 correction (`6bdafabc5`), which took back exactly that wait-only form. Brainstorm 2 called the check racy; the race needs a ship's whole `context` job (minutes) to run inside the seconds between the probe and lane entry, so it is not a practical path (see `Risks & Open Questions`). Gate jobs have a hand-off race and four groups per issue (step 5). Step 6, `Engine over agents`: the decision has one right answer, so it is a tested `bkit` verb, not shell. |
| D6. The verb fails closed: any `gh` error, unreadable output or unresolvable ship title gives `cancel=false`. | Fail open to `cancel=true`. | Step 1: failing open can cancel a running ship between merge and bookkeeping, which Q6 forbids. Failing closed costs one wait. |
| D7. Recognise a ship by a run-name prefix `bkit auto ship(<issue or branch>)`, set by the same expression as the ship arm. | Agent job `name:` (brainstorm 3); the API's concurrency group field. | Step 3: the runs API does not expose a run's concurrency group. Step 5: the run name comes back in the one `gh run list` call; job names need a second call per in-flight run. The run-name change is visible in the Actions list, so its exact form is an owner question. |
| D8. A ship arriving while a non-ship run for its issue runs replaces it (`cancel=true` for ships). | The ship waits on the issue lane (brainstorm 3). | Step 1: a waiting ship sits in the lane's single pending slot, and any newer run for the issue displaces it, so a ship is dropped, against criterion 1. A waiting ship also holds `bkit-ship-global` and blocks every other feature's ship. Q6 protects a running ship only, and latest wins (Q3) covers the rest. Asked as an owner confirmation, because criterion 2's draft wording did not say. |
| D9. `queue: max` with a per-file, per-message actionlint ignore in a new `.github/actionlint.yaml`, shipped as a template next to the workflow (Q2, assumed). | Pin the `kjanat/actionlint` fork; ship without `queue` and wait for upstream PR #654. | Step 1: pinning the fork trusts a third-party build; without `queue`, GitHub's single pending slot drops a waiting ship once three arrive. Probed today: actionlint 1.7.12 exits clean on `bkit-cloud.yml` with the ignore and still fails the same key in any other file. Stays an owner question, as the grill records. |
| D10. `dev` keeps `bkit-auto-dev` at workflow level, now with `queue: max`; its job-level lane is per run. | Put `dev` debug on an issue lane. | Step 2: decision `363-dev-concurrency-queue-not-cancel` stands (one at a time, queue not cancel), and `queue: max` removes the older-pending-run drop it records. The target model marks same-issue as not applicable on `dev`, and #939's batch debug covers several features. |
| D11. Scenario change, criterion 3: every non-ship, non-`dev` run gets `bkit-run-{run id}`, replacing the draft's `skip-{run id}`. | Keep `skip-{run id}` for no-ops and add a second per-run name for real routes. | Step 5: real non-ship routes now share the per-run arm, and a `skip-` name on a working build misleads (criterion 4). One arm is fewer moving parts. |
| D12. Scenario change, criterion 2: names agent jobs, and states that a ship arriving over a non-ship run replaces it. | The draft's "outside ship, the newer one replaces the older one". | The draft left the ship-arrives case open; D8 settles it mechanically. The `context` jobs of both runs may overlap, only their agent jobs cannot. |
| D13. Scenario change, edge cases: added "a CI run finishing on a ship's own branch" and "a dispatched ship that waited"; process sketch gained the ship-arrival line. | Draft edge cases only. | #973's residual case (a marker-carrying CI run cancelling the run that waits for it) still applies to ships today, and a dispatched ship that waited would otherwise boot and fail with `bkit:failed`, against criterion 4. |
| D14. Scenario change, criteria 3 and 5: criterion 3 adds "no older pending run dropped"; criterion 5 adds unit tests for the cancel decision. | Draft wording. | `queue: max` changes the `dev` outcome (D10), and the cancel decision is new engine code (D5) that template tests cannot reach. |
| D15. A dispatched ship whose issue has no open PR no-ops in `context` with a notice. | Let the agent boot and fail through `/bkit-auto`'s Failure Path. | Step 1: criterion 4 forbids `bkit:failed` on a run that only waited. The CI arm already no-ops the same way (`:624-628`). |
| D16. No `timeout-minutes` on the agent jobs. | Add a timeout to bound how long one ship holds the line (brainstorm 3). | Step 1: a timeout kills a running job, which is the mid-bookkeeping cancel Q6 forbids. |
| D17. Supersede decision `cloud-concurrency-keys-per-trigger-surface`, update `363-dev-concurrency-queue-not-cancel`, and rewrite the false claims at `bkit-cloud.yml:79-82` and `.bkit/core/.bkit/cloud.md:652` ("mid-run cancels cannot corrupt PR state"). | Leave them. | Step 3: the grill's fact check shows the per-feature lock is local-only (`.gitignore:54`, `locks.ts`), and Q6's own reason shows a mid-run cancel does leave stale state. |
| D18. Extend `buildCloudSetupAdvisory` with three findings for an outdated consumer copy. | No advisory; docs only. | Step 6, `Checks over instructions`: the workflow is copy-and-own, so without a check the fix reaches no existing consumer. Extends the function that already emits the re-copy command. |
| D19. Keep the `dev-dispatch-dropped` row type; reword its explanation. | Rename it. | Step 5: tests and the job summary parse the name; the row still fires when the stale-run guard no-ops an older `dev` run, only its cause changes. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | `Verdict` | Why |
| --- | --- | --- |
| Shared base of all three brainstorms: workflow-level ship line plus job-level issue lane, both from extended existing blocks. | `KEPT` | All three lenses reached it independently; it is the only layout where requirement 1 costs no runner minutes and requirement 2 sees one key across both payload shapes. |
| Probe-driven cancel flag (brainstorm 1 A) with the fail-closed engine verb and mitigations (brainstorm 3 A). | `MERGED` | Kept as the chosen design: brainstorm 1's rule and `in_progress` reasoning, brainstorm 3's engine verb, never-empty lane, three identical job blocks, consumer advisory and dispatch-ship no-op. |
| Uniform no-cancel on the issue lane (brainstorm 2 A, brainstorm 1 B, brainstorm 3 B). | `REJECTED` | Departs from settled Q7 and from the owner's #973 correction. It survives as the verb's fail-closed mode: every error answers `cancel=false`. |
| Literal Q3 with a pre-check (brainstorm 2 B). | `MERGED` | Same mechanism as the kept probe; its race objection is answered by the ship `context` job duration and the fail-closed default. |
| Gate jobs with a ship-hold group (brainstorm 1 C). | `REJECTED` | Hand-off race between `claim` and the agent job, two extra billed jobs per run, four groups per issue. |
| Router and executor split (brainstorm 2 C). | `REJECTED` | Needs `actions: write` and a second copy-and-own workflow; already deferred to #260 and #324. |
| Separate ship workflow file (brainstorm 3 C). | `REJECTED` | Still needs the probe or the wait-only rule, duplicates the `context` job that #467 merged, and fails silently when a consumer copies one file. |
| The ship waits on the issue lane (brainstorm 3 mitigation 5). | `REJECTED` | A newer arrival displaces it from the single slot (dropped ship), and it blocks every other ship meanwhile (D8). |
| Ship recognised by job `name:` (brainstorm 3 mitigation 3). | `REJECTED` | One extra API call per in-flight run; the run-name prefix gives the same bkit-controlled key in one call (D7). |
| `timeout-minutes` on agent jobs (brainstorm 3 mitigation 5). | `REJECTED` | A timeout is a cancel of a running ship (D16). |
| Pin the `kjanat/actionlint` fork; ship without `queue`. | `REJECTED` | Security (third-party build) and requirement 1 at three or more ships (D9). |
| New `resolve` job (July design). | `REJECTED` | `context` already does the work (D4). |

## Trade-offs Accepted

- **Repo-wide ship line at workflow level.** Gain: waiting ships use no runner and none is dropped up to 100. Sacrifice: one ship holds the line for its whole run, including any CI wait after a branch update (Q5), so ship throughput is one at a time by design.
- **Probe-driven cancel flag.** Gain: latest wins stays as the owner restored it in #973, and a running ship is never cancelled. Sacrifice: one `gh run list` call per routed run, a check-then-act with a seconds-wide window (see `Risks & Open Questions`), and a run-name format the probe depends on.
- **Fail closed.** Gain: no error path can cancel a ship. Sacrifice: during a GitHub API hiccup, a stale non-ship run finishes instead of being replaced, costing runner minutes.
- **Ships replace running non-ship runs.** Gain: no dropped ship and no head-of-line stall. Sacrifice: a dispatched build or debug for the same issue is cut off when its ship arrives, as any newer run cuts off an older one today (the build-owns-branch guard, decision `cloud-feat-dispatch-skips-while-build-owns-branch`, keeps the CI case rare).
- **actionlint ignore.** Gain: `queue: max` ships now on the pinned actionlint 1.7.12. Sacrifice: a consumer must copy a second file or merge one entry into their own actionlint config, and the entry turns into dead weight once upstream ships `queue` support.
- **Same-issue line at job level.** Gain: one key across both payload shapes. Sacrifice: both runs' `context` jobs still boot (a minute or two of runner time each) before the agent jobs meet on the lane.

## Risks & Open Questions

**Open questions for the owner**

- **May the router's own lint config switch off one actionlint error for this one file?** (Q2, assumed, not confirmed.) GitHub accepts the `queue: max` setting that keeps every waiting ship in line, but the pinned actionlint 1.7.12 does not know it and fails. The design adds a small config file that tells actionlint to ignore exactly that error in `bkit-cloud.yml` and nowhere else, and ships it to consumers beside the workflow.
  - A) Per-file, per-message ignore in `.github/actionlint.yaml`, shipped as a template — consumers copy one more file or merge one entry into their own config; probed clean today.
  - B) Pin the `kjanat/actionlint` fork, which knows `queue` — no ignore, but bkit's CI and every consumer's then trust a third-party build.
  - C) Ship without `queue` and wait for upstream PR #654 — no config change, but a third waiting ship can be dropped, which breaks criterion 1.
  - Recommended: A — the narrowest opt-out that keeps criterion 1 and trusts no new party (step 1).
  - Default if unanswered: A.
- **When a ship arrives while a debug or build for the same issue is still running, should the ship cut it off?** (D8.) The owner's rule protects a running ship; this is the reverse case. If the ship waits instead, it waits in a one-place slot that any newer run for the issue takes over, so the ship can vanish, and it blocks every other feature's ship meanwhile.
  - A) The ship replaces the running run (latest wins) — no dropped ship, no stall; the cut-off debug or build loses its unfinished work, as with any newer run today.
  - B) The ship waits for the running run — the running run finishes, but a later run for the issue can drop the waiting ship, and all ships stall behind it.
  - Recommended: A — it is the only option that keeps criterion 1 (step 1).
  - Default if unanswered: A.
- **What should a CI-started ship run be called in the Actions list?** (D7.) Today it shows `bkit auto <commit message>`. The check that protects running ships needs to see which runs are ships, and the run name is the cheapest place to read it.
  - A) `bkit auto ship(<branch>) <commit message>` — keeps today's text after a readable prefix; long titles get longer.
  - B) `bkit auto ship(<branch>)` only — shortest and matches dispatched runs; the commit subject disappears from the list.
  - C) Keep today's name and have the check read agent job names instead — no visible change, one extra API call per in-flight run.
  - Recommended: A — the list keeps what the owner sees today and gains the phase and branch (step 5).
  - Default if unanswered: A.
- **Who builds the "find the open PR for this issue" lookup, this issue or #983?** A dispatched ship that waited must check that its issue still has an open PR, or it boots and fails. #983 (open) plans the same lookup for `bkit runs context --issue`.
  - A) Whichever of #397 and #983 builds first adds the lookup as one shared engine helper; the other reuses it — one implementation, no ordering constraint.
  - B) Land #397 strictly after #983 and reuse its lookup — no coordination, but #397 waits on #983.
  - C) Skip the no-op and accept a rare `bkit:failed` on a dispatched ship that waited — smallest change, breaks criterion 4.
  - Recommended: A — one lookup, no wait, criterion 4 kept (steps 1 and 5).
  - Default if unanswered: A.

**Departures from grill answers:** none. Q1, Q4, Q5, Q6 and Q7 are followed as settled; Q2 and Q3 are used as their assumed defaults. Brainstorm 2 recommended departing from Q3 and Q7 (wait-only lane); the design does not (D5).

**Risks and assumptions**

- **The check is check-then-act.** The probe runs at the end of the arriving run's `context` job, and its agent job joins the lane seconds later. A ship could only slip into that gap by starting and finishing its own `context` job (full-history checkout of `dev`, install) within those seconds, so the window is not a practical path. A ship still queued on `bkit-ship-global` cannot be on the lane, so `--status in_progress` is enough. Fail-closed covers every error.
- **The probe depends on the run-name prefix.** If the prefix drifts from the ship arm, the probe sees no ship and answers `cancel=true`, the Q6 hazard. Mitigation: one template test asserts the run-name ship condition and the ship arm use the same expression, and the verb's unit tests pin the prefix it reads.
- **GitHub runtime facts this design rests on, unproven by a live run (Q4):** that a job skipped by `if:` holds no job-level group (the `|| bkit-run-{run_id}` fallback makes either answer safe); that `queue: max` drops nothing below 100 waiting runs; whether group names are case-sensitive (the verb lower-cases, so either answer is safe). Recheck the GitHub concurrency docs page at build start.
- **Proof is shape-only.** Tests prove the YAML shape and the verb's decision matrix. Whether GitHub queues and cancels as described (criteria 1, 2 and 4 at runtime) is shown only by the owner's separate live check; the build report must say which criteria each test covers.
- **Copy-and-own reach.** Existing consumers keep the old grouping until they re-copy the workflow. The advisory (D18) is the only signal; a consumer with their own `.github/actionlint.yaml` must merge the entry by hand.
- **API load.** One extra `actions: read` call per routed run against the repository's `GITHUB_TOKEN` hourly limit. Negligible at today's volumes.
- **#939 contract.** #939 must build on the arm names `bkit-ship-global`, `bkit-auto-dev`, `bkit-run-{run_id}` and the per-run lane on `dev`. Its batch debug fits that lane, because it never needs one issue key.
- **#983 overlap.** #983 also adds `context` outputs and edits both workflow copies (decision `983-runs-context-issue-flag-and-ci-edit-approved`). Whichever lands second rebases onto the other's block.
- **Facts not visible in the YAML.** The owner rule keeps reasons out of workflow comments, so the five load-bearing facts (GitHub reads cancel from the arriving run; `bkit-ship-global` keeps a second ship off the lane; a newer pending run displaces an older one in a single slot; `queue: max` cannot sit beside `cancel-in-progress: true`; an empty lane would merge every issue) go in `docs/decisions.jsonl` and the tests.
