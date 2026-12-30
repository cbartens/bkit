<!-- bkit:anchor
baseSha: d470d0d3ac19fcaf5405a28aec2662dee43f0e90
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Design: Cloud build workers for /bkit-manage that land on local dev

## Related Issues

- #924 — Feature: Let every workflow land on local dev without pushing (open) — https://github.com/cbartens/bkit/issues/924
- #1074 — Local landing and batch push for managed runs (closed) — https://github.com/cbartens/bkit/issues/1074
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1352 — Assess whether bkit needs a manage CLI command family (open) — https://github.com/cbartens/bkit/issues/1352
- #1010 — Cloud route: run it once per agent, or record that it ships unproven (open) — https://github.com/cbartens/bkit/issues/1010
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1009 — Plan runs without its design when local dev is behind origin/dev (open) — https://github.com/cbartens/bkit/issues/1009
- #1276 — Closing step keeps ledgers and roadmap current after every workflow (open) — https://github.com/cbartens/bkit/issues/1276
- #101 — Agentic workflow: review routing, dry-runs, commit hygiene (open) — https://github.com/cbartens/bkit/issues/101
- #1262 — Ship ShellCheck and zizmor runners and CI templates (open) — https://github.com/cbartens/bkit/issues/1262
- #1300 — A manager's answer can only be recorded as headless or owner (open, milestone v6.4, a blocker) — https://github.com/cbartens/bkit/issues/1300
- #1355 — Wake the manager when a worker stalls, on all five hosts (open) — https://github.com/cbartens/bkit/issues/1355
- #1365 — Set up a bkit cloud environment for Claude, Codex and Cursor (open, a blocker) — https://github.com/cbartens/bkit/issues/1365

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (Q10 = A). Each changed part has a `Decisions` row (D-AS1 to D-AS8).

### Narrative

The owner starts a managed run with one limit for local builds and another for cloud builds. Builds the manager judges cloud-ready run on the host's cloud machines, in the repo's prepared `bkit` environment, so more of the queue moves at once than this machine could test, and the owner answers their questions in the manager's chat, as for any build. Finished code arrives on local `dev` like any other build, and the owner still pushes `dev` once per batch.

### Success Criteria

1. One setting limits local builds and another limits cloud builds. Local only, cloud only and both work. The cloud limit is 0 by default, and a run with it at 0 behaves as it does today. Every cloud worker starts in the host's environment recorded in `bkit.cloud.environments`, never in the host's default one.
2. With local landing, cloud builds leave no PR and no Actions run in a repo whose CI starts only on `push` and `pull_request` events, `origin/dev` is unchanged, and every landed issue's code is on local `dev`.
3. A cloud worker's progress and its pause questions are on its branch, and its non-private questions are on the tracker, before anyone answers. The answer, the manager's or the owner's, is recorded on the branch, the worker is woken, and the build continues.
4. Landing a cloud build runs only the local ship's pre-land check on this machine (the affected tests plus static checks on the changed files), never the task-group gates or the full gate.
5. A cloud build that no longer fits local `dev`, stays silent past the unstick limit, hands off a failed step, or needs something the cloud lacks leaves local `dev` untouched, continues on the same branch with a local worker, and the old cloud session stops at its next fetch or push without writing to that branch again.
6. A cloud build's own change set, as its reviewers, context brief and test selection measure it, holds only the build's own commits, not other builds' landings that are still unpushed on local `dev`.

### Key Edge Cases

- **The cloud machine is reclaimed during a pause:** everything was pushed before the turn ended, so the woken session, or a replacement session started from the branch, continues from the last pushed step.
- **A cloud worker goes silent:** the manager nudges it within the unstick limit (3 per issue), then fences the branch and a local worker continues from it. The silence clock does not run while a pause is open or while the manager cannot fetch from GitHub, and it restarts at the newest worker push, manager push or wake.
- **A takeover while the cloud session is still alive:** the fence row stops the old session through the engine. A session that pushes before it fetches is refused as non-fast-forward. A session that fetches or fast-forwards first finds the fence and stops with the fenced exit code, and never falls back to the PR route. The pre-push hook on a cloud runtime refuses any push of a fenced branch, including a hand `git pull` and push. So only one writer remains (`826-single-active-publisher`).
- **A step fails and the engine hands off:** the cloud worker pushes the hand-off message as a row, posts a stop-check comment, and stops, and a local worker continues from the branch, where the raw gate log and the owner's chat exist.
- **A step push keeps failing:** after 3 consecutive failed pushes the worker stops with its own exit code and one line naming the cause. The worker also posts a stop-check comment. The manager learns of the stop from the first signal that arrives in the order that § Components / Flows **Stop-check comment** gives, and reads the cause at the session URL.
- **The prepared environment lacks a tool the push checks need:** the worker's setup check at its first step tries to push a `cloud-gap` row, posts a stop-check comment, and stops. The push needs the same tools: without vale every gate the hook picks fails, and without the `bkit` binary nothing can write the row or post the comment. So when no row reaches the branch, the manager learns of the stop from the comment, else from the host's session or run state, and fences at once with reason `cloud-gap`, with no nudge (§ Components / Flows **Stop-check comment**). Only when neither signal arrives does the stop show as silence, and then the fence comes after the silence clock and the nudges.
- **A build needs something the cloud lacks:** the manager keeps it local from the start, or the worker records the gap and stops, and a local worker continues from the branch.
- **An owner-only pause on a cloud worker:** the owner answers in the manager's chat through the host's Allow prompt, the answer is recorded on the branch, and the worker is woken. Nobody has to open the cloud session.
- **A pause question must not be public:** the branch and the tracker get only a neutral line, and the build continues with a local worker, where the question stays in private files and the owner chat.
- **The run lands through PRs:** a cloud build opens its PR as it does today.
- **The host has no cloud agent the manager can start, or no recorded environment:** the manager warns once and runs local workers only, and a cloud-only run stops at the start with the reason.
- **Local `dev` moves while a cloud build runs:** the local ship's pre-land check tests the combined code, and a conflict that ship's own conflict step cannot resolve goes to a local worker.
- **The manager restarts:** it finds its cloud workers again from its notes (session ids), their branches (binding rows) and the run's report file (nudge counts and run-start warnings).
- **Weekly usage reaches 90% while cloud workers run:** the manager fences each running cloud worker with reason `quota`, and each stops at its next fetch or push.

### Process Sketch

- WHEN a build is cloud-ready and a cloud slot is free → THEN `feat/{FID}` is cut from local `dev`, bound to the run and pushed, and a cloud worker starts on it in the host's recorded environment.
- WHEN the cloud worker starts → THEN it checks out `feat/{FID}`, fetches `origin/dev` with full history, measures its change set from the commit the branch was cut from, and checks that the tools the push checks need are installed.
- WHEN the worker finishes a step → THEN the branch shows the step, and no CI starts.
- WHEN the worker needs a decision → THEN the question is on the branch and the tracker, the answer is recorded on the branch, and the worker is woken to continue.
- WHEN the worker goes silent, lacks something, hands off a failed step, or meets a private question → THEN the branch is fenced, the old session stops at its next fetch or push, and a local worker continues from it.
- WHEN the build finishes → THEN it lands on local `dev` through the local ship, and the remote branch is deleted.
- WHEN it no longer merges or the pre-land check fails → THEN a local worker takes over the branch.
- WHEN weekly usage reaches 90% → THEN no new builds start, local or cloud, and running cloud workers are fenced.

## Out of Scope

- **Cloud design, plan and ship workers:** the owner settled builds only (Q1). Those phases stay on this machine, and ship lands the code.
- **Antigravity remote agents as cloud workers:** no route is known to message an Antigravity remote session from a script (D34). Its remote-agent page lists print mode and conversation paths among features not yet available in `--remote-agent` sessions (`design-spike.md`, Antigravity row). No probe ran. It gets a sourced row and the Q9 warning.
- **Creating and proving the cloud environments:** #1365 creates one `bkit` environment per host (Claude, Codex and Cursor) and proves that bkit's hooks and push checks run there. It also pins `write-good` in `.vale.ini`, records the environment IDs in `package.json` `bkit.cloud.environments`, and documents the setup per host. #1365 blocks this feature (D34). The pin is needed because line 5 reads `Packages = write-good` with no version: in the Claude cloud the newest rules failed prose on files the push did not touch (`design-spike.md` C16, `design-retest-1.md`).
  - **If** #1365 shows that a host's prepared environment does not run bkit's hooks and push checks → that host stays on local builds, with the Q9 warning.
- **`bkit:slop:delta` measuring from the meeting point with `origin/dev`:** it ignores a local start base for local builds as well as cloud builds (`.bkit/core/engine/commands/ci/ci.ts:75`, `:105`), so it belongs to #924's local-start-base work.
- **Re-pointing bkit's Cursor doc links:** cursor.com docs pages redirect to `docs.grok.com/build`, and the installed `cursor-agent` is Grok's agent host. `.bkit/core/.bkit/cloud.md` and `.bkit/core/.bkit/providers.md` keep their links in this design, apart from the Cursor rows it rewrites. The link sweep belongs to #690's recheck.
- **A self-hosted remote machine for OpenCode:** OpenCode has no vendor-hosted cloud agent. `opencode machine` manages machines the owner runs, which is a different design (bkit would provision and secure the machine).
- **A manager on one host starting cloud workers on another host:** each host's manager starts its own host's cloud agent, so switching hosts changes nothing the owner sees.
- **Running CI-only test lanes for a cloud build through `workflow_dispatch`:** that starts an Actions run, which success criterion 2 rules out. Builds that need such lanes stay local.
- **A repo-declared list of local-only gate scripts that the engine checks for cloud fitness:** the owner settled that the manager decides per issue, and the cloud worker's own gap report covers a wrong call (Q8).
- **A bkit batch-push command:** the owner pushes `dev` (#924, #715).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Separate local and cloud caps | `.bkit/core/workflows/bkit-manage.md` run-setting header (`Parallel builds: 3`, `1073-bkit-manage-non-step-workflow-on-existing-commands`) | EXTEND | Run settings live in the manager header with defaults. `Parallel builds` becomes `Local builds` with the same meaning and default (D30), and one more line, `Cloud builds: 0`, is added. |
| Start a cloud session in the prepared environment | `package.json` `bkit.cloud.environments` (one ID per host, added by #1365). Claude: `RemoteTrigger` on a saved cloud task (`design-retest-1.md`). Codex: `codex exec --cloud --json` (`design-retest-2.md`), with `--env <id>`. Cursor: Cloud Agents API v1 `POST /v1/agents` (C11) and `GET /v1/environments` | EXTEND | Host-native, per `Build on the host`. On Claude and Codex, the manager names the recorded environment at every start. On Cursor, it checks that the recorded environment is listed for the repo, and Cursor selects it by its own order. No worker runs in the host's default environment (D34). |
| Cut `feat/{FID}` from local `dev` and push it | `bkit worktrees setup` (local start base from #936) and `bkit branches push --mode=plain` (`.bkit/core/engine/commands/workflow/branches.ts:1178`) | EXTEND | Both exist. A `--cloud-for={PARENT_FID}` option on `setup` adds the binding row and the first plain push. |
| Run binding a cloud session can see | `<git-common>/bkit-outbox/manage/*/active`, read by `bkit decisions answers` and § Managed-run ask-point authority (`1300-manager-answers-honoured-only-in-bound-runs`), and `isManagedRun` (`.bkit/core/engine/commands/lib.ts:1225`, which gates the managed Failure Path hand-off in `bkit workflows fail`) | EXTEND after #1300 | The binding check gains a second source, an engine-only `manage-bound` row on the branch, read only on a cloud runtime. The reader that matches an `active` line to the FID is #1300's open build, not on `dev`. |
| Change set measured from the cut point | `featureBase` and `defaultRange` (`.bkit/core/engine/commands/workflow/feature-base.ts:15-27`), read by `tests.ts`, `challenge.ts`, `review.ts`, `branches.ts` and `context.ts` | EXTEND | Unchanged code. The branch route prepares the clone so that `featureBase` returns `manage-bound.baseSha` (`design-spike.md` C5, C14). |
| "Push the branch, open no PR" landing route | `publishRoute` (`.bkit/core/engine/commands/workflow/status.ts:545`), replaced by #936's `landing` resolver | EXTEND | A third resolved value on the resolver #936 builds. No second resolver. |
| Per-step push with the skip marker | `steps finish` commit message suffix (`verboseCiLocal`, `steps.ts:2314-2318`) and `pushPlain` | EXTEND | Same suffix pattern, then the existing plain push. |
| Pause question on the branch and tracker before the answer | Decision Pause decision file (`.bkit/core/workflows/bkit-build.md:208`), `steps finish --post`, the tracker adapter and its `engine-action` rows | EXTEND | The file already exists before the ask. The branch route commits, pushes and posts it at the pause. |
| Lighter pre-push gate for these pushes | `.husky/pre-push` and `.bkit/templates/.husky/pre-push`, with the hook's shape checks `bkit ci min-push` and `bkit ci bookkeeping-push` | EXTEND | A sibling shape check, `bkit ci wip-push`, swaps only the final gate line, and refuses a fenced branch on a cloud runtime. With today's hook, a work-in-progress push already passes every guard above the gate line and keeps `MIN_PUSH=0` (`design-spike.md` C6). |
| Follow cloud branches into the run's report file | `bkit branches fast-forward` (`branches.ts:4043`) and `bkit status resume` (`status.ts:1076`). The run's `inbox.jsonl` named in `260-worker-line-file-is-the-report` has no writer, reader or format in the code, and #1073's plan does not create it. | BUILD-CUSTOM | A `follow` verb on `bkit branches` reuses the fast-forward and status-fold code. This design owns the report file's format, its writer (`follow`) and how the manager reads it (§ Data Model). No `bkit manage` noun (#1352 is undecided). |
| Record an answer for a cloud worker | `bkit decisions apply` in `.worktrees/{FID}`. Today it accepts `headless \| owner \| rerun` only (`decisions.ts:1308`). `--by=manager` is #1300's. | EXTEND after #1300 | The manager records it on its own machine, where the run is already bound, then pushes. |
| Wake, nudge and stop a cloud session | Claude: `claude -p "<msg>" --cloud <id> --output-format json` (woke an idle session in 2 s, `design-spike.md` C10, and a session that `RemoteTrigger` started, `design-retest-1.md`). Codex: `codex exec resume --cloud --json <id> "<msg>"` (woke the session in 49 s, `design-retest-2.md`). Stopping a Claude or Codex session is not tested. Cursor: Cloud Agents API v1 `POST /v1/agents/{id}/runs` (woke the agent, C11) and `.../runs/{runId}/cancel`. The installed `cursor-agent cloud send` starts a fresh agent and cannot message an existing one. | EXTEND | Host-native, per `Build on the host`. The message only wakes. Cursor calls go through the `api.cursor.com` egress owner (`.bkit/core/engine/shared/egress.ts`, `docs/capabilities.md:82`). |
| Fence before a takeover | `bkit workflows handover` (`workflows.ts:3402`, keeps a failed run's record on the branch; `--push` commits it with ` bkit [skip ci]`) and the plain push's non-fast-forward refusal | EXTEND | Handover gains an engine-only `manage-handover` row. The engine, not git, makes the fence hold: the route resolver, every branch-route push and fast-forward, and the pre-push hook stop on it (`design-spike.md` C2). |
| Cloud gap report | `.bkit/.unavailable` (`.bkit/core/.bkit/cloud.md:90`, `.agents/rules.md` **Cloud setup gaps**) and `bkit status row` | EXTEND | The worker records a `cloud-gap` row (not a reserved prefix) and stops. The same row reports a failed setup check at the first step when its push can reach the branch. Otherwise the stop-check comment, else the host's session state, reports the stop (§ Components / Flows **Stop-check comment**). |
| Stop-check comment | `postForVerb` with `purpose: "attention"`, which `bkit workflows fail --post` already uses (`.bkit/core/engine/commands/workflow/workflows.ts:991-998`, `:1553`). GitHub posts go through REST in `postComment` (`tracker.ts:588`). `commentEvidence` (`tracker.ts:554`) already parses a comment's id, author and dates | EXTEND, plus a new GitHub reader | The stop paths post one fixed line inside the normal generated comment. The adapter's only reader, `recentComments` (`tracker.ts:729`), reads one issue through GraphQL, so a whole-repo read is new. No engine code checks a commenter's write access today. The code says `###### bkit:generated` comments are "never workflow input" (`tracker.ts:432`, `.bkit/core/.bkit/trackers.md:220`). That stays true for agent context, but `follow` becomes the one engine reader that matches this line |
| Land a cloud build on local `dev` | #924 / #938 local ship, `pushToDev`'s scratch `.worktrees/_land-{FID}` checkout (`.bkit/core/engine/commands/land.ts`) | EXTEND | No new landing routine (issue constraint). The fetched `.worktrees/{FID}` looks like a held local build. |
| Delete the remote branch after landing | `bkit worktrees remove` ("delete its local and remote branch at their proved landed tips") | EXTEND | Runs on this machine, because the cloud proxy refuses branch deletions. |
| Run-start checks (host, recorded environment, consumer CI triggers, push protection, stale pre-push copy) | `.bkit/core/engine/checks/before/` advisories, #924's stale-copy advisories for copy-and-own hooks (`docs/plans/202611/924-every-workflow-land-design.md:107`) and the manager's run-start listing | EXTEND | Advisory text with the fix inline (`Advisories self-contained`). |

## Architecture

**Baseline.** This design builds on its blockers: #924 with #936 (`workflows.landing` = `pr` | `local`, local start base), #937 and #938 (local ship on local `dev`), #1073 (the installed `/bkit-manage`, its run-setting header and its `active` marker), #1300 (`bkit decisions apply --by=manager` and the reader that matches an `active` line to the FID) and #1365 (one proven `bkit` environment per host, the pinned `write-good` and `bkit.cloud.environments`). It adds no component outside those and the existing engine nouns, apart from the run's report file, which this design owns (§ Data Model). Every piece below traces to an `EXTEND` or `BUILD-CUSTOM` row in § Reuse & Prior Art.

**One data path.** A cloud session cannot read or write this disk. Git through GitHub is the only path between the two, so `origin/feat/{FID}` carries everything, in both directions:

- Worker to manager: step commits, `status.jsonl` rows (including hand-off and heartbeat rows) and the decision file.
- Manager to worker: the binding row, recorded answers and the fence.
- The host channel (start, wake, stop) carries no state. Whatever a host message says, the branch decides (`260-worker-line-file-is-the-report`).
- Tracker comments are for people, with one exception: a stopped cloud worker's stop-check comment tells the manager to look at the branch or the session (§ Components / Flows **Stop-check comment**). It carries no state and only starts a check, as a host message only wakes a worker. A repo with tracker `none` still works, through the later signals.

```mermaid
flowchart LR
    subgraph HERE["This machine"]
        MGR["Manager chat (/bkit-manage)"]
        WT[".worktrees/{FID} tracking checkout"]
        INBOX["run report file inbox.jsonl"]
        SHIP["local ship → local dev"]
    end
    subgraph GH["GitHub"]
        BR["origin/feat/{FID}"]
        TR["Tracker issue"]
    end
    subgraph CLOUD["Host cloud machine"]
        W["/bkit-build worker"]
    end
    MGR -- "setup --cloud-for, answers, fence (plain push)" --> BR
    MGR -- "start / wake / stop (host CLI or API)" --> W
    W -- "per-step push, pause file" --> BR
    W -- "progress, non-private questions" --> TR
    BR -- "branches follow (fetch, fast-forward)" --> WT
    TR -- "stop-check comment (follow reads, GitHub)" --> INBOX
    WT --> INBOX
    INBOX --> MGR
    WT --> SHIP
```

**Components and boundaries:**

<!-- prettier-ignore -->
| Component | Runs on | Owns | Must not |
| --- | --- | --- | --- |
| Manager dispatch (`bkit-manage.md` § Route and start workers) | This machine | Cloud-fitness judgement per issue, cloud slot accounting, the start sequence in the host's recorded environment, the run-start checks (F1) | Start a cloud worker for an issue whose plan names a check the cloud cannot run, as far as the plan shows. Start one in the host's default environment |
| `bkit worktrees setup --cloud-for={PARENT_FID}` | This machine | Cut `feat/{FID}` from local `dev`, refuse unless the run's `active` marker lists the FID, append the engine-only `manage-bound` row, commit it with ` bkit [skip ci]`, push plain | Push when `feat/{FID}` already exists on origin with other commits (a resume uses `follow`) |
| Branch landing route (`bkit status route`, #936 resolver) | Cloud worker | Resolve `landingPush: branch` when the runtime is not `LOCAL`, the resolved landing is `local`, and an open `manage-bound` row exists. Resolve `landingPush: fenced` when the runtime is not `LOCAL` and the branch holds a `manage-bound` row whose binding is closed: the route exits with the fenced exit code | Resolve `branch` from a token or setting alone. Fall back to `pr` for a branch that has ever held a `manage-bound` row. Only a branch with no `manage-bound` row keeps today's rule: a cloud run turns `local` into `pr` with a warning |
| Clone adoption in the branch route (build Step 2, `bkit worktrees setup` adopt mode) | Cloud worker | Check out `feat/{FID}` first, before it reads the workflow (a session starts on a host-made `claude/...` branch, on `main` or on a branch named `work`, F3 step 1). Fetch `origin/dev` by its full refspec, unshallow the clone and point `refs/heads/dev` at the open binding's `baseSha`, with the commands and order in F3 step 1. Check that the tools the push checks need are installed (vale, the husky hook, the `bkit` binary) | Start the first step when a setup check fails: try to push `cloud-gap` with the missing item, and stop. A refused push is not retried, and the hook is not skipped for it |
| Engine pushes in the branch route (`steps finish`, Decision Pause, build close, heartbeat) | Cloud worker | Append ` bkit [skip ci]` to each step commit. Fetch `origin/feat/{FID}` by its full refspec (F3 step 1) and stop with the fenced exit code when it holds a `manage-handover` row, then push plain. Push the decision file and post the non-private question before the turn ends. Close as `ending: held`, `pushed: true`. Classify each failed push (F3) | Force-push. Open a PR. Merge or pull the remote branch. Retry after a non-fast-forward refusal, which means the branch was fenced |
| Fast-forward on resume (`bkit branches fast-forward` in the branch route) | Cloud worker | After moving, stop with the fenced exit code when the new head holds a `manage-handover` row, and print one `[bkit-branches]` line naming the fence reason | Continue the step |
| Cloud hand-off (`bkit workflows fail` in the branch route) | Cloud worker | On a managed hand-off (exit 8), commit and push a `cloud-handoff` row that carries the hand-off target and its `message` before the worker stops | Push the raw gate log, which may hold output that must not be public |
| Binding reader (`bkit decisions answers`, § Managed-run ask-point authority, `isManagedRun`) | Both | Treat the FID as bound when an `active` marker lists it, or, on a cloud runtime only, when the branch's newest `manage-bound` row has no later build `workflow-done` / `workflow-failed` row and no `manage-handover` row. `isManagedRun` reads the same binding, so a failing cloud build hands off instead of failing outright | Accept a branch binding on a `LOCAL` runtime, because landed rows reach local `dev` |
| `bkit ci wip-push` (called by `.husky/pre-push` and its template) | Both | Exit 0 only when every pushed ref is the checked-out `feat/*` branch, the last pushed commit carries a skip token, no open PR exists, and the branch holds an open binding. Look up open PRs through REST with `gh api 'repos/{owner}/{repo}/pulls?head={owner}:{branch}&state=open'`, because GitHub ignores a bare branch name and returns every open PR. Print one `[bkit-ci]` line naming why it chose the full gate. On a non-`LOCAL` runtime, exit with the fenced code when the pushed head holds a `manage-handover` row, which the hook turns into a blocked push | Set `MIN_PUSH`, or skip any check that runs before the gate line |
| `bkit branches follow --parent={PARENT_FID} --silent-after={MINUTES}` | This machine | One `git fetch` for every bound cloud branch, a fast-forward of each `.worktrees/{FID}`, one report-file line per new transition (also printed on stdout for the watcher), keyed for safe re-runs. `--nudged={FID}` records a nudge line. On GitHub, one comment read per tick for the stop-check comment (§ Components / Flows **Stop-check comment**) | Merge or rebase. A diverged branch is reported, never repaired. Count silence while a fetch fails. Take state from a comment |
| Fence (`bkit workflows handover --fence`) | This machine | Append the engine-only `manage-handover` row with its reason and push it plain, after asking the host to stop the session where the host allows it. On a non-fast-forward refusal, fetch, fast-forward and retry, at most 3 times | Start the local worker before the fence push succeeds |
| Local ship (#938) and `bkit worktrees remove` | This machine | Land the fetched branch on local `dev` through the scratch checkout, then delete `origin/feat/{FID}` at its proved landed tip. Log each delete and each refusal under `[bkit-worktrees]` with the branch name, and retry a failed delete once | Push `dev` |

**Host matrix.** The manager uses its own host's cloud agent, and starts every session in the prepared `bkit` environment whose ID `bkit.cloud.environments` records for that host (D34). Facts come from the live tests and local probes on 2026-12-26 (`design-spike.md`, `design-retest-1.md`, `design-retest-2.md`) and the cited pages. Each cell says which kind of fact it holds:

- `Measured`: a live test showed it.
- `Documented`: the host's docs say it, and the cell cites the page. Cursor's docs pages redirect to `docs.grok.com` and describe the `api.cursor.com` host.
- `Assumed until #1365`: the owner's decision assumes it (`1293-cloud-workers-run-in-a-prepared-bkit-environment`), and #1365 proves it before this feature is planned. **If** #1365 shows that a host's prepared environment does not run bkit's hooks and push checks → that host stays on local builds.
- `Probe`: not tested. The plan's first task checks it live before any code depends on it, and the cell names the fallback.

<!-- prettier-ignore -->
| Host | Start a session on `feat/{FID}` | Wake or message it | Hooks and push checks there | Verdict |
| --- | --- | --- | --- | --- |
| Claude | Measured (`design-retest-1.md`): the manager's own `RemoteTrigger` tool, the tool behind `/schedule`, created a saved cloud task in the `bkit` environment and ran it, with no terminal and no token. `run` returned the session id at once, and the session was working 26 s later. It cloned from GitHub and did not hold local `dev` commit `411d2c1e4` (D33). `create` attached ten claude.ai connectors that nobody asked for, and `update` with `clear_mcp_connections: true` emptied them. The session started on `main` in a shallow clone with no `dev`. The tool cannot delete tasks. `last_run.status` said `SUCCEEDED` after a refused push, while `list_runs` returned `worker_status` and `get_run_log` each command and its result. Probe: the tool from the CLI and in permission modes stricter than bypass (the docs say creating, changing or running a task needs permission), and running the saved task again with a changed prompt. Fallbacks, in order: the web request to the same saved task with its token, then local builds (D32). `claude --cloud "<task>"` still needs an interactive terminal (C1) | Measured: `claude -p "<message>" --cloud <session-id> --output-format json` returned `ok: true` with exit 0 in 5 s and woke a session that another Claude Code session had started. The woken session rebased onto a pushed answer and quoted it (`design-retest-1.md`, C10) | Measured: husky, bkit and bkit's guards ran (C9). In the `bkit` environment the guard held the first branch switch and the first push, and refused a command that read `core.hooksPath`. The first push was refused by the unpinned `write-good` rules and passed after the worker installed v0.4.1 (`design-retest-1.md`, C16). Assumed until #1365: the prepared environment installs vale with the pinned package, the repo's dependencies and the husky hook | Supported in the recorded `bkit` environment once #1365 proves it. Starts through `RemoteTrigger` (D32) |
| Cursor | Measured (C11): Cloud Agents API v1 `POST /v1/agents` with `repos[0].startingRef=feat/{FID}`, `workOnCurrentBranch: true` and `autoCreatePR: false` pushed plain commits to that branch, and no other branch appeared. Before the owner connected GitHub to Cursor, `GET /v1/repositories` returned no repositories and the start failed with 400. Documented: the start's optional `env.name` ("Named managed environment, pool, or machine name.") is "Mutually exclusive with explicit repos when selecting a named managed environment" (https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints). This start needs explicit `repos` for `startingRef=feat/{FID}`, so it sends no `env.name`. With no name sent, the first match wins: a personal saved environment, then a team saved environment, then `.cursor/environment.json` in the repository for single-repo runs (https://docs.grok.com/build/agents-window/cloud-agent/configuration-in-code). So the manager checks before the start that the recorded `cursor` ID is listed for the repo, and Cursor selects the environment by that order. Probe: that `GET /v1/environments` takes a `repo` filter and lists the saved environments the key can access (from a summary of the endpoints page, not yet confirmed live). Probe: that the agent ran in the recorded environment when more than one could match, and how to tell. **If** that cannot be shown → Cursor is handled as a host with no recorded environment: one warning, and local builds | Measured: `POST /v1/agents/{id}/runs` woke the agent, which fast-forwarded onto a pushed answer commit and pushed (C11). The installed `cursor-agent cloud send` cannot message an existing agent | Measured on an unprepared machine: no git hook ran. The clone had no husky hook, no `bkit` binary and no vale, because the repo's `.cursor/environment.json` was not applied and no environment was saved. bkit's agent guard did run. The clone had `origin/dev` and `origin/main` but no local `dev` (C11). Assumed until #1365: the prepared environment installs vale, the `bkit` command, the repo's dependencies and the husky hook | Supported once the owner has connected GitHub to Cursor and #1365 records a proven `bkit` environment |
| Codex | Measured (`design-retest-2.md`): `codex exec --cloud --json "<task>"` with no `--env` started a session from a script, with exit 0. An earlier session started on a branch named `work` and had to be told to fetch `feat/{FID}` (C12). Assumed until #1365: `codex exec --cloud --env <id> --json "<task>"` starts the session in the recorded environment | Measured: `codex exec resume --cloud --json <thread-id> "<message>"` took 49 s. The session fast-forwarded onto a pushed answer, read it and pushed, and its earlier checkout was still there (`design-retest-2.md`). Probe: reading a session's state, and stopping a session | Measured on an unprepared machine (`design-retest-2.md`): the push to `feat/{FID}` went through on the first attempt, after the owner gave the GitHub app `ChatGPT Codex Connector` access to the repo. Before that step it was refused with a 403. bkit's agent hooks did not run, `--dangerously-bypass-hook-trust` with `--cloud` exits 1, and Git's pre-push hook was not installed. Assumed until #1365: the prepared environment installs the repo's dependencies and the git hook, and turns bkit's agent hooks on | Supported in the recorded `bkit` environment once #1365 proves its hooks and push checks |
| Antigravity | `agy --remote-agent`. Its page lists print mode and conversation paths among features not yet available in remote-agent sessions (https://antigravity.google/docs/remote-agents). No probe ran | No route is known to message a remote session from a script (D34) | Not confirmed (`.bkit/core/.bkit/cloud.md:31`) | Not supported: warn once (Q9) |
| OpenCode | No vendor-hosted cloud agent (https://opencode.ai/docs/cli: `opencode machine` manages the owner's own machines) | — | — | No equivalent: warn once (Q9) |

**Account prerequisites** (`design-review-1.md` § Stack Feasibility, `design-retest-1.md`, `design-retest-2.md`). On every host, the prepared `bkit` environment and its ID in `bkit.cloud.environments` come from #1365.

- Claude: a claude.ai sign-in, a plan that includes cloud sessions, the org policy that allows remote sessions, and the Claude GitHub App on the repo, so the session clones from GitHub. The web-request fallback also needs the saved task's token (D32).
- Codex: the GitHub app `ChatGPT Codex Connector` given access to the repo. The 403 before that step names the owner's login, not the app, so bkit's fix text for a refused Codex push names the app.
- Cursor: GitHub connected to Cursor, `BKIT_CURSOR_API_KEY`, and the `api.cursor.com` egress owner.

**Cloud limits that shape the design** (https://code.claude.com/docs/en/cloud-environments):

- An idle machine pauses after a few minutes and can later be reclaimed, losing unpushed commits but keeping the conversation. So every pause pushes before the turn ends.
- A foreground command waits 2 minutes by default and 10 at most. So the per-step push runs only `bkit:gate:min`, and long build gates run as background commands that the worker waits on. An environment can raise both limits with `BASH_DEFAULT_TIMEOUT_MS` and `BASH_MAX_TIMEOUT_MS`, which is the fix for a consumer whose `bkit:gate:min` is slow.
- The GitHub proxy refuses branch deletions and GraphQL. So the manager deletes branches, and `bkit ci wip-push` looks up open PRs through REST (`gh api 'repos/{owner}/{repo}/pulls?head={owner}:{branch}&state=open'`), because `gh pr list` gets a 403 there.
- The clone is shallow and holds only the session's branches, with no `origin/dev` (C8). A saved-task session started on `main` with no `dev` (`design-retest-1.md`). So the hook's `pushBase` finds no base and picks the full gate, and `featureBase` measures from the wrong commit, until the branch route fetches `origin/dev` and unshallows (C14, C16).
- A host stop hook tells a session that ends a turn with unpushed commits to push them (C16). So a fenced session is pushed toward a hand `git pull` and push, which the engine stop and the pre-push refusal must catch.
- Cloud sessions share the account's rate limits, with no separate machine charge. So the one 90% weekly cutoff covers both kinds of worker (Q2). Cursor plans also cap how many cloud agents run at once, so a refused start counts as "no cloud slot".
- Saved-task starts are limited to 30 per hour per task and 100 per hour per account, and the feature is a research preview (https://code.claude.com/docs/en/routines, § Usage and limits). A start refused at a limit also counts as "no cloud slot".

**Doc and rule surfaces the build changes:** `.agents/rules.md` § Git, CI & Merges **Code commits** (an exception for these work-in-progress pushes, Q5, in the shipped `bkit:start` / `bkit:end` block, so it goes through the shared-wording sync), `.bkit/core/.bkit/workflows.md` (§ Publish resolution as rewritten by #936, § Managed-run ask-point authority's active-run boundary, a new § Cloud workers), `.bkit/core/.bkit/cloud.md` (host rows, the start and wake of a cloud worker per host, the `BASH_DEFAULT_TIMEOUT_MS` / `BASH_MAX_TIMEOUT_MS` remedy, with the per-host environment setup left to #1365, and `claude --remote` at line 296 becomes `claude --cloud`, which the installed CLI lists), `.bkit/core/.bkit/providers.md` § Runtime environment, `docs/security.md` (§ Trust boundaries row for cloud workers, § Supply-Chain note on `[skip ci]` feature pushes), `docs/observability.md` (§ Signals and alerts rows for the report file, the fence, `wip-push` and the run-start warnings, and § Log Format grep patterns for the new lines), `docs/deployments.md` (the pre-push checklist line for `bkit ci wip-push`) and the manager source `.bkit/core/workflows/bkit-manage.md`, which also holds the takeover and fence procedure.

**New log lines**, one per failure point (`docs/observability.md` § Log Format):

<!-- prettier-ignore -->
| Prefix | Line |
| --- | --- |
| `[bkit-branches]` | `follow`: a failed fetch, a diverged checkout, an unreadable row, a failed comment read. Fast-forward: a fence found after moving, with its reason. |
| `[bkit-ci]` | `wip-push`: the gate it chose and why, and a refused push of a fenced branch. |
| `[bkit-steps]` | A branch-route push: refused as fenced, failed with its class and cause, and the stop after 3 consecutive failures. |
| `[bkit-workflows]` | The fence: pushed, retried, or given up with the reason. A cloud hand-off row pushed. |
| `[bkit-worktrees]` | A remote branch deleted or refused, and each sweep candidate. |

## Data Model

One new private file, the run's report file, and no new ledger. Every other new field and row type sits in a file that already exists.

**Manager run-setting header** (`.bkit/core/workflows/bkit-manage.md`, listed in the manager's first message, overridable per run like every run setting):

<!-- prettier-ignore -->
| Line | Default | Meaning |
| --- | --- | --- |
| `Local builds` (renamed from `Parallel builds`, D30) | `3` | Builds that may move on this machine. Unchanged meaning: it may exceed the test slots, and `BKIT_TEST_SLOTS` and the `tests` lock still limit simultaneous test runs (`724-tests-lock-fixed-slots-not-live-load`). |
| `Cloud builds` | `0` | Builds that may move on the host's cloud agent. `0` = off. A blocked cloud build (open pause) holds no slot, as for local builds. Cloud-only run = `Local builds: 0` plus `Cloud builds: N`. |

**Recorded environments** (`package.json` `bkit.cloud.environments`, one optional ID per host `claude`, `codex` and `cursor`, added by #1365): the manager reads the host's ID at run start (F1 step 4). On Claude and Codex it names the ID at every start, and on Cursor it checks the ID before every start (F2 step 3). A host with no ID is handled as an unsupported host. This design adds no field to it.

**Status rows on the branch** (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, carried by `feat/{FID}`):

<!-- prettier-ignore -->
| Row `type` | Written by | Fields | Meaning |
| --- | --- | --- | --- |
| `manage-bound` (new, engine-only: `bkit status row` already refuses the `manage-` prefix) | `bkit worktrees setup --cloud-for` on this machine | `workflow: "build"`, `parent` (the run's parent FID), `host`, `baseSha` (local `dev` tip it was cut from), `at` | Opens the cloud binding. Open until a later build `workflow-done` / `workflow-failed` row or a `manage-handover` row. Read as a binding only on a non-`LOCAL` runtime. |
| `manage-handover` (new, engine-only) | `bkit workflows handover --fence` on this machine | `workflow: "build"`, `parent`, `reason`: `silent` \| `cloud-gap` \| `handoff` \| `private-pause` \| `conflict` \| `pre-land-check` \| `quota` \| `run-end`, `at` | The fence. Closes the binding. On a non-`LOCAL` runtime it is a terminal stop: the route resolver, every branch-route push and fast-forward, and `bkit ci wip-push` exit with the fenced code when they find it. A session that never fetches is also refused as non-fast-forward. |
| `cloud-gap` (new, ordinary `bkit status row` type) | The cloud worker | `workflow: "build"`, `step`, `missing` (the check, tool or recipe, from `.bkit/.unavailable`, the setup check or the failed command), `at` | The worker needs something the cloud lacks. It tries to push this row and stops without the Failure Path, so a local worker can resume the run. When the missing tool blocks the push itself (vale), or the `bkit` binary that writes the row is missing, no row reaches the branch. The manager then fences with reason `cloud-gap` from the stop-check comment, else the host's session state (§ Components / Flows **Stop-check comment**). |
| `cloud-handoff` (new, engine-only) | `bkit workflows fail` in the branch route | `workflow: "build"`, `step`, `handoff`: `manager` \| `owner`, `message` (the hand-off message or the owner question, public-safe), `at` | A managed hand-off (exit 8) on a cloud worker. The worker stops after pushing it. The raw gate log stays on the cloud machine. |
| `heartbeat` (new, engine-only) | The branch route, when it starts a gate as a background command on a host whose session state the manager cannot read | `workflow: "build"`, `step`, `gate`, `at` | Shows that a long step is still running, so the silence clock restarts. |
| `workflow-done` (existing) | Build close in the branch route | adds `pushed: true` next to `ending: held`, and `runtime` and `host` | A held build whose branch is on origin. Readers that know `ending: held` keep working, and the local ship reads it as a held build. `runtime` and `host` reach local `dev` with the landing, so a red batch push can be matched to a cloud build. |
| `engine-action` (existing) | `steps finish` and the Decision Pause in the branch route | existing `action` values `comment` and a new `push`, with `ref` = the pushed head | Records each push and post, so a resumed run does not repeat them. |

**Stats row** (`.bkit/stats.jsonl`): the build's `outcome` row gains `runtime` (`LOCAL` \| `CLOUD_CLAUDE` \| `CLOUD_CODEX` \| `CLOUD_CURSOR`), so `bkit stats` keeps cloud and local builds apart. A cloud close cannot read this machine's chat files, so its `time.split.idle` is `null`, as § Shared Blocks already allows. Takeovers and fences by reason are counted from `manage-handover` rows, and nudges from the report file, so no new `counter` row is needed (goal **One home per fact**).

**Resolver output** (`bkit status route`, as #936 rewrites it): a new key `landingPush`: `none` (local landing on a `LOCAL` runtime), `branch` (local landing on a cloud runtime with an open binding), `fenced` (a cloud runtime on a branch whose `manage-bound` binding is closed, by a `manage-handover` row or by the build's own terminal row: exit with the fenced code) or `pr` (PR landing, or a cloud run on a branch that never held a `manage-bound` row, which keeps today's warning).

**Exit codes** (new, distinct from the generic push failure `8`, which `bkit branches push --mode=plain` returns for every refusal today, `design-spike.md` C3):

- **Fenced:** a push refused with git's `[rejected]` and `(fetch first)` or `(non-fast-forward)`, or a `manage-handover` row found by the resolver, a fast-forward or `wip-push`.
- **Push failed:** the third consecutive failed step push, or a permanent failure (a hook refusal, an auth failure, a push-protection rejection).

**Run report file** (`<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl`, new, owned by this design): private to this machine, beside the run's `active` marker. `follow` appends each line and prints it on stdout, so the manager's background watcher sees it on the tick. After a restart, the manager reads the file. This keeps `260-worker-line-file-is-the-report` (the file is the report, a host message only wakes) without waiting for a `bkit manage` family (#1352).

```json
{
  "fid": "1234-example-fid",
  "source": "cloud-branch",
  "kind": "pause-open",
  "step": "build-decision",
  "head": "<sha>",
  "rowAt": "2026-12-26T10:33:37Z"
}
```

<!-- prettier-ignore -->
| `kind` | Means | Manager action |
| --- | --- | --- |
| `step-done` | A step finished and was pushed | None |
| `pause-open` | A Decision Pause is on the branch | F4 |
| `pause-answered` | The manager's answer push reached the branch | Send the wake (F4 step 8) |
| `cloud-gap` | The worker lacks a tool or check | Fence (`cloud-gap`), local worker (F5) |
| `handoff` | A `cloud-handoff` row is on the branch | Fence (`handoff`), local worker (F5) |
| `failed` | A build `workflow-failed` row | Fence (`handoff`), and a local worker continues from the branch's failure record |
| `done` | `workflow-done` with `pushed: true` | Land (F6) |
| `diverged` | The tracking checkout and the remote branch diverged | Report it in the manager chat, start no worker, and leave it for the owner |
| `silent` | The silence clock passed `--silent-after` | Nudge, or fence after the last nudge (F5) |
| `fetch-failed` | `git fetch` failed this tick | None. Every silence clock is frozen until a fetch succeeds |
| `check` | A stop-check comment that counts (§ Components / Flows **Stop-check comment**) | Look at the branch first. Fence (`cloud-gap`) and start a local worker when no row there explains the stop |
| `unreadable` | A row with an unknown `schema` or type | Report it in the manager chat, fence (`handoff`), local worker |
| `nudge` | Written by `follow --nudged={FID}` when the manager sends a nudge | None. `Unsticks per issue` counts these lines for cloud workers |
| `warning` | A run-start warning, with its fix | None. Kept so a restart neither repeats nor loses it |

- `(fid, kind, rowAt)` is the key for row-derived kinds, so a re-run of `follow` after a crash writes nothing twice. A `silent` line is keyed by `(fid, kind, head)`, the tip SHA it measured. A `check` line is keyed by `(fid, kind, commentId)`.
- The silence clock starts at the newest of the worker's last push, the manager's last push to the branch, and the last wake sent. It does not run while a pause is open or while fetches fail.
- `--silent-after` is a flag the manager passes from its run settings, so `follow` reads no prose. Its default is 45 minutes for cloud workers: cloud pushes happen only at step ends and heartbeats, so the local watchdog's 25 minutes would read a long step as silence. #1355 may later supply the value.

**Manager notes** (the manager's run journal, existing): one line per cloud worker with its FID, host, session id and URL, plus the run id of the newest start or wake where the host returns one (F5 step 3). Session ids are host facts the engine never needs. A lost id costs only a replacement session started from the branch. Each alert to the owner about a cloud worker names its host and session URL.

**Unchanged:** the decision file format, `decision-answer` rows and their `by` / `why` values (`1300-by-names-who-decided`), the `active` marker format (one FID per line), `BKIT_TEST_SLOTS`.

## Components / Flows

**F1. Run start (manager).** Runs once, before any worker starts.

1. **If** `Cloud builds` = 0 → skip the rest of F1.
2. **If** the run's landing is `pr` → cloud builds start from `origin/dev` and open their PR exactly as cloud runs do today (Q7). Run steps 3 and 4, because the manager still has to start the session, and skip steps 5 to 8.
3. Check the host's verdict in the host matrix. **If** it is not supported → warn once, set `Cloud builds` to 0, and **if** `Local builds` is 0 as well, stop with the reason (Q9).
4. Read the host's environment ID from `bkit.cloud.environments`, then check the host's setup from this machine where the host exposes it:
   - **If** no ID is recorded for the host → handle it as an unsupported host (step 3), with the fix inline: set up the host's `bkit` environment and record its ID (`.bkit/core/.bkit/cloud.md`).
   - On Cursor, `GET /v1/repositories` must list the repo, and `GET /v1/environments` with the `repo` filter must list the recorded environment for it (the filter is a `Probe`, host matrix). The start cannot name the environment, so this check is what keeps the worker out of the host's default environment. **If** either fails → handle it as an unsupported host (step 3), with the fix inline: connect GitHub to Cursor, or set up and record the Cursor `bkit` environment.
   - On Claude and Codex, the worker's first-step setup check (F3 step 1) checks the environment.
5. Run the consumer CI check: list workflows under `.github/workflows/` that start on `create` or `delete` events, because GitHub's skip marker applies only to `push` and `pull_request` (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). Warn once, naming each file and trigger, with the fix inline: add a `branches` filter or an `if:` that skips `feat/*` refs on those events. The warning does not block.
6. Check the consumer's `.husky/pre-push` copy for the `bkit ci wip-push` line. **If** it is missing → warn once, with the fix inline: copy the line block from `.bkit/templates/.husky/pre-push`. Without it, every cloud step push runs the full gate inside the cloud's command limit.
7. Read push protection and the repo's visibility through REST (`gh api repos/{owner}/{repo}`, `security_and_analysis.secret_scanning_push_protection.status` and `visibility`). **If** push protection is not `enabled` or cannot be read (D31):
   - On a public repo → warn once, set `Cloud builds` to 0 for the run, with the fix inline: turn on push protection in the repo's security settings. **If** `Local builds` is 0 as well → stop with the reason.
   - On a private repo → warn once, and run cloud builds.
   - A repo whose visibility cannot be read counts as public, because running cloud builds there could publish unscanned step commits.
8. Record each warning from steps 3 to 7 as a `warning` line in the run's report file, so a restart neither repeats nor loses it.
9. Sweep orphans: list every `origin/feat/*` head whose FID already has its landing on local `dev` and no open PR in the run-start summary, then delete each through `bkit worktrees remove`.

**F2. Start a cloud build (manager).**

1. Judge cloud fitness from the plan: its verification commands and named gates, `.bkit/.unavailable` lines seen on earlier cloud runs in the manager notes, and the platform (cloud machines run Linux). Keep the build local when in doubt. The judgement is the manager's (owner decision, 2026-12-20).
2. Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --cloud-for={PARENT_FID}`. It cuts `feat/{FID}` from local `dev`, writes and commits `manage-bound`, and pushes plain. The pre-push hook sees the work-in-progress shape and runs `bkit:gate:min` (F7).
3. Start the session in the host's recorded environment (F1 step 4), never in the host's default one, with the brief `/bkit-build #{N} landing=local` plus the #1073 worker lines. The brief names `feat/{FID}` as the branch to check out first and work on:
   - Cursor: `POST /v1/agents` with `repos[0].startingRef=feat/{FID}`, `workOnCurrentBranch: true` and `autoCreatePR: false`, through the `api.cursor.com` egress owner. The request sends no `env.name`, because the API does not allow it beside explicit `repos`. Just before the start, the manager repeats the F1 step 4 check that the recorded `cursor` ID is listed for the repo, and Cursor selects the environment by its own order (host matrix). Whether the agent then ran in the recorded environment when more than one could match is a `Probe`.
   - Claude: `RemoteTrigger` on the repo's one saved cloud task (D32). The manager creates the task in the recorded environment only when the repo has none, because the tool cannot delete tasks. Before each `run`, it updates the task with this build's prompt and with `clear_mcp_connections: true`, because `create` attaches the account's claude.ai connectors unasked (`design-retest-1.md`). Running the task again with a changed prompt is a `Probe`, and so is the tool from the CLI and in permission modes stricter than bypass.
     - **If** the tool is missing or refused, or a changed prompt does not take effect → fire the same saved task through the web request with its token (`POST https://api.anthropic.com/v1/claude_code/routines/<trigger>/fire`, under the `experimental-cc-routine-2026-04-01` header), with fire text naming the issue and `feat/{FID}`. The fire text arrives marked as untrusted, so the saved prompt opts in to following it. This route is documented but untested.
     - **If** the web request fails as well → the build waits for a local slot. Sessions that the owner starts by hand are the last resort.
   - Codex: `codex exec --cloud --env <id> --json "<brief>"`, with the recorded `codex` ID. The `thread.started` line carries the thread id.
   - **If** the host refuses the start (a Cursor concurrency cap or a saved-task start limit, for example) → count it as "no cloud slot", and the build waits for a local or cloud slot.
4. Write the session id and URL to the manager notes. The build now holds one cloud slot.

**F3. Step loop (cloud worker, engine-driven).**

1. Step 2 resolves `landingPush: branch` and adopts the clone, in this order:
   1. Check out `feat/{FID}` first, and read the workflow from there. A Claude session started by hand began on a host-made `claude/...` branch (C8), a saved-task session on `main` in a shallow clone with no `dev` (`design-retest-1.md`), a Codex session on a branch named `work` (C12), and a Cursor agent on the starting ref (C11). Whether the host then uses that branch's hooks, skills and dependencies is a `Probe`. Whatever it shows, the setup check in item 6 stops a worker whose push checks cannot run.
   2. Run `git fetch origin dev:refs/remotes/origin/dev`. The full refspec is needed: the Claude clone holds one branch, and in a single-branch clone a plain `git fetch origin dev` writes only `FETCH_HEAD` and creates no `refs/remotes/origin/dev`, so `pushBase` still finds no base (`design-recheck-1.md` RC-2, `design-spike.md` C14 cases 5 and 7).
   3. **If** the clone is shallow → run `git fetch --unshallow origin`.
   4. Point `refs/heads/dev` at the open binding's `baseSha`. `featureBase` then returns `baseSha`, so every reader of the change set (`tests.ts`, `challenge.ts`, `review.ts`, `branches.ts`, `context.ts`) measures only this build's commits (C5, C14). In a shallow clone with no `origin/dev`, `featureBase` returns the bare name `origin/dev` whatever local `dev` points at, so the order matters.
   5. Every later fetch of the build's branch in the branch route updates `refs/remotes/origin/feat/{FID}` by its full refspec too (`+refs/heads/feat/{FID}:refs/remotes/origin/feat/{FID}`), as `fetchRemoteRef` already does for `bkit branches fast-forward` (`.bkit/core/engine/commands/workflow/branches.ts:1165-1169`). A plain fetch would leave the fence check reading a stale tip.
   6. Run the setup check: vale installed, the husky pre-push hook installed, and the `bkit` binary present. The check stays in a prepared environment, so a broken or outdated environment sends the build to a local worker (D34). **If** any is missing → try to push a `cloud-gap` row with the missing item, and stop.
      - The push runs the full pre-push hook, with no exception and never `--no-verify`. An exception would loosen a gate the owner has not approved loosening.
      - After the push attempt, the engine posts the stop-check comment, whether or not the push went through (§ **Stop-check comment**).
      - **If** the push is refused, or the `bkit` binary that writes the row is missing → no row reaches the branch. The manager learns of the stop from the next signal in § **Stop-check comment**. Without vale, every gate the hook can pick fails (`design-spike.md` C16), and the Cursor clone had no `bkit` binary (C11).
2. Each `steps finish` commits with ` bkit [skip ci]` appended, fetches `origin/feat/{FID}` (step 1 item 5), and pushes plain.
3. **If** the fetched branch holds a `manage-handover` row, or the push is refused with `(fetch first)` or `(non-fast-forward)` → the branch was fenced: the engine exits with the fenced code, prints one `[bkit-steps]` line naming the fence reason, and the worker stops. It never pulls or merges the remote branch, even when a host stop hook asks it to push unpushed commits.
4. **If** that push fails for a transient reason between steps (a network or proxy error) → the engine warns, records nothing as pushed, and the next step's push carries the commit.
5. **If** a push fails for a permanent reason (a pre-push hook refusal, an auth failure, a push-protection rejection), or a third consecutive push fails → the engine exits with the push-failed code, prints one `[bkit-steps]` line naming the cause and posts the stop-check comment, and the worker stops. The manager learns of the stop from the signals in § **Stop-check comment**, and reads the cause at the session URL.
6. **If** a pause push or the close push fails → the step fails, so the worker never ends a turn with unpushed work.
7. **If** the worker finds a check it cannot run in the cloud → it appends `cloud-gap`, tries to push it, posts the stop-check comment, and stops without the Failure Path (Q8). **If** that push is refused → the manager learns of the stop as step 1 item 6 says.
8. **If** the engine's Failure Path hands off (exit 8) → `bkit workflows fail` commits and pushes a `cloud-handoff` row with the hand-off target and its public-safe `message`, posts the stop-check comment, and the worker stops. `isManagedRun` sees the open binding, so the hand-off fires on a cloud worker as on a local one.
9. **If** the worker starts a gate as a background command on a host whose session state the manager cannot read → the engine pushes a `heartbeat` row first, so a long step does not read as silence.

**F4. Decision Pause and answer.**

1. The worker writes the decision file as today (`.bkit/core/workflows/bkit-build.md:208`).
2. **If** the pause is not private → the engine commits and pushes the file, posts the question to the tracker, and the worker ends its turn waiting, as a local worker does.
3. **If** the pause is private (the worker marks it private when a question would describe a possible security weakness, `.agents/rules.md` § Manager Rules **Security weaknesses stay private**) → the engine pushes only the `owner-pause` row with a neutral line ("Decision pending, told privately") and posts that same line. The worker then stops, and the manager fences with reason `private-pause` and resumes the build with a local worker, where the question is derived again in private files.
4. `follow` turns the pushed pause into a `pause-open` report-file line. The manager reads the decision file in `.worktrees/{FID}`.
5. **If** the manager may answer the question (Group `2`) → it records the answer with `bkit decisions apply --by=manager` in `.worktrees/{FID}`. This needs #1300, which adds `--by=manager` and the reader that matches this machine's `active` marker to the FID.
6. **If** the question is owner-only (Group `4`) → the manager alerts the owner in its chat ("Waiting on you"). The owner answers there, and the manager records it with the standard owner form `bkit decisions apply --by=owner`, which shows the host's Allow prompt in that chat (`docs/security.md` § Trust boundaries).
7. The manager commits the answer with ` bkit [skip ci]` and pushes plain. Nothing races it, because the worker pushed everything and is waiting. The pause still counts as open for the ended-session rule until the wake is sent (F5 step 3).
8. The manager sends the wake message ("Answer recorded on `feat/{FID}`; continue") and restarts the worker's silence clock. The run this wake begins is the one the ended-session rule watches next (F5 step 3). On resume, the branch route fast-forwards onto `origin/feat/{FID}` (`bkit branches fast-forward`) before `decisions check`. **If** the new head holds a `manage-handover` row → the fast-forward exits with the fenced code and the worker stops.
9. Cloud-side readers (`decisions answers` in subagents) accept the `by: manager` answer through the open `manage-bound` row. A `by: owner` answer needs no binding.
10. **If** the host refuses the wake, or the woken session cannot resume (reclaimed and not restorable) → the manager starts a replacement session from the branch, which resumes and finds the pause answered. The ended-session rule does not fence here (F5 step 3).

**F5. Silence and takeover (manager).**

1. `follow` reports `silent` when the silence clock (§ Data Model) passes `--silent-after` and no pause is open. It reports `fetch-failed` instead, and counts no silence, while `git fetch` fails, so a GitHub outage does not spend every worker's nudges.
2. On `silent`, the manager nudges through the host message and records it with `follow --nudged={FID}`, at most `Unsticks per issue` times (Q8). The nudge lines survive a manager restart.
3. The manager reads the host's session or run state for each bound cloud worker where the host reports one. The state is a signal for this rule only, never proof that work is done: Claude's `last_run.status` said `SUCCEEDED` after a refused push, so only the branch shows that a build is done (`design-retest-1.md`).
   - Cursor: the agent's run status through the API.
   - Claude: `worker_status` from `RemoteTrigger`'s `list_runs` (measured, `design-retest-1.md`), never `last_run.status`. Whether `list_runs` lists the run a `claude -p --cloud` wake began, and whether it works from the CLI, is a `Probe`, settled by WS-13.
   - Codex: reading a session's state is a `Probe`, settled by WS-15.
   - **If** a probe shows that the manager cannot read a host's state → that host's workers push `heartbeat` rows (F3 step 9), and the last bullet of this step applies.
   - The ended-session rule, on each watcher tick. This is how the manager learns of a worker that stopped without a row on the branch, for example when the missing tool also blocked its `cloud-gap` push (F3 step 1 item 6):
     1. Read the host state first, then run that tick's `follow`, so the branch view is at least as new as the state. A worker that pushes `workflow-done` and ends between the two reads is then seen with its row.
     2. **If** that tick's fetch failed (`fetch-failed`) → skip the rule for the tick. A stale branch view proves nothing about a missing row.
     3. Count the session as ended only when the run that ended is the one begun by the manager's newest start or wake (Cursor: the `run.id` that the start or the follow-up returned, kept with the session id in the manager notes; Claude and Codex: as the WS-13 and WS-15 probes show). An earlier run that ended at a pause does not count.
     4. Count a pause as open from its `pause-open` line until the manager sends the wake (F4 step 8), also after its answer is pushed (F4 step 7). The worker ends its turn at every pause, so a tick between the answer push and the wake sees an ended run.
     5. **If** the counted run ended, and the branch holds no open pause and no terminal row (`workflow-done`, `workflow-failed`, `cloud-gap`, `cloud-handoff`) → fence at once with reason `cloud-gap`, with no nudge and no wait for `--silent-after`. A local worker continues (step 7).
     6. **If** the host refuses a wake, or the woken session cannot resume → follow F4 step 10 (a replacement session), not this rule.
   - Before it fences a silent worker: it reads the same state as a second signal, else the worker's `heartbeat` rows. **If** the second signal shows the session still running → it waits another `--silent-after` instead of fencing.
   - On a host whose session state the manager cannot read, a stop without a row and without a stop-check comment shows only as silence (steps 1 and 2). There, a missing tool costs the silence clock (45 minutes by default) and up to `Unsticks per issue` nudges before the fence.
4. Each of these triggers the fence: a `check` line with no row on the branch that explains the stop (§ **Stop-check comment**), a stop that step 3's ended-session rule finds, unsticks used up with no second signal of life, a `cloud-gap` row, a `cloud-handoff` row, a `failed` or `unreadable` line, a private pause, a landing conflict that ship cannot resolve, a red pre-land check, or the 90% weekly mark (reason `quota`).
5. The fence asks the host to stop the session where it can (Cursor: `.../runs/{runId}/cancel`; stopping a Claude or Codex session is a `Probe`, and the fence does not depend on it), then `bkit workflows handover --fence --reason=...` pushes `manage-handover`. The binding is now closed. The old session stops at its next fetch, fast-forward or push (F3 step 3).
6. **If** the fence push is refused as non-fast-forward (the worker pushed since the last fetch) → fetch, fast-forward `.worktrees/{FID}` and retry, at most 3 times. **If** the retries are spent → report it in the manager chat with the branch name and start no local worker.
7. A local worker continues on `.worktrees/{FID}` and takes one local build slot (Q6). For an unfinished build it resumes `/bkit-build`, which continues after the last DONE step. After a `cloud-handoff`, it meets the failed step again on this machine, where the raw gate log, the manager's unstick procedure and the owner's chat exist. For a finished build that failed to land, it follows the local ship's own failure route for a held local build, so no new route is added.

**Stop-check comment (F3 and F5, owner decision 2026-12-26).** A tracker comment tells the manager that a cloud worker stopped and needs checking, and where the details are. It is a signal to look, never a carrier of state.

- **When the worker posts it:** at a failed setup check or `cloud-gap` stop (F3 step 1 item 6, F3 step 7), at the push-failed stop (F3 step 5), and at a hand-off (F3 step 8).
  - The engine tries the push first, then posts the comment through the tracker adapter (`postForVerb` with `purpose: "attention"`) whether or not the push went through. A comment does not pass the pre-push hook, so it still reaches the tracker when the push is refused.
  - A fenced stop posts nothing, because the manager caused it.
- **What it says:** one fixed line inside the engine's normal generated comment, naming the FID and where the details are: `branch` when the row was pushed, else `session`. For example: `cloud-check: 1234-example-fid stopped, details on branch`.
  - It carries no cause text, no answer, no log and no session URL. The manager notes hold the URL.
- **What it never does:** it carries no state. Answers, progress, hand-off details and completion stay on the branch. It never closes a pause and never proves that a build is done.
- **How the manager reads it:** `follow` reads it on GitHub only.
  - On each tick, while at least one bound worker has pushed nothing since the last tick, `follow` makes one request for all workers: REST `repos/{owner}/{repo}/issues/comments?since=...`, a new reader in the tracker adapter. `commentEvidence` already parses each comment's id, author and creation time.
  - A comment counts only when its line names a bound FID, it is newer than that worker's newest start or wake, and its author has write access to the repo, because anyone can comment on a public repo. The write-access check is new: no engine code checks a commenter's permission today.
  - Each counting comment becomes one `check` line in the run's report file, keyed by the comment id. A failed read writes no `check` line and one `[bkit-branches]` line, and the later signals carry on.
- **What the manager does with `check`:** it looks at the branch first. A row there is handled as today. When the branch has no row that explains the stop, the manager fences with reason `cloud-gap`, with no nudge and no silence wait, and a local worker continues (F5 step 7).
- **Order of signals:** the branch, then the stop-check comment, then the host's session state (the ended-session rule, F5 step 3), then silence (F5 steps 1 and 2). The later signals stay for the cases a comment misses: the `bkit` binary is missing so nothing posts it, the post fails, or the tracker gives no read.
- **Trackers:**
  - GitHub posts and reads it.
  - Linear and Jira post it but do not read it, and fall back to the later signals. The adapter reads their comments only one issue at a time (`recentComments`, `tracker.ts:729`, and `jiraComments` for Jira), so one request for all workers does not hold. They have no repo write access to check the author against.
  - Tracker `none` posts nothing (`skipOf`, `tracker.ts:1380`) and uses the later signals.

**F6. Landing (manager, this machine).**

1. `follow` reports `done` (`workflow-done` with `ending: held`, `pushed: true`), and `.worktrees/{FID}` is now at the final head. Only this row shows that the build is done. A host's run status never does (F5 step 3).
2. The manager lands it through the local ship (#938). Ship merges the newest local `dev` in the scratch checkout, runs `@bkit-ship-conflict-resolve` for simple conflicts, takes the `tests` lock for the pre-land check on the combined code (affected tests plus static checks on changed files), then advances local `dev` by compare-and-swap (#924 answers 2 and 7).
3. The landing commit is fresh and carries no skip token, so `[skip ci]` never reaches local `dev`. The pre-land check is the only test run on this machine (success criterion 4).
4. `bkit worktrees remove` deletes the worktree, the local branch and `origin/feat/{FID}` at its proved landed tip, logs the delete under `[bkit-worktrees]`, and retries a refused delete once. A delete that still fails is reported in the manager chat and left for the next run-start sweep. The cloud slot is free.

**F7. Push check for work-in-progress pushes (`.husky/pre-push` and its template, Q3).**

1. The hook runs every check above the gate line unchanged: the skip-token guards, the open-PR conflict check, `bkit check`, the dependency audit, the `dist/` and workflow-lint checks (they still run because `MIN_PUSH` stays 0), and the capability-register check.
2. At the gate line, **if** `bkit ci wip-push` exits 0 → `bkit ci push-gate --gate=bkit:gate:min`.
3. **If** `wip-push` exits with the fenced code → the hook blocks the push with the fence reason. This catches a hand `git pull` and push of a fenced branch, which the host's stop hook can prompt.
4. **Else** → the hook's existing choice of gate.
5. `wip-push` fails closed. An unknown PR lookup, a missing binding, or any ref other than the checked-out `feat/*` branch keeps the full gate, and `wip-push` prints one `[bkit-ci]` line naming the reason.
6. The hook's gate choice needs `origin/dev` in the clone: without it `pushBase` finds no base and the full gate runs (C16). F3 step 1 fetches it before the first step push.

**How this keeps the scans for leaked secrets.** Neither the full gate nor `bkit:gate:min` contains a secret scanner, so Q3 removes none (`package.json` `bkit:gate:min` and `bkit:gate:static-unit*`).

- **Push protection:** the control that stops a recognised secret from being published is GitHub push protection (`docs/security.md` § Repository controls). It runs on GitHub for every push, whatever the hook ran.
- **Trivy:** Trivy's secret scan runs only in CI, on `dev` / `main` pushes and on PRs (`.github/workflows/bkit-trivy.yml`). It never ran on a `feat/*` push without a PR, and it runs on the owner's batch push of `dev`, which still runs the full suite.
- **Publish scans:** the scans that measure what a push publishes from `origin/dev` (`960-publish-guard-scans-origin-dev`) are build Step 16's migration scan and debug's `[DEBUG-OBSERVE]` scan. Neither looks for secrets, and the branch route skips Step 16's PR path altogether.
- **Net change:** commits reach GitHub earlier than the batch push (the owner was told, Q4), with the same prevention (push protection) and the same later detection (Trivy on the `dev` push). One exposure is new: intermediate step commits, which a local build's squash landing never publishes, now reach GitHub. A secret committed in one step and removed in a later one is therefore stopped only by push protection. F1 step 7 handles a repo where push protection is off (D31).

**F8. Run end and restart (manager).**

- At run end, the manager fences every cloud worker still bound to the run (reason `run-end`) before it removes its `active` marker, retrying each refused fence as F5 step 6 says. It lists any fence still unplaced in its final report. That way no cloud session keeps a binding after its run without the owner knowing.
- At the 90% weekly mark, the manager starts no new build and fences every running cloud worker (reason `quota`). Each stops at its next fetch or push, so at most its in-flight step is lost.
- After a manager restart, `follow --parent` finds the bound branches from the `.worktrees/*` checkouts whose `manage-bound` row names the parent. The notes give the session ids, and the report file gives the nudge counts and run-start warnings.

## Decisions

The design follows every Settled grill answer (Q1 to Q10) and the owner's answers to Q-A, Q-B, Q-C, Q-D, Q-G and Q-H (D30 to D35), and departs from none. Q4's single `feat/{FID}` branch replaces the separate scratch copy in the issue's Outcome, because the grill answer is newer. The live tests force no departure. The pre-push hook's block of a fenced push, beyond Q3's gate swap, follows the owner's answer to Q-H (D35).

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. The branch is the record in both directions. Engine verbs do the worker's pushes and posts. The manager follows the branches into the run's report file, which this design owns (D27). The host channel only starts, wakes and stops. A stopped worker's stop-check comment may start the manager's check, as a host message wakes a worker, but it carries no state (§ Components / Flows **Stop-check comment**). | Brief lines tell the worker to push (ideate-1 B). Tracker comments as the channel (ideate-1 C, ideate-2 B, ideate-3 B). The host session as the record (ideate-3 C). | Step 2: `260-worker-line-file-is-the-report` (the file is the report, the message only wakes) and the owner's 2026-12-20 decision (pause question in a file on the branch). Step 2: the owner's 2026-12-26 decision, "Comments should just tell the manager something is wrong / needs checking and where to find details all else is on branch" (`design-recheck-1.md` RC-4). A stop-check comment only wakes the manager's check, so the branch stays the only record. Step 1 drops tracker answers, because anyone who can comment could answer a pause, and the tracker route fails outright with tracker `none`. Step 6, goal **Checks over instructions**: a missed push from brief lines looks exactly like a working worker, which is the failure this issue removes. |
| D2. A cloud session accepts a `by: manager` answer through an engine-only `manage-bound` row that the manager pushes with the branch. Readers accept it only on a non-`LOCAL` runtime, and only until the build's terminal row or a `manage-handover` row. | The worker creates an `active` marker in its own clone. The worker records the answer as `by: worker`. The binding check is skipped in the cloud. | Step 1: `by: worker` misrecords who decided (`1300-by-names-who-decided`), and skipping the check loosens a guard. Step 2: `1300-manager-answers-honoured-only-in-bound-runs` stands, with a second source of binding. A marker the worker writes is an instruction rather than a check (goal **Checks over instructions**). The `LOCAL`-only exclusion and the terminal-row cut-off stop landed rows from binding a later local run, which is the honest mistake the guard exists for. A forged row needs a deliberate bypass, so it is `LOW` under **Threat model**. |
| D3. The `branch` landing route needs the open binding row as well as `landing=local`. A branch whose binding is closed resolves `fenced` and stops. Only a branch that never held a `manage-bound` row keeps today's rule (turn `local` into `pr`, with a warning). | An explicit `landing=local` token alone (ideate-1). The setting alone. Today's `pr` fallback for every branch with no open binding. | Step 1, correctness: a cloud run that someone starts by hand with the token would leave a pushed branch with no PR that no manager ever lands. Only a branch the manager bound has someone to land it. Step 1 also drops the `pr` fallback on a fenced branch: a woken session that fetched the fence would open a PR and start CI while a local worker owns the build (`design-review-1.md` and `design-review-2.md` C1, `design-spike.md` C2). |
| D4. The manager records each answer on its own machine in `.worktrees/{FID}` (`by: manager`, or `by: owner` through the host's Allow prompt in the manager's chat), pushes it, then wakes the worker. | The answer travels in the wake message and the worker records it (ideate-1). The owner answers inside the cloud session. | Step 2: the file is the report and the message only wakes (`260-worker-line-file-is-the-report`). A reclaimed or replaced session then still finds the answer. Step 3: the owner-answer standard form already asks through the host's Allow prompt in the chat where the owner is (`docs/security.md` § Trust boundaries). Whether that prompt reaches the owner inside a cloud session is not established. |
| D5. At a pause, the worker ends its turn after pushing, and the host's queued message wakes it. There is no wait loop. | A bounded `git fetch` wait loop that parks on a timeout (ideate-2 A). Park on every pause (ideate-2 C). | Step 3: the host keeps the conversation of a paused machine and queues messages into it (https://code.claude.com/docs/en/cloud-environments, `claude -p --cloud <id>`). The live test woke an idle Claude session this way three times, and a Cursor follow-up run woke its agent (`design-spike.md` C10, C11). `codex exec resume --cloud` woke a Codex session, which then read a pushed answer (`design-retest-2.md`). Step 5: a loop burns machine time and turns, and the 10-minute command cap ends it anyway. Park-and-resume stays as the fallback for a session that cannot resume (F4 step 10). |
| D6. Caps are manager header lines: `Local builds` (renamed from `Parallel builds`, D30) keeps its meaning for local builds, and `Cloud builds: 0` is new. | `package.json` `bkit.workflows.manage.workers: { local, cloud }` (ideate-2). | Step 2: `1073-bkit-manage-non-step-workflow-on-existing-commands` puts run settings in the manager header with defaults. A second home breaks goal **One home per fact**. The name is the owner's (D30). |
| D7. One 90% weekly cutoff for both kinds of worker. The cloud cap does not shrink as the meter fills. | A separate cloud figure. A shrinking cap. | Settled Q2. Cloud sessions share the account's rate limits, with no machine charge. |
| D8. Cloud fitness is the manager's judgement per issue from the plan, plus the worker's `cloud-gap` stop. There is no repo setting. Builds that need CI-only lanes stay local. | A repo list of local-only gate scripts that the engine checks (ideate-2). Dispatching CI lanes through `workflow_dispatch`. | Step 2: owner decision, "the manager decides for each issue". Step 1 drops `workflow_dispatch`, because it starts an Actions run (success criterion 2). Step 5: the `cloud-gap` stop already catches a wrong call, so the setting would be one more moving part. |
| D9. Every step fetches its branch, then pushes plainly and never forced. Failed pushes are classed as fenced, transient or permanent. A transient failure between steps warns and the next push carries it, up to 3 in a row. A permanent failure or the third in a row stops the worker with the push-failed code and one line naming the cause. A failed push at a pause or close fails the step. A fenced push stops the worker with the fenced code. | Push only at pauses and the close. Force-push with lease. Unbounded "the next push carries it". | Step 2: the reviewed draft (Q10) shows progress on the branch after every step, and `826-single-active-publisher` needs pushes that a fence can refuse. Step 6, goal **Runs finish unattended**: a passing network hiccup does not stop a build. Step 1: an unbounded retry piles unpushed commits on a machine the host can reclaim, and a worker that cannot push looks exactly like a silent one (`design-review-2.md` C4). Step 3: today every refusal returns `8` (`design-spike.md` C3), and git's `[rejected]` line with `(fetch first)` or `(non-fast-forward)` tells a fenced push apart. |
| D10. `.husky/pre-push` gets the lighter gate through a deterministic shape check, `bkit ci wip-push`. It swaps only the final gate line, fails closed to the full gate with one line naming why, looks up PRs with `head={owner}:{branch}`, and blocks a fenced push on a cloud runtime (D35). | An environment variable that the engine's push sets. Setting `MIN_PUSH`, which also skips the `dist/` and workflow-lint checks. | Settled Q3 (only `bkit:gate:min`, approved in principle as a sensitive-file change). Step 2: the hook already decides by shape checks (`bkit ci min-push`, `bkit ci bookkeeping-push`). Step 6, goal **Checks over instructions**: a variable can be copied into an unrelated push by an honest mistake. Step 1: setting `MIN_PUSH` would drop checks Q3 never asked to drop. |
| D11. The lighter gate removes no secret scan. Push protection is read at run start, and a repo where it is off follows D31. | Add a local secret scanner to the push path. Treat the base push as a full publish and run the full gate on it (ideate-3). | Step 3: neither gate contains a secret scanner (`package.json`). GitHub push protection runs server-side on every push (`docs/security.md` § Repository controls). Trivy runs only on `dev` / `main` / PR events (`.github/workflows/bkit-trivy.yml`). The publish scans in `960-publish-guard-scans-origin-dev` are a migration scan and a debug-marker scan, not secret scans. Q3 already settled which tests run on the base push. |
| D12. Step commits carry ` bkit [skip ci]`, with an exception to **Code commits** for work-in-progress pushes of a bound branch only. | An empty marker-only commit on top, to avoid the exception (ideate-2). | Settled Q5. Step 3: **Code commits** binds the push's HEAD ("a push that carries code MUST have a HEAD without `[skip ci]`", `.agents/rules.md:107`), so an empty marker commit on top still needs the exception. The landing commit is fresh and unmarked, and `bkit ci skip-token --ref=HEAD` checks it. |
| D13. A takeover fences first: stop the session where the host allows it, push `manage-handover` plainly (fetch, fast-forward and retry at most 3 times on a refusal), then start the local worker. On a cloud runtime the fence row is a terminal stop that the engine enforces: the route resolver, every branch-route push and fast-forward, and `bkit ci wip-push` in the pre-push hook exit with the fenced code when they find it. | Only stop the cloud session. Rely on git's non-fast-forward refusal alone. | Step 2: `826-single-active-publisher`. A stop can fail or arrive late. Step 3, measured: git alone does not hold the fence. A clone woken after the fence fast-forwarded onto it with `bkit branches fast-forward` and pushed on top of it, and a clone holding an unpushed commit pushed after one `git pull` that `merge=union` resolved (`design-spike.md` C2). The host's stop hook prompts that pull and push. The non-fast-forward refusal still stops a session that never fetches (C3). Settled Q6 and Q8 set when a takeover happens. |
| D14. A private pause pushes only a neutral line and hands the build to a local worker. | Push the full question. Keep it only in the cloud session and the owner chat (draft edge case). | Step 1: the question would otherwise sit on a public branch (Manager Rules **Security weaknesses stay private**). A cloud session's question reaches the manager only through the branch, so the draft's "details stay in the chat with the owner" has no private path in the cloud. A local worker derives the question again in private files. |
| D15. Watching is `bkit branches follow --parent`: one `git fetch` per tick for all bound branches, a fast-forward of each tracking checkout, and report-file lines, also printed on stdout. The tracker is read only for the stop-check comment: on GitHub, one request per tick for all workers, and only while a bound worker has pushed nothing since the last tick. Linear and Jira are not read. | `bkit manage say` / `watch` verbs (ideate-2, ideate-3). One `git ls-remote` per worker. Polling the tracker for state. A per-issue comment read for each worker. | Step 2: `1073-bkit-manage-non-step-workflow-on-existing-commands` ("No new CLI") and #1352 (whether to build a `bkit manage` family is undecided). So the verb goes on the existing `branches` noun, next to `fast-forward`, and #1355's watcher can call it. Step 5: one network call covers every worker, and per-worker tracker reads scale with workers and cost tokens. The owner's 2026-12-26 decision (`design-recheck-1.md` RC-4) adds the stop-check read. One repo-wide REST request answers the cost objection on GitHub. The adapter reads Linear and Jira comments one issue at a time (`tracker.ts:729`), so those trackers fall back to the later signals. |
| D16. Landing goes through the local ship (#938). `bkit worktrees remove` deletes `origin/feat/{FID}` from this machine afterwards, and a run-start sweep removes orphans. | A cloud-side delete. A separate cloud landing routine. | Issue constraint ("No new landing routine") and Settled Q4. Step 3: the claude.ai GitHub proxy refuses branch deletions (`.bkit/core/.bkit/workflows.md`, **Adopt mode does no `git worktree add`**). |
| D17. Claude, Codex and Cursor are supported in the host's prepared `bkit` environment, which the manager names at every start on Claude and Codex, and checks before every start on Cursor (D34). Claude starts through `RemoteTrigger` on a saved task (D32), Codex through `codex exec --cloud --env <id> --json`, and Cursor through Cloud Agents API v1 (D26). A host with no recorded environment, or whose prepared environment #1365 shows does not run bkit's hooks and push checks, is handled as unsupported. Antigravity is not supported: no route is known to message its remote session from a script. OpenCode has no equivalent. Every host that is not supported gets the Q9 warning. | Ship every host with a cloud CLI. Ship Claude through `claude --cloud`. Ship any host in its default environment. Keep Codex on local builds from the tests on an unprepared machine. | Step 2: owner decision `1293-cloud-workers-run-in-a-prepared-bkit-environment` (D34). Step 1: a worker whose guard hooks may not run, landing code with no PR review, loosens security (`719-codex-cloud-no-session-guard`). So #1365 proves each environment before this feature is planned, and a host whose environment fails stays local. Step 3, measured: start, push, wake and reading a pushed answer work from a script on Claude (`design-retest-1.md`), Codex (`design-retest-2.md`) and Cursor (`design-spike.md` C11). On unprepared machines, Codex ran none of bkit's hooks and Cursor ran no git hook (`design-retest-2.md`, C11). `claude --cloud "<task>"` exits 1 without an interactive terminal (C1). The constraint **All hosts in one issue** is met by one sourced row per host. |
| D18. `.bkit/core/.bkit/cloud.md:296` `claude --remote` becomes `claude --cloud`. | Leave it. | Step 3: the installed CLI 2.1.358 help lists `--cloud` and no `--remote`, and this feature rewrites that launch section. |
| D19. Consumer CI that starts on `create` or `delete` events gets a run-start warning, not a block. | Block cloud workers. Ignore it. | Step 3: GitHub applies skip instructions only to `push` and `pull_request` (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). Step 6, goal **Runs finish unattended**: bkit cannot change a consumer's triggers (**Stack-agnostic**), so it names them and carries on. |
| D20. At design close, write `docs/decisions.jsonl` rows that replace #924's "Local runs only" constraint and the line in `924-one-landing-setting-replaces-publish` that says cloud and CI runs use `pr` until #1293. GitHub Actions runs keep `pr`. No row is needed for `publish.remote`, because #936 removes it. | Leave the old rows standing. | The issue asks for these rows. Step 2: the old wording would contradict the new behaviour. |
| D21. #1300 is a blocker, beside #924, #936, #937, #938 and #1073. | Treat `--by=manager` as existing. | Step 3: `bkit decisions apply` accepts `headless \| owner \| rerun` only (`decisions.ts:1308`), and the FID-matching reader is #1300's open build (milestone v6.4), not on `dev`. |
| D22. The branch route measures the change set from `manage-bound.baseSha`: before the first step it runs `git fetch origin dev:refs/remotes/origin/dev`, then `git fetch --unshallow origin` when the clone is shallow, then points `refs/heads/dev` at `baseSha` (F3 step 1). Every later fetch of `feat/{FID}` in the branch route also names the full refspec. `featureBase` itself is unchanged. | Leave the clone as cloned. Have `featureBase` read `baseSha` from the binding row directly. A plain `git fetch origin dev`. | Step 1: with no local `dev`, the build's diff took in two other builds' unpushed landings (`design-spike.md` C4). Step 3, measured: in a full clone the ref fix gives `featureBase` = `baseSha` (C5); in the live Claude clone shape it works only after the fetch and the unshallow (C14). Reading `baseSha` inside `featureBase` was not probed, so the probed rule wins. Step 3, measured: in a shallow single-branch clone, a plain `git fetch origin dev` wrote only `FETCH_HEAD` and created no `origin/dev`, and the full refspec created it (`design-recheck-1.md` RC-2, reproduced 2026-12-26). The fast-forward's `fetchRemoteRef` already uses the full form (`branches.ts:1165-1169`). |
| D23. A managed hand-off (exit 8) on a cloud worker pushes a `cloud-handoff` row with a public-safe message and stops, and the manager hands the build to a local worker on the first one. The raw gate log never leaves the cloud machine. `isManagedRun` reads the branch binding so the hand-off fires. | Unstick the cloud worker from the branch (push directed fixes, wake). Push the raw gate log. Let the build fail outright. | Step 1: the raw gate log may hold output that must not sit on a public branch, and the manager's unstick procedure reads it (`.claude/commands/manage.md:318-325`). Without the row, the most common stop looks like silence and costs three nudges and a fence (`design-review-2.md` C2). Settled Q8: a build that needs something the cloud lacks moves to a local worker straight away, and the unstick inputs are such a thing. |
| D24. Silence needs a stated threshold (`--silent-after`, 45 minutes by default), a clock that restarts at the newest worker push, manager push or wake, frozen clocks while fetches fail, engine-written nudge lines, and a second signal of life before a fence (host session state, else `heartbeat` rows). Where the host reports session state, a stop with no row on the branch is fenced at once with reason `cloud-gap`, with no nudge and no silence wait, by the ended-session rule in F5 step 3. That rule reads the host state before the tick's fetch, skips a tick whose fetch failed, counts only the run begun by the newest start or wake, and keeps an answered pause open until its wake is sent. A stop-check comment comes before the host state, and silence comes last, in the order § Components / Flows **Stop-check comment** gives. On a host whose state the manager cannot read, with no comment, silence stays the only signal of such a stop. | Push age alone against the manager's prose rule. Silence as the only signal on every host. | Step 1: push age alone is wrong both ways and triggers a fence that loses the in-flight step (`design-review-2.md` C3). Step 3: the local watchdog is 25 minutes and reads more evidence than push age (`.claude/commands/manage.md:282-286`). Goal **Engine over agents**: the count and the threshold are flags and lines a command reads, not prose. Step 3, measured: a worker can stop with no row on its branch, because its `cloud-gap` push is refused when vale is missing (`design-spike.md` C16) and nothing writes the row when the `bkit` binary is missing (C11). Waiting on silence there costs at least 45 minutes and up to 3 nudges for a session the host already reports as ended (`design-recheck-1.md` RC-1). Step 1, correctness: without those conditions the rule fences a healthy worker, when a tick falls between the answer push and the wake, when the worker pushes `workflow-done` and ends between the fetch and the state read, or when the fetch failed and the branch view is stale (`design-recheck-1.md` RC-3). |
| D25. Every cloud build runs in the host's prepared `bkit` environment, which #1365 creates and proves, with vale and the pinned tools, the husky hook and dependencies installed, and which the manager names at each start on Claude and Codex and checks before each start on Cursor (D34). The worker's first step still checks it, and F1 checks the recorded ID and what the host's API shows. A failed check tries to push a `cloud-gap` row through the full hook, posts the stop-check comment, and stops. When no row can reach the branch, the manager learns of the stop from the comment, else the host's session state, else silence, and fences (D24, § Components / Flows **Stop-check comment**). | Rely on the host's default environment. Exempt the `cloud-gap` push from the hook, or push it with `--no-verify`. | Step 3, measured: in the Claude `Default` environment the first three step pushes failed (vale missing, full gate without `origin/dev`, newer write-good rules), and the Cursor agent ran no pre-push check because its environment was not applied (`design-spike.md` C11, C16). Goal **Runs finish unattended**: a missing tool found at the first step costs one start, not a string of red pushes, when the stop-check comment or the host's session state reaches the manager. Step 1 drops the hook exception: it loosens a gate the owner has not approved loosening (`design-recheck-1.md` RC-1). Step 2: owner decision `1293-cloud-workers-run-in-a-prepared-bkit-environment` keeps the setup check in a prepared environment, so a broken environment sends the build to a local worker. |
| D26. Cursor workers start, wake and stop through Cloud Agents API v1 only, through the `api.cursor.com` egress owner. | The installed `cursor-agent cloud send`. | Step 3: the installed CLI starts a fresh agent or transfers a local session and cannot message an existing agent (`design-review-1.md`), and the API's create and follow-up both worked live (`design-spike.md` C11). |
| D27. This design owns the run's report file (`inbox.jsonl`): its line format, its writer (`follow`), its kinds and the manager action for each. `follow` also prints each line on stdout. | `follow` prints on stdout only, with no file. Wait for #1073 or #1352 to define it. | Step 2: `260-worker-line-file-is-the-report` (owner decision) makes the file the report. Step 3: no code writes or reads it, #1073's plan does not create it, and #1352 is undecided (`design-review-1.md` CRITICAL 1). A stdout-only report would depart from the owner decision and lose nudge counts and warnings on a restart. |
| D28. A cloud build's `outcome` and `workflow-done` rows carry `runtime` (and `workflow-done` the `host`). Takeovers and fences by reason come from `manage-handover` rows and nudges from the report file. No new `counter` rows. | Separate counters for starts, takeovers, fences, nudges, pushes by outcome and the gate `wip-push` chose (`design-review-2.md` O1). | Step 5 and goal **One home per fact**: each count already has a row or line that holds it, and the push outcome and gate choice are in the new log lines. The `runtime` marker keeps `bkit stats` from mixing cloud and local builds, whose idle time is `null` on a cloud close. |
| D29. A cloud worker gets no separate time limit when its manager is gone. At the 90% mark the manager fences running cloud workers. | A deadline in each brief or on the `manage-bound` row after which the worker stops at a step boundary (`design-review-2.md` O5). | Step 5: a worker with no manager already stops at its next pause, its close, its attempt limits or a fence, and a pause idles without spending quota. A deadline adds a setting or an engine timer and still needs renewal for builds that wait hours on the owner (owner wait p90 about 710 minutes, `.bkit/stats.md`). |
| D30. The local cap is `Local builds`, renamed from `Parallel builds`, with the same meaning and default (`3`), beside `Cloud builds`. | Keep `Parallel builds` for local builds and add `Cloud builds`. | Step 2: owner answer to Q-A, "A Local builds and Cloud builds" (`1293-local-builds-and-cloud-builds-settings`). The rename touches only agent-read text, so it needs no migration (`bkit migrations`). |
| D31. When push protection is off or cannot be read at run start, a public repo runs no cloud builds for the run, with the fix inline, and a private repo gets one warning and runs them (F1 step 7). | Warn once and run them anyway. Keep them off in private repos too. | Step 2: owner answer to Q-B, "C no cloud builds in public repos only" (`1293-no-cloud-builds-in-public-repos-without-push-protection`). Step 1 drops running them in a public repo: cloud builds push every step commit, so a secret committed in one step and removed in the next would stay in the public history. |
| D32. A Claude manager starts each cloud worker by running the repo's one saved cloud task with its own `RemoteTrigger` tool, then through the web request to the same task with its token, then falls back to local builds. Sessions that the owner starts by hand are the last resort. Each start clears the task's connectors, the worker checks out `feat/{FID}` first, and one saved task per repo is reused. | Cursor only for now. `claude --cloud` under a pseudo-terminal. Hand-started spare sessions as the normal fallback. | Step 2: owner answer to Q-C, "Use B but fallback could be to create spare sessions similar to spare workers on bkit manage turn?" and "Do some web research on other options as well manual can only be last resort", then "yes run the live test now" (`1293-claude-cloud-workers-start-through-saved-task`). Step 3, measured (`design-retest-1.md`): the tool created and ran a saved task with no terminal and no token, `create` attached ten connectors unasked, the session started on `main`, and the tool cannot delete tasks. Not tested: the tool from the CLI or in permission modes stricter than bypass, and running a saved task again with a changed prompt. Both are probes with the next route as their fallback (F2 step 3). |
| D33. A cloud build starts and ends on local `dev`: the manager cuts `feat/{FID}` from local `dev`, pushes only that branch and lands the finished build on local `dev`. A start route that uploads anything else from this machine is refused. The first live run on each host starts from a local `dev` that is ahead of GitHub's. | Accept an upload of the local repository. Start cloud builds from GitHub's `dev`. | Step 2: owner answer to Q-D, "Q4 - we need to be able to start from local dev if we run in local mode all works starts and stops on local dev" (`1293-cloud-builds-start-and-end-on-local-dev`). Step 3, measured for the `RemoteTrigger` route: the session's `origin` was github.com, and `git cat-file -t` on local `dev` commit `411d2c1e4`, which is not on GitHub, failed with exit 128 (`design-retest-1.md`). The live tests so far used branches cut from GitHub's `dev`, so the first run from a local `dev` that is ahead checks the case this decision is about. |
| D34. Every cloud worker runs in the host's prepared `bkit` environment from `bkit.cloud.environments`, never in the host's default one. On Claude and Codex the manager names it at each start. On Cursor the start cannot name it beside explicit `repos`, so the manager checks before each start that the recorded ID is listed for the repo, and Cursor selects the repo's saved environment by its own order (https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints, https://docs.grok.com/build/agents-window/cloud-agent/configuration-in-code). Codex is a supported host beside Claude and Cursor. #1365 creates and proves the environments, pins `write-good`, records the IDs and documents the setup per host, and blocks this feature. A host with no recorded environment is handled as unsupported (one warning, and local builds). A host whose prepared environment does not run bkit's hooks and push checks stays on local builds. The worker's first-step setup check stays. Antigravity and OpenCode stay unsupported. | Use each host's default environment. Keep Codex on local builds from the tests on an unprepared machine. | Step 2: owner answer to Q-G, "Q5 B", then "hold on I think for both claude and codex we need to setup special cloud environments first and then make sure we specify those are used for workers", then "update the design and assume limitations go away with proper environments but create separate issue to create proper cloud environments for all relevant hosts first which blocks 1293" (`1293-cloud-workers-run-in-a-prepared-bkit-environment`). Step 3: the live tests ran on unprepared machines, except the second Claude test, which used the `bkit` environment and still met the unpinned package (`design-retest-1.md`, `design-retest-2.md`). No route is known to message an Antigravity remote session from a script, and OpenCode has no cloud service of its own. |
| D35. On a non-`LOCAL` runtime, `bkit ci wip-push` exits with the fenced code when the pushed head holds a `manage-handover` row, and `.husky/pre-push` and its template refuse the push with the fence reason. The exact hook and template change stays listed under the plan's `Sensitive-file changes` for the owner's approval in the plan. | Keep only Q3's gate swap in the hook and rely on the engine stops in F3 and F4, which a hand pull and push after the fence gets past. | Step 2: owner answer to Q-H, "Block it" (`1293-pre-push-hook-blocks-a-replaced-cloud-worker`). The answer approves the behaviour, not the exact edit to the sensitive file. Step 3, measured: a fenced session can still push after a hand `git pull`, and the host's stop hook asks a session to push unpushed commits (`design-spike.md` C2, C16), so without the block `826-single-active-publisher` is held by an instruction, not a check. |
| D36. The hosts ship in the order Claude, Codex, Cursor. P-1 builds the shared route with Claude as its first host, and P-2 (Codex) and P-3 (Cursor) reuse it. | Cursor first, then Claude and Codex. | Step 2: owner answer on 2026-12-30, "order should be claude > codex > cursor, claude one builds most and others re-use". Claude's route rests on a research-preview tool, so WS-13 probes it before any code depends on it. |
| D-AS1. Success criterion 2 reads "in a repo whose CI starts only on `push` and `pull_request` events". | The draft's unconditional "no Actions run". | Step 3: the GitHub skip-workflow-runs page. A `create` or `delete` workflow still runs, and D19 makes it visible. |
| D-AS2. Success criterion 4 names the local ship's pre-land check: affected tests plus static checks on the changed files. | The draft's "only the affected-tests check". | Step 2: #924 answer 2 (2026-11-12) defines the local pre-land check as both, and this design reuses it unchanged. |
| D-AS3. Success criterion 5, a new edge case and a new sketch line: a takeover fences the branch, and the old session stops at its next fetch or push without writing again. Silence, cloud gaps and hand-offs are folded into the same criterion. | The draft's "the issue goes to a local worker" only. "The old session can no longer push", enforced by git alone. | Step 2: `826-single-active-publisher`. Without the fence, a late or false "silent" verdict leaves two writers on one branch. Step 3: git alone let a fenced session push (`design-spike.md` C2), so the criterion names the engine stop (D13). |
| D-AS4. The private-pause edge case hands the build to a local worker. | The draft's "details stay in the chat with the owner". | See D14 (step 1). |
| D-AS5. Success criterion 3, the narrative, the sketch and a new owner-only edge case say that the answer is recorded on the branch and the worker is woken, and that the owner answers in the manager's chat. | The draft's "the answer goes straight into its session". | See D4 (steps 2 and 3). The session still receives the wake, but the branch holds the answer. |
| D-AS6. New success criterion 6 and a new sketch line: the build's own change set holds only its own commits. | No criterion. | See D22 (steps 1 and 3). |
| D-AS7. New edge cases and a changed sketch line: a hand-off, repeated push failures, a host environment that lacks a tool, and the 90% mark while cloud workers run. The silence edge case names the clock and the fetch freeze. | The draft's edge cases only. | See D9, D23, D24 and D25 (step 1). |
| D-AS8. The narrative, success criterion 1, a sketch line and the unsupported-host edge case say that every cloud worker starts in the host's recorded environment, and that a host with no recorded environment runs local workers only. | The draft's "the host's cloud machines" with no environment named. | See D34 (step 2). |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Branch is the record. Engine-driven pushes and posts. The manager follows branches into the run's report file (ideate-1 A, ideate-2 A, ideate-3 A) | KEPT | All three lenses recommend it. It keeps one report path for local and cloud workers, works with every tracker and host, and turns the stall this issue exists to remove into a checked engine action (D1). |
| Brief lines only: the worker pushes and posts from manager instructions (ideate-1 B) | REJECTED | Cheapest to build, but a missed line is invisible and the lines drift across five host files (D1). |
| Tracker comments as the live channel (ideate-1 C, ideate-2 B, ideate-3 B) | REJECTED | Fails with tracker `none`. Polling scales with workers. Answers by comment let anyone who can comment answer a pause (step 1). Three tracker dialects to parse. |
| Host session as the record (ideate-3 C) | MERGED | Kept only to start, wake and stop a session. State never comes from it (D1, D4). |
| Wait loop at a pause with park on timeout (ideate-2 A detail) | REJECTED | The host already pauses an idle session and queues messages into it, so a loop only burns time and turns (D5). |
| Park on every pause (ideate-2 C) | MERGED | Kept as the fallback when a woken session cannot resume (F4 step 10), not as the hot path, because a restart per pause costs setup time and tokens. |
| Answer in the wake message, recorded by the worker (ideate-1) | REJECTED | The answer would live only in a message, and the owner-only case would need an Allow prompt inside the cloud session (D4). |
| Run-scoped binding row on the branch (ideate-3 mitigation 3) | KEPT | Settles how a cloud session accepts a `by: manager` answer without the `active` file (D2). |
| Fence commit before takeover (ideate-3 mitigations 5) | KEPT | D13. |
| Engine-owned work-in-progress push with a narrow pre-push exception (ideate-3 mitigations 1 and 2) | MERGED | Kept as `steps finish` plus the `bkit ci wip-push` shape check (D9, D10). The exception is narrowed further to the final gate line only. |
| Base push keeps the full publish guards instead of `bkit:gate:min` (ideate-3) | REJECTED | The guards in question are not secret scans, push protection still applies, and Q3 settled the tests (D11). |
| Empty marker-only commit instead of a **Code commits** exception (ideate-2) | REJECTED | The rule binds the push's HEAD, so the exception is needed either way (D12). |
| Engine `cloud-fit` check with a repo list of local-only gates (ideate-2) | REJECTED | The owner settled manager judgement, and the `cloud-gap` stop covers a wrong call (D8). |
| Caps in `package.json` (ideate-2) | REJECTED | D6. |
| Route chosen by the `landing=local` token alone (ideate-1) | MERGED | The token stays, and the binding row is now required as well (D3). |
| `bkit manage` verbs for say, watch and cloud-fit (ideate-2, ideate-3) | REJECTED | #1352 has not decided on a manage family. The verb goes on the `branches` noun instead (D15). |
| Rebuild derived artifacts (`dist/`, the capability register) at landing instead of merging them (ideate-3) | REJECTED | That belongs to the local ship's conflict step (#938), under "No new landing routine". The risk is kept in § Risks & Open Questions. |
| `workflow_dispatch` of CI-only lanes for cloud builds (issue open question 3) | REJECTED | It starts an Actions run (success criterion 2). |
| Fence held by git's non-fast-forward refusal alone | REJECTED | A woken session fast-forwarded onto the fence and pushed, and a stale one pushed after one `git pull` (`design-spike.md` C2). The engine stop replaces it (D13). |
| `featureBase` reads `baseSha` from the binding row directly | REJECTED | Not probed. The ref rule after fetch and unshallow is measured (D22). |
| `follow` prints transitions on stdout only, with no report file (`design-review-1.md`) | MERGED | It prints every line on stdout as well, and the file stays the report (D27). |
| Cursor through the installed `cursor-agent cloud send` | REJECTED | It cannot message an existing agent (D26). |
| Claude through `claude --cloud "<task>"` from the manager | REJECTED | It exits 1 without an interactive terminal (`design-spike.md` C1). |
| Claude through `RemoteTrigger` on one saved task per repo, then the web request to the same task | KEPT | The live test started a session this way with no terminal and no token (D32). |
| Workers in each host's default environment | REJECTED | The owner settled prepared `bkit` environments for every worker (D34). |
| A cloud hand-off answered on the branch (directed fixes pushed, then a wake) | REJECTED | The raw gate log the unstick procedure reads would have to reach a public branch (D23). |

## Trade-offs Accepted

- **Branch as the record (D1, D9, D15):**
  - Gained: one durable, ordered record per build (`git log origin/feat/{FID}`), restart safety, tracker independence and one network call per watcher tick.
  - Given up: every step costs a push and a `bkit:gate:min` run on the cloud machine, and the manager sees progress only at each tick, not instantly.
- **Manager-recorded answers (D4):**
  - Gained: answers survive machine loss, and owner-only answers use the existing Allow prompt in the manager's chat.
  - Given up: each answer costs one extra push from this machine, plus a wake round trip before the worker continues.
- **Binding row (D2):**
  - Gained: a cloud worker takes `by: manager` answers under the same rule as a local one.
  - Given up: one more source of binding for every reader of the `active` marker to honour. The plan must find all of them (`Contract changes`).
- **Fence and takeover (D13, D14, F5):**
  - Gained: exactly one writer per branch, and private questions stay private.
  - Given up: a takeover spends a local build slot and a context reload. A private pause always costs a takeover.
- **Light work-in-progress gate (D10, D11):**
  - Gained: pushes finish inside the cloud's command limits.
  - Given up: code reaches GitHub before the full suite has run on it. Only the build's own gates, the pre-land check and the owner's batch push test it. Commits on local `dev` also become visible before the batch push (accepted, Q4).
- **Manager judgement on cloud fitness (D8):**
  - Gained: no new setting.
  - Given up: a wrong call costs a cloud start plus a takeover.
- **Hosts at first (D17, D25, D32, D34):**
  - Gained: no worker runs where bkit's guard or the push checks are unproven, and Claude, Codex and Cursor managers all get cloud workers once #1365 proves their environments.
  - Given up: no cloud build runs until #1365 lands, and a host whose environment #1365 fails stays local. Antigravity and OpenCode managers run local workers only. Each host needs one-time owner setup (Cursor's GitHub connection, the Codex GitHub app's access to the repo, and the environments from #1365). Claude's start rests on a research-preview tool.
- **Hand-off goes local (D23):**
  - Gained: no raw gate log on a public branch, and the existing unstick procedure and owner chat apply unchanged.
  - Given up: each engine hand-off on a cloud worker costs a takeover, a local build slot and a context reload.
- **Engine-enforced fence (D13, D9):**
  - Gained: one writer per branch, also against a woken session and a hand `git pull` and push.
  - Given up: one `git fetch` before every step push, and a fenced session loses its in-flight step.

## Risks & Open Questions

**Open questions:** none are left.

**Owner answers** (given in chat on 2026-12-26 and 2026-12-27, [owner answers](logs/1293-feature-run-cloud/design-answers-1.md)):

- **Q-A. Should the local cap be renamed now that there are two caps?** Owner: "A Local builds and Cloud builds". Decision `1293-local-builds-and-cloud-builds-settings`, applied as D30.
- **Q-B. What happens when push protection is off, or cannot be read, at run start?** Owner: "C no cloud builds in public repos only". Decision `1293-no-cloud-builds-in-public-repos-without-push-protection`, applied as D31.
- **Q-C. How should a Claude manager start a cloud worker without a person at a terminal?** Owner: "Use B but fallback could be to create spare sessions similar to spare workers on bkit manage turn?", "Do some web research on other options as well manual can only be last resort", then "yes run the live test now". Decision `1293-claude-cloud-workers-start-through-saved-task`, applied as D32, with the live test in `design-retest-1.md`.
- **Q-D. Must a Claude start be proven to clone from GitHub and upload nothing from this machine?** Owner: "Q4 - we need to be able to start from local dev if we run in local mode all works starts and stops on local dev". Decision `1293-cloud-builds-start-and-end-on-local-dev`, applied as D33.
- **Q-G. Should Codex be probed again in this cycle?** Owner: "Q5 B", then "hold on I think for both claude and codex we need to setup special cloud environments first and then make sure we specify those are used for workers", then "update the design and assume limitations go away with proper environments but create separate issue to create proper cloud environments for all relevant hosts first which blocks 1293". Decision `1293-cloud-workers-run-in-a-prepared-bkit-environment`, applied as D34, with the live test in `design-retest-2.md`.
- **Q-H. May the pre-push hook also block a push of a fenced branch on a cloud machine?** Owner: "Block it". Decision `1293-pre-push-hook-blocks-a-replaced-cloud-worker`, applied as D35. The exact hook and template change stays listed under the plan's `Sensitive-file changes` for the owner's approval in the plan.

**Settled assumptions:**

- **Q-E. A woken session reads an answer pushed while it waited, so the plan needs no probe for it.** Measured on every host: a woken Claude session rebased onto commit `259b36317` and quoted its code `heron-42` in `2dbd923d3` (`design-retest-1.md`). A woken Codex session fast-forwarded onto `db6263bcd`, read the code `pelican-73` and pushed `6ec6287ba` (`design-retest-2.md`). The Cursor agent read such an answer (`design-spike.md` C11). Step: 3. Evidence: `design-retest-1.md`, `design-retest-2.md`, `design-spike.md` C11; an owner answer overrides it.
- **Q-F. A reclaimed Claude session's resume time is measured during the first managed cloud run, with no separate probe.** The design is correct either way, because the engine fast-forwards onto the branch first and a replacement session resumes from it. Only the time cost is unknown (`design-spike.md` C13). Step: 5. Evidence: [settled questions](design-settled-1.md), `ladder:cost`. The answer changes no design element, so a separate probe would spend hours of waiting on a time-only figure; an owner answer overrides it.

**Dependencies and probes:**

- **Blockers:** #1365 (one proven `bkit` environment per host, the pinned `write-good` and the IDs in `bkit.cloud.environments`), #924 with its plans #936, #937 and #938 (the landing resolver, the local start base and the local ship), #1073 (the installed manager, its `active` marker and run-setting header), and #1300 (`bkit decisions apply --by=manager` and the reader that matches an `active` line to the FID; open, milestone v6.4). #1355's watcher is not a blocker: `bkit branches follow` runs from #1073's background watcher, and #1355 can call it later.
- **Prerequisites outside this design's scope:**
  - #1365 creates and proves the environments, pins `write-good`, records the IDs and documents the setup per host (D34). **If** #1365 shows that a host's prepared environment does not run bkit's hooks and push checks → that host stays on local builds.
  - Claude: the Claude GitHub App on the repo.
  - Codex: the GitHub app `ChatGPT Codex Connector` given access to the repo.
  - Cursor: GitHub connected to Cursor.
- **Probes in the plan's first task.** Each probe runs in the host's prepared environment, and the first live run on each host starts from a local `dev` that is ahead of GitHub's (D33). Start, wake, the branch push and reading a pushed answer are measured on all three hosts (host matrix, Q-E), so no probe repeats them.
  - Claude (WS-13): `RemoteTrigger` from the CLI and in permission modes stricter than bypass, and running the saved task again with a changed prompt. **If** either fails → the next start route in D32.
  - Claude (WS-13): whether `list_runs` lists the run that a `claude -p --cloud` wake began, for the ended-session rule (F5 step 3). The wake's JSON reply carries a session id and URL but no run id (`design-spike.md` C10). **If** it does not → Claude workers use `heartbeat` rows, and a Claude worker that stops without a row on its branch and without a stop-check comment shows only as silence.
  - Codex (WS-15): whether the manager can read a session's state from a script, as the second signal before a fence and for the ended-session rule. **If** it cannot → the same `heartbeat` and silence fallback.
  - Cursor (WS-1): that `GET /v1/environments` takes a `repo` filter and lists the recorded environment, and that an agent started with explicit `repos` and no `env.name` ran in the recorded environment when more than one could match, and how to tell. **If** that cannot be shown → Cursor is handled as a host with no recorded environment.
  - Each host: whether, after the worker checks out `feat/{FID}`, the host uses that branch's hooks, skills and dependencies (F3 step 1). The setup check stops a worker whose push checks cannot run either way.
  - Each host: several sessions at once. **If** the host refuses a start → it counts as "no cloud slot".
  - Each host: the REST pull lookup with `head={owner}:{branch}` through the host's network, and the time a `heartbeat` push takes.
  - Each host: the worker posts the stop-check comment from its cloud machine while its push is refused (§ Components / Flows **Stop-check comment**). The engine's GitHub comment call uses REST (`postComment`, `tracker.ts:588`), which the Claude proxy is expected to allow, but no live test has posted a comment from a cloud machine. Record which account the comment is posted as, because the author check depends on it.
- **Stopping a session:** stopping a Claude or Codex session is not tested (`design-retest-1.md`, `design-retest-2.md`). The fence does not depend on it (D13). An unstopped session stops at its next fetch or push.
- **Waking after a reclaimed machine:** not tested on any host (C13). Q-F measures the time during the first managed run, and a replacement session started from the branch covers a session that cannot resume (F4 step 10).

**Risks:**

- **Command time limits:** the cloud's 10-minute cap on a foreground command bounds each push. The checks above the gate line plus `bkit:gate:min` took 100 s in the Claude cloud once the environment was set up (`design-spike.md` C16), but a consumer's may take longer. A push that times out between steps is carried by the next push, up to 3 in a row (D9). A pause or close push that times out fails the step, which the manager sees. The remedy for a slow consumer gate is `BASH_DEFAULT_TIMEOUT_MS` and `BASH_MAX_TIMEOUT_MS` on the Claude environment (`cloud.md`). Long build gates must run as background commands, and the worker must not end a turn while one is still running.
- **Host environment drift:** the push checks depend on tools the host environment installs. A tool that drifts to a new version (as the unpinned vale package did) turns every step push red. The first-step setup check catches a missing tool, not a changed one, so the pinned versions live in the environment's setup (#1365).
- **Prepared environments are assumed:** this design assumes that a prepared environment removes the limits the live tests met: missing tools, no pre-push hook, the unpinned `write-good` package and Codex's agent hooks not running (D34). Codex's route to its agent hooks, a machine policy file that its docs do not say a cloud session reads, is the least certain (#1365). A host that #1365 fails stays on local builds.
- **Research-preview start route:** `RemoteTrigger` and saved tasks are a research preview, so their behaviour, limits and API may change without notice. A break shows as a refused start (no cloud slot), and the next route in D32 applies. P-1 ships its first cloud host on Claude, so **if** WS-13 shows that no route in D32 starts a session → P-1's deliverable has no supported host, and the plan goes back to the owner (`Scope discipline`).
- **Cursor's environment at the start:** The start cannot name the environment beside explicit `repos`, so Cursor selects it by its own order: a personal saved environment, then a team saved environment, then `.cursor/environment.json`. A personal or team environment other than the recorded one could win. **If** WS-1 cannot show that the agent ran in the recorded environment → Cursor runs local builds only, and P-3 goes back to the owner (`Scope discipline`).
- **GraphQL refused in the Claude cloud:** `gh pr` and `gh issue` get a 403 there. Tracker writes fall back to the tracker MCP (`tracker.done: false`). Board writes stay best-effort, and the manager sets the board status at landing. `bkit ci wip-push` must use REST, or it reads every push as "PR unknown" and runs the full gate.
- **Every reader of the `active` marker:** the plan must list each reader and decide which ones honour the branch binding (`Contract changes`). Known readers: `bkit decisions answers`, § Managed-run ask-point authority, `isManagedRun` (`.bkit/core/engine/commands/lib.ts:1225`, called by `bkit workflows fail` at `workflows.ts:792`, which honours the branch binding per D23), and the hooks' `guardManaged` (`.bkit/core/hooks/guardrails-context.js:42`) and `retryManagedDirs`. The hooks probably need no change, because a cloud build runs under a live workflow lock, so the guard already treats it as a workflow.
- **The landing queue at scale:** each cloud landing takes this machine's `tests` lock for its pre-land check, and each takeover takes a local build slot. With many cloud builds, landing rather than quota becomes the limit. Builds started from an older local `dev` also conflict more often as `dev` moves.
- **Derived artifacts at landing:** in this repo every engine change rebuilds `dist/` and the capability register, so two parallel engine builds almost always conflict on them. Whether the local ship's conflict step rebuilds them, rather than merging their text, is #938's to settle. If it does not, Q6 takeovers rise.
- **Engine version skew:** a cloud worker runs the engine from the local `dev` it was cut from, while the manager may already run a newer one. `follow` reads a small, stable set of rows (`step-done`, `owner-pause`, `decision-answer`, `cloud-gap`, `cloud-handoff`, `heartbeat`, `workflow-done`, `workflow-failed`), writes an `unreadable` line for an unknown `schema` or type with a `[bkit-branches]` line, and gets a contract test.
- **Platform gap:** cloud machines run Linux and this machine runs macOS. A platform-specific failure can pass the cloud gates and the pre-land check, and surface only on the owner's batch push. Accepted.
- **Orphan branches:** a manager crash between landing and deletion, or a delete that fails twice, leaves an `origin/feat/*` head that holds every intermediate step commit. The run-start sweep (F1 step 9) lists and removes them.
- **Concurrency caps:** each Cursor plan caps how many cloud agents run at once, and saved-task starts are capped per hour. Several sessions at once is not tested on any host. A refused start counts as "no cloud slot", and the build waits for a local or cloud slot.
- **Private pauses depend on the worker's judgement:** the engine cannot tell that a question describes a security weakness. Marking it private is the worker's call, as it is for local workers today (goal **Agents mean well**).
- **Report file shape:** this design owns the report file's format (D27). If #1352 later adds a `bkit manage` family, it reads this format or replaces it in its own change. A contract test pins the line shape.
- **Silence threshold:** the 45-minute default for `--silent-after` is a starting value, not a measurement. The first managed cloud runs should check it against real step lengths, and #1355 may later supply the value.

## Suggested Workstreams

### WS-1: Cursor probes

#### Scope

The Cursor probes that are still unproven (§ Risks & Open Questions **Probes in the plan's first task**), run in the recorded Cursor `bkit` environment from #1365, from a local `dev` that is ahead of GitHub's (D33), before any code depends on them:

- That `GET /v1/environments` takes a `repo` filter and lists the saved environments the key can access, including the recorded one (from a summary of the endpoints page, not yet confirmed live).
- That an agent started with explicit `repos` and no `env.name` ran in the recorded environment when more than one saved environment could match, and how the manager can tell. **If** that cannot be shown → record that Cursor is handled as a host with no recorded environment, and stop for the owner (§ Risks & Open Questions **Cursor's environment at the start**).
- Whether the agent uses `feat/{FID}`'s hooks, skills and dependencies after it works on that branch.
- Several agents at once, and how a refused start reads.
- On Cursor: the REST pull lookup `gh api 'repos/{owner}/{repo}/pulls?head={owner}:{branch}&state=open'` through the host's network, and the time a `heartbeat` push takes.
- Cursor run status through Cloud Agents API v1 as the second signal before a fence (F5 step 3).
- On Cursor: the stop-check comment posted from the cloud machine while its push is refused, and the account it is posted as (§ Components / Flows **Stop-check comment**).
- Record each result, and any change it forces to WS-9 or to the shared route, before WS-9 starts.

#### Requires

[]

#### Rationale

Chronological boundary: the host matrix marks these cells as facts the plan's first task checks live before any code depends on them. They touch no repo file and gate the Cursor adapter work.

### WS-2: Binding contract, route resolver and exit codes

#### Scope

The engine contract every other workstream reads (§ Data Model, D2, D3, D13, D21):

- New status row types: engine-only `manage-bound` (`workflow`, `parent`, `host`, `baseSha`, `at`), `manage-handover` (`reason` enum `silent` | `cloud-gap` | `handoff` | `private-pause` | `conflict` | `pre-land-check` | `quota` | `run-end`), `cloud-handoff` (`step`, `handoff`: `manager` | `owner`, public-safe `message`), `heartbeat` (`step`, `gate`), and the ordinary `cloud-gap` type (`step`, `missing`). `bkit status row` keeps refusing the `manage-` prefix and refuses the new engine-only types.
- New `workflow-done` fields `pushed: true`, `runtime` and `host` beside `ending: held`, and the `engine-action` value `push` with `ref`.
- Binding reader: an FID is bound when an `active` marker lists it, or, on a non-`LOCAL` runtime only, when the branch's newest `manage-bound` row has no later build `workflow-done` / `workflow-failed` row and no `manage-handover` row. Wired into `bkit decisions answers`, § Managed-run ask-point authority, and `isManagedRun` (`.bkit/core/engine/commands/lib.ts:1225`, so `bkit workflows fail` hands off on a cloud worker). Built on #1300's FID-matching reader and `--by=manager`.
- `Contract changes` sweep of every `active` marker reader, including the hooks' `guardManaged` (`.bkit/core/hooks/guardrails-context.js:42`) and `retryManagedDirs`, with a recorded decision per reader.
- `landingPush` key on #936's `landing` resolver in `bkit status route`: `none`, `branch`, `fenced` (exits with the fenced code), `pr`. A branch that never held a `manage-bound` row keeps today's `local` to `pr` warning.
- Two new exit codes, fenced and push-failed, distinct from the generic plain-push `8`, and the classifier that reads git's `[rejected]` with `(fetch first)` / `(non-fast-forward)`.

#### Requires

[]

#### Rationale

Domain boundary: the row schema, the binding rule and the resolver are the one shared contract between the worker side, the manager side and the hook. Every engine workstream reads it, so it lands first.

### WS-3: Bound branch provisioning

#### Scope

`bkit worktrees setup --cloud-for={PARENT_FID}` on this machine (F2 step 2, Components row): cut `feat/{FID}` from local `dev`, refuse unless the run's `active` marker lists the FID, append `manage-bound` with `baseSha` = the local `dev` tip, commit with ` bkit [skip ci]`, push plain through `bkit branches push --mode=plain`, and refuse when `origin/feat/{FID}` already exists with other commits (a resume uses `follow`).

#### Requires

[WS-2]

#### Rationale

Organisational boundary: the only manager-side writer that opens a binding. It extends one existing verb, and both the worker route and the manager dispatch depend on its output.

### WS-4: Cloud worker branch route: clone adoption, step pushes and the fence stop

#### Scope

The worker-side engine path that resolves `landingPush: branch` (F3 steps 1 to 6, D9, D13, D22, D25):

- Clone adoption in build Step 2 (`bkit worktrees setup` adopt mode and `.bkit/core/workflows/bkit-build.md`): check out `feat/{FID}` first, from a host-made `claude/...` branch, `main` or `work`, then fetch `origin/dev`, unshallow and point `refs/heads/dev` at the open binding's `baseSha` with the commands and order in F3 step 1, then the setup check (vale, the husky pre-push hook, the `bkit` binary). A failed setup check tries to push `cloud-gap` through the full hook and stops, with no hook exception.
- `steps finish` in the branch route: append ` bkit [skip ci]`, fetch `origin/feat/{FID}` by its full refspec (F3 step 1), stop with the fenced code when it holds `manage-handover`, then push plain. Record an `engine-action` `push` row.
- Push failure classes: fenced (stop, fenced code), transient between steps (warn, next push carries it, at most 3 in a row), permanent or third consecutive (stop, push-failed code). A failed pause or close push fails the step. No force-push, PR, merge or pull, and no retry after a non-fast-forward refusal.
- `bkit branches fast-forward` in the branch route, run on resume before `decisions check`: after moving, stop with the fenced code when the new head holds `manage-handover`, with one `[bkit-branches]` line.
- The worker's own `cloud-gap` stop for a check it cannot run (F3 step 7, Q8), without the Failure Path.
- `[bkit-steps]` log lines (fenced, failed with class and cause, stop after 3).
- Success criterion 6: the change set seen by `tests.ts`, `challenge.ts`, `review.ts`, `branches.ts` and `context.ts` holds only the build's own commits, with `featureBase` unchanged.

#### Requires

[WS-2]

#### Rationale

Domain boundary: everything the cloud worker's engine does to keep the branch current and honour the fence. It is one code path (adopt, then push per step) owned by the build workflow and `steps`.

### WS-5: Cloud worker branch route: pauses, hand-offs, heartbeats and close

#### Scope

The worker-side events that end or park a turn (F3 steps 8 and 9, F4 steps 1 to 3 and 8 to 9, D5, D14, D23, D28):

- Decision Pause in the branch route: commit and push the decision file, post the non-private question to the tracker through `steps finish --post` and the tracker adapter, record `engine-action` rows, end the turn waiting. When GraphQL is refused, tracker writes fall back to the tracker MCP (`tracker.done: false`).
- Private pause: push only the `owner-pause` row with the neutral line "Decision pending, told privately", post that same line, and stop.
- Cloud-side `decisions answers` in subagents accepting `by: manager` through the open `manage-bound` row.
- `bkit workflows fail` on a managed hand-off (exit 8): commit and push a `cloud-handoff` row with a public-safe `message`, never the raw gate log, then stop. `[bkit-workflows]` line.
- `heartbeat` row pushed before a gate starts as a background command on a host whose session state the manager cannot read.
- The stop-check comment at every stop that § Components / Flows **Stop-check comment** names (setup check or `cloud-gap`, push-failed, hand-off): posted through `postForVerb` with `purpose: "attention"` after the push attempt, whether or not the push went through. It holds the one fixed line and no state, and a fenced stop posts nothing.
- Build close: `workflow-done` with `ending: held`, `pushed: true`, `runtime`, `host`. The `.bkit/stats.jsonl` `outcome` row gains `runtime` (`LOCAL` | `CLOUD_CLAUDE` | `CLOUD_CODEX` | `CLOUD_CURSOR`) and a cloud close writes `time.split.idle: null`, so `bkit stats` keeps cloud and local builds apart.

#### Requires

[WS-2, WS-4]

#### Rationale

Domain boundary: the pause, hand-off and close paths of the build workflow, which reuse WS-4's push mechanics but change different engine verbs (`decisions`, `workflows fail`, build close, `stats`).

### WS-6: Work-in-progress pre-push gate

#### Scope

F7, D10, D12 and D35:

- `bkit ci wip-push`: exit 0 only when every pushed ref is the checked-out `feat/*` branch, the last pushed commit carries a skip token, no open PR exists (REST `head={owner}:{branch}` lookup) and the branch holds an open binding. Fail closed to the full gate with one `[bkit-ci]` line naming why. On a non-`LOCAL` runtime, exit with the fenced code when the pushed head holds `manage-handover` (D35, listed under the plan's `Sensitive-file changes`).
- `.husky/pre-push` and `.bkit/templates/.husky/pre-push`: swap only the final gate line to `bkit ci push-gate --gate=bkit:gate:min`, block a fenced push with the fence reason, keep `MIN_PUSH=0` and every check above the gate line. Refresh bkit's adopted root copy byte-identical to the template.
- `docs/deployments.md` pre-push checklist line for `bkit ci wip-push`.
- Live check of the whole pre-push hook with `bkit ci wip-push` on Claude. WS-16 and WS-9 repeat it on Codex and Cursor.

#### Requires

[WS-2, WS-13]

#### Rationale

Organisational boundary: a sensitive-file change (the hook and its copy-and-own template) listed under the plan's `Sensitive-file changes` for the owner's approval of the exact edit (D35). It reads the binding and fence contract but no worker or manager verb.

### WS-7: Branch follower and run report file

#### Scope

`bkit branches follow --parent={PARENT_FID} --silent-after={MINUTES}` and the report file (§ Data Model **Run report file**, F5 steps 1 to 2, F8 restart, D15, D24, D27):

- One `git fetch` for every bound cloud branch, a fast-forward of each `.worktrees/{FID}`, no merge or rebase. Diverged branches are reported, never repaired.
- `<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl`: the line format, every `kind` (`step-done`, `pause-open`, `pause-answered`, `cloud-gap`, `handoff`, `failed`, `done`, `diverged`, `silent`, `fetch-failed`, `check`, `unreadable`, `nudge`, `warning`), the `(fid, kind, rowAt)`, `(fid, kind, head)` and `(fid, kind, commentId)` keys for safe re-runs, and stdout printing for the watcher.
- The stop-check read on GitHub (§ Components / Flows **Stop-check comment**): a new whole-repo REST reader in the tracker adapter, one request per tick and only while a bound worker has pushed nothing since the last tick, and the new author write-access check. Each counting comment becomes a `check` line. A failed read logs one `[bkit-branches]` line.
- Silence clock: newest of worker push, manager push and wake; frozen while a pause is open or fetches fail; `--silent-after` default 45 minutes; `--nudged={FID}` nudge lines.
- Restart discovery from `.worktrees/*` checkouts whose `manage-bound` row names the parent.
- Version-skew handling: the stable row set it reads, an `unreadable` line with a `[bkit-branches]` line for an unknown `schema` or type, and a contract test pinning the line shape.
- `[bkit-branches]` lines for a failed fetch, a diverged checkout and an unreadable row.

#### Requires

[WS-2]

#### Rationale

Domain boundary: the manager's only read path from the branches, and the one private file this design owns. It is a new verb on an existing noun with its own contract test.

### WS-8: Fence, remote branch delete and orphan sweep

#### Scope

The manager-side engine writers that close a binding or clean up after it (F5 steps 5 and 6, F6 step 4, F1 step 9, D13, D16):

- `bkit workflows handover --fence --reason=...`: append and push `manage-handover` plain; on a non-fast-forward refusal fetch, fast-forward `.worktrees/{FID}` and retry at most 3 times; `[bkit-workflows]` lines for pushed, retried and given up.
- `bkit worktrees remove`: delete `origin/feat/{FID}` at its proved landed tip from this machine, log each delete and refusal under `[bkit-worktrees]`, retry a failed delete once.
- Orphan sweep candidates: every `origin/feat/*` head whose FID already landed on local `dev` with no open PR, each logged under `[bkit-worktrees]`, removed through `bkit worktrees remove`.

#### Requires

[WS-2]

#### Rationale

Domain boundary: the single-writer guarantee (`826-single-active-publisher`) and branch lifecycle on this machine. These verbs write the fence the worker-side and hook workstreams read.

### WS-9: Cursor host adapter

#### Scope

Cursor Cloud Agents API v1 through the `api.cursor.com` egress owner (`.bkit/core/engine/shared/egress.ts`), with `BKIT_CURSOR_API_KEY` (D17, D26, D34, F1 step 4, F2 step 3, F5 steps 3 and 5):

- Start: `POST /v1/agents` with `repos[0].startingRef=feat/{FID}`, `workOnCurrentBranch: true`, `autoCreatePR: false`, and no `env.name`, because the API does not allow it beside explicit `repos`. A refused start (plan concurrency cap) is reported as "no cloud slot".
- Wake and nudge: `POST /v1/agents/{id}/runs`. Stop: `.../runs/{runId}/cancel`. Run status as the second signal of life, and for the ended-session rule in F5 step 3, which needs the `run.id` that each start and follow-up returns.
- Setup check, at run start and before each start: the recorded `cursor` ID exists, `GET /v1/repositories` lists the repo, and `GET /v1/environments` with the `repo` filter lists the recorded environment for it, as WS-1 confirms the call. A failure is handled as an unsupported host, and WS-11's run-start checks call it.
- Manager F1 and F2 branches for Cursor in `.bkit/core/workflows/bkit-manage.md`, and the host matrix Cursor verdict.
- `.bkit/core/.bkit/cloud.md` Cursor rows: the start, wake and stop. The Cursor environment setup is #1365's.
- Live check of the whole pre-push hook with `bkit ci wip-push` on Cursor.
- `docs/capabilities.md` row update for the Cursor egress owner.

#### Requires

[WS-1, WS-10, WS-12]

#### Rationale

Organisational boundary: one host's external API, owned by the egress module, with its own account prerequisites. It plugs into the manager workflow and docs that WS-10 and WS-12 ship.

### WS-10: Manager workflow for cloud workers

#### Scope

`.bkit/core/workflows/bkit-manage.md` (with its index row in `.bkit/core/.bkit/workflows.md`) and the manager's run journal:

- Run-setting header: `Parallel builds` renamed `Local builds` with the same meaning and default (D30), `Cloud builds: 0`, cloud-only runs, blocked cloud builds holding no slot.
- F1 and F2 branches for Claude, the first host, and the host matrix Claude verdict. Each host's start, wake, state and stop sit behind the same steps, so that WS-16 and WS-9 add a host without changing them.
- F1 run start: host verdict per the host matrix and the Q9 warn-once (cloud-only run stops), a host with no recorded environment handled the same way (D34), the PR-landing branch (Q7: cloud builds open their PR as today), invoking WS-11's checks and the orphan sweep.
- F2 dispatch: cloud-fitness judgement from the plan (Q8, D8), `setup --cloud-for`, start through the host adapter in the recorded environment with the `/bkit-build #{N} landing=local` brief plus the #1073 worker lines, which name `feat/{FID}` as the branch to check out first, notes line per worker (FID, host, session id, URL), cloud slot accounting.
- F4 answers: read the decision file in `.worktrees/{FID}`, record with `bkit decisions apply --by=manager` or `--by=owner` through the Allow prompt, commit with ` bkit [skip ci]`, push plain, wake, restart the silence clock; replacement session when a woken one cannot resume.
- F5 takeover: the `check` line handled as § Components / Flows **Stop-check comment** says, then the ended-session rule of F5 step 3 (reason `cloud-gap`) where the host reports session state, with silence as the last fallback, nudges up to `Unsticks per issue` recorded with `follow --nudged`, the second signal before a fence, every fence trigger, fence then local worker on `.worktrees/{FID}` with one local slot (Q6), the procedure when fence retries are spent.
- F6 landing through the local ship (#938) and `bkit worktrees remove`, with the cloud slot freed, the board status set at landing (board writes from the cloud are best-effort), and a remote delete that still fails reported in the manager chat for the next run-start sweep.
- F8: fence every bound worker at run end (`run-end`) before removing the `active` marker, fence at the 90% weekly mark (`quota`, D7) and start no new build, restart from notes, branches and the report file; every owner alert names host and session URL.
- Report-file `kind` to manager action table, followed as written.

#### Requires

[WS-3, WS-4, WS-5, WS-7, WS-8, WS-11, WS-14]

#### Rationale

Organisational boundary: the manager's prose procedure, which sequences the engine verbs. It is the integration point and the last code-path change before the docs sweep.

### WS-11: Run-start checks

#### Scope

F1 steps 4 to 8 as `.bkit/core/engine/checks/before/` advisories or manager run-start listing, each with its fix inline (`Advisories self-contained`):

- The host's ID in `bkit.cloud.environments`: none recorded is handled as an unsupported host, with the fix inline (D34).
- Consumer CI check: list `.github/workflows/` files that start on `create` or `delete`, warn once naming each file and trigger (D19).
- `.husky/pre-push` copy missing the `bkit ci wip-push` line: warn once with the template line block (#924's stale-copy advisory pattern).
- Push protection read through `gh api repos/{owner}/{repo}` (`security_and_analysis.secret_scanning_push_protection.status`, and `visibility`), with the outcome D31 sets: no cloud builds in a public repo, or one whose visibility cannot be read, and one warning in a private repo.
- Each warning written as a `warning` line in the run's report file.

#### Requires

[WS-6, WS-7]

#### Rationale

Domain boundary: deterministic checks with one right answer (goal **Engine over agents**) that the manager calls once per run. They read the hook line and the report file format but change neither.

### WS-12: Docs, rules and decision rows

#### Scope

The doc and rule surfaces the build changes (§ Architecture **Doc and rule surfaces**), each in the same change as its code:

- `.agents/rules.md` § Git, CI & Merges **Code commits** exception for work-in-progress pushes of a bound branch (Q5, D12), through `pnpm instructions:show`, the dry-run report and `pnpm instructions:sync`.
- `.bkit/core/.bkit/workflows.md`: § Publish resolution (as #936 rewrites it) with `landingPush`, § Managed-run ask-point authority's branch binding, new § Cloud workers.
- `.bkit/core/.bkit/cloud.md`: host rows (Claude supported in its recorded environment, Antigravity and OpenCode unsupported with their recorded reasons per D34 and § Out of Scope; the Codex and Cursor rows are WS-16's and WS-9's), and `claude --remote` to `claude --cloud` at line 296 (D18). The Claude rows cover the start and wake, the saved task and its token, the claude.ai account prerequisites, and the `BASH_DEFAULT_TIMEOUT_MS` / `BASH_MAX_TIMEOUT_MS` remedy. The per-host environment setup is #1365's.
- `.bkit/core/.bkit/providers.md` § Runtime environment.
- `docs/security.md` § Trust boundaries row for cloud workers and § Supply-Chain note on `[skip ci]` feature pushes, including the intermediate-commit exposure.
- `docs/observability.md` § Signals and alerts rows (report file, fence, `wip-push`, run-start warnings) and § Log Format grep patterns for the new `[bkit-branches]`, `[bkit-ci]`, `[bkit-steps]`, `[bkit-workflows]` and `[bkit-worktrees]` lines.
- `.bkit/core/.bkit/trackers.md` (the `###### bkit:generated` row at line 220) and the `GENERATED_MARKER` comment (`tracker.ts:432`): generated comments stay out of agent context, and `follow`'s stop-check read is the one engine reader of the stop-check line. `docs/observability.md` § Signals and alerts gets the stop-check comment and the `check` line.
- `docs/decisions.jsonl` rows replacing #924's "Local runs only" constraint and the `924-one-landing-setting-replaces-publish` line on cloud runs (D20).
- `Install to mirror` re-render once at the end.

#### Requires

[WS-4, WS-5, WS-6, WS-7, WS-8, WS-10]

#### Rationale

Organisational boundary: the shared-wording sync and the doc owners differ from the engine owners, and each doc states the behaviour the engine and manager workstreams ship.

### WS-13: Claude probes

#### Scope

The Claude probes that are still unproven (§ Risks & Open Questions **Probes in the plan's first task**), run in the recorded Claude `bkit` environment from #1365, from a local `dev` that is ahead of GitHub's (D33). The start, the GitHub clone with nothing uploaded, the wake and reading a pushed answer are measured (`design-retest-1.md`), so they are not probed again:

- `RemoteTrigger` from the CLI and in permission modes stricter than bypass, and running the saved task again with a changed prompt. **If** either fails → the web request to the same saved task with its token (D32), then local builds.
- Whether `list_runs` lists the run that a `claude -p --cloud` wake began, for the ended-session rule (F5 step 3).
- Whether the session uses `feat/{FID}`'s hooks, skills and dependencies after the worker checks it out.
- How to stop a Claude cloud session, and several sessions at once.
- On Claude: the REST pull lookup through the proxy and the `heartbeat` push time.
- On Claude: the stop-check comment posted from the cloud machine through the proxy while its push is refused, and the account it is posted as (§ Components / Flows **Stop-check comment**).
- Record each result, and any change it forces to a later workstream, before WS-6 and WS-14 start.

#### Requires

[]

#### Rationale

Chronological boundary: these cells are `Probe` in the host matrix, and their results decide which start route and which ended-session signal WS-14 builds. The pull lookup also gates the hook work in WS-6.

### WS-14: Claude host adapter

#### Scope

Built on the `RemoteTrigger` route (D32), as WS-13 confirms it (D17, D34, Q-F):

- Start: one saved cloud task per repo, created in the recorded `claude` environment only when the repo has none. Before each `run`, update its prompt with the build's issue and `feat/{FID}`, and clear its connectors with `clear_mcp_connections: true`. The saved prompt tells the worker to check out `feat/{FID}` first and read the workflow from there.
- Fallbacks in the D32 order: the web request to the same saved task with its token, then local builds.
- Wake and nudge through `claude -p "<message>" --cloud <session-id> --output-format json`.
- State: `worker_status` from `list_runs` as the second signal, never `last_run.status`. The ended-session rule (F5 step 3) when WS-13 shows which run the newest wake began. Otherwise the Claude docs and manager branch state that a Claude worker which stops without a row on its branch and without a stop-check comment shows only as silence, and Claude workers push `heartbeat` rows.
- Stop where WS-13 shows the host allows it.
- Q-F: measure a reclaimed session's resume time during the first managed Claude cloud run.
- **If** WS-13 shows that neither `RemoteTrigger` nor the web request starts a session from the manager's host and mode → record that Claude managers run local builds, with the sourced reason, and stop for the owner (§ Risks & Open Questions **Research-preview start route**).

#### Requires

[WS-13]

#### Rationale

Organisational boundary: one host's start, wake and stop, on a research-preview route with its own owner setup (a saved task and its token) and its own risk. WS-10 calls it as the first host, and WS-12 documents it.

### WS-15: Codex probes

#### Scope

The Codex probes that are still unproven (§ Risks & Open Questions **Probes in the plan's first task**), run in the recorded Codex `bkit` environment from #1365 (`codex exec --cloud --env <id> --json`), from a local `dev` that is ahead of GitHub's (D33). The start, the push, the wake and reading a pushed answer are measured (`design-retest-2.md`), so they are not probed again:

- Whether the manager can read a Codex session's state from a script, as the second signal before a fence and for the ended-session rule (F5 step 3), including which run the newest resume began.
- Whether the session uses `feat/{FID}`'s hooks, skills and dependencies after the worker checks it out.
- How to stop a Codex cloud session, and several sessions at once.
- On Codex: the REST pull lookup through the host's network and the `heartbeat` push time.
- On Codex: the stop-check comment posted from the cloud machine while its push is refused, and the account it is posted as (§ Components / Flows **Stop-check comment**).

#### Requires

[]

#### Rationale

Chronological boundary: these cells are `Probe` in the host matrix, and their results decide which state signal and stop WS-16 builds.

### WS-16: Codex host adapter

#### Scope

Built on the Codex CLI's cloud commands (D17, D34):

- Start: `codex exec --cloud --env <id> --json "<brief>"` with the recorded `codex` ID, and the thread id from the `thread.started` line kept in the manager notes. The brief names `feat/{FID}` as the branch to fetch and check out first, because a Codex session starts on a branch named `work` (C12).
- Wake and nudge: `codex exec resume --cloud --json <thread-id> "<message>"`.
- State and the ended-session rule (F5 step 3) as WS-15 shows. Otherwise the Codex docs and manager branch state that a Codex worker which stops without a row on its branch and without a stop-check comment shows only as silence, and Codex workers push `heartbeat` rows.
- Stop where WS-15 shows the host allows it.
- Fix text for a refused Codex push that names the GitHub app `ChatGPT Codex Connector` and its access to the repo, because the 403 names the owner's login, not the app (`design-retest-2.md`).
- Manager F1 and F2 branches for Codex in `.bkit/core/workflows/bkit-manage.md`, and the host matrix Codex verdict.
- `.bkit/core/.bkit/cloud.md` Codex rows: the start, the wake and the GitHub app access. The Codex environment setup is #1365's.
- Live check of the whole pre-push hook with `bkit ci wip-push` on Codex.

#### Requires

[WS-10, WS-12, WS-15]

#### Rationale

Organisational boundary: one host's start, wake and stop through its own CLI, with its own owner setup (the GitHub app's access to the repo). It plugs into the manager workflow and docs that WS-10 and WS-12 ship.

## Suggested Plans

### P-1: Cloud build workers on Claude that land on local dev

#### Deliverable

A managed run with `Cloud builds: N` starts cloud-ready builds on Claude cloud sessions, bound to `feat/{FID}`, through `RemoteTrigger` on the repo's one saved task in the recorded Claude `bkit` environment, with the web request to the same task as the fallback. The manager follows their branches into the run's report file, answers their pauses on the branch, fences and takes over silent, gapped or handed-off workers, and lands finished builds on local `dev` through the local ship, with no PR and no Actions run. Codex and Cursor get the Q9 warning until P-2 and P-3 land, every host with no recorded environment gets it too, and `Cloud builds: 0` behaves as today. **If** WS-13 shows that neither start route starts a session from the manager's host and mode → the plan goes back to the owner (§ Risks & Open Questions **Research-preview start route**). External blockers: #1365, #924 with #936, #937 and #938, #1073 and #1300.

#### Covers

[WS-2, WS-3, WS-4, WS-5, WS-6, WS-7, WS-8, WS-10, WS-11, WS-12, WS-13, WS-14]

#### Requires

[]

### P-2: Codex cloud build workers

#### Deliverable

A Codex manager starts cloud build workers with `codex exec --cloud --env <id> --json` in the recorded Codex `bkit` environment, wakes them with `codex exec resume --cloud --json`, and fences them. **If** #1365 shows that the Codex environment does not run bkit's hooks and push checks → this plan is not started, and Codex managers keep local builds (D34). External blockers: #1365.

#### Covers

[WS-15, WS-16]

#### Requires

[P-1]

### P-3: Cursor cloud build workers

#### Deliverable

A Cursor manager starts cloud build workers through Cloud Agents API v1, after checking that the recorded Cursor `bkit` environment is listed for the repo, so Cursor selects it and no worker runs in the host's default environment, and wakes, stops and fences them. **If** WS-1 cannot show that an agent ran in the recorded environment → the plan goes back to the owner (§ Risks & Open Questions **Cursor's environment at the start**). External blockers: #1365.

#### Covers

[WS-1, WS-9]

#### Requires

[P-1]
