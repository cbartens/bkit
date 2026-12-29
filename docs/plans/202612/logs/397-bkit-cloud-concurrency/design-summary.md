Verdict: FAIL
Failures: 1
<!-- verdict:end -->

# Design Summary

## Verdict

FAIL

- design-spike FAIL
- design-apply-review CONCERNS
- design-organise CONCERNS
- 2 grill answer(s) assumed without the owner
- 8 deferral(s) from this run remain open

## Decisions Taken Without You

- design.grill Q2 Waiting-line depth: the design assumes A) Use `queue: max` and add a narrow per-file actionlint ignore (`.github/actionlint.yaml` `paths:` entry for `unexpected key "queue" for "concurrency" section`) on `bkit-cloud.yml` only, shipped to consumers with the workflow (ask:false, LOCAL): GitHub's default single pending slot drops a waiting ship once three or more arrive (breaks requirement 1), and pinning the `kjanat/actionlint` fork loosens security by trusting a third-party build; the per-file, per-rule opt-out is the form the rules allow but needs the owner's confirmation, so it stays in the design's open questions for the owner to override. Probe: actionlint 1.7.12 with that `paths:` ignore exits 0 on a workflow carrying `queue: max`.. Decided by step 1. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/397-bkit-cloud-concurrency/design-grill-1.md`)
- design.grill Q3 Two runs for the same issue: the design assumes A) Latest wins within one issue, as #973 (`6bdafabc5`) restored; the repo-wide ship line never cancels another feature's ship (ask:false, LOCAL): #973's fix is the standing decision and nothing since overturns it. Narrowed by Q6: a running ship is the exception.. Decided by step 2. Needs your confirmation at the plan's Acceptance Scenario box. (`docs/plans/202612/logs/397-bkit-cloud-concurrency/design-grill-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-grill-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-review-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-spike.md` |
| design-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v2-reviewed.md` |
| design-organise | CONCERNS | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v3-organised.md` |

## Resolved Findings

None

## Reassessed Findings

- design-review CONCERNS, remaining findings assessed by design-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-grill-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-review-1.md`, `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-spike.md` |
| design-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v2-reviewed.md` |
| design-organise | CONCERNS | 1 | `docs/plans/202612/logs/397-bkit-cloud-concurrency/design-v3-organised.md` |

## Suggested Plans

### P-1: One ship at a time, one run per issue, in the cloud router

Covers: WS-1 (Lane decision module and `bkit runs lane` verb), WS-2 (Shared issue-to-PR lookup), WS-3 (actionlint ignore for `queue`), WS-4 (Cloud router concurrency in `bkit-cloud.yml`), WS-5 (Consumer advisory for stale router copies), WS-6 (Docs, decisions and release gate)
Requires: []


## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-design #397
```
