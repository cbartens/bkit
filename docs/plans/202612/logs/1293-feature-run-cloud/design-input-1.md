## Session Prompt — this run's, newer than everything below

start the design for cloud workers #1293

## Issue description — oldest

### Problem

A managed run (`/bkit-manage`, #260) can only run as many workers as this machine can test at once. The machine `tests` lock decides how many test runs go at the same time (design D8), and three is the most this machine takes: four pushed the load to about 15 and test gates timed out. So when a run has ten issues queued, seven wait even though nothing but local test capacity holds them back.

A Claude Code cloud session runs on someone else's machine. Its tests don't use this machine's capacity. Today the manager can't use one as a worker, for three reasons:

- **The code can't get back to local `dev` without a PR.** `bkit.workflows.build.publish.remote` accepts only `true` (`.bkit/workflows.md` § `/bkit-build` — 16 steps, "Publish resolution"). Every cloud run pushes, opens a PR and runs CI. #924 keeps it that way on purpose: "Local runs only. A cloud or GitHub Actions run has no local `dev` to hold work on, so it publishes as it does today."
- **The manager can't see a cloud worker.** The manager wakes on a background watcher that reads each worker's report file on this disk (`docs/decisions.jsonl` key `260-worker-line-file-is-the-report`). A cloud worker writes no file here. It can only message the manager while Remote Control is connected.
- **A cloud worker's pauses are invisible.** A build commits after each step but pushes nothing until the end (`.bkit/core/workflows/bkit-build.md`, the **Status branch** line). It shows a Decision Pause question only in its own session and posts to the tracker only after the question is answered (`steps finish --step=build-decision --post`). So a cloud worker waiting on an answer looks, from here, exactly like one still working.

### Outcome

The manager runs workers locally, in the cloud or both, up to a separate cap for each. When builds land on local `dev` (#924 and #1074), a cloud worker's code comes back to local `dev` too, with no PR, no CI run and no change to `origin/dev`. The owner still pushes `dev` once per batch.

A cloud session can't read this disk or write to it. Git through GitHub is the only path between them, so a cloud worker in local-landing mode works like this:

1. The manager pushes a copy of local `dev` to a scratch branch.
2. The cloud worker starts from that branch, builds and tests on its own machine, and pushes to its own feature branch, with no PR.
3. The manager fetches that branch and lands it on local `dev` with the #924 local ship.

In this repo a pushed `feat/{FID}` branch with no PR starts no CI. `bkit-ci.yml` runs only on pushes to `main` / `dev` and on PRs into them. `bkit-cloud.yml` runs only after a `bkit-ci` run, so it doesn't start either.

### Success criteria

- One setting caps local workers and another caps cloud workers. Local only, cloud only and both are all possible, and cloud is off by default.
- With local landing on, a managed run that uses cloud workers leaves no PR and no Actions run behind, `origin/dev` is unchanged, and every landed issue's code is on local `dev`.
- A cloud worker's progress and pauses reach the manager through its pushed branch and its tracker comments. A Decision Pause question appears in both before anyone answers it, and the manager's answer reaches the cloud worker.
- Landing a cloud build on local `dev` doesn't re-run the build's task-group gates on this machine.
- When a cloud build no longer merges cleanly onto local `dev`, the issue goes back to a worker and nothing is half-landed.

### Constraints and non-goals

- **The manager stays a desktop session.** Only workers move to the cloud. #260's "Desktop manager, not a cloud loop" still holds.
- **Full workflows only.** A cloud worker runs the same `/bkit-*` workflow as a local one (#260 design D43, D44).
- **The extra reporting is only for cloud runs.** Pushing after each step and posting a pause question before it's answered apply to a cloud worker, not to a local run.
- **No new landing routine.** Cloud builds land through the #924 local ship and #1074's managed local landing.
- **Local `dev` only fast-forwards** (#924). A cloud build that is behind local `dev` is merged in the scratch landing checkout, never by a rebase or force on `dev`.
- **Stack-agnostic.** bkit can't control a consumer repo's CI triggers. When a consumer's CI runs on every branch push, bkit needs a way to keep a cloud worker's push from starting it, without naming any stack.
- **All hosts in one issue.** The cloud-worker path is written for every host bkit supports that has a cloud agent. A host with none is recorded with a sourced "no equivalent".

### Decisions already made

Owner, 2026-12-20, in a desktop-app chat:

- Cap local and cloud workers separately. A run can be cloud only.
- When builds land locally, a cloud worker creates no remote PR and starts no remote CI run, and its code comes back to local `dev`.
- The manager watches a cloud worker through its pushed branch and its tracker comments. A cloud run reports more there than a local run does.
- A cloud worker writes its pause question to a file on its branch and posts it to the tracker, so the manager can see and answer it.
- The manager decides for each issue whether it can run in the cloud.
- Landing a cloud build should not re-run the full gate. If it has to, it brings back only the final gate, never the task-group gates.
- An issue whose cloud build no longer merges onto local `dev` goes back to a worker. That's an accepted trade-off.

This changes two earlier records, which the design writes as `docs/decisions.jsonl` rows: `publish.remote` accepting only `true`, and #924's "Local runs only" constraint.

### Open questions

1. **Setting shape.** Where do the two caps live? For example `bkit.workflows.manage.workers: { local, cloud }`, with `local` taking over the "Parallel builds" number in the manager prompt. And how does `local` relate to `BKIT_TEST_SLOTS` and the `tests` lock?
2. **What limits cloud workers?** Quota and cost, not the machine. Do cloud sessions use the same weekly usage meter the manager already watches (wind down at 90%)? Should the cloud cap shrink as that meter fills?
3. **How the manager decides "can run in the cloud".** What does it read: the issue's changed areas, the repo's test lanes, a per-repo setting? For example, a consumer's phone tests (Maestro on an iOS build) run in its `bkit-ci.yml` on Expo's hardware, but only for pushes to `dev` and for PRs. A cloud session can't run them itself. Should a cloud worker trigger those CI lanes for its branch through `workflow_dispatch` (a remote CI run local mode otherwise avoids), or should those issues stay local?
4. **The base copy of local `dev`.** One scratch branch per worker or one shared one? Who deletes it after landing? The claude.ai GitHub proxy refuses branch deletions (`.bkit/workflows.md`, the **Adopt mode does no `git worktree add`** bullet), so the manager has to delete it from here.
5. **How the cloud worker learns it's in local-landing mode.** Today `bkit status route` resolves `PUBLISH` from `publish.remote` for any non-local run. It needs a new state that means "pushed but not published": push the branch, open no PR.
6. **What checks run at landing.** This is #924 open question 2. With cloud workers it becomes: trust the cloud run's gates and re-test only what the merge changed, or run the final gate here.
7. **Watching.** Should the background watcher poll `git ls-remote` for each worker branch, read tracker comments, or both? How often, given each poll is a network call?
8. **Consumer CI on every push.** Is a branch-name prefix that the repo's CI is told to ignore enough, with an advisory when it isn't ignored?

### Smallest fix

Cloud workers for `/bkit-build` only. The manager runs design, plan and ship locally, and sends only builds to the cloud. It leaves out cloud design and plan workers (their pauses are mostly owner-only GOs anyway). It gives up some parallelism on the lighter phases.

### How it was found

Owner, 2026-12-20: managed runs are capped at three parallel builds by this machine's test capacity, while cloud machines sit unused. Not yet tried on a real run.

### References

- #260 — Feature: Coordinate milestone workstreams with /bkit-manage
- #1073 — `/bkit-manage` with PR landing
- #1074 — Local landing and batch push for managed runs
- #924 — Feature: Let every workflow land on local dev without pushing
- #849 — Keep local dev synchronized after workflow close
- `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md` § Decisions (D8 test slots, D43, D44)
- `docs/decisions.jsonl` key `260-worker-line-file-is-the-report`
- `.bkit/workflows.md` § `/bkit-build` — 16 steps ("Publish resolution")
- `.bkit/workflows.md`, the **Runtime capability table** bullet (`CLOUD_CLAUDE`)
- `.bkit/core/engine/commands/workflow/runtime.ts` `capable`
- `.bkit/core/workflows/bkit-build.md` § Decision Pause
- `.github/workflows/bkit-ci.yml`, `.github/workflows/bkit-cloud.yml` (triggers)

###### bkit:blocked-by start
- #924
- #1073
- #1074
###### bkit:blocked-by end

## Issue comment — posted 2026-12-23T02:34:53.000Z

This issue now sits under [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. The original design link and decision identifiers still apply.

## Issue comment — posted 2026-12-24T00:23:18.000Z

Moved out of [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347) on 24 December 2026, with the owner's approval. It extends the manager after the first version works, so that feature can close without it.

New parent: [#1206 — Area: Workflow engine, dispatch and resume](https://github.com/cbartens/bkit/issues/1206). Milestone: v7 → Future Releases. The scope and blockers are unchanged.

## Issue comment — posted 2026-12-24T00:32:38.000Z

**Blocker change, 24 December 2026.** [#1074 — Local landing and batch push for managed runs](https://github.com/cbartens/bkit/issues/1074), listed as a blocker here, is closed as not planned. Its work moved to two issues that already block this one: [#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924) for landing, and [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) for the manager's batch push. Read every mention of #1074 in the description that way. Nothing else changes.

## Issue comment — posted 2026-12-26T00:25:32.000Z

## The new `landing` setting fits cloud workers · 26 December 2026

The owner chose one setting for how code lands: `workflows.landing`, `"pr"` or `"local"` ([#924 — Feature: Let every workflow land on local dev without pushing](https://github.com/cbartens/bkit/issues/924)). It replaces `build.publish`, so `publish.remote` goes away.

**What changes for this design:**
- **The first problem listed here:** once [#936 — Landing mode and local start base](https://github.com/cbartens/bkit/issues/936) lands, the limit is no longer a setting that accepts only `true`. It is the rule that a cloud run turns `"local"` into `"pr"` with a warning.
- **Open question 5** (how a cloud worker learns it is in local-landing mode): `landing=local` can carry it. For a cloud worker it would mean pushing the branch, opening no PR and letting the manager land it on local `dev`. This design still has to confirm that and replace the rule above.

Until this feature is built, cloud runs keep opening PRs. The description is unchanged.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Which work goes to the cloud: A) Builds only. Only `/bkit-build` runs in the cloud. Design, plan and ship stay on the manager's machine, and ship lands the code on local `dev` and resolves simple conflicts as it does today.
- Q2 Weekly usage: A) Same 90% stop for local and cloud workers. No separate figure for cloud workers. Cloud sessions share the account's rate limits, with no separate charge for the cloud machine (https://code.claude.com/docs/en/claude-code-on-the-web § Limitations).
- Q3 Checks when pushing work in progress: A) Quick check only. The manager's push of a branch cut from local `dev` and a cloud worker's in-progress pushes run only `bkit:gate:min`. The build still runs its own gates, landing runs the affected tests, and the owner's push of `dev` still runs the full suite. The owner approved the matching change to `.husky/pre-push` and its template `.bkit/templates/.husky/pre-push` in principle; the plan still lists the exact edit under `Sensitive-file changes`.
- Q4 Branches per cloud build: A) One branch. The manager creates `feat/{FID}` from local `dev` and pushes it, the worker builds on it and pushes back to it, and the manager deletes it after landing. This replaces the separate scratch copy in the issue's Outcome. The owner was told that commits on local `dev` become visible on GitHub before the batch push.
- Q5 Keeping CI quiet: A) Skip marker. The last commit of each work-in-progress push carries `[skip ci]`. This needs an exception to `.agents/rules.md` § Git, CI & Merges **Code commits** for these pushes only. Landing makes a fresh commit, so the marker does not reach local `dev`. GitHub applies skip instructions only to the `push` and `pull_request` events (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs).
- Q6 When a cloud build no longer fits: A) A local worker takes over the same branch, merges the newest local `dev` and fixes it, using one local build slot. This applies when a conflict is too hard for ship's own conflict step or the landing check fails.
- Q7 Runs that land through PRs: A) Open a PR as today. With PR landing, a cloud build starts from `origin/dev`, opens its PR and runs CI, exactly as cloud runs do now.
- Q8 A cloud build that can't continue: A) Retry, then local. The manager nudges a silent worker within the existing limit of 3 unsticks per issue, then a local worker continues from the pushed branch. A build that needs something the cloud lacks moves to a local worker straight away.
- Q9 No cloud agent available: A) Warn once at the start and use local workers only. A cloud-only run then has no workers left, so it stops at the start with the reason.
- Q10 Draft acceptance scenario: A) Yes. The draft below is the design's starting point.

### Assumed, not confirmed

None.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

The owner starts a managed run with a limit for local workers and another for cloud workers. Builds that can run in the cloud go there, so more of the queue moves at once than this machine could test. Finished code arrives on local `dev` like any other build, and the owner still pushes `dev`, once per batch.

#### Success Criteria

1. One setting limits local workers and another limits cloud workers. Local only, cloud only and both all work. Cloud is off by default, and a run without it behaves as it does today.
2. With local landing on, cloud builds leave no PR and no Actions run, `origin/dev` is unchanged, and every landed issue's code is on local `dev`.
3. A cloud worker's progress and its pause questions appear on its branch and on the tracker before anyone answers. The manager's answer reaches the worker, and the build continues.
4. Landing a cloud build runs only the affected-tests check on this machine, never the task-group gates or the full gate.
5. A cloud build that no longer fits leaves local `dev` untouched, and the issue goes to a local worker.

#### Key Edge Cases

- The cloud machine is taken away during a pause: everything was pushed first, so the build continues from the branch.
- A cloud worker goes silent: the manager nudges it within the unstick limit, then a local worker continues from the branch.
- A build needs something the cloud lacks: it is kept local from the start, or moves to a local worker as soon as the gap is found.
- The run lands through PRs instead of locally: the cloud build opens its PR as it does today.
- The host has no cloud agent the manager can start: the manager warns once and runs local workers only, and a cloud-only run stops at the start.
- Local `dev` moves while a cloud build runs: the landing check tests the combined code.
- A pause question must not be public: the branch and tracker carry only a neutral line, and the details stay in the chat with the owner.
- The manager restarts: it finds its cloud workers again from its notes and their branches.

#### Process Sketch

- WHEN a build can run in the cloud and a cloud slot is free → THEN the manager pushes `feat/{FID}` from local `dev` and starts a cloud worker on it.
- WHEN the worker finishes a step → THEN its branch shows the progress, and no CI starts.
- WHEN the worker needs a decision → THEN the question is on the branch and the tracker, and the answer goes straight into its session.
- WHEN the build finishes → THEN it lands on local `dev` through the normal local ship, and the manager deletes the branch.
- WHEN it no longer merges or the landing check fails → THEN a local worker takes over the branch.
- WHEN weekly usage reaches 90% → THEN no new builds start, local or cloud.
