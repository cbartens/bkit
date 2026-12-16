<!-- bkit:anchor
baseSha: 028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
Verdict: CONCERNS
<!-- verdict:end -->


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

Built from the input's `Draft Acceptance Scenario` (grill Q7, accepted with Q6 = B). Changes to the draft are listed in `Decisions` (rows D11-D14 and D28).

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
- **A run that waited on the issue lane behind a ship.** Its `context` job ran before the wait, so its PR check is stale when its agent job starts. Example: a red sync-merge CI run for issue 363 waits behind ship S; S merges and closes the issue. The agent job's first step re-checks the PR state and stops with a notice when the PR is no longer open, so the agent never boots into `bkit runs context` exit 7 (`EXIT_PR_NOT_OPEN`, `runs.ts:2956`) and the `/bkit-auto` Failure Path.
- **A ship that waited for another feature.** It starts after `dev` moved: it updates its PR branch through ship's existing update-branch step, or stops on ship's normal conflict path (Q5).
- **`queue: max` is invalid with `cancel-in-progress: true`.** The repo-wide line queues while the issue lane is latest-wins, so the two are different groups at different levels.
- **#939 (Batch push support)** edits the same `concurrency` block. The `dev` arm keeps its workflow-level group and gets a per-run job-level lane, so a batch debug covering several features never has to pick one issue.

### Process Sketch

- WHEN feature A's ship is running and feature B's PR turns green → THEN B's run waits on `bkit-ship-global` without a runner and starts when A's run finishes.
- WHEN three or more ships arrive together → THEN all wait, in the order each started waiting on the group (GitHub does not guarantee the order), and none is dropped.
- WHEN a dispatched `/bkit-debug` for issue 363 is running and a CI-started debug for `feat/363-*` arrives → THEN the newer run's agent job replaces the older one on the `bkit-issue-363` lane.
- WHEN a ship for issue 363 is running and any newer run for issue 363 arrives → THEN the newer run's agent job waits on the lane until the ship finishes; the ship is never cancelled.
- WHEN a ship for issue 363 arrives while a non-ship run for issue 363 is running → THEN the ship replaces it (latest wins).
- WHEN a `dev` CI run fails → THEN one `/bkit-debug` runs on `dev` at a time, and every later one waits its turn.
- WHEN a run waited on the issue lane and its PR is no longer open when its agent job starts → THEN the agent job stops with a notice before the agent boots, and no `bkit:failed` label is set.
- WHEN a CI run finishes with nothing to do → THEN it gets its own `bkit-run-{run id}` group and touches no other run.

## Out of Scope

- **Live cloud runs.** Settled by Q4: the build verifies with actionlint, the workflow-template tests and unit tests; the owner runs a live check separately. No live-run task and no deferral row for it.
- **Router and executor split** (a light router workflow that starts a second, single-trigger executor workflow). It needs `actions: write` on the cloud token and a second copy-and-own workflow file; it is the shape #260 and #324 want. Carried by deferral `397-router-executor-split-as-shared-dispatch-primitive`.
- **A cross-runner lock** (orphan git ref or issue-label compare-and-swap). It adds a durable state surface whose lock can outlive a killed runner. Carried by deferral `397-external-cross-runner-lock-primitive-ref-or-label-cas`.
- **A tool that recovers a ship cancelled by hand between merge and bookkeeping** (merged PR, open issue, stale `bkit:ship` label). This design never cancels a ship itself. The human procedure is in scope (the "Stuck ship line" runbook, Components 8); the engine command that finishes the bookkeeping is not. Deferral `397-recover-hand-cancelled-ship-bookkeeping`.
- **A sweep or alert for ships past the 100-run queue limit, or for a ship line held too long.** `queue: max` holds 100 waiting runs, and bkit has no hosted alerting (`docs/observability.md` § Scope). A sweep that re-dispatches green PRs with no ship in flight, and notices a holder older than a threshold, belongs to #260. Deferral `397-ship-lane-reconciler-for-depth-1-queue-eviction` (updated to the `queue: max` shape).
- **Queue-depth and wait-time metrics.** bkit has no metrics pipeline to receive them. The lane annotation's `queuedSeconds` field (Components 3) is the in-log substitute. Deferral `397-ship-line-queue-depth-and-wait-metrics`.
- **GitHub Enterprise Server.** The GHES 3.21 concurrency page does not mention `queue`, so behaviour there is unverified. A note in the cloud support matrix belongs to a later change. Deferral `397-ghes-concurrency-queue-support-matrix-note`.
- **Cursor's native triggers.** They bypass `bkit-cloud.yml` (`.bkit/core/.bkit/cloud.md:525`), so the repo-wide ship line does not cover Cursor consumers. Deferral `397-ship-line-not-covering-cursor-native-triggers`.
- **Removing the actionlint ignore once upstream actionlint supports `queue`.** Blocked on upstream PR #654 shipping in a release. Deferral `397-actionlint-queue-ignore-retire-on-upstream-release`.
- **`timeout-minutes` on the agent jobs** to bound how long one ship holds the line. A timeout kills a running job, which is the same mid-bookkeeping cancel Q6 forbids; GitHub's default job timeout of 360 minutes already bounds the hold. Not deferred: rejected (see `Approaches Considered`).
- **Renaming the `dev-dispatch-dropped` summary row.** Its text changes; its parsed type name stays, because tests and the job summary parse it.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | `Verdict` | Why |
| --- | --- | --- | --- |
| Repo-wide ship line (one ship at a time, FIFO, no runner while waiting) | Workflow-level `concurrency:` block, `.github/workflows/bkit-cloud.yml:70-101` and `.bkit/templates/.github/workflows/bkit-cloud.yml` (same lines); its four route conditions repeat the `context` job `if:` (`:114-121`). | `EXTEND` | The block already splits real routes from no-op starts with the same four conditions; it gains a ship arm, a `dev` arm and a per-run arm, `cancel-in-progress: false` and `queue: max`. |
| Same-issue lane across dispatch and CI runs | The codex job's job-level block (`bkit-cloud.yml:852-857`, group `bkit-auto-{issue or branch}-codex`). | `EXTEND` | Generalised to one block per agent job on `run`, `opencode` and `codex`, each keyed on the `context` job's `lane` output only when that job is the selected one (`claude`, `opencode`, `codex` outputs, `bkit-cloud.yml:130-133`), else on its own per-job fallback. |
| Issue id for the lane | `context` job ctx step: `IN_ISSUE` (`:312`, `:345`), `ISSUE` from `bkit fids parse` (`:583`, `:645`); decision `719-cloud-router-issue-id-via-workflow-fids-parse`. | `EXTEND` | The value is already computed; the step passes it to the lane verb and publishes `lane` and `cancel` outputs (today only `phase`, `arg`, `skip`, `:136-138`). |
| Ship-in-flight check and cancel decision | `bkit runs` noun (`.bkit/core/engine/commands/workflow/runs.ts`: `gh` helpers, `runs wait`, `runs context`); parsers `fromMarker` / `fromBranch` / `issueIdOf` in `fids.ts`; the ctx step's `gh run list` stale-run guard (`:593`) with `actions: read`. | `EXTEND` | A new verb on the existing `bkit runs` noun (working name `bkit runs lane`) reusing its `gh` plumbing and the fids parsers. The decision is a pure function in its own module under the `runs` noun (`runs.ts` has 3657 lines), so its unit matrix needs no `gh` mocking; `runs.ts` only wires the verb. Searched `commands/workflow/` for an existing run-in-flight classifier: none. Engine, not shell, per `Engine over agents`. |
| Run name that marks a ship | `run-name` expression, `bkit-cloud.yml:65-68` (dispatch: `bkit auto <phase>(<issue>)`; CI: `bkit auto <commit message>`). `git grep "bkit auto"` outside plans: only the two workflow copies and the v6.0.0 fixture read it. | `EXTEND` | CI runs that enter `bkit-ship-global` get the prefix `bkit auto ship(<branch>)`; the probe reads it from one `gh run list` call. |
| No-op for a ship whose PR is already merged | Feat arm "No open PR for branch" no-op (`bkit-cloud.yml:624-628`); `probePr` (`prs.ts:95-170`: `gh pr list --head … --state open`, cross-repo filter); parsers `fromBranch` / `fromMarker`; #983's planned issue-to-PR lookup for `bkit runs context --issue` (not yet in `runs.ts`). | `EXTEND` | The CI arm already no-ops. The dispatch-ship arm gains the same no-op, using one shared issue-to-PR lookup that #983 also uses (see `Risks & Open Questions`). The lookup composes `probePr` with `fromBranch` / `fromMarker`: list open PRs into `dev` and keep the one whose branch or marker names the issue. `loggedOnDev` (`fids.ts:250`) is not a source, because it sees only features already on `dev`. |
| Re-check after a wait on the issue lane | The ctx step's PR-state checks (`bkit-cloud.yml:624-671`), which run before the wait. | `EXTEND` | One first step per agent job repeats the PR-state check after the wait (Components 5). |
| actionlint accepting `queue` on `bkit-cloud.yml` only | None. Searched `.github/actionlint.yaml`, `.github/actionlint.yml`: absent. `bkit-ci.yml:121` notes actionlint runs with no suppress config. | `NEW` | actionlint 1.7.12 rejects `queue`; a `paths:` ignore for that one file and that one message is the narrowest form. Ships as a copy-and-own template next to the workflow. |
| Warn consumers whose copied router lacks the new grouping | `buildCloudSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts:406-499` (returns the first matching finding, detects by text, holds the re-copy command in `recopy` at `:412-413`). | `EXTEND` | New findings in the same function: router without `bkit-ship-global`, `queue: max` next to a non-`false` workflow-level `cancel-in-progress`, or `queue:` with no actionlint ignore. Detection stays text-based, because the shipped engine's only runtime dependency is `cross-spawn` (`yaml` is dev-only). Order and severity in Components 6. |
| Tests of the grouping | `workflow-templates.integration.test.ts:229-350` (T3.1 and the do-nothing-run suite, including the codex-only latest-wins assertion at `:348`) and `:694-703` (actionlint on the filled template); `cloud-ctx-step.integration.test.ts` (step-name marker, `gh` stub that fails on "unhandled invocation" at `:92`); `runs.test.ts`; `github.test.ts:365+`; `dogfood-templates.test.ts:960` ("every template has an entry, and every entry is a template"). | `EXTEND` | Rewrite T3.1 for the three arms, replace `:348` with a per-job keying check, add a matrix for the new verb, and extend the rest as Components 7 lists. |
| Docs of the concurrency model and its signals | `.bkit/core/.bkit/cloud.md:652-653` and § Operating notes; `docs/deployments.md:718`; `docs/observability.md` § Signals, § `[bkit-cloud] gate:` annotations and the `[bkit-runs]` section; comments at `bkit-cloud.yml:70-101`, `:852-854`; `bkit-ci.yml:121`. | `EXTEND` | Rewritten in the same change. `.bkit/core/.bkit/templates.md` lists the new actionlint template. `cloud.md` § Operating notes gains the "Stuck ship line" runbook (Components 8). `docs/observability.md` gains rows for the lane annotation, its summary row, the new group names as correlation keys and the verb's `[bkit-runs]` stderr lines. |

## Architecture

Two lines, at two levels, because GitHub decides them at two different times.

- **Workflow level — the repo-wide line.** GitHub evaluates it from the trigger payload, before any job boots. A run waiting here costs no runner minutes. It has three arms:
  - `bkit-ship-global`: a dispatched `ship`, or a CI run that passes the four route conditions with conclusion `success`. The trigger lists only `feat/**` and `dev`, and the route conditions already exclude a green `dev` run, so this arm admits green `feat/**` only.
  - `bkit-auto-dev`: a CI run that passes the route conditions on `dev` (a red `dev` run, so a post-merge debug).
  - `bkit-run-{run_id}`: every other run — dispatched design, plan, build and debug; red `feat/**` runs; and every no-op start.
  - Constant `cancel-in-progress: false` and `queue: max`: nothing on this level cancels anything, and up to 100 runs wait in the order each started waiting (GitHub's docs: "ordering is not guaranteed").
- **Job level — the same-issue lane.** GitHub evaluates it when an agent job is about to start, after the `context` job finished, so it can read `needs.context.outputs`. Each of the `run`, `opencode` and `codex` jobs carries its own block:
  - Group: `needs.context.outputs.lane` only when that job is the selected agent (`needs.context.outputs.<agent> == 'true'`) and the lane is non-empty, else its own fallback `bkit-job-{run_id}-{agent}`. A skipped sibling therefore never renders the lane, and no job-level group ever equals a workflow-level group (the repo's codex comment at `bkit-cloud.yml:852` treats that collision as real).
  - Cancel: `needs.context.outputs.cancel == 'true'`.
  - No `queue` key: GitHub's single pending slot, which also gives latest wins among waiting runs.
- **The `context` job decides the lane.** Its ctx step already holds the issue id. A new engine verb turns phase, issue id and the list of in-flight runs of this workflow file into `lane` and `cancel`, and the step writes one `[bkit-cloud] lane:` annotation and one summary row naming the decision (Components 3). A missing or failing verb never fails the step (Components 4).
- **The agent job re-checks after a wait.** A run that may have waited on the lane (`cancel` is `false`) re-checks its PR state as the agent job's first step, because the `context` job's checks ran before the wait (Components 5).
- **Backstop stays.** The per-feature `.lock` is unchanged. It is runner-local (gitignored, `.gitignore:54`), so it protects one runner's checkout and arbitrates nothing across runners; the docs and the YAML comment at `:79-82` stop claiming otherwise.

Integration points: `bkit-cloud.yml` (both copies), the `bkit runs` noun, `checks/after/github.ts`, the new `.github/actionlint.yaml` (both copies), and the docs listed in `Reuse & Prior Art`. #939 builds on the three workflow-level arm names, the job-level fallback name `bkit-job-{run_id}-{agent}` and the per-run job-level lane on `dev`; #983 shares the issue-to-PR lookup.

## Data Model

No ledger, schema or stored state changes. The contracts are names and outputs:

<!-- prettier-ignore -->
| Item | Shape | Notes |
| --- | --- | --- |
| Workflow-level group | `bkit-ship-global` \| `bkit-auto-dev` \| `bkit-run-{run_id}` | Replaces `bkit-auto-{issue or branch}` and `skip-{run_id}`. Contract for #939. |
| Job-level group | `bkit-issue-{issue id, lower-case}` on the selected agent job; `bkit-job-{run_id}-{claude\|opencode\|codex}` on every other agent job and as the fallback | Never renders as `bkit-issue-` with an empty id, and never equals a workflow-level group. Replaces `bkit-auto-{…}-codex`. Contract for #939. |
| `context` outputs | `lane: string` (`bkit-issue-{id}` or empty), `cancel: "true" \| "false"` | Added beside `phase`, `arg`, `skip`. Empty `lane` means "no issue lane"; the job-level expression then renders the per-job fallback, so the fallback name has one home. |
| Lane verb stdout | one JSON object: `{ lane, cancel, issue, reason, shipRunId, shipRunUrl, replaces, inspected, shipTitles, queuedSeconds, annotation, summaryRow }` | camelCase per the command contract (decision `467-bkit-noun-verb-commands-json-stdout-exit-codes`). `reason` is a closed set: `dev-batch`, `no-issue`, `ship`, `probe-failed`, `probe-truncated`, `ship-in-flight`, `ship-unresolved`, `no-ship-in-flight`. `inspected` counts the in-progress runs read; `shipTitles` counts those named as ships; `replaces` is the run id of a same-issue dispatched run the arriving run expects to replace (only dispatched titles carry an issue); `queuedSeconds` is now minus this run's `createdAt`. Exit 0 on every decided outcome, so a probe failure still yields a safe answer. Stderr lines carry the `[bkit-runs]` prefix. |
| Lane annotation | `::notice::` or `::warning::` with `[bkit-cloud] lane: <cancel\|wait\|fallback> lane=<lane> cancel=<true\|false> reason=<reason> ship=<shipRunId> <shipRunUrl> replaces=<runId> inspected=<n> shipTitles=<n> queuedSeconds=<n>` | `notice` for `ship`, `ship-in-flight`, `no-ship-in-flight`, `dev-batch`; `warning` for every fallback reason (`no-issue`, `probe-failed`, `probe-truncated`, `ship-unresolved`) and for the shell-only `unavailable`. The verb renders `annotation` and `summaryRow`; the ctx step echoes them, and formats only the `unavailable` line itself. |
| Lane summary row | one `$GITHUB_STEP_SUMMARY` row `lane \| cancel \| reason \| ship run` | Same table style as the `[bkit-cloud] gate:` row (`bkit-cloud.yml:444-479`). |
| CI run name | `bkit auto ship(<head_branch>) <commit message>` on runs that enter `bkit-ship-global`; other CI runs unchanged | Dispatch run names stay `bkit auto <phase>(<issue>)`. The ship prefix uses the same expression as the ship arm. |
| Ship-title resolution | `<x>` in `bkit auto ship(<x>)` resolved shape-only: `issueIdOf` for an issue input or FID, `fromBranch` without `known` for a `feat/` branch | `fromBranch` with `known` counts an id only when `.bkit/issues.jsonl` on the `dev` checkout holds its feature row, and an in-flight feature's row lives on its own branch. Shape-only resolution and the CI `ISSUE` (marker-first, `bkit-cloud.yml:642-645`) agree because a FID starts with its issue id (`mintFid`, `fids.ts:220`); a unit case pins that invariant. |
| Probed workflow file | the file name from `GITHUB_WORKFLOW_REF` | A renamed consumer copy is still probed; the literal `bkit-cloud.yml` would find nothing and run wait-only without saying so. |
| `.github/actionlint.yaml` | `paths: { .github/workflows/bkit-cloud.yml: { ignore: ['unexpected key "queue" for "concurrency" section'] } }` | Spike C7 (actionlint 1.7.12): the ignore clears that error on `bkit-cloud.yml` only, and the same key in another workflow file still fails. It applies only when actionlint can place the file under a repository root: a `.git` directory, or `-config-file .github/actionlint.yaml` with the `.github/workflows/` path. The file alone in a directory still fails, with or without `-config-file`. |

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

**2. Job-level block**, one per agent job. The `run` job (Claude) is shown; `opencode` and `codex` use their own selection output and suffix:

```yaml
concurrency:
  group: >-
    ${{ needs.context.outputs.claude == 'true' && needs.context.outputs.lane
        || format('bkit-job-{0}-claude', github.run_id) }}
  cancel-in-progress: ${{ needs.context.outputs.cancel == 'true' }}
```

- The three blocks share everything except the selection output and the suffix. A skipped sibling renders its own `bkit-job-…` group, so it cannot take the selected job's pending slot or cancel it, whatever GitHub does with a skipped job's group (spike C5).
- An empty `lane` (no issue lane, or the verb unavailable) also renders the per-job fallback.
- The codex block's old group `bkit-auto-{…}-codex` and its `dev`-dependent `cancel-in-progress` are replaced.

**3. Lane verb** (working name `bkit runs lane`). The ctx step calls it once, only on the path that reaches the final `skip=false` write; every no-op exit before it leaves `lane` empty and `cancel` `false`. The first matching row decides:

<!-- prettier-ignore -->
| Case, checked in this order | `lane` | `cancel` | `reason` |
| --- | --- | --- | --- |
| CI run on `dev` | empty | `false` | `dev-batch` |
| No issue id derivable (dispatch input or CI parse) | empty | `false` | `no-issue` |
| Phase `ship`; no `gh` call is made | `bkit-issue-{issue}` | `true` | `ship` |
| `gh run list` fails, or returns a shape the verb cannot read | `bkit-issue-{issue}` | `false` | `probe-failed` |
| The probe returns exactly `--limit` rows (a full page) | `bkit-issue-{issue}` | `false` | `probe-truncated` |
| Another in-progress run is named `bkit auto ship(<x>)` and `<x>` resolves to this issue | `bkit-issue-{issue}` | `false` | `ship-in-flight` |
| Another in-progress run is named `bkit auto ship(<x>)` and `<x>` cannot be resolved | `bkit-issue-{issue}` | `false` | `ship-unresolved` |
| Otherwise | `bkit-issue-{issue}` | `true` | `no-ship-in-flight` |

- Ships are decided before any `gh` call. `bkit-ship-global` already rules out a second ship in flight, so the probe has nothing to protect for a ship, and a ship never waits in the lane's single pending slot while it holds the repo-wide line (spike C2).
- The probe is one call: `gh run list --workflow "<file from GITHUB_WORKFLOW_REF>" --status in_progress --limit 100 --json databaseId,displayTitle,createdAt`. It selects by file name, as the stale-run guard already does (decision `cloud-stale-run-guard-selects-ci-by-filename`). The verb takes its own run's `createdAt` for `queuedSeconds` and excludes its own run id from the ship check.
- `gh` returns 20 rows when `--limit` is not given, newest first (spike C3: 20 against 129 runs). A long-running ship is the oldest in-progress run, so it is the first one a short page drops. A page that comes back exactly full therefore means "cannot tell".
- `<x>` is an issue input, a FID or a `feat/` branch; the verb resolves it shape-only (Data Model, Ship-title resolution) and lower-cases the result for its own comparison. GitHub treats group names as case-insensitive, so the lower-casing is not needed for GitHub.
- Why `in_progress` is enough: a ship's agent job can only join the lane after its own `context` job ran (checkout of `dev` with full history, install), so the ship run has shown `in_progress` for minutes by then. A ship still queued on `bkit-ship-global` cannot be running on the lane. This is unproven by a live run (spike C4, `Risks & Open Questions`).
- When `cancel` is `true` and a same-issue dispatched run is in the list it already fetched, the verb names that run in `replaces`. CI-started titles carry a commit subject, not an issue, so only dispatched runs are named.
- The decision logic is a pure function of phase, issue id, the run list and the probe error, in its own module under the `runs` noun. The verb wraps it with the `gh` call and renders `annotation` and `summaryRow`.

**4. Shell contract in the ctx step.** The step runs under `set -euo pipefail` (`bkit-cloud.yml:324`), and `Install bkit` is `continue-on-error` (`:213-224`), so the verb can be absent, or older than the copied template in a consumer's lockfile.

- The call sits in an `if` condition, so no failure trips `set -e`.
- The step accepts the result only when the verb exits 0 and its stdout parses as the documented JSON with `lane` and `cancel` (`jq`, which the step already uses).
- **If** the binary is absent, the verb is unknown, it exits non-zero, or the output does not parse:
  - write an empty `lane` and `cancel=false`, so each agent job renders its per-job fallback;
  - write one `::warning::[bkit-cloud] lane: fallback reason=unavailable (<binary-absent|verb-failed|bad-output>)` and its summary row;
  - continue to the final `skip=false` write, so the run proceeds without same-issue exclusion, as a run with no issue id does.
- **Else** echo the verb's `annotation` and append its `summaryRow` to `$GITHUB_STEP_SUMMARY`.

**5. Re-check after a wait.** The lane sits after the `context` job, so its open-PR, label and build-owns-branch checks (`bkit-cloud.yml:624-671`) are stale when an agent job starts after waiting. Each agent job therefore starts with one step:

- Name `Re-check after lane wait`, id `recheck`, run when `needs.context.outputs.cancel != 'true'` and the phase is `ship` or `debug` with a numeric `arg` (the PR number). Only those runs can have waited behind a ship, and only their `/bkit-auto` start (`bkit runs context`, CI mode) fails on a closed PR.
- It reads `gh pr view "$ARG" --json state`.
- **If** the state is not `OPEN` → write `stale=true` to its output, one `::notice::[bkit-cloud] lane: stale after wait — PR #<n> is <state>; no agent starts.` and one summary row.
- **If** `gh` fails → proceed; the agent's own `bkit runs context` check applies, as it does today.
- Every later step in the job gains `steps.recheck.outputs.stale != 'true'` in its `if:`; `if: always()` summary steps keep running and report the stop.

**6. Consumer reach.** The workflow is copy-and-own (`bkit-cloud.yml:1-2`); `bkit install` never rewrites it. `buildCloudSetupAdvisory` returns the first matching finding, so each new finding has a fixed place and severity, with the re-copy command inline (`Advisories self-contained`):

<!-- prettier-ignore -->
| Finding | Severity | Place in the first-match order |
| --- | --- | --- |
| Workflow-level `queue: max` next to a non-`false` `cancel-in-progress` (GitHub rejects the whole file, so the router never runs) | `blocker` | Early, beside `cloud-claude-missing-id-token` |
| Router lacks `bkit-ship-global` (stale copy) | `advisory` | Before the terminal informational `cloud-router` finding |
| `queue:` present with no actionlint ignore for the file | `advisory` | Before the terminal informational `cloud-router` finding |

- The `recopy` text (`github.ts:412-413`) also tells consumers to copy `.github/actionlint.yaml`.
- The merge instruction for a consumer with their own actionlint config names both file names actionlint reads: `.github/actionlint.yaml` and `.github/actionlint.yml`.
- Detection stays text-based.

**7. Verification (Q4).** The build report says which Success Criteria each test covers.

- **actionlint.** `workflow-templates.integration.test.ts:694-703` lays out `.github/workflows/bkit-cloud.yml` beside `.github/actionlint.yaml` under a repository root, and either runs `git init` or passes `-config-file .github/actionlint.yaml` (spike C7). A second workflow carrying `queue` in the same layout still fails. `bkit-ci.yml:510` lints this repo's copy from the repository root.
- **Workflow-template tests.**
  - The three workflow-level arms.
  - Per-job keying: each agent job keys the lane only on its own selection output; the shared part of the three blocks is identical; the fallback is `bkit-job-{run_id}-{agent}`; no job-level group can equal a workflow-level arm.
  - The ship run-name prefix and the ship arm use one expression.
  - The guarded verb call (Components 4).
  - `Re-check after lane wait` is the first step of each agent job, and every later non-`always()` step carries its gate.
- **Ctx-step tests.** The `gh` stub in `cloud-ctx-step.integration.test.ts:92` answers `run list --workflow bkit-cloud.yml …`. A step-level test runs with bkit absent and expects a green step, an empty `lane`, `cancel=false` and the `unavailable` warning.
- **Unit matrix for the lane decision.** `dev`; no issue id; phase `ship` with no `gh` call made; `gh` error; unreadable output; a full page of 100 (`probe-truncated`); a ship in flight on the page; a ship beyond the first page; an unresolvable ship title (`ship-unresolved`); dispatched, FID and branch ship titles resolved shape-only; a FID that starts with its issue id; no ship (`cancel=true`); `replaces` named; `annotation` and `summaryRow` rendering.
- **Advisory tests.** `github.test.ts` gets one test per new finding and per ordering case.
- **Registries.** `dogfood-templates.test.ts:960` gets an entry for the new template; `pnpm cli:sync` adds the verb's row to the `.bkit/cli.md` catalog; `pnpm build` updates `dist/`.
- **Owner's live check** (Q4; run separately, not a build task). The build report carries this list, and the result goes under `Risks & Open Questions` "GitHub runtime facts":
  1. Job-level cancel source: dispatch A (`cancel=true`), then B (`cancel=false`) on one job group, then C (`cancel=true`). Expect A to keep running when B arrives, and B's job to be cancelled when C arrives (spike C1).
  2. Three or more ships arriving together: none dropped.
  3. A ship with a same-issue debug already running replaces it.
  4. A run shows `in_progress` from its `context` job until its agent job ends, and a run waiting on a workflow-level group does not (spike C4).
  5. Skipped agent jobs hold no lane and do not block or cancel the selected job (spike C5).
  6. The wording GitHub shows for a run waiting at workflow level and for a replaced job, which criterion 4 ("readable") rests on.

**8. Stuck ship line runbook.** `.bkit/core/.bkit/cloud.md` § Operating notes gains a "Stuck ship line" subsection, written in the same edit that replaces the false claim at `:652`:

- Find the holder: `gh run list --workflow bkit-cloud.yml --status in_progress --json databaseId,displayTitle,createdAt`, and pick the run named `bkit auto ship(`.
- Check whether it passed the merge: `gh pr view <n> --json state`.
- Cancel the run only while the PR is open.
- **If** the PR is already merged → repair by hand: close the issue, swap `bkit:ship` for `bkit:merged`, archive; or re-dispatch the ship. The tool for this is deferred (`397-recover-hand-cancelled-ship-bookkeeping`).
- GitHub's default job timeout of 360 minutes is the longest a hung ship holds the line.
- The section points to the decision rows that hold why a ship is never cancelled.

**9. Dispatch-ship no-op.** On the dispatch arm with phase `ship`, the ctx step looks up the open PR for the issue (the shared issue-to-PR lookup: `probePr` composed with `fromBranch` / `fromMarker`, see `Risks & Open Questions`). None open → `skip=true` with a `::notice::`, as the CI arm already does at `:624-628`.

**10. Flows.**

- *Two green PRs, A then B.* Both runs enter `bkit-ship-global`; B waits with no runner. A's `context` → lane `bkit-issue-A`, cancel `true`, reason `ship` → A ships. B starts, updates its branch if `dev` moved (Q5), ships.
- *Ship S for 363 waits on its own sync-merge CI.* CI green → run R enters `bkit-ship-global` behind S. S merges and does its bookkeeping. R starts; "No open PR for branch" → no-op. CI red → R is a debug on `bkit-run-{id}`; R's probe sees S → cancel `false` → R's agent job waits on `bkit-issue-363` until S ends. R's `Re-check after lane wait` then finds the PR merged and stops with a notice; no agent boots.
- *Dispatched debug D for 363 running, CI-started debug E for `feat/363-*` arrives.* E's probe sees no ship → cancel `true`, `replaces` names D → E's agent job replaces D.
- *Red `dev` runs for two features.* Both enter `bkit-auto-dev` and run one at a time. The stale-run guard in the ctx step still no-ops the older one when `dev` CI has moved past its head, and still writes its `dev-dispatch-dropped` row; that row now means "superseded by a newer `dev` state", not "dropped by GitHub".

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. Close both gaps with GitHub concurrency: a repo-wide ship line at workflow level and a same-issue lane at job level. | Issue option (a): accept boot-then-fail and document it; issue option (b): an external sentinel (cache, `bkit-cloud-locks` ref); router and executor split. | Step 1: settled Q1 asks for a GitHub Actions-level fix, which drops (a). (b) adds durable state that a killed runner can leave locked (deferral `397-external-cross-runner-lock-primitive-ref-or-label-cas`); the split needs `actions: write` and a second owned workflow, a scope change for the owner. |
| D2. Ship arm = dispatched `ship`, or a CI run passing the four route conditions with conclusion `success`; group `bkit-ship-global`, constant `cancel-in-progress: false`, `queue: max`. | The issue body's bare `conclusion == 'success'`; a ship line at job level. | Step 3: the route conditions at `bkit-cloud.yml:85-89` already exclude a green `dev` run, while bare `success` admits it (2026-10-07 check). A job-level ship line would boot a runner per waiting ship, against criterion 1. GitHub documents `queue: max` as up to 100 pending runs, first-in first-out by the time each started waiting with "ordering is not guaranteed", overflow cancelled, invalid only with `cancel-in-progress: true` (2026-10-11 re-verification, C5; spike C8, 2026-12-17). |
| D3. Key the issue lane on the issue id the engine derives, lower-cased for the verb's own comparison, as `bkit-issue-{id}`; never `bkit-issue-` with an empty id (empty `lane` instead, which renders the per-job fallback `bkit-job-{run_id}-{agent}`, plus a warning). | Key on the FID slug; key on raw `inputs.issue`. | Step 2: the 2026-10-07 and 2026-10-11 checks found the slug key never matches across a dispatched and a CI run. Step 3: the dispatch input may be a full FID (`bkit-cloud.yml:679-685`), and decision `719-cloud-router-issue-id-via-workflow-fids-parse` requires the engine parser. An empty key would put every issue in one group. |
| D4. Extend the existing `context` job; no new `resolve` job. | The July design's separate `resolve` job. | Step 2: #467 (`f7879e34`) already merged the derivation into `context`, which has the checkout, `contents: write` and the counter push. |
| D5. Latest wins on the issue lane, except over a running ship: the arriving run's `cancel` comes from an engine verb that checks for an in-flight ship for its issue. | Uniform `cancel-in-progress: false` on the lane (brainstorm 2's recommendation; also brainstorm 1 B and brainstorm 3 B); gate jobs with a ship-hold group (brainstorm 1 C); the check written as inline shell. | Step 1: uniform no-cancel departs from settled Q7 (criterion 2: the newer run replaces the older) and from the owner's #973 correction (`6bdafabc5`), which took back exactly that wait-only form. Brainstorm 2 called the check racy; the race needs a ship's whole `context` job (minutes) to run inside the seconds between the probe and lane entry, so it is not a practical path (see `Risks & Open Questions`). Gate jobs have a hand-off race and four groups per issue (step 5). Step 6, `Engine over agents`: the decision has one right answer, so it is a tested `bkit` verb, not shell. |
| D6. The verb fails closed for non-ship runs: a `gh` error, unreadable output, a full page (`probe-truncated`) or an unresolvable ship title (`ship-unresolved`) gives `cancel=false`, each with its own reason and a warning. | Fail open to `cancel=true`; treat a full page as a complete list. | Step 1: failing open can cancel a running ship between merge and bookkeeping, which Q6 forbids. Failing closed costs one wait. Step 3: spike C3 measured `gh run list` returning 20 rows without `--limit`, so a short page is a clean result that hides a ship, not an error. |
| D7. Recognise a ship by a run-name prefix `bkit auto ship(<issue or branch>)`, set by the same expression as the ship arm. | Agent job `name:` (brainstorm 3); the API's concurrency group field. | Step 3: the runs API does not expose a run's concurrency group. Step 5: the run name comes back in the one `gh run list` call; job names need a second call per in-flight run. The run-name change is visible in the Actions list, so its exact form is an owner question. |
| D8. A ship arriving while a non-ship run for its issue runs replaces it: the verb decides phase `ship` first, `cancel=true`, before any `gh` call. | The ship waits on the issue lane (brainstorm 3); ships decided by the same probe rule as other runs. | Step 3: spike C2 ran the draft's table in order and found a ship whose probe fails gets `cancel=false`. Step 1: a waiting ship sits in the lane's single pending slot, and any newer run for the issue displaces it, so a ship is dropped, against criterion 1. A waiting ship also holds `bkit-ship-global` and blocks every other feature's ship. Q6 protects a running ship only, and latest wins (Q3) covers the rest. Asked as an owner confirmation, because criterion 2's draft wording did not say. |
| D9. `queue: max` with a per-file, per-message actionlint ignore in a new `.github/actionlint.yaml`, shipped as a template next to the workflow (Q2, assumed). | Pin the `kjanat/actionlint` fork; ship without `queue` and wait for upstream PR #654. | Step 1: pinning the fork trusts a third-party build; without `queue`, GitHub's single pending slot drops a waiting ship once three arrive. Probed today: actionlint 1.7.12 exits clean on `bkit-cloud.yml` with the ignore and still fails the same key in any other file. Stays an owner question, as the grill records. |
| D10. `dev` keeps `bkit-auto-dev` at workflow level, now with `queue: max`; its job-level lane is per run. | Put `dev` debug on an issue lane. | Step 2: decision `363-dev-concurrency-queue-not-cancel` stands (one at a time, queue not cancel), and `queue: max` removes the older-pending-run drop it records. The target model marks same-issue as not applicable on `dev`, and #939's batch debug covers several features. |
| D11. Scenario change, criterion 3: every non-ship, non-`dev` run gets `bkit-run-{run id}`, replacing the draft's `skip-{run id}`. | Keep `skip-{run id}` for no-ops and add a second per-run name for real routes. | Step 5: real non-ship routes now share the per-run arm, and a `skip-` name on a working build misleads (criterion 4). One arm is fewer moving parts. |
| D12. Scenario change, criterion 2: names agent jobs, and states that a ship arriving over a non-ship run replaces it. | The draft's "outside ship, the newer one replaces the older one". | The draft left the ship-arrives case open; D8 settles it mechanically. The `context` jobs of both runs may overlap, only their agent jobs cannot. |
| D13. Scenario change, edge cases: added "a CI run finishing on a ship's own branch" and "a dispatched ship that waited"; process sketch gained the ship-arrival line. | Draft edge cases only. | #973's residual case (a marker-carrying CI run cancelling the run that waits for it) still applies to ships today, and a dispatched ship that waited would otherwise boot and fail with `bkit:failed`, against criterion 4. |
| D14. Scenario change, criteria 3 and 5: criterion 3 adds "no older pending run dropped"; criterion 5 adds unit tests for the cancel decision. | Draft wording. | `queue: max` changes the `dev` outcome (D10), and the cancel decision is new engine code (D5) that template tests cannot reach. |
| D15. A dispatched ship whose issue has no open PR no-ops in `context` with a notice. | Let the agent boot and fail through `/bkit-auto`'s Failure Path. | Step 1: criterion 4 forbids `bkit:failed` on a run that only waited. The CI arm already no-ops the same way (`:624-628`). |
| D16. No `timeout-minutes` on the agent jobs. | Add a timeout to bound how long one ship holds the line (brainstorm 3). | Step 1: a timeout kills a running job, which is the mid-bookkeeping cancel Q6 forbids. GitHub's default job timeout of 360 minutes is already that kind of cancel and is the worst-case hold; the "Stuck ship line" runbook (Components 8) covers a hung holder. |
| D17. Supersede decision `cloud-concurrency-keys-per-trigger-surface`, update `363-dev-concurrency-queue-not-cancel`, and rewrite the false claims at `bkit-cloud.yml:79-82` and `.bkit/core/.bkit/cloud.md:652` ("mid-run cancels cannot corrupt PR state"). | Leave them. | Step 3: the grill's fact check shows the per-feature lock is local-only (`.gitignore:54`, `locks.ts`), and Q6's own reason shows a mid-run cancel does leave stale state. |
| D18. Extend `buildCloudSetupAdvisory` with three findings for an outdated consumer copy. | No advisory; docs only. | Step 6, `Checks over instructions`: the workflow is copy-and-own, so without a check the fix reaches no existing consumer. Extends the function that already emits the re-copy command. |
| D19. Keep the `dev-dispatch-dropped` row type; reword its explanation. | Rename it. | Step 5: tests and the job summary parse the name; the row still fires when the stale-run guard no-ops an older `dev` run, only its cause changes. |
| D20. Key each agent job's group on its own selection output, with a per-job fallback `bkit-job-{run_id}-{agent}`. | One byte-identical block on all three jobs; fallback `bkit-run-{run_id}`. | Step 1: with a shared block, a skipped sibling renders the same lane, and if GitHub evaluates a skipped job's group (spike C5, unproven) it can take the selected job's pending slot or cancel it. The `bkit-run-{run_id}` fallback equals the run's own workflow-level group, a collision the repo's codex comment (`bkit-cloud.yml:852`) already guards against (spike C6, unproven). The per-job form removes the dependence on both answers. |
| D21. The probe passes `--limit 100`, and a full page answers `cancel=false` with reason `probe-truncated`. | No `--limit` (20 rows); a larger limit with pagination. | Step 3: spike C3. Step 5: 100 rows is one API page, and more than 100 in-progress runs of one workflow means "cannot tell", which fails closed. |
| D22. The ctx step's verb call is guarded: any failure writes an empty `lane`, `cancel=false` and a `[bkit-cloud] lane: fallback reason=unavailable` warning, and the run proceeds. | Let the step fail; stop the run with `skip=true`. | Step 1: an unguarded call under `set -euo pipefail` fails every routed run of a consumer whose lockfile bkit predates the verb. Step 5: stopping would leave a re-copied router dead until the consumer upgrades bkit; proceeding keeps today's behaviour for that run, without same-issue exclusion, and the warning names the loss. |
| D23. The lane decision leaves one `[bkit-cloud] lane:` annotation and one summary row, rendered by the verb, with `docs/observability.md` updated in the same change. | One free-form `::notice::`. | Step 3: `docs/observability.md` makes the bracketed prefix a grep key and asks for an update when a signal or correlation key changes. Step 5: `inspected` and `shipTitles` let a maintainer tell "no ship existed" from "the probe could not see it" from "the title no longer matched". The verb renders the line, so the format has one home (`Engine over agents`). |
| D24. Each agent job re-checks the PR state as its first step when `cancel` is `false`, and stops with a notice when the PR is no longer open. | Narrow criterion 4 to waits at workflow level; route `bkit runs context` exit 7 to a clean stop inside `/bkit-auto`. | Step 1: narrowing criterion 4 departs from the accepted scenario and needs the owner. Step 5: the re-check costs one `gh` call before the runner boots the agent; changing `/bkit-auto`'s exit route changes a workflow contract read on every host and still boots the agent first. |
| D25. Add a "Stuck ship line" runbook to `.bkit/core/.bkit/cloud.md` § Operating notes; keep the recovery tool deferred. | No runbook until the tool lands. | Step 1: the only recovery for a hung holder is a hand cancel, and its hazard (Q6) needs a written check of the PR state first. No new tooling. |
| D26. Resolve ship titles shape-only; take the probed file name from `GITHUB_WORKFLOW_REF`; keep `reason` a closed set. | `fromBranch` with `known`; the literal `bkit-cloud.yml`; an open `reason` list. | Step 3: `fromBranch` with `known` reads `.bkit/issues.jsonl` on `dev`, where an in-flight feature's row is absent, so every ship would read as unresolvable and latest wins would be off during every ship. A renamed consumer copy would find nothing under the literal name. |
| D27. Keep all three advisory findings; the `queue: max` beside non-`false` `cancel-in-progress` finding is a `blocker` placed early, the other two are `advisory` before the terminal `cloud-router` finding. | Drop the `queue` and `cancel-in-progress` finding, because GitHub reports the same validation error (review 1). | Step 5 (usability): GitHub reports the error only when a run triggers, and the whole router is dead meanwhile; the local `bkit check` finding is the earlier signal. First-match order decides which finding a consumer sees, so each place is tested. |
| D28. Scenario change, process sketch: "all wait in arrival order" becomes "in the order each started waiting (GitHub does not guarantee the order)"; the `dev` line says "waits its turn"; a line and an edge case for the re-check after a wait are added. | Draft wording. | Step 3: spike C8 quotes GitHub's docs, "ordering is not guaranteed". The re-check (D24) keeps criterion 4 as accepted. |
| D29. The lane decision is a pure function in its own module under the `runs` noun. | Add it to `runs.ts`. | Step 5: `runs.ts` has 3657 lines, and a pure function takes its unit matrix with no `gh` mocking. |
| D30. The owner's live-check list lives in this design (Components 7) and the build report, not in `cloud.md`. | Also write it into `.bkit/core/.bkit/cloud.md` (review 2, O5). | Step 6, `Fewer tokens`: `cloud.md` is read in every phase by consumers' agents, and the list serves one check by the owner. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | `Verdict` | Why |
| --- | --- | --- |
| Shared base of all three brainstorms: workflow-level ship line plus job-level issue lane, both from extended existing blocks. | `KEPT` | All three lenses reached it independently; it is the only layout where requirement 1 costs no runner minutes and requirement 2 sees one key across both payload shapes. |
| Probe-driven cancel flag (brainstorm 1 A) with the fail-closed engine verb and mitigations (brainstorm 3 A). | `MERGED` | Kept as the chosen design: brainstorm 1's rule and `in_progress` reasoning, brainstorm 3's engine verb, never-empty lane, consumer advisory and dispatch-ship no-op. Review and spike changes: ships decided before the probe, an explicit `--limit` with a full page failing closed, per-job keying, a guarded verb call and a re-check after a wait. |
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
| One byte-identical job-level block on all three agent jobs, with fallback `bkit-run-{run_id}`. | `REJECTED` | Skipped siblings render the same lane, and the fallback collides with the run's own workflow-level group (D20). |
| Narrow criterion 4 to waits at workflow level instead of re-checking after a job-level wait. | `REJECTED` | Departs from the accepted scenario; the re-check keeps it for one `gh` call (D24). |
| Route `bkit runs context` exit 7 to a clean stop inside `/bkit-auto`. | `REJECTED` | Changes a workflow contract on every host and still boots the agent first (D24). |
| Stop the run (`skip=true`) when the lane verb is unavailable. | `REJECTED` | Leaves a re-copied router dead until the consumer upgrades bkit (D22). |

## Trade-offs Accepted

- **Repo-wide ship line at workflow level.** Gain: waiting ships use no runner and none is dropped up to 100. Sacrifice: one ship holds the line for its whole run, including any CI wait after a branch update (Q5), so ship throughput is one at a time by design. A hung ship holds it for up to GitHub's default job timeout of 360 minutes, until a person cancels it (Components 8).
- **Every green auto-route run enters the line.** Gain: the arm is decided from the payload, with no runner. Sacrifice: a green `feat/**` run whose `context` job will no-op (label absent, build owns the branch, PR merged) still holds the line for one `context` job (checkout `fetch-depth: 0` plus install). A real ship's start time is the sum of every run ahead of it; the lane annotation's `queuedSeconds` shows the wait.
- **Probe-driven cancel flag.** Gain: latest wins stays as the owner restored it in #973, and a running ship is never cancelled. Sacrifice: one `gh run list` call per routed non-ship run, a check-then-act with a seconds-wide window (see `Risks & Open Questions`), and a run-name format the probe depends on.
- **Fail closed.** Gain: no error path can cancel a ship. Sacrifice: during a GitHub API hiccup, or with 100 or more runs of the workflow in progress, a stale non-ship run finishes instead of being replaced, costing runner minutes.
- **Proceed when the lane verb is unavailable.** Gain: a consumer whose lockfile bkit predates the verb keeps a working router. Sacrifice: that run has no same-issue exclusion, so criterion 2 does not hold for it; the `unavailable` warning names the loss.
- **Re-check after a wait.** Gain: criterion 4 holds for job-level waits. Sacrifice: one `gh pr view` call and one gated step per agent job.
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
- **Who builds the "find the open PR for this issue" lookup, this issue or #983?** A dispatched ship that waited must check that its issue still has an open PR, or it boots and fails. #983 (open) plans the same lookup for `bkit runs context --issue`. Either way the lookup composes the existing `probePr` (`prs.ts:95`) with the `fromBranch` / `fromMarker` parsers.
  - A) Whichever of #397 and #983 builds first adds the lookup as one shared engine helper; the other reuses it — one implementation, no ordering constraint.
  - B) Land #397 strictly after #983 and reuse its lookup — no coordination, but #397 waits on #983.
  - C) Skip the no-op and accept a rare `bkit:failed` on a dispatched ship that waited — smallest change, breaks criterion 4.
  - Recommended: A — one lookup, no wait, criterion 4 kept (steps 1 and 5).
  - Default if unanswered: A.
- **Should this change wait for the owner's live check before it reaches consumers?** (Spike C1, unsettled.) The whole "never cancel a running ship" promise assumes GitHub decides a cancel by the setting of the run that arrives, not of the run already running. GitHub's docs do not say which. If GitHub uses the running run's setting, every ship (which runs with cancel on, D8) would be cut off by the next run for its issue, between its merge and its bookkeeping. No build test can show this; only a run on GitHub can (Components 7, live-check item 1). The cloud workflow is switched off in this repository, so nothing here runs the new grouping before a release.
  - A) Build and merge now; the release that ships the new template waits until the live check confirms the arriving run's setting decides — no build delay; the release carries the gate, and the build report and the release notes name it.
  - B) Hold the build until the owner has run the live check — safest; the build waits on the owner's time.
  - C) Build and release without waiting — fastest; if GitHub uses the running run's setting, every consumer who re-copies the router gets ships cut off mid-bookkeeping.
  - Recommended: A — the hazard reaches nobody before a release, so the gate belongs there (step 1 drops C; step 5 prefers A over B on speed).
  - Default if unanswered: A.
- **What if a ship run does not show as "in progress" for its whole life?** (Spike C4, unsettled.) The check that protects a running ship only looks at runs GitHub lists as in progress. The design assumes a ship run is listed that way from its first job until its agent job ends. If GitHub shows another status in between, the check misses the ship and a newer run for that issue cuts it off.
  - A) Keep the single in-progress probe and confirm the assumption in the live check (Components 7, item 4) — one API call per run; the gap, if real, is found before release under the answer above.
  - B) Also probe queued and waiting runs — closes the gap whatever GitHub shows; one more API call per run, and a ship still queued on the repo-wide line makes newer runs for its issue wait instead of replacing each other.
  - Recommended: A — the run is in progress while any of its jobs runs, the live check settles it, and B costs a call on every run (step 5).
  - Default if unanswered: A.
- **Does a job skipped by its `if:` still take part in its concurrency group?** (Spike C5, unsettled.) Only one of the three agent jobs runs in each run. If a skipped job still joined the shared lane, it could take the waiting place of the job that runs, or cancel it.
  - A) Give each agent job the lane only when it is the selected job, and its own per-run name otherwise (D20) — the answer stops mattering; the live check (item 5) confirms it.
  - B) One shared block on all three jobs — simplest YAML; correct only if GitHub ignores skipped jobs' groups, which its docs do not say.
  - Recommended: A — safe under either answer (step 1).
  - Default if unanswered: A.
- **Is a job cancelled when its group name equals its own run's workflow-level group?** (Spike C6, unsettled.) A job-level fallback named like the run's own workflow-level group (`bkit-run-{run_id}`) could make GitHub treat the job as waiting on its own run, and cancel it or never start it.
  - A) Use a distinct job-level prefix, `bkit-job-{run_id}-{agent}` (D20) — the answer stops mattering; one more group name in the contract for #939.
  - B) Reuse `bkit-run-{run_id}` — one name fewer; correct only if GitHub never cancels such a job, which its docs do not say, and the repo's codex comment (`bkit-cloud.yml:852`) treats the collision as real.
  - Recommended: A — safe under either answer (step 1).
  - Default if unanswered: A.

**Departures from grill answers:** none. Q1, Q4, Q5, Q6 and Q7 are followed as settled; Q2 and Q3 are used as their assumed defaults. Brainstorm 2 recommended departing from Q3 and Q7 (wait-only lane); the design does not (D5).

**Risks and assumptions**

- **The check is check-then-act.** The probe runs at the end of the arriving run's `context` job, and its agent job joins the lane seconds later. A ship could only slip into that gap by starting and finishing its own `context` job (full-history checkout of `dev`, install) within those seconds, so the window is not a practical path. A ship still queued on `bkit-ship-global` cannot be on the lane, so `--status in_progress` is enough, if spike C4 holds (open question above). Ships are never probed, and fail-closed covers every error, a full page and an unresolvable title.
- **The probe depends on the run-name prefix.** If the prefix drifts from the ship arm, the probe sees no ship and answers `cancel=true`, the Q6 hazard. Mitigation: one template test asserts the run-name ship condition and the ship arm use the same expression, and the verb's unit tests pin the prefix it reads. The annotation's `shipTitles` count makes a drift visible as `shipTitles=0` while a ship runs.
- **GitHub runtime facts this design rests on, unproven by a live run (Q4):**
  - GitHub applies the arriving job's `cancel-in-progress`, not the running job's (spike C1). This is the most load-bearing fact: if it is false, the next run for an issue cancels its running ship. The open question above decides whether the release waits for it.
  - A run shows `in_progress` from its `context` job until its agent job ends (spike C4).
  - A job skipped by `if:` holds no job-level group, and a job whose group equals its run's workflow-level group is not deadlock-cancelled (spikes C5, C6). Per-job keying (D20) makes either answer safe; the live check confirms C5.
  - Settled by GitHub's docs (spike C8), so not on this list: group names are case-insensitive; `queue: max` holds up to 100 pending runs, cancels the overflow, and cannot sit beside `cancel-in-progress: true`; FIFO order is "not guaranteed".
- **Proof is shape-only.** Tests prove the YAML shape and the verb's decision matrix. Whether GitHub queues and cancels as described (criteria 1, 2 and 4 at runtime) is shown only by the owner's separate live check (Components 7); the build report must say which criteria each test covers.
- **Copy-and-own reach.** Existing consumers keep the old grouping until they re-copy the workflow. The advisory (D18, D27) is the only signal; a consumer with their own `.github/actionlint.yaml` or `.github/actionlint.yml` must merge the entry by hand. A re-copied router paired with an older lockfile bkit runs on the `unavailable` fallback (D22) until the consumer upgrades bkit.
- **Re-check after a wait covers the PR phases only.** Design, plan and build runs carry the issue, not a PR, and `bkit runs context` in that mode checks no PR, so the exit-7 path does not arise for them. A dispatched design, plan or build that waited behind its issue's ship starts on whatever state the ship left, as a hand dispatch against a closed issue does today.
- **API load.** One extra `actions: read` call per routed non-ship run, and one `gh pr view` call per agent job that may have waited, against the repository's `GITHUB_TOKEN` hourly limit. Negligible at today's volumes.
- **#939 contract.** #939 must build on the arm names `bkit-ship-global`, `bkit-auto-dev`, `bkit-run-{run_id}`, the job-level fallback `bkit-job-{run_id}-{agent}` and the per-run lane on `dev`. Its batch debug fits that lane, because it never needs one issue key.
- **#983 overlap.** #983 also adds `context` outputs and edits both workflow copies (decision `983-runs-context-issue-flag-and-ci-edit-approved`). Whichever lands second rebases onto the other's block.
- **Facts not visible in the YAML.** The owner rule keeps reasons out of workflow comments, so the seven load-bearing facts (GitHub reads cancel from the arriving run, unproven; `bkit-ship-global` keeps a second ship off the lane; a newer pending run displaces an older one in a single slot; `queue: max` cannot sit beside `cancel-in-progress: true`; an empty lane would merge every issue; a skipped agent job and a fallback must never render the lane or a workflow-level group name; a full probe page cannot prove that no ship runs) go in `docs/decisions.jsonl` and the tests. The "Stuck ship line" runbook points to those rows.

## Suggested Workstreams

### WS-1: Lane decision module and `bkit runs lane` verb

#### Scope

- Pure decision function in its own module under the `runs` noun (`.bkit/core/engine/commands/workflow/`), taking phase, issue id, the run list and the probe error, and returning `lane`, `cancel` and `reason` per the Components 3 table, checked in order: `dev-batch`, `no-issue`, `ship` (decided before any `gh` call), `probe-failed`, `probe-truncated`, `ship-in-flight`, `ship-unresolved`, `no-ship-in-flight` (D3, D5, D6, D8, D21, D29).
- Ship-title resolution: read `bkit auto ship(<x>)` titles, resolve `<x>` shape-only with `issueIdOf` and `fromBranch` without `known`, lower-case for comparison; exclude the run's own id; name a same-issue dispatched run in `replaces` when `cancel` is `true` (Data Model "Ship-title resolution", D7, D26).
- Verb wiring in `runs.ts` (working name `bkit runs lane`): one `gh run list --workflow "<file from GITHUB_WORKFLOW_REF>" --status in_progress --limit 100 --json databaseId,displayTitle,createdAt` probe, `queuedSeconds` from the run's own `createdAt`, `inspected` and `shipTitles` counts, JSON stdout per the Data Model "Lane verb stdout" row (closed `reason` set, exit 0 on every decided outcome, `[bkit-runs]` stderr prefix).
- Rendering of `annotation` (`[bkit-cloud] lane:` line, `notice` vs `warning` by reason) and `summaryRow` (`lane | cancel | reason | ship run`) in the verb (D23).
- Unit matrix (Components 7 "Unit matrix for the lane decision"), including the FID-starts-with-issue-id invariant (`mintFid`) and the run-name prefix the verb reads.
- Registries for the verb: `pnpm cli:sync` row in `.bkit/cli.md`, `pnpm build` and `dist/` in the same change.

#### Requires

[]

#### Rationale

One engine command with one right answer (`Engine over agents`). It is the producer of the `lane` / `cancel` contract the workflow consumes, sits in one package boundary (`.bkit/core/engine/commands/`), and is testable alone as a pure function with no `gh` mocking.

### WS-2: Shared issue-to-PR lookup

#### Scope

- One engine helper that finds the open PR into `dev` for an issue by composing `probePr` (`prs.ts:95-170`) with `fromBranch` / `fromMarker`; `loggedOnDev` is not a source (Reuse & Prior Art, "No-op for a ship whose PR is already merged").
- The engine entry the ctx step calls to run that lookup on the dispatch-ship arm, with its exit and output contract and its unit tests.
- Coordination with #983 under the open question "Who builds the lookup": whichever of #397 and #983 builds first adds the helper, the other reuses it (Recommended A).

#### Requires

[]

#### Rationale

A separate engine responsibility (PR lookup in `prs.ts` / `fids.ts`) from the lane decision, shared with another issue (#983), so its boundary and ownership differ from WS-1. It feeds Components 9 (D15).

### WS-3: actionlint ignore for `queue`

#### Scope

- New `.github/actionlint.yaml` in this repo and as a copy-and-own template at `.bkit/templates/.github/actionlint.yaml`, holding the per-file, per-message ignore `unexpected key "queue" for "concurrency" section` for `.github/workflows/bkit-cloud.yml` only (Data Model `.github/actionlint.yaml` row, D9).
- `.bkit/core/.bkit/templates.md` entry for the new template, including the merge instruction for consumers that already own `.github/actionlint.yaml` or `.github/actionlint.yml`.
- `dogfood-templates.test.ts:960` registry entry for the new template.
- Rewording the `bkit-ci.yml:121` note that actionlint runs with no suppress config.

#### Requires

[]

#### Rationale

A distinct copy-and-own artefact with its own template registration and its own owner question (Q2). The workflow's `queue: max` cannot pass actionlint without it, so it must exist before WS-4's lint tests run.

### WS-4: Cloud router concurrency in `bkit-cloud.yml`

#### Scope

Applied identically to `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml`:

- Workflow-level block (Components 1): arms `bkit-ship-global`, `bkit-auto-dev`, `bkit-run-{run_id}` keyed on the four route conditions, constant `cancel-in-progress: false`, `queue: max` (D2, D10, D11).
- `run-name`: CI runs that enter `bkit-ship-global` get `bkit auto ship(<head_branch>) <commit message>`, from the same expression as the ship arm (Data Model "CI run name", D7).
- `context` job outputs `lane` and `cancel` beside `phase`, `arg`, `skip` (Data Model "`context` outputs").
- ctx step: the guarded lane-verb call on the path that reaches the final `skip=false` write; acceptance only on exit 0 plus parseable JSON; on any failure an empty `lane`, `cancel=false`, the `[bkit-cloud] lane: fallback reason=unavailable (<binary-absent|verb-failed|bad-output>)` warning and summary row; otherwise echo `annotation` and append `summaryRow` (Components 4, D22, D23).
- Dispatch-ship no-op: on the dispatch arm with phase `ship`, no open PR for the issue → `skip=true` with a `::notice::` (Components 9, D15).
- Job-level blocks on `run`, `opencode` and `codex`: lane only when that job is the selected agent, else `bkit-job-{run_id}-{agent}`; `cancel-in-progress` from `needs.context.outputs.cancel`; no `queue`; replace the codex block's `bkit-auto-{…}-codex` group and its `dev`-dependent cancel (Components 2, D3, D20).
- `Re-check after lane wait` (id `recheck`) as the first step of each agent job, with its run condition, `gh pr view` state check, `stale=true` output, notice and summary row, and the `steps.recheck.outputs.stale != 'true'` gate on every later non-`always()` step (Components 5, D24).
- Rewrite the YAML comments at `bkit-cloud.yml:70-101` (including the false lock claim at `:79-82`) and `:852-854` (D17).
- Tests: `workflow-templates.integration.test.ts` T3.1 rewritten for the three arms, `:348` replaced by the per-job keying check, run-name / ship-arm single-expression check, guarded-call check, recheck-step placement and gating checks, and the actionlint run at `:694-703` laid out under a repository root with a second `queue`-carrying workflow still failing (Components 7); `cloud-ctx-step.integration.test.ts` `gh` stub answering `run list --workflow bkit-cloud.yml …` plus the bkit-absent step test.
- The `dev-dispatch-dropped` row type keeps its name (D19); only its explanation changes (WS-6).

#### Requires

[WS-1, WS-2, WS-3]

#### Rationale

All edits land in one copy-and-own file pair that GitHub validates as a whole, so the two levels, the run name they depend on, the ctx-step contract and the re-check step change together. It consumes WS-1's JSON contract, WS-2's lookup and WS-3's lint ignore.

### WS-5: Consumer advisory for stale router copies

#### Scope

- Three new findings in `buildCloudSetupAdvisory` (`.bkit/core/engine/checks/after/github.ts:406-499`), text-based detection (Components 6, D18, D27):
  - `queue: max` beside a non-`false` workflow-level `cancel-in-progress` → `blocker`, early, beside `cloud-claude-missing-id-token`.
  - Router lacks `bkit-ship-global` → `advisory`, before the terminal `cloud-router` finding.
  - `queue:` present with no actionlint ignore for the file → `advisory`, before the terminal `cloud-router` finding.
- `recopy` text (`github.ts:412-413`) also names `.github/actionlint.yaml`; the merge instruction names `.github/actionlint.yaml` and `.github/actionlint.yml`; fix text inline (`Advisories self-contained`).
- `github.test.ts`: one test per new finding and per ordering case.
- `pnpm build` and `dist/` in the same change.

#### Requires

[WS-3, WS-4]

#### Rationale

A separate engine boundary (post-install checks in `.bkit/core/engine/checks/after/`) that detects the shapes WS-3 and WS-4 define. It is the only route by which the copy-and-own change reaches existing consumers (`Checks over instructions`).

### WS-6: Docs, decisions and release gate

#### Scope

- `.bkit/core/.bkit/cloud.md`: rewrite the concurrency model at `:652-653` (drop "mid-run cancels cannot corrupt PR state"), update § Operating notes, add the "Stuck ship line" runbook (Components 8, D25) pointing to the decision rows.
- `docs/deployments.md:718` concurrency text.
- `docs/observability.md`: rows for the `[bkit-cloud] lane:` annotation, its summary row, the new group names as correlation keys, the verb's `[bkit-runs]` stderr lines and the reworded `dev-dispatch-dropped` explanation (D19, D23).
- `docs/decisions.jsonl`: supersede `cloud-concurrency-keys-per-trigger-surface`, update `363-dev-concurrency-queue-not-cancel` (D17), and record the seven load-bearing facts listed under "Facts not visible in the YAML" and the design decisions D1-D30 as the workflow's decision step requires.
- `docs/deferrals.jsonl`: confirm the nine `397-*` deferrals named in `Out of Scope` stand, and update `397-ship-lane-reconciler-for-depth-1-queue-eviction` to the `queue: max` shape if not already done.
- Build report: the Success-Criteria-to-test map and the owner's six-item live-check list (Components 7, D30); the release gate on live-check item 1 (open question "Should this change wait for the owner's live check", Recommended A), named in the build report and release notes.
- The `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-render of the installed `.bkit/cloud.md` and `.bkit/templates.md` mirrors once at the end.

#### Requires

[WS-1, WS-3, WS-4, WS-5]

#### Rationale

Docs must match code in the same change, and they describe the verb, the template, the workflow grouping and the advisory, so they follow all four. Grouped as one unit because they share one audience (maintainers and consumers' agents reading `cloud.md` and `observability.md`) and one home-per-fact pass.

## Suggested Plans

### P-1: One ship at a time, one run per issue, in the cloud router

#### Deliverable

A re-copyable `bkit-cloud.yml` (repo and template) with the repo-wide ship line (`bkit-ship-global`, `queue: max`) and the probe-driven same-issue lane, backed by the `bkit runs lane` verb, the shared issue-to-PR lookup for the dispatch-ship no-op, the `Re-check after lane wait` step, the `.github/actionlint.yaml` template, three `bkit check` advisories for stale copies, and matching docs, decision rows and runbook. Its release waits on the owner's live check of the arriving-run cancel rule.

#### Covers

[WS-1, WS-2, WS-3, WS-4, WS-5, WS-6]

#### Requires

[]
