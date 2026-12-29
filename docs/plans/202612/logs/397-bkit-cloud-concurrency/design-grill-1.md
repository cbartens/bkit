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
