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
