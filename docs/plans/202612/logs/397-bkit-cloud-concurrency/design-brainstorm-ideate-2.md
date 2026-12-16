# Design Brainstorm & Ideas

Lens: Optimal trade-off — best long-term shape, legacy constraints set aside.

Facts this brainstorm rests on (checked in `.github/workflows/bkit-cloud.yml` in this worktree, and in `design-input-1.md`):

- The workflow-level group is at `:70-101`; it keys a run by `inputs.issue`, else by `head_branch`, else by `skip-{run_id}`. `cancel-in-progress` is `head_branch != 'dev'` (`:101`).
- Only the `codex` job has a job-level `concurrency` block (`:855-857`, group `bkit-auto-{issue|branch}-codex`). The `run` (claude) and `opencode` jobs have none.
- The `context` job (`:112`) already resolves phase and arg, and the ctx step already holds the bare issue number as `ISSUE` (`:583`, `:645`) or `IN_ISSUE` (`:312`, `:345`). It publishes only `phase`, `arg` and `skip` (`:136-138`), not the issue number.
- Settled by the owner: both gaps are fixed at the GitHub Actions level (Q1); a running ship is never cancelled (Q6); live runs are out of scope (Q4); `queue: max` plus a per-file actionlint ignore is assumed (Q2).
- GitHub applies `cancel-in-progress` from the run that is arriving, and it does not know what kind of run is already in flight. This is the one platform fact that shapes the whole choice. I take it from the platform's documented behaviour and from `design-input-1.md`; it has not been tested live, and live runs are out of scope.

## Approach A — Three-way workflow line plus one issue-keyed job line, nothing ever cancelled ⭐ Recommended

The workflow-level group shrinks to three outcomes. The per-issue line moves entirely to job level, keyed on the issue number the `context` job resolves. Every group sets `cancel-in-progress: false` and `queue: max`.

- **Workflow level** has three outcomes:
  - A ship (a dispatched `ship`, or a green CI run on `feat/**` that passes today's four route conditions) gets `bkit-ship-global`.
  - A failed `dev` run gets `bkit-auto-dev`, which keeps #363's "queue, don't cancel" and no longer loses an older pending run when two different features fail at once.
  - Everything else gets its own `bkit-run-{run_id}` group and touches nobody. The current `skip-{run_id}` group is the same idea.
- **Job level** has one group on the claude, opencode and codex agent jobs: `bkit-fid-{needs.context.outputs.issue}`. The `-codex` suffix goes away, because only one agent job starts per run. The `context` job gains an `issue` output. This is about 3 lines in the ctx step, and the value is already computed there.
- **Why this is the best long-term shape.** It is the only layout where the issue-number line really is one line across dispatch and CI-started runs, which is requirement 2. It needs no new job, no new state and no extra permissions. The old `bkit-auto-{issue}` workflow group disappears and a single place decides each rule.
- **Cost the owner must confirm.** The platform cannot say "this run may never be cancelled, but other runs may be replaced". So with a uniform `cancel-in-progress: false`:
  - A running non-ship run is not replaced by a newer run for the same issue. The newer run waits.
  - Q3's "newer replaces older" therefore holds only in the weaker form "nothing older ever cancels". With `queue: max` nothing waiting is dropped either.
  - Stale queued non-ship runs must exit cheaply through the stale-run guard when they finally start. That guard boots the agent, so it is not free.
  - This is a departure from the literal wording of Q3. It goes to the human to confirm (`Major changes`).
- **Complexity:** MEDIUM. About 15 lines of expression and `needs` wiring, one new `context` output, and the `cloud.md` comment at `:79-82` rewritten (it is false in the cloud). `workflow-templates.integration.test.ts` is updated for the new grouping (T3.1 and T2.7 per the earlier design).
- **Extensibility:** good.
  - #939's batch-push debug stays on the `bkit-auto-dev` line and never touches the other two.
  - A future phase gets the issue line for free.
  - A different global cap (say two ships) is one string change.
  - If GitHub ever documents a per-run "not cancellable" flag, the job-level `cancel-in-progress` is the only line that changes.
- **Risk:**
  - Head-of-line blocking. A ship holds `bkit-ship-global` for the whole run, including while its agent job waits behind a running same-issue run on the issue line. This was accepted as R-9 in the first design. It is bounded by the job timeouts.
  - `queue: max` is unknown to actionlint 1.7.12, which needs the `.github/actionlint.yaml` ignore (Q2 is unconfirmed). The same one rule covers both levels.
  - Whether a job skipped by `if` still enters its group is unverified. Guard with `|| format('skip-{0}', github.run_id)` on the job group so it cannot collide either way.
- **Maintenance:** low. One expression per level, and a matrix test over the routing cells.
- **Friction vs ideal:** this is the ideal. Touched: `bkit-cloud.yml` (Tier 1 render-compared, so mirrors and the `.bkit/templates/` copy regenerate), `.bkit/cloud.md` (the false mid-run-cancel claim and the lock re-scope), the workflow-template tests, and the `actionlint` config. What breaks: consumers' own copies get the new behaviour on upgrade, so the `cloud.md` note must say the per-issue replace-the-older behaviour is gone. #939 must rebase on the new block. `.dev.lock` and per-feature `.lock` stay untouched as the data-safety backstop.
- **Decision order:** step 1 decides it. The owner's Q6 rules out every option where a newer run can cancel a running ship, which leaves uniform no-cancel as the only race-free form. Goals: `Quality code out` (no half-bookkept merges), then `Runs finish unattended` (no spurious `bkit:failed`).

## Approach B — Keep Q3 literally: issue line cancels, a ping to the context job protects ships

The issue line keeps `cancel-in-progress` on for non-ship phases (latest wins, as #973 restored). The `context` job asks the Actions API whether a ship for the same issue is running. If one is, the new run is made to wait or to stop, and it never enters the line with cancel on.

- **Summary:** it matches Q3 and Q6 word for word, but it protects the ship with a check-then-act, not with the platform.
- **Complexity:** HIGH. This needs new API calls in the `context` job, a rule for "wait" versus "stop", and a tested way to tell a ship run from a non-ship run. CI-started runs carry the commit subject as their run name, not the phase, so the check cannot read the phase from the title.
- **Extensibility:** weak. Every new phase or trigger must be taught to the check.
- **Risk:** a race. A new run can pass the check, a ship can start a moment later, and the new run then cancels it. That is exactly the failure Q6 exists to prevent: a merged PR with an open issue and stale labels. An honest timing mistake triggers it, so it is not an agent-bypass case that `Agents mean well` would downgrade.
- **Maintenance:** high. The check duplicates the platform's job and drifts with run naming.
- **Friction vs ideal:** touches the same files as A plus the ctx step and its tests. Nothing breaks for consumers. A dispatched run that "waits" would have to be re-run by hand, because a cloud job cannot sleep for free.
- **Decision order:** dropped at step 1 as incorrect: it does not guarantee Q6, which is the owner's stated rule. Kept here so the owner sees what keeping Q3 in full would cost.

## Approach C — Router and executor split: one serial gate, then start the work

The router becomes a tiny serial gate. A short workflow runs under a single `queue: max` group, picks the phase and issue, and starts the real work as a second workflow (`gh workflow run`) in a group of its own. All the exclusion rules then live in one small place.

- **Summary:** the cleanest model on paper. Each rule is written once and is easy to reason about, and the ship and issue lines are plain groups on the executor.
- **Complexity:** HIGH. It adds a second workflow file. The router needs `actions: write`, and the cloud jobs today have only `actions: read`. The failure ledger also records `gh workflow run` failing with a 403 on that scope (`runs.ts:1165`).
- **Extensibility:** best of the three. This is the shape #260 (milestone orchestrator) and #324 (self-healing audit loop) want, and the earlier design deferred it to them for that reason.
- **Risk:** the run that works is no longer the run the Actions UI shows for the CI result, so "why did nothing happen?" becomes two places to look. A dropped dispatch is silent. Tier-1 workflow files multiply for every consumer.
- **Maintenance:** medium-high. Two workflows to keep in step, plus a wider token scope to defend.
- **Friction vs ideal:** the largest. A new Tier-1 file, a permission widening (`loosens security` unless scoped tightly), a rewrite of the run-name and stats paths, and #939 would have to build on a block that is about to move. It breaks nothing already shipped if done carefully, but it is a scope change and goes to the human, not into this issue.
- **Decision order:** deferred. Step 1 (permission widening and scope change go to the human) keeps it out of this issue. `Nothing is fixed` allows proposing it later under #260 and #324.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend Approach A: a three-way workflow-level group (`bkit-ship-global`, `bkit-auto-dev`, `bkit-run-{run_id}`) plus an issue-keyed job-level group `bkit-fid-{issue}`, everything `cancel-in-progress: false` with `queue: max`. | B (literal Q3 with a pre-check); C (router/executor split); the issue's suggested Gap 1 expression alone; the issue's option (a) for Gap 2. | Step 1: the owner's Q6 forbids cancelling a running ship, and the platform cannot make one run uncancellable inside a shared line. Only uniform no-cancel is race-free. |
| Key the issue line on the bare issue number from the `context` job, not on the branch or the full slug. | `bkit-fid-{FID}` (the July design), which never matched across a dispatched and a CI-started run. | A dispatched run knows `363`, a CI run knows `363-slug`. Step 2: the 2026-10-07 and 2026-10-11 design checks on #397 already found this flaw. |
| Extend the existing `context` job with an `issue` output. Do not add a `resolve` job. | A new `resolve` job as in the July design. | Step 3: #467 already merged the two copies into one `context` job that has the checkout and write scope. |
| Drop the old per-issue workflow group `bkit-auto-{issue}` and the `-codex` suffix. | Keep both and add the new lines on top. | Two overlapping per-issue lines would double-queue a run. One agent job starts per run, so one shared job-level key is enough. |
| Use `queue: max` on both lines and on `bkit-auto-dev`. | `queue: single` (the default), which keeps one waiting run and drops the older. | `single` would drop a waiting ship once three arrive, and a newer non-ship run could displace a waiting ship for the same issue. This follows Q2 (assumed, unconfirmed) and fixes the dev drop recorded in decision `363-dev-concurrency-queue-not-cancel`. |
| Handle the unknown `queue` key with a per-file actionlint ignore for `bkit-cloud.yml` only. | Pin the `kjanat/actionlint` fork; ship without `queue`. | Step 1: pinning a third-party build loosens security. The ignore is the per-file, per-rule form the rules allow, but it needs the owner's confirmation (Q2 is assumed). |
| Flag for the human: Q3's "newer replaces older" is weakened to "waits, never cancels" for an in-flight non-ship run. | Approach B, which keeps it literally and is racy. | Departing from an owner answer goes to the human (`Major changes`). The design must show this as an explicit Decisions row. |
| Leave `.dev.lock` and the per-feature `.lock` as the data-safety backstop and rewrite the `bkit-cloud.yml:79-82` comment. | Treat the locks as the cloud arbiter. | Both are gitignored and runner-local, so they cannot arbitrate between cloud runners. The comment's claim is false. |
| Defer the router/executor split (Approach C) to #260 and #324. | Do it in this issue. | It widens `actions` to write and adds a second Tier-1 workflow, which is a scope change for the human. |
