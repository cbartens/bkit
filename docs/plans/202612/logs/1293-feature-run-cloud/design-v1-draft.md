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

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (Q10 = A). Each changed part has a `Decisions` row (D-AS1 to D-AS5).

### Narrative

The owner starts a managed run with one limit for local builds and another for cloud builds. Builds the manager judges cloud-ready run on the host's cloud machines, so more of the queue moves at once than this machine could test, and the owner answers their questions in the manager's chat, as for any build. Finished code arrives on local `dev` like any other build, and the owner still pushes `dev` once per batch.

### Success Criteria

1. One setting limits local builds and another limits cloud builds. Local only, cloud only and both work. The cloud limit is 0 by default, and a run with it at 0 behaves as it does today.
2. With local landing, cloud builds leave no PR and no Actions run in a repo whose CI starts only on `push` and `pull_request` events, `origin/dev` is unchanged, and every landed issue's code is on local `dev`.
3. A cloud worker's progress and its pause questions are on its branch, and its non-private questions are on the tracker, before anyone answers. The answer, the manager's or the owner's, is recorded on the branch, the worker is woken, and the build continues.
4. Landing a cloud build runs only the local ship's pre-land check on this machine (the affected tests plus static checks on the changed files), never the task-group gates or the full gate.
5. A cloud build that no longer fits local `dev`, stays silent past the unstick limit, or needs something the cloud lacks leaves local `dev` untouched, continues on the same branch with a local worker, and the old cloud session can no longer push to that branch.

### Key Edge Cases

- **The cloud machine is reclaimed during a pause:** everything was pushed before the turn ended, so the woken session, or a replacement session started from the branch, continues from the last pushed step.
- **A cloud worker goes silent:** the manager nudges it within the unstick limit (3 per issue), then fences the branch and a local worker continues from it. The silence clock does not run while a pause is open.
- **A takeover while the cloud session is still alive:** the fence commit makes the old session's next push fail as non-fast-forward, so only one writer remains (`826-single-active-publisher`).
- **A build needs something the cloud lacks:** the manager keeps it local from the start, or the worker records the gap and stops, and a local worker continues from the branch.
- **An owner-only pause on a cloud worker:** the owner answers in the manager's chat through the host's Allow prompt, the answer is recorded on the branch, and the worker is woken. Nobody has to open the cloud session.
- **A pause question must not be public:** the branch and the tracker get only a neutral line, and the build continues with a local worker, where the question stays in private files and the owner chat.
- **The run lands through PRs:** a cloud build opens its PR as it does today.
- **The host has no cloud agent the manager can start:** the manager warns once and runs local workers only, and a cloud-only run stops at the start with the reason.
- **Local `dev` moves while a cloud build runs:** the local ship's pre-land check tests the combined code, and a conflict that ship's own conflict step cannot resolve goes to a local worker.
- **The manager restarts:** it finds its cloud workers again from its notes (session ids) and their branches (binding rows).

### Process Sketch

- WHEN a build is cloud-ready and a cloud slot is free → THEN `feat/{FID}` is cut from local `dev`, bound to the run and pushed, and a cloud worker starts on it.
- WHEN the worker finishes a step → THEN the branch shows the step, and no CI starts.
- WHEN the worker needs a decision → THEN the question is on the branch and the tracker, the answer is recorded on the branch, and the worker is woken to continue.
- WHEN the worker goes silent, lacks something, or meets a private question → THEN the branch is fenced and a local worker continues from it.
- WHEN the build finishes → THEN it lands on local `dev` through the local ship, and the remote branch is deleted.
- WHEN it no longer merges or the pre-land check fails → THEN a local worker takes over the branch.
- WHEN weekly usage reaches 90% → THEN no new builds start, local or cloud.

## Out of Scope

- **Cloud design, plan and ship workers:** the owner settled builds only (Q1). Those phases stay on this machine, and ship lands the code.
- **Codex Cloud and Antigravity remote agents as cloud workers:** both CLIs can open a cloud session, but how to choose its starting branch, how to message it from outside, and whether bkit's hooks run there are not established (`719-codex-cloud-no-session-guard`, `.bkit/core/.bkit/cloud.md:31`). A worker whose guard hooks may not run, and whose code then lands with no PR review, would loosen security. Each gets a sourced row and the Q9 warning until a probe proves all three.
- **A self-hosted remote machine for OpenCode:** OpenCode has no vendor-hosted cloud agent. `opencode machine` manages machines the owner runs, which is a different design (bkit would provision and secure the machine).
- **A manager on one host starting cloud workers on another host:** each host's manager starts its own host's cloud agent, so switching hosts changes nothing the owner sees.
- **Running CI-only test lanes for a cloud build through `workflow_dispatch`:** that starts an Actions run, which success criterion 2 rules out. Builds that need such lanes stay local.
- **A repo-declared list of local-only gate scripts that the engine checks for cloud fitness:** the owner settled that the manager decides per issue, and the cloud worker's own gap report covers a wrong call (Q8).
- **A bkit batch-push command:** the owner pushes `dev` (#924, #715).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Separate local and cloud caps | `.bkit/core/workflows/bkit-manage.md` run-setting header (`Parallel builds: 3`, `1073-bkit-manage-non-step-workflow-on-existing-commands`) | EXTEND | Run settings live in the manager header with defaults. One more line, `Cloud builds: 0`. |
| Cut `feat/{FID}` from local `dev` and push it | `bkit worktrees setup` (local start base from #936) and `bkit branches push --mode=plain` (`.bkit/core/engine/commands/workflow/branches.ts:1178`) | EXTEND | Both exist. A `--cloud-for={PARENT_FID}` option on `setup` adds the binding row and the first plain push. |
| Run binding a cloud session can see | `<git-common>/bkit-outbox/manage/*/active`, read by `bkit decisions answers` and § Managed-run ask-point authority (`1300-manager-answers-honoured-only-in-bound-runs`) | EXTEND | The binding check gains a second source, an engine-only `manage-bound` row on the branch, read only on a cloud runtime. |
| "Push the branch, open no PR" landing route | `publishRoute` (`.bkit/core/engine/commands/workflow/status.ts:545`), replaced by #936's `landing` resolver | EXTEND | A third resolved value on the resolver #936 builds. No second resolver. |
| Per-step push with the skip marker | `steps finish` commit message suffix (`verboseCiLocal`, `steps.ts:2314-2318`) and `pushPlain` | EXTEND | Same suffix pattern, then the existing plain push. |
| Pause question on the branch and tracker before the answer | Decision Pause decision file (`.bkit/core/workflows/bkit-build.md:208`), `steps finish --post`, the tracker adapter and its `engine-action` rows | EXTEND | The file already exists before the ask. The branch route commits, pushes and posts it at the pause. |
| Lighter pre-push gate for these pushes | `.husky/pre-push` and `.bkit/templates/.husky/pre-push`, with the hook's shape checks `bkit ci min-push` and `bkit ci bookkeeping-push` | EXTEND | A sibling shape check, `bkit ci wip-push`, swaps only the final gate line. |
| Follow cloud branches into the run's report file | `bkit branches fast-forward`, `bkit status resume`, the run's `inbox.jsonl` (`260-worker-line-file-is-the-report`) | EXTEND | A `follow` verb on `bkit branches` reuses the fast-forward and status-fold code and writes the existing inbox line shape. No `bkit manage` noun (#1352 is undecided). |
| Record an answer for a cloud worker | `bkit decisions apply` (all `by` forms) in `.worktrees/{FID}` | EXTEND | The manager records it on its own machine, where the run is already bound, then pushes. |
| Wake, nudge and stop a cloud session | Host CLIs: `claude -p "<msg>" --cloud <id>`, `cursor-agent cloud send`, the Cursor follow-up endpoint | EXTEND | Host-native, per `Build on the host`. The message only wakes. |
| Fence before a takeover | `bkit workflows handover` (keeps a failed run's record on the branch) and the plain push's non-fast-forward refusal | EXTEND | Handover gains an engine-only `manage-handover` row. Plain pushes make the fence effective. |
| Cloud gap report | `.bkit/.unavailable` (`.bkit/core/.bkit/cloud.md:90`, `.agents/rules.md` **Cloud setup gaps**) and `bkit status row` | EXTEND | The worker records a `cloud-gap` row (not a reserved prefix) and stops. |
| Land a cloud build on local `dev` | #924 / #938 local ship, `pushToDev`'s scratch `.worktrees/_land-{FID}` checkout (`.bkit/core/engine/commands/land.ts`) | EXTEND | No new landing routine (issue constraint). The fetched `.worktrees/{FID}` looks like a held local build. |
| Delete the remote branch after landing | `bkit worktrees remove` ("delete its local and remote branch at their proved landed tips") | EXTEND | Runs on this machine, because the cloud proxy refuses branch deletions. |
| Run-start checks (host, consumer CI triggers, push protection) | `.bkit/core/engine/checks/before/` advisories and the manager's run-start listing | EXTEND | Advisory text with the fix inline (`Advisories self-contained`). |

## Architecture

**Baseline.** This design builds on its blockers: #924 with #936 (`workflows.landing` = `pr` | `local`, local start base), #937 and #938 (local ship on local `dev`), and #1073 (the installed `/bkit-manage`, its run-setting header, its `active` marker and `inbox.jsonl`). It adds no component outside those and the existing engine nouns. Every piece below traces to an `EXTEND` row in § Reuse & Prior Art.

**One data path.** A cloud session cannot read or write this disk. Git through GitHub is the only path between the two, so `origin/feat/{FID}` carries everything, in both directions:

- Worker to manager: step commits, `status.jsonl` rows and the decision file.
- Manager to worker: the binding row, recorded answers and the fence.
- The host channel (start, wake, stop) carries no state. Whatever a host message says, the branch decides (`260-worker-line-file-is-the-report`).
- Tracker comments are for people. The engine never parses them, so a repo with tracker `none` still works.

```mermaid
flowchart LR
    subgraph HERE["This machine"]
        MGR["Manager chat (/bkit-manage)"]
        WT[".worktrees/{FID} tracking checkout"]
        INBOX["run inbox.jsonl"]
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
    MGR -- "start / wake / stop (host CLI)" --> W
    W -- "per-step push, pause file" --> BR
    W -- "progress, non-private questions" --> TR
    BR -- "branches follow (fetch, fast-forward)" --> WT
    WT --> INBOX
    INBOX --> MGR
    WT --> SHIP
```

**Components and boundaries:**

<!-- prettier-ignore -->
| Component | Runs on | Owns | Must not |
| --- | --- | --- | --- |
| Manager dispatch (`bkit-manage.md` § Route and start workers) | This machine | Cloud-fitness judgement per issue, cloud slot accounting, the start sequence, the run-start checks | Start a cloud worker for an issue whose plan names a check the cloud cannot run, as far as the plan shows |
| `bkit worktrees setup --cloud-for={PARENT_FID}` | This machine | Cut `feat/{FID}` from local `dev`, refuse unless the run's `active` marker lists the FID, append the engine-only `manage-bound` row, commit it with ` bkit [skip ci]`, push plain | Push when `feat/{FID}` already exists on origin with other commits (a resume uses `follow`) |
| Branch landing route (`bkit status route`, #936 resolver) | Cloud worker | Resolve `landingPush: branch` when the runtime is not `LOCAL`, the resolved landing is `local`, and an open `manage-bound` row exists | Resolve `branch` from a token or setting alone. Without a binding row, today's rule stays: a cloud run turns `local` into `pr` with a warning |
| Engine pushes in the branch route (`steps finish`, Decision Pause, build close) | Cloud worker | Append ` bkit [skip ci]` to each step commit and push plain. Push the decision file and post the non-private question before the turn ends. Close as `ending: held`, `pushed: true` | Force-push. Open a PR. Retry after a non-fast-forward refusal, which means the branch was fenced |
| Binding reader (`bkit decisions answers`, § Managed-run ask-point authority) | Both | Treat the FID as bound when an `active` marker lists it, or, on a cloud runtime only, when the branch's newest `manage-bound` row has no later build `workflow-done` / `workflow-failed` row and no `manage-handover` row | Accept a branch binding on a `LOCAL` runtime, because landed rows reach local `dev` |
| `bkit ci wip-push` (called by `.husky/pre-push` and its template) | Both | Exit 0 only when every pushed ref is the checked-out `feat/*` branch, the last pushed commit carries a skip token, no open PR exists (REST lookup), and the branch holds an open binding | Set `MIN_PUSH`, or skip any check that runs before the gate line |
| `bkit branches follow --parent={PARENT_FID}` | This machine | One `git fetch` for every bound cloud branch, a fast-forward of each `.worktrees/{FID}`, one `inbox.jsonl` line per new transition, keyed for safe re-runs | Merge or rebase. A diverged branch is reported, never repaired |
| Fence (`bkit workflows handover --fence`) | This machine | Append the engine-only `manage-handover` row with its reason and push it plain, after asking the host to stop the session where the host allows it | Start the local worker before the fence push succeeds |
| Local ship (#938) and `bkit worktrees remove` | This machine | Land the fetched branch on local `dev` through the scratch checkout, then delete `origin/feat/{FID}` at its proved landed tip | Push `dev` |

**Host matrix.** The manager uses its own host's cloud agent. Facts were checked on 2026-12-26 against the installed CLIs and the cited pages. The plan's first task probes each `Probe` cell live before any code depends on it.

<!-- prettier-ignore -->
| Host | Start a session on `feat/{FID}` | Wake or message it | Hooks run there | Verdict |
| --- | --- | --- | --- | --- |
| Claude | `claude --cloud "<task>"` from `.worktrees/{FID}`: it clones the remote at the current branch, so the branch must be pushed first (https://code.claude.com/docs/en/claude-code-on-the-web). Probe: whether it runs without a terminal and prints a machine-readable session id | `claude -p "<message>" --cloud <session-id> --output-format json` prints `{ok, session_id, url}` | Yes: `.claude/hooks/bkit-cloud-bootstrap.sh` and the session hooks (`CLOUD_CLAUDE`) | Supported, pending the start probe |
| Cursor | `cursor-agent cloud send --message "<task>"` from a checkout whose branch is on the remote, or `POST /v1/agents` with `repos[0].startingRef`, `workOnCurrentBranch: true`, `autoCreatePR: false` (https://cursor.com/docs/cloud-agent/api/endpoints) | `cursor-agent cloud send` to the agent, or the follow-up endpoint | Yes: `.cursor/hooks/bkit-preflight.sh` marks `CLOUD_CURSOR` | Supported, pending one live run (`1010-cloud-route-claude-proven-others-unproven`) |
| Codex | `codex exec --cloud --env <ENV_ID>`. Branch choice not established | Not established | Unproven (`719-codex-cloud-no-session-guard`) | Not supported: warn once (Q9) |
| Antigravity | `agy --remote-agent` with `--print` / `--conversation`. Branch choice not established | `--conversation` may continue one; not established | Not confirmed (`.bkit/core/.bkit/cloud.md:31`) | Not supported: warn once (Q9) |
| OpenCode | No vendor-hosted cloud agent (https://opencode.ai/docs/cli: `opencode machine` manages the owner's own machines) | — | — | No equivalent: warn once (Q9) |

**Cloud limits that shape the design** (https://code.claude.com/docs/en/cloud-environments):

- An idle machine pauses after a few minutes and can later be reclaimed, losing unpushed commits but keeping the conversation. So every pause pushes before the turn ends.
- A foreground command waits 2 minutes by default and 10 at most. So the per-step push runs only `bkit:gate:min`, and long build gates run as background commands that the worker waits on.
- The GitHub proxy refuses branch deletions and GraphQL. So the manager deletes branches, and `bkit ci wip-push` looks up open PRs through REST (`gh api repos/{owner}/{repo}/pulls?head=...`), because `gh pr list` gets a 403 there.
- Cloud sessions share the account's rate limits, with no separate machine charge. So the one 90% weekly cutoff covers both kinds of worker (Q2). Cursor plans also cap how many cloud agents run at once, so a refused start counts as "no cloud slot".

**Doc and rule surfaces the build changes:** `.agents/rules.md` § Git, CI & Merges **Code commits** (an exception for these work-in-progress pushes, Q5, in the shipped `bkit:start` / `bkit:end` block, so it goes through the shared-wording sync), `.bkit/core/.bkit/workflows.md` (§ Publish resolution as rewritten by #936, § Managed-run ask-point authority's active-run boundary, a new § Cloud workers), `.bkit/core/.bkit/cloud.md` (host rows, and `claude --remote` at line 296 becomes `claude --cloud`, which the installed CLI lists), `.bkit/core/.bkit/providers.md` § Runtime environment, `docs/security.md` (§ Trust boundaries row for cloud workers, § Supply-Chain note on `[skip ci]` feature pushes) and the manager source `.bkit/core/workflows/bkit-manage.md`.

## Data Model

No new file and no new ledger. New fields and row types sit in files that already exist.

**Manager run-setting header** (`.bkit/core/workflows/bkit-manage.md`, listed in the manager's first message, overridable per run like every run setting):

<!-- prettier-ignore -->
| Line | Default | Meaning |
| --- | --- | --- |
| `Parallel builds` (rename open: Q-A) | `3` | Builds that may move on this machine. Unchanged meaning: it may exceed the test slots, and `BKIT_TEST_SLOTS` and the `tests` lock still limit simultaneous test runs (`724-tests-lock-fixed-slots-not-live-load`). |
| `Cloud builds` | `0` | Builds that may move on the host's cloud agent. `0` = off. A blocked cloud build (open pause) holds no slot, as for local builds. Cloud-only run = `Parallel builds: 0` plus `Cloud builds: N`. |

**Status rows on the branch** (`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, carried by `feat/{FID}`):

<!-- prettier-ignore -->
| Row `type` | Written by | Fields | Meaning |
| --- | --- | --- | --- |
| `manage-bound` (new, engine-only: `bkit status row` already refuses the `manage-` prefix) | `bkit worktrees setup --cloud-for` on this machine | `workflow: "build"`, `parent` (the run's parent FID), `host`, `baseSha` (local `dev` tip it was cut from), `at` | Opens the cloud binding. Open until a later build `workflow-done` / `workflow-failed` row or a `manage-handover` row. Read as a binding only on a non-`LOCAL` runtime. |
| `manage-handover` (new, engine-only) | `bkit workflows handover --fence` on this machine | `workflow: "build"`, `parent`, `reason`: `silent` \| `cloud-gap` \| `private-pause` \| `conflict` \| `pre-land-check` \| `run-end`, `at` | The fence. Closes the binding. A cloud session's next plain push is refused as non-fast-forward. |
| `cloud-gap` (new, ordinary `bkit status row` type) | The cloud worker | `workflow: "build"`, `step`, `missing` (the check or recipe, from `.bkit/.unavailable` or the failed command), `at` | The worker needs something the cloud lacks. It pushes this row and stops without the Failure Path, so a local worker can resume the run. |
| `workflow-done` (existing) | Build close in the branch route | adds `pushed: true` next to `ending: held` | A held build whose branch is on origin. Readers that know `ending: held` keep working, and the local ship reads it as a held build. |
| `engine-action` (existing) | `steps finish` and the Decision Pause in the branch route | existing `action` values `comment` and a new `push`, with `ref` = the pushed head | Records each push and post, so a resumed run does not repeat them. |

**Resolver output** (`bkit status route`, as #936 rewrites it): a new key `landingPush`: `none` (local landing on a `LOCAL` runtime), `branch` (local landing on a cloud runtime with an open binding) or `pr` (PR landing, or a cloud run with no binding, which keeps today's warning).

**Run inbox line** (`<git-common>/bkit-outbox/manage/{PARENT_FID}/inbox.jsonl`, the shape #1073 defines for worker lines):

```json
{"fid":"1234-example-fid","source":"cloud-branch","kind":"pause-open","step":"build-decision","head":"<sha>","rowAt":"2026-12-26T10:33:37Z"}
```

- `kind` is one of `step-done`, `pause-open`, `pause-answered`, `cloud-gap`, `failed`, `done`, `diverged`, `silent`.
- `(fid, kind, rowAt)` is the key, so a re-run of `follow` after a crash writes nothing twice.
- `silent` comes from the push age, measured against the stall threshold the manager's watcher already uses for local workers (#1355), never while a pause is open.

**Manager notes** (the manager's run journal, existing): one line per cloud worker with its FID, host, session id and URL. Session ids are host facts the engine never needs. A lost id costs only a replacement session started from the branch.

**Unchanged:** the decision file format, `decision-answer` rows and their `by` / `why` values (`1300-by-names-who-decided`), the `active` marker format (one FID per line), `BKIT_TEST_SLOTS`.

## Components / Flows

**F1. Run start (manager).** Runs once, before any worker starts.

1. **If** `Cloud builds` = 0 → skip the rest of F1.
2. **If** the run's landing is `pr` → cloud builds start from `origin/dev` and open their PR exactly as cloud runs do today (Q7). Skip steps 3 to 5.
3. Check the host's verdict in the host matrix. **If** it is not supported → warn once, set `Cloud builds` to 0, and **if** `Parallel builds` is 0 as well, stop with the reason (Q9).
4. Run the consumer CI check: list workflows under `.github/workflows/` that start on `create` or `delete` events, because GitHub's skip marker applies only to `push` and `pull_request` (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). Warn once, naming each file and trigger. The warning does not block.
5. Read push protection through REST (`gh api repos/{owner}/{repo}`, `security_and_analysis.secret_scanning_push_protection.status`). **If** it is not `enabled` or cannot be read → follow Q-B.
6. Sweep orphans: every `origin/feat/*` head whose FID already has its landing on local `dev` and no open PR is deleted through `bkit worktrees remove`.

**F2. Start a cloud build (manager).**

1. Judge cloud fitness from the plan: its verification commands and named gates, `.bkit/.unavailable` lines seen on earlier cloud runs in the manager notes, and the platform (cloud machines run Linux). Keep the build local when in doubt. The judgement is the manager's (owner decision, 2026-12-20).
2. Run `bkit worktrees setup --workflow=build --fid={FID} --month={YYYYMM} --cloud-for={PARENT_FID}`. It cuts `feat/{FID}` from local `dev`, writes and commits `manage-bound`, and pushes plain. The pre-push hook sees the work-in-progress shape and runs `bkit:gate:min` (F7).
3. From `.worktrees/{FID}`, run the host's start command with the brief `/bkit-build #{N} landing=local` plus the #1073 worker lines.
4. Write the session id and URL to the manager notes. The build now holds one cloud slot.

**F3. Step loop (cloud worker, engine-driven).**

1. Step 2 resolves `landingPush: branch`. On `CLOUD_CLAUDE` the run adopts the cloned `feat/{FID}` in place; on `CLOUD_CURSOR` it works on the same branch.
2. Each `steps finish` commits with ` bkit [skip ci]` appended and pushes plain.
3. **If** that push is refused as non-fast-forward → the branch was fenced: the engine exits with a distinct code and the worker stops.
4. **If** that push fails for another reason between steps → the engine warns, records nothing as pushed, and the next step's push carries the commit.
5. **If** a pause push or the close push fails → the step fails, so the worker never ends a turn with unpushed work.
6. **If** the worker finds a check it cannot run in the cloud → it appends `cloud-gap`, pushes, and stops without the Failure Path (Q8).

**F4. Decision Pause and answer.**

1. The worker writes the decision file as today (`.bkit/core/workflows/bkit-build.md:208`).
2. **If** the pause is not private → the engine commits and pushes the file, posts the question to the tracker, and the worker ends its turn waiting, as a local worker does.
3. **If** the pause is private (the worker marks it private when a question would describe a possible security weakness, `.agents/rules.md` § Manager Rules **Security weaknesses stay private**) → the engine pushes only the `owner-pause` row with a neutral line ("Decision pending, told privately") and posts that same line. The worker then stops, and the manager fences with reason `private-pause` and resumes the build with a local worker, where the question is derived again in private files.
4. `follow` turns the pushed pause into a `pause-open` inbox line. The manager reads the decision file in `.worktrees/{FID}`.
5. **If** the manager may answer the question (Group `2`) → it records the answer with `bkit decisions apply --by=manager` in `.worktrees/{FID}`. That works unchanged, because this machine's `active` marker binds the FID.
6. **If** the question is owner-only (Group `4`) → the manager alerts the owner in its chat ("Waiting on you"). The owner answers there, and the manager records it with the standard owner form `bkit decisions apply --by=owner`, which shows the host's Allow prompt in that chat (`docs/security.md` § Trust boundaries).
7. The manager commits the answer with ` bkit [skip ci]` and pushes plain. Nothing races it, because the worker pushed everything and is waiting.
8. The manager sends the wake message ("Answer recorded on `feat/{FID}`; continue"). On resume, the branch route fast-forwards onto `origin/feat/{FID}` (`bkit branches fast-forward`) before `decisions check`.
9. Cloud-side readers (`decisions answers` in subagents) accept the `by: manager` answer through the open `manage-bound` row. A `by: owner` answer needs no binding.
10. **If** the woken session cannot resume (reclaimed and not restorable) → the manager starts a replacement session from the branch, which resumes and finds the pause answered.

**F5. Silence and takeover (manager).**

1. `follow` reports `silent` when the newest push is older than the stall threshold and no pause is open. The manager nudges through the host message, at most `Unsticks per issue` times (Q8).
2. Each of these triggers the fence: unsticks used up, a `cloud-gap` row, a private pause, a landing conflict that ship cannot resolve, or a red pre-land check.
3. The fence asks the host to stop the session where it can, then `bkit workflows handover --fence --reason=...` pushes `manage-handover`. The binding is now closed, and the old session cannot push.
4. A local worker continues on `.worktrees/{FID}` and takes one local build slot (Q6). For an unfinished build it resumes `/bkit-build`, which continues after the last DONE step. For a finished build that failed to land, it follows the local ship's own failure route for a held local build, so no new route is added.

**F6. Landing (manager, this machine).**

1. `follow` reports `done` (`workflow-done` with `ending: held`, `pushed: true`), and `.worktrees/{FID}` is now at the final head.
2. The manager lands it through the local ship (#938). Ship merges the newest local `dev` in the scratch checkout, runs `@bkit-ship-conflict-resolve` for simple conflicts, takes the `tests` lock for the pre-land check on the combined code (affected tests plus static checks on changed files), then advances local `dev` by compare-and-swap (#924 answers 2 and 7).
3. The landing commit is fresh and carries no skip token, so `[skip ci]` never reaches local `dev`. The pre-land check is the only test run on this machine (success criterion 4).
4. `bkit worktrees remove` deletes the worktree, the local branch and `origin/feat/{FID}` at its proved landed tip. The cloud slot is free.

**F7. Push check for work-in-progress pushes (`.husky/pre-push` and its template, Q3).**

1. The hook runs every check above the gate line unchanged: the skip-token guards, the open-PR conflict check, `bkit check`, the dependency audit, the `dist/` and workflow-lint checks (they still run because `MIN_PUSH` stays 0), and the capability-register check.
2. At the gate line, **if** `bkit ci wip-push` exits 0 → `bkit ci push-gate --gate=bkit:gate:min`.
3. **Else** → the hook's existing choice of gate.
4. `wip-push` fails closed. An unknown PR lookup, a missing binding, or any ref other than the checked-out `feat/*` branch keeps the full gate.

**How this keeps the scans for leaked secrets.** Neither the full gate nor `bkit:gate:min` contains a secret scanner, so Q3 removes none (`package.json` `bkit:gate:min` and `bkit:gate:static-unit*`).

- **Push protection:** the control that stops a recognised secret from being published is GitHub push protection (`docs/security.md` § Repository controls). It runs on GitHub for every push, whatever the hook ran.
- **Trivy:** Trivy's secret scan runs only in CI, on `dev` / `main` pushes and on PRs (`.github/workflows/bkit-trivy.yml`). It never ran on a `feat/*` push without a PR, and it runs on the owner's batch push of `dev`, which still runs the full suite.
- **Publish scans:** the scans that measure what a push publishes from `origin/dev` (`960-publish-guard-scans-origin-dev`) are build Step 16's migration scan and debug's `[DEBUG-OBSERVE]` scan. Neither looks for secrets, and the branch route skips Step 16's PR path altogether.
- **Net change:** commits reach GitHub earlier than the batch push (the owner was told, Q4), with the same prevention (push protection) and the same later detection (Trivy on the `dev` push). One exposure is new: intermediate step commits, which a local build's squash landing never publishes, now reach GitHub. A secret committed in one step and removed in a later one is therefore stopped only by push protection. F1 step 5 handles a repo where push protection is off (Q-B).

**F8. Run end and restart (manager).**

- At run end, the manager fences every cloud worker still bound to the run (reason `run-end`) before it removes its `active` marker. That way no cloud session keeps a binding after its run.
- After a manager restart, `follow --parent` finds the bound branches from the `.worktrees/*` checkouts whose `manage-bound` row names the parent, and the notes give the session ids.

## Decisions

The design follows every Settled grill answer (Q1 to Q10) and departs from none. Q4's single `feat/{FID}` branch replaces the separate scratch copy in the issue's Outcome, because the grill answer is newer.

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. The branch is the record in both directions. Engine verbs do the worker's pushes and posts. The manager follows the branches into the run's `inbox.jsonl`. The host channel only starts, wakes and stops. | Brief lines tell the worker to push (ideate-1 B). Tracker comments as the channel (ideate-1 C, ideate-2 B, ideate-3 B). The host session as the record (ideate-3 C). | Step 2: `260-worker-line-file-is-the-report` (the file is the report, the message only wakes) and the owner's 2026-12-20 decision (pause question in a file on the branch). Step 1 drops tracker answers, because anyone who can comment could answer a pause, and the tracker route fails outright with tracker `none`. Step 6, goal **Checks over instructions**: a missed push from brief lines looks exactly like a working worker, which is the failure this issue removes. |
| D2. A cloud session accepts a `by: manager` answer through an engine-only `manage-bound` row that the manager pushes with the branch. Readers accept it only on a non-`LOCAL` runtime, and only until the build's terminal row or a `manage-handover` row. | The worker creates an `active` marker in its own clone. The worker records the answer as `by: worker`. The binding check is skipped in the cloud. | Step 1: `by: worker` misrecords who decided (`1300-by-names-who-decided`), and skipping the check loosens a guard. Step 2: `1300-manager-answers-honoured-only-in-bound-runs` stands, with a second source of binding. A marker the worker writes is an instruction rather than a check (goal **Checks over instructions**). The `LOCAL`-only exclusion and the terminal-row cut-off stop landed rows from binding a later local run, which is the honest mistake the guard exists for. A forged row needs a deliberate bypass, so it is `LOW` under **Threat model**. |
| D3. The `branch` landing route needs the open binding row as well as `landing=local`. Without it, a cloud run keeps today's rule (turn `local` into `pr`, with a warning). | An explicit `landing=local` token alone (ideate-1). The setting alone. | Step 1, correctness: a cloud run that someone starts by hand with the token would leave a pushed branch with no PR that no manager ever lands. Only a branch the manager bound has someone to land it. |
| D4. The manager records each answer on its own machine in `.worktrees/{FID}` (`by: manager`, or `by: owner` through the host's Allow prompt in the manager's chat), pushes it, then wakes the worker. | The answer travels in the wake message and the worker records it (ideate-1). The owner answers inside the cloud session. | Step 2: the file is the report and the message only wakes (`260-worker-line-file-is-the-report`). A reclaimed or replaced session then still finds the answer. Step 3: the owner-answer standard form already asks through the host's Allow prompt in the chat where the owner is (`docs/security.md` § Trust boundaries). Whether that prompt reaches the owner inside a cloud session is not established. |
| D5. At a pause, the worker ends its turn after pushing, and the host's queued message wakes it. There is no wait loop. | A bounded `git fetch` wait loop that parks on a timeout (ideate-2 A). Park on every pause (ideate-2 C). | Step 3: the host keeps the conversation of a paused machine and queues messages into it (https://code.claude.com/docs/en/cloud-environments, `claude -p --cloud <id>`). Step 5: a loop burns machine time and turns, and the 10-minute command cap ends it anyway. Park-and-resume stays as the fallback for a session that cannot resume (F4 step 10). |
| D6. Caps are manager header lines: `Parallel builds` keeps its meaning for local builds, and `Cloud builds: 0` is new. | `package.json` `bkit.workflows.manage.workers: { local, cloud }` (ideate-2). | Step 2: `1073-bkit-manage-non-step-workflow-on-existing-commands` puts run settings in the manager header with defaults. A second home breaks goal **One home per fact**. The rename is left to the owner (Q-A). |
| D7. One 90% weekly cutoff for both kinds of worker. The cloud cap does not shrink as the meter fills. | A separate cloud figure. A shrinking cap. | Settled Q2. Cloud sessions share the account's rate limits, with no machine charge. |
| D8. Cloud fitness is the manager's judgement per issue from the plan, plus the worker's `cloud-gap` stop. There is no repo setting. Builds that need CI-only lanes stay local. | A repo list of local-only gate scripts that the engine checks (ideate-2). Dispatching CI lanes through `workflow_dispatch`. | Step 2: owner decision, "the manager decides for each issue". Step 1 drops `workflow_dispatch`, because it starts an Actions run (success criterion 2). Step 5: the `cloud-gap` stop already catches a wrong call, so the setting would be one more moving part. |
| D9. Every step pushes, plainly and never forced. A failed push between steps warns and the next push carries it. A failed push at a pause or close fails the step. A non-fast-forward refusal stops the worker. | Push only at pauses and the close. Force-push with lease. | Step 2: the reviewed draft (Q10) shows progress on the branch after every step, and `826-single-active-publisher` needs pushes that a fence can refuse. Step 6, goal **Runs finish unattended**: a passing network hiccup does not stop a build. |
| D10. `.husky/pre-push` gets the lighter gate through a deterministic shape check, `bkit ci wip-push`. It swaps only the final gate line and fails closed to the full gate. | An environment variable that the engine's push sets. Setting `MIN_PUSH`, which also skips the `dist/` and workflow-lint checks. | Settled Q3 (only `bkit:gate:min`, approved in principle as a sensitive-file change). Step 2: the hook already decides by shape checks (`bkit ci min-push`, `bkit ci bookkeeping-push`). Step 6, goal **Checks over instructions**: a variable can be copied into an unrelated push by an honest mistake. Step 1: setting `MIN_PUSH` would drop checks Q3 never asked to drop. |
| D11. The lighter gate removes no secret scan. Push protection is read at run start, and a repo where it is off follows Q-B. | Add a local secret scanner to the push path. Treat the base push as a full publish and run the full gate on it (ideate-3). | Step 3: neither gate contains a secret scanner (`package.json`). GitHub push protection runs server-side on every push (`docs/security.md` § Repository controls). Trivy runs only on `dev` / `main` / PR events (`.github/workflows/bkit-trivy.yml`). The publish scans in `960-publish-guard-scans-origin-dev` are a migration scan and a debug-marker scan, not secret scans. Q3 already settled which tests run on the base push. |
| D12. Step commits carry ` bkit [skip ci]`, with an exception to **Code commits** for work-in-progress pushes of a bound branch only. | An empty marker-only commit on top, to avoid the exception (ideate-2). | Settled Q5. Step 3: **Code commits** binds the push's HEAD ("a push that carries code MUST have a HEAD without `[skip ci]`", `.agents/rules.md:107`), so an empty marker commit on top still needs the exception. The landing commit is fresh and unmarked, and `bkit ci skip-token --ref=HEAD` checks it. |
| D13. A takeover fences first: stop the session where the host allows it, push `manage-handover` plainly, then start the local worker. | Only stop the cloud session. | Step 2: `826-single-active-publisher`. A stop can fail or arrive late, and the fence makes the old session's push fail. Settled Q6 and Q8 set when a takeover happens. |
| D14. A private pause pushes only a neutral line and hands the build to a local worker. | Push the full question. Keep it only in the cloud session and the owner chat (draft edge case). | Step 1: the question would otherwise sit on a public branch (Manager Rules **Security weaknesses stay private**). A cloud session's question reaches the manager only through the branch, so the draft's "details stay in the chat with the owner" has no private path in the cloud. A local worker derives the question again in private files. |
| D15. Watching is `bkit branches follow --parent`: one `git fetch` per tick for all bound branches, a fast-forward of each tracking checkout, and inbox lines. The tracker is never polled. | `bkit manage say` / `watch` verbs (ideate-2, ideate-3). One `git ls-remote` per worker. Polling the tracker. | Step 2: `1073-bkit-manage-non-step-workflow-on-existing-commands` ("No new CLI") and #1352 (whether to build a `bkit manage` family is undecided). So the verb goes on the existing `branches` noun, next to `fast-forward`, and #1355's watcher can call it. Step 5: one network call covers every worker, and tracker reads scale with workers and cost tokens. |
| D16. Landing goes through the local ship (#938). `bkit worktrees remove` deletes `origin/feat/{FID}` from this machine afterwards, and a run-start sweep removes orphans. | A cloud-side delete. A separate cloud landing routine. | Issue constraint ("No new landing routine") and Settled Q4. Step 3: the claude.ai GitHub proxy refuses branch deletions (`.bkit/core/.bkit/workflows.md`, **Adopt mode does no `git worktree add`**). |
| D17. Claude and Cursor are supported, each pending its probe. Codex and Antigravity are not supported until a probe proves the starting branch, outside messaging and hook execution. OpenCode has no equivalent. All three get the Q9 warning. | Ship every host with a cloud CLI. Ship Claude only. | Step 1: a worker whose guard hooks may not run, landing code with no PR review, loosens security (`719-codex-cloud-no-session-guard`). Step 3: the host facts in § Architecture. The constraint **All hosts in one issue** is met by one sourced row per host. |
| D18. `.bkit/core/.bkit/cloud.md:296` `claude --remote` becomes `claude --cloud`. | Leave it. | Step 3: the installed CLI 2.1.358 help lists `--cloud` and no `--remote`, and this feature rewrites that launch section. |
| D19. Consumer CI that starts on `create` or `delete` events gets a run-start warning, not a block. | Block cloud workers. Ignore it. | Step 3: GitHub applies skip instructions only to `push` and `pull_request` (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). Step 6, goal **Runs finish unattended**: bkit cannot change a consumer's triggers (**Stack-agnostic**), so it names them and carries on. |
| D20. At design close, write `docs/decisions.jsonl` rows that replace #924's "Local runs only" constraint and the line in `924-one-landing-setting-replaces-publish` that says cloud and CI runs use `pr` until #1293. GitHub Actions runs keep `pr`. No row is needed for `publish.remote`, because #936 removes it. | Leave the old rows standing. | The issue asks for these rows. Step 2: the old wording would contradict the new behaviour. |
| D-AS1. Success criterion 2 reads "in a repo whose CI starts only on `push` and `pull_request` events". | The draft's unconditional "no Actions run". | Step 3: the GitHub skip-workflow-runs page. A `create` or `delete` workflow still runs, and D19 makes it visible. |
| D-AS2. Success criterion 4 names the local ship's pre-land check: affected tests plus static checks on the changed files. | The draft's "only the affected-tests check". | Step 2: #924 answer 2 (2026-11-12) defines the local pre-land check as both, and this design reuses it unchanged. |
| D-AS3. Success criterion 5, a new edge case and a new sketch line: a takeover fences the branch, so the old session can no longer push. Silence and cloud gaps are folded into the same criterion. | The draft's "the issue goes to a local worker" only. | Step 2: `826-single-active-publisher`. Without the fence, a late or false "silent" verdict leaves two writers on one branch. |
| D-AS4. The private-pause edge case hands the build to a local worker. | The draft's "details stay in the chat with the owner". | See D14 (step 1). |
| D-AS5. Success criterion 3, the narrative, the sketch and a new owner-only edge case say that the answer is recorded on the branch and the worker is woken, and that the owner answers in the manager's chat. | The draft's "the answer goes straight into its session". | See D4 (steps 2 and 3). The session still receives the wake, but the branch holds the answer. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Branch is the record. Engine-driven pushes and posts. The manager follows branches into the inbox (ideate-1 A, ideate-2 A, ideate-3 A) | KEPT | All three lenses recommend it. It keeps one report path for local and cloud workers, works with every tracker and host, and turns the stall this issue exists to remove into a checked engine action (D1). |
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
- **Two hosts at first (D17):**
  - Gained: no worker runs where bkit's guard is unproven.
  - Given up: Codex, Antigravity and OpenCode managers run local workers only.

## Risks & Open Questions

**Open questions:**

- **Q-A. Should the local cap be renamed now that there are two caps?** Today the header line is `Parallel builds`. With a second line for cloud builds, "parallel" no longer says which machine it counts. Renaming it changes a setting the owner types, which is a change to the owner's interface, so it needs the owner (`Major changes`).
  - A) Rename it `Local builds` and keep its meaning and default (`3`) — clear beside `Cloud builds`. The owner's saved prompts and the manager prompts on every host change once.
  - B) Keep `Parallel builds` for local builds and add `Cloud builds` — nothing existing changes, but the name stays ambiguous.
  - Recommended: A — step 5 (usability: the name says what it counts, judged on the end state). The rename touches only agent-read text, so no migration is needed (`bkit migrations`).
  - Default if unanswered: B.
- **Q-B. What happens when push protection is off, or cannot be read, at run start?** Cloud builds push every intermediate step commit to GitHub. A local build never publishes those, because its landing is one squashed commit. With push protection off, a secret committed in one step and removed in the next would stay in the public history.
  - A) Warn once and run cloud workers anyway — most throughput, but it publishes unscanned intermediate commits (step 1: loosens security on a public repo).
  - B) Keep cloud workers off for the run, with the fix inline (turn on push protection in the repo's security settings) — safest. A cloud-only run stops at the start, as in Q9.
  - C) Keep them off only when the repo is public (the same REST call returns its visibility), and warn once on a private repo — protects public history, and keeps cloud workers for private repos whose branches are visible only to collaborators.
  - Recommended: C — step 1 drops A for public repos. Between B and C, step 6, goal **Runs finish unattended**, keeps private repos running.
  - Default if unanswered: B.

**Dependencies and probes:**

- **Blockers:** #924 with its plans #936, #937 and #938 (the landing resolver, the local start base and the local ship), and #1073 (the installed manager, its `active` marker, `inbox.jsonl` and run-setting header). #1355's watcher is not a blocker: `bkit branches follow` runs from #1073's background watcher, and #1355 can call it later.
- **Claude start probe:** it is not established that `claude --cloud "<task>"` runs without a terminal and prints a machine-readable session id. The plan probes it first. **If** it cannot start unattended → the Claude row becomes "not startable unattended", Claude managers get the Q9 warning, and the feature ships for Cursor alone until the host adds it.
- **Cursor probe:** only the Claude cloud route has run end to end in this repo (`1010-cloud-route-claude-proven-others-unproven`). The plan runs one Cursor cloud build on a throwaway issue before the Cursor row counts as supported.
- **Session resume after a reclaim:** whether a reclaimed Claude session re-clones at the branch tip when woken is not established. F3 and F4 make it irrelevant to correctness, because the engine fast-forwards onto `origin/feat/{FID}` first and a replacement session resumes from the branch. Only the time cost is unknown.
- **Stopping a session:** how to stop a Claude cloud session from the CLI is not established. The fence does not depend on it (D13). An unstopped session just fails its next push and ends.

**Risks:**

- **Command time limits:** the cloud's 10-minute cap on a foreground command bounds each push. `bkit:gate:min` is quick in this repo, but a consumer's may not be. A push that times out between steps is carried by the next push (D9). A pause or close push that times out fails the step, which the manager sees. Long build gates must run as background commands, and the worker must not end a turn while one is still running.
- **GraphQL refused in the Claude cloud:** `gh pr` and `gh issue` get a 403 there. Tracker writes fall back to the tracker MCP (`tracker.done: false`). Board writes stay best-effort, and the manager sets the board status at landing. `bkit ci wip-push` must use REST, or it reads every push as "PR unknown" and runs the full gate.
- **Every reader of the `active` marker:** the plan must list each reader and decide which ones honour the branch binding (`Contract changes`). Known readers: `bkit decisions answers`, § Managed-run ask-point authority, and the hooks' `guardManaged` (`.bkit/core/hooks/guardrails-context.js:42`) and `retryManagedDirs`. The hooks probably need no change, because a cloud build runs under a live workflow lock, so the guard already treats it as a workflow.
- **The landing queue at scale:** each cloud landing takes this machine's `tests` lock for its pre-land check, and each takeover takes a local build slot. With many cloud builds, landing rather than quota becomes the limit. Builds started from an older local `dev` also conflict more often as `dev` moves.
- **Derived artifacts at landing:** in this repo every engine change rebuilds `dist/` and the capability register, so two parallel engine builds almost always conflict on them. Whether the local ship's conflict step rebuilds them, rather than merging their text, is #938's to settle. If it does not, Q6 takeovers rise.
- **Engine version skew:** a cloud worker runs the engine from the local `dev` it was cut from, while the manager may already run a newer one. `follow` reads a small, stable set of rows (`step-done`, `owner-pause`, `decision-answer`, `cloud-gap`, `workflow-done`, `workflow-failed`), refuses an unknown `schema` loudly, and gets a contract test.
- **Platform gap:** cloud machines run Linux and this machine runs macOS. A platform-specific failure can pass the cloud gates and the pre-land check, and surface only on the owner's batch push. Accepted.
- **Orphan branches:** a manager crash between landing and deletion leaves `origin/feat/*` heads. The run-start sweep (F1 step 6) removes them.
- **Cursor concurrency cap:** each Cursor plan caps how many cloud agents run at once. A refused start counts as "no cloud slot", and the build waits for a local or cloud slot.
- **Private pauses depend on the worker's judgement:** the engine cannot tell that a question describes a security weakness. Marking it private is the worker's call, as it is for local workers today (goal **Agents mean well**).
- **Inbox line shape:** #1073 owns the inbox line format. `follow` writes the same shape, with a contract test, so a format change in #1073 fails here first.
- **Silence threshold:** until #1355 lands, the manager's existing stall rule in its prompt supplies the threshold. `follow` reads that one value rather than adding its own.
