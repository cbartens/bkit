<!-- bkit:anchor
baseSha: 2157fc7493704be9616d8f930f10aa9536bb6726
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Design: Cloud build workers for /bkit-manage that land on local dev

## Related Issues

- #1391 — Cloud build workers on Claude that land on local dev (open, P-1) — https://github.com/cbartens/bkit/issues/1391
- #1392 — Codex cloud build workers (open, P-2, postponed) — https://github.com/cbartens/bkit/issues/1392
- #1390 — Cursor cloud build workers (open, P-3, postponed) — https://github.com/cbartens/bkit/issues/1390
- #1445 — Check again: which cloud build steps should move into the engine (open, the parts left in the manager's prompt) — https://github.com/cbartens/bkit/issues/1445
- #936 — Local landing for design, plan, build, debug and ship (open, a blocker) — https://github.com/cbartens/bkit/issues/936
- #1073 — Prepare and install /bkit-manage across all five hosts (open, a blocker) — https://github.com/cbartens/bkit/issues/1073
- #924 — Feature: Let every workflow land on local dev without pushing (open) — https://github.com/cbartens/bkit/issues/924
- #1425 — Cloud build: a manager's re-run is recorded as the owner's (open) — https://github.com/cbartens/bkit/issues/1425
- #1416 — Start every cloud task on the latest code and packages (open) — https://github.com/cbartens/bkit/issues/1416

## Acceptance Scenario

### Narrative

The owner starts a managed run with one limit for local builds and another for cloud builds. The manager sends suitable builds to Claude's cloud machines by following § Cloud builds of its prompt. A cloud build runs every step of `/bkit-build` there, pushes its branch and ends, and the manager lands it on local `dev` from the owner's computer.

### Success Criteria

1. A managed cloud build with `landing=local` runs to the end of `/bkit-build` and closes as held. Its last commit is on `origin/feat/{FID}`, no PR and no Actions run exists for it, and its issue carries `next:ship`.
2. The manager lands that branch with the local `/bkit-ship` on the owner's computer. `origin/dev` is unchanged until the owner's batch push.
3. An answer the manager recorded with `by: manager` counts in the cloud clone, and a re-run that the manager directs is recorded as the manager's.
4. A work-in-progress push of a managed cloud branch runs `bkit:gate:min`, with no edit to the hook on the branch. Every other push runs the gate it runs today.
5. § Cloud builds holds no hook edit, no revert of it and no stop before Step 12, and its shared text is the same on every host.

### Key Edge Cases

- **The `active` file is missing in the clone** (never created, or the machine was replaced): the manager's answers do not count, pushes run the full gate, and a build with no saved landing mode resolves to `pr` with a warning. The worker creates the file before its first bkit command and after any change of machine.
- **The saved mode is `local` and the file is missing at the close:** the build opens no PR. It stops and names the missing file.
- **The push at the close is refused:** the build does not report a finished handover. The worker follows the brief's rule on refused pushes.
- **The branch has an open PR, or GitHub cannot be asked:** the push runs the full gate.
- **A check fails only because of the cloud machine:** the manager brings the build back to the owner's computer at once.
- **A cloud run that no managed run covers, and a GitHub Actions run:** `landing=local` becomes `pr` with a warning.

### Process Sketch

- WHEN a build is suitable and a cloud place is free → THEN the manager cuts `feat/{FID}` from local `dev`, pushes it and starts a session with the brief.
- WHEN the session starts → THEN the worker checks out the branch, writes its FID into the clone's `active` file and runs `/bkit-build` with `landing=local`.
- WHEN the worker pushes unfinished work → THEN the hook runs `bkit:gate:min`.
- WHEN the build needs a decision → THEN it posts a comment and ends its turn, and the manager records the answer on the branch and messages the session.
- WHEN all steps have passed → THEN the build closes as held, pushes the branch and opens no PR.
- WHEN the branch is finished → THEN the manager reviews it and lands it on local `dev` with the local `/bkit-ship`.

## Out of Scope

- **Engine commands for starting, binding, following, pausing, fencing and waking cloud workers:** the manager's prompt does these jobs. #1445 holds each part and the event that would justify building it.
- **Codex and Cursor as cloud hosts (P-2, P-3):** postponed. § Suggested Workstreams keeps a short entry for each.
- **Automatic notice when a cloud worker goes quiet, and a block against two writers on one branch:** given up. § Trade-offs Accepted says what covers them.
- **Cloud design, plan and ship workers:** these run on the owner's computer, and ship lands the code (deferral `1293-cloud-design-plan-ship-workers`).
- **Cloud workers for `/bkit-debug`:** #1361.
- **OpenCode and Antigravity cloud workers, and a manager on one host that starts workers on another:** deferrals `1293-opencode-self-hosted-remote-worker`, `1293-codex-antigravity-cloud-workers` and `1293-cross-host-cloud-workers`.
- **`bkit:slop:delta` measuring from `origin/dev`:** it affects local builds too (deferral `1293-slop-delta-base-ignores-local-start-base`).

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Mark a clone as part of a managed run | `active` file; `isManagedRun` and `managedRunFor` in `.bkit/core/engine/commands/lib.ts` | EXTEND | Both functions read a file and never ask where they run, so a file in the clone works unchanged. The worker creates it. |
| Landing mode of a run | `landingRoute` and the `runtime-resolved` row, from #936 | EXTEND | One added case: a managed cloud build keeps `local`. |
| End a build without a PR | `bkit-build.md` Step 16 **Held close** | EXTEND | The close is right as it is. It needs the push and a true message. |
| Push the finished branch | `bkit branches push --mode=plain` | EXTEND | It is one push that is never forced, and it refuses `dev` and `main`. |
| Short checks for a push | `.husky/pre-push` gate choice and `bkit:gate:min` | EXTEND | The gate exists. Only the condition is new. |
| Tell a cloud machine from a local one | `bkit runtime detect` | EXTEND | It prints `runtime: CLOUD_CLAUDE` there and `runtime: LOCAL` here. |
| Start, message, watch and bring back a session | § Cloud builds and § Host tools of the `manage` prompt | EXTEND | Twelve issues built in Claude's cloud have landed with this text. |

## Architecture

The manager runs on the owner's computer. A cloud worker runs `/bkit-build` in its own clone. Git through GitHub and issue comments are the only ways between them, and the host's own tools start and message the session.

```mermaid
flowchart LR
  M["Manager, owner's computer"] -->|"push feat/FID, then brief"| C["Cloud session, own clone"]
  C -->|"active file"| E["bkit engine in the clone"]
  C -->|"push through pre-push hook"| G["origin feat/FID"]
  C -->|"comments at each stop"| T["Tracker issue"]
  G -->|"fetch and review"| M
  T --> M
  M -->|"local /bkit-ship"| D["Local dev"]
```

Three parts of bkit change:

- **Landing resolver:** decides that a managed cloud build keeps `local`.
- **Build close:** pushes the branch when a held build ran on a cloud machine.
- **Pre-push hook:** picks `bkit:gate:min` for a managed cloud branch.

All three read the same mark, the `active` file in the clone.

## Data Model

No new row type, field, setting or migration.

<!-- prettier-ignore -->
| Record | Where | Role in a cloud build |
| --- | --- | --- |
| `active` | `<git-common>/bkit-outbox/manage/{PARENT}/active` in the clone | One line: the worker's own FID. Git never carries it, and it disappears with the machine. |
| `runtime-resolved` row | the run's `status.jsonl` | Holds `runtime` and, from #936, `landing` and `landingSource`. `landing: local` with a `CLOUD_*` runtime means "push the branch, open no PR". |
| `bkit.cloud.environments` | `package.json` | The prepared environment that each session starts in. |

What reads the `active` file in a clone:

<!-- prettier-ignore -->
| Reader | Effect in the clone |
| --- | --- |
| `bkit decisions answers`, `bkit decisions apply --by=manager` and the other authority checks in `decisions.ts` | The manager's answers count, for this FID only. |
| `answerRerun` in `decisions.ts` | A directed re-run is written as `by: manager`. |
| `bkit workflows fail` | It hands a failure to the manager, as in a local managed build. |
| `guardManaged` in `.bkit/core/hooks/guardrails-context.js` | Production commands are refused outright instead of asked about. Nothing gets looser. |
| `retryManagedDirs` in `.bkit/core/hooks/guardrails-retry.js` | Guard retries are also written to an `inbox.jsonl` in the clone, which nobody reads there. |
| Landing resolver and `.husky/pre-push` | New readers (F2, F4). |

## Components / Flows

**F1. Mark the clone.** The brief gets one line: before the first bkit command, and again after any change of machine, write the build's own FID as the only line of `<git-common>/bkit-outbox/manage/{PARENT}/active`. The file is not committed.

**F2. Resolve the landing.** `landingRoute` turns `local` into `pr` with a warning on every run that is not `LOCAL`. It gets one exception:

- **If** the workflow is `build`, the runtime is a `CLOUD_*` value and `managedRunFor` finds the FID → keep `local` with its source.
- **Else** → the rule of #936 stays.

A saved `local` mode stays when the run is resumed on a cloud machine.

**F3. Close the build.** Steps 12 to 16 run in the cloud. Step 16 takes **Held close**, as on the owner's computer. On a `CLOUD_*` runtime it also does the following:

1. It pushes the branch once with `bkit branches push --mode=plain`, after the close commit, so that GitHub holds every row.
2. Its comment and last line say that the branch is pushed and waits for the manager. The local text says "Built locally, not published".
3. It opens no PR and starts no CI.

The engine decides between the two endings, so the workflow text gets no new branch.

**F4. Choose the push gate.** The hook sets one variable before the gate choice, and the gate choice gets one `elif` before the revert case:

```sh
CLOUD_WIP=0
case "$BRANCH" in
  feat/*)
    if [ -n "$PUSH_BRANCH_SHA" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ] &&
      grep -qxF -e "${BRANCH#feat/}" "$(git rev-parse --path-format=absolute --git-common-dir)"/bkit-outbox/manage/*/active 2> /dev/null &&
      pnpm -s bkit runtime detect --fid="${BRANCH#feat/}" < /dev/null 2> /dev/null | grep -q '^runtime: CLOUD_' &&
      [ "$(gh api "repos/$PR_TARGET_OWNER/$PR_TARGET_NAME/pulls?state=open&head=$PR_TARGET_OWNER:$BRANCH" --jq length < /dev/null 2> /dev/null)" = "0" ]; then
      CLOUD_WIP=1
    fi
    ;;
esac
```

```sh
elif [ "$CLOUD_WIP" = "1" ]; then
  echo "[pre-push] managed cloud build: bkit:gate:min instead of the full gate" >&2
  pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
```

- All four conditions must hold: the push carries only the checked-out `feat/*` branch, the `active` file lists its FID, the runtime is a cloud machine, and GitHub answers that no PR is open.
- A missing file, a failed command, an empty answer or an unknown value leaves `CLOUD_WIP=0`, so the gate is the one chosen today.
- The lookup uses the REST API, because Claude's cloud blocks `gh pr`.
- The checks above the gate choice still run.
- The owner approves the exact edit to `.husky/pre-push` and `.bkit/templates/.husky/pre-push` in the plan.
- A consumer owns its copy of the hook. Without this condition its cloud pushes run the full gate.

**F5. Land the build.** The manager fast-forwards `.worktrees/{FID}` to the pushed commit, has it reviewed and runs the local `/bkit-ship` of #936. That step tests the combined result and lands one commit on local `dev`. `origin/feat/{FID}` stays until `origin/dev` holds the landing, because it is the only copy away from the owner's computer.

**F6. Prompt text.** § Cloud builds changes as follows:

<!-- prettier-ignore -->
| Step today | Change |
| --- | --- |
| 1, approval of the hook edit per run | Removed. One check replaces it: the repo's hook holds the condition of F4. **If** not → offer the lines of the template to the owner once. |
| 1, push protection and CI on `feat/*` | Unchanged. |
| 3, commit of the hook edit, and "the hook commit" in the run summary | Removed. |
| 4, brief | Adds the line of F1 and `landing=local`. Drops the stop before Step 12. |
| 5 and 6, answers and watching | Unchanged. |
| 7, finish on this computer | A finished build goes to § Review and land. The local finish stays for a build that the cloud cannot complete, without the revert of the hook commit. |

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D6, D30. The manager header holds `Local builds` (default 3) and `Cloud builds` (default 0). | Settings in `package.json`. | Owner (`1293-local-builds-and-cloud-builds-settings`). |
| D7. One 90% weekly cutoff covers both kinds of worker. | A separate cloud figure. | Cloud sessions use the same quota. |
| D8. The manager judges which builds suit the cloud. | A list in the repo that the engine checks. | The choice depends on what the plan needs, so it takes judgement. |
| D31. A public repo without push protection runs no cloud builds. A private one gets a warning. This stays prompt text. | An engine check at run start. | Owner (`1293-no-cloud-builds-in-public-repos-without-push-protection`). |
| D32. Claude workers start through one saved task with `RemoteTrigger`, and get messages through `claude -p --cloud`. | Engine code for both. | Owner (`1293-claude-cloud-workers-start-through-saved-task`). This is the route that worked in the trial. |
| D33. A cloud build starts from local `dev` and lands on local `dev`. | Start from GitHub's `dev`. | Owner (`1293-cloud-builds-start-and-end-on-local-dev`). |
| D34. Every worker runs in the host's prepared environment. | The host's default one. | Owner (`1293-cloud-workers-run-in-a-prepared-bkit-environment`). |
| D36. Claude is the first host. Codex and Cursor follow later. | All hosts at once. | Owner, 30 December 2026 and 1 January 2027. |
| D37. The prompt runs cloud builds, and the engine gets only the landing case, the push at the close and the hook condition. | The full engine route (#1445). | Owner, 1 January 2027 (`1391-cloud-builds-run-from-the-manager-prompt`). |
| D38. Proposed: the `active` file in the clone is the mark, and nothing is added to it. | A row on the branch that ties the run to the clone. A `--by=manager` flag on `route --rerun`. | Every reader works with the file already (§ Data Model). A standing rule needs the owner's yes at plan review, because he allowed the file for the run of #1147 only. |
| D39. Proposed: a shell condition in the hook. `bkit ci wip-push` is not built. | The command, which the hook would call. | Each input is a hook variable, a local file or one call that exists. In a dry run with stand-ins for `pnpm` and `gh`, 13 cases gave the right answer. A command adds a contract between hook and engine for the same result. |
| D40. Proposed: the exception covers `CLOUD_*` runtimes only. | Every run that is not `LOCAL`. | A GitHub Actions run has no manager that lands its branch. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Small engine changes under the existing prompt | Chosen | It removes the hand work that each cloud build needs today and keeps a route that works. |
| Full engine route: binding rows, follow command, fence, host adapters | #1445 | Twelve issues landed without it. Each part waits for an event that shows the need. |
| No change | Rejected | Every build keeps a hook edit, its revert and a finish in one of three local places. |

## Trade-offs Accepted

- **A quiet worker raises no alarm.** The manager's watcher looks at GitHub every 45 seconds, and the manager reads each session's state at every watchdog. In the trial the manager missed two stops before it read the session list as well.
- **Nothing in the engine stops two writers on one branch.** The manager checks that the session is idle before a local worker starts. Git refuses a push that would overwrite newer commits, but it does not stop a worker that pulls first.
- **The manager follows text, not commands,** for the start, the answers and the watching, so a skipped step is possible.
- **An agent could create the `active` file by hand.** That is a deliberate bypass, which `Agents mean well` leaves out of scope.
- **A cloud build's own change set can include other landings** that are not yet on GitHub's `dev`, because the clone measures from `origin/dev`.

## Risks & Open Questions

The plan settles these points:

- **Base in the clone:** #936 makes `landingRef` return `dev` for local mode, and a cloud clone has no local `dev`, or an old one. Proposed: a `CLOUD_*` runtime keeps `origin/dev`.
- **Two stops of #936:** it stops a run on a newer local design, and a published branch that carries unpushed `dev` commits. Neither may fire on a managed cloud build, whose branch carries such commits on purpose.
- **Failed and paused builds:** #936 does not push a failed or paused local run. On a managed cloud build the branch is the only copy away from the machine, so the plan decides whether the engine pushes there or the brief keeps doing it.
- **Ship on the owner's computer:** it must accept a held build whose saved runtime is a cloud machine, and leave the remote branch alone (F5).
- **Live check on Claude:** the REST lookup of F4 through Claude's proxy, and one build from start to landing. **If** the lookup fails there → pushes run the full gate, and the plan stops for the owner.
- **Between #936 and #1391:** #936 replaces `publish=`, so the brief of that time needs a check that a cloud build still stops before the PR.

Owner approvals in the plan: the exact hook edit in both files, and the standing use of the `active` file in cloud clones.

## Suggested Workstreams

Numbers are those of the workstreams in #1445, so they have gaps.

### WS-1: Cursor probes

#### Scope

Postponed with P-3. Live checks in the recorded Cursor environment:

- which environment an agent uses when the start request names a branch
- whether the agent runs the branch's hooks and skills
- a push through the whole pre-push hook
- how a refused start reads

#### Requires

[]

#### Rationale

The results decide whether Cursor can be a cloud host at all.

### WS-2: Landing and close of a managed cloud build

#### Scope

- The landing exception of F2, in the resolver of #936.
- The push and the true message at the held close (F3), and no PR for a run saved as `local`.
- Tests that the `active` file alone makes the manager's answers and re-runs count in a clone.
- The answers to the first four points of § Risks & Open Questions.

#### Requires

[]

#### Rationale

One engine change: what `landing=local` means on a managed cloud machine.

### WS-6: Pre-push condition for managed cloud branches

#### Scope

- The condition of F4 in `.husky/pre-push` and `.bkit/templates/.husky/pre-push`.
- Tests for the short gate and for each missing condition in `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts`.
- The live check of the lookup from Claude's cloud.

#### Requires

[]

#### Rationale

A protected file with its own owner approval. It reads the `active` file and needs nothing from WS-2.

### WS-9: Cursor host adapter

#### Scope

Postponed with P-3. Start, message and stop through Cloud Agents API v1 (`POST /v1/agents` with `startingRef`, `workOnCurrentBranch: true` and `autoCreatePR: false`, then `POST /v1/agents/{id}/runs`), and the matching lines in § Host tools. #1385 moves this host to Grok Build, so the scope needs a new look first.

#### Requires

[WS-1, WS-2, WS-6]

#### Rationale

One host's external API with its own key.

### WS-10: Cloud text of the manager workflow

#### Scope

The changes of F6 to § Cloud builds, in the source that #1073 ships and in every copy.

#### Requires

[WS-2, WS-6]

#### Rationale

The text may drop a step only when the engine or the hook does it.

### WS-12: Docs and decision rows

#### Scope

- `docs/deployments.md` and `.bkit/core/.bkit/templates.md`: the new push condition.
- `.bkit/core/.bkit/workflows.md`: the landing exception, the cloud ending of a held build and the `active` file in a clone.
- `.bkit/core/.bkit/cloud.md`: how a managed cloud build ends.
- A `docs/decisions.jsonl` row for the sentence in `924-one-landing-setting-replaces-publish` that says cloud and CI runs use `pr` until #1293.

#### Requires

[WS-2, WS-6, WS-10]

#### Rationale

Docs describe the finished behaviour and land in the same change.

### WS-15: Codex probes

#### Scope

Postponed with P-2. Live checks in the recorded Codex environment:

- whether the manager can read a session's state from a script
- how to stop a session
- whether the branch's hooks and skills are used

#### Requires

[]

#### Rationale

The results decide how the manager watches and stops a Codex worker.

### WS-16: Codex host adapter

#### Scope

Postponed with P-2. Start with `codex exec --cloud --env <id> --json`, message with `codex exec resume --cloud --json <thread-id>`, the matching lines in § Host tools, and the fix text for a push that GitHub refuses because the app `ChatGPT Codex Connector` has no access to the repo.

#### Requires

[WS-2, WS-6, WS-15]

#### Rationale

One host's own command line and owner setup.

## Suggested Plans

### P-1: Cloud build workers on Claude that land on local dev

#### Deliverable

A managed cloud build on Claude runs all steps of `/bkit-build`, pushes its branch and ends without a PR, its unfinished pushes run the short gate, and § Cloud builds drops the steps that this replaces (#1391).

#### Covers

[WS-2, WS-6, WS-10, WS-12]

#### Requires

[]

### P-2: Codex cloud build workers

#### Deliverable

Postponed to Future Releases (#1392). A Codex manager sends builds to Codex Cloud in the recorded environment, and they end and land as in P-1.

#### Covers

[WS-15, WS-16]

#### Requires

[P-1]

### P-3: Cursor cloud build workers

#### Deliverable

Postponed to Future Releases (#1390). A Cursor manager sends builds to Cursor cloud agents in the recorded environment, and they end and land as in P-1.

#### Covers

[WS-1, WS-9]

#### Requires

[P-1]
