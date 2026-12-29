Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Design Summary

## Verdict

CONCERNS

- design-spike: unsettled claims remain
- design-apply-review CONCERNS
- design-organise CONCERNS
- 8 deferral(s) from this run remain open

## Decisions Taken Without You

- design.questions Q-E. Does a woken Claude session read an answer pushed from this machine?: settled as A) Check it in the plan's first-task probe, beside the start route. — The check costs one step inside a probe the plan runs anyway, while shipping without it risks a replacement session at every pause a woken session misses.; evidence ladder:cost (settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1293-feature-run-cloud/design-settled-1.md`)
- design.questions Q-F. How long does a reclaimed Claude session take to continue when woken?: settled as A) Measure it during the first managed cloud run, with no separate probe. — The answer changes no design element, so a separate probe would spend hours of waiting on a time-only figure.; evidence ladder:cost (settled, LOCAL). Decided by step 5. Answer after close to override. (`docs/plans/202612/logs/1293-feature-run-cloud/design-settled-1.md`)

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| design-start-workflow | - | - | 1 | - |
| design-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-input-1.md` |
| design-grill | - | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-grill-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-input-1.md` |
| design-brainstorm-ideate | - | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-3.md` |
| design-generate | - | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md` |
| design-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-review-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md` |
| design-spike | FAIL | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md` |
| design-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md` |
| design-organise | CONCERNS | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v3-organised.md` |
| design-summary | FAIL | 1 | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-summary.md` |

## Resolved Findings

None

## Reassessed Findings

- design-review CONCERNS, remaining findings assessed by design-apply-review
- design-spike: design impact addressed by design-apply-review; unsettled claims remain

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| design-start-workflow | - | - | - |
| design-worktree-setup | - | - | `docs/plans/202612/logs/1293-feature-run-cloud/design-input-1.md` |
| design-grill | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-grill-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-input-1.md` |
| design-brainstorm-ideate | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-2.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-brainstorm-ideate-3.md` |
| design-generate | - | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md` |
| design-review | CONCERNS | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-review-1.md`, `docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md` |
| design-spike | FAIL | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md` |
| design-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md` |
| design-organise | CONCERNS | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-v3-organised.md` |
| design-summary | FAIL | 1 | `docs/plans/202612/logs/1293-feature-run-cloud/design-summary.md` |

## Suggested Plans

### P-1: Cloud build workers on Cursor that land on local dev

Covers: WS-1 (Cursor and proxy probes), WS-2 (Binding contract, route resolver and exit codes), WS-3 (Bound branch provisioning), WS-4 (Cloud worker branch route: clone adoption, step pushes and the fence stop), WS-5 (Cloud worker branch route: pauses, hand-offs, heartbeats and close), WS-6 (Work-in-progress pre-push gate), WS-7 (Branch follower and run report file), WS-8 (Fence, remote branch delete and orphan sweep), WS-9 (Cursor host adapter), WS-10 (Manager workflow for cloud workers), WS-11 (Run-start checks), WS-12 (Docs, rules and decision rows)
Requires: []

### P-2: Claude cloud build workers

Covers: WS-13 (Claude start route probes), WS-14 (Claude host adapter)
Requires: [P-1]


## Open Questions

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
- **Q-C. How should a Claude manager start a cloud worker without a person at a terminal?** The live test showed that `claude --cloud "<task>"` refuses to start unless a person runs it in a terminal (`design-spike.md` C1). Waking and messaging a running session from a script does work (C10). So the only open part is the start. No unattended route has been tested.
  - A) Run Cursor only for now — Claude managers warn once and run local workers (Q9) until Claude has a tested unattended start. Nothing unproven ships and the owner sets nothing up, but Claude managers get no cloud workers.
  - B) Fire a saved cloud task — the owner creates the task (its prompt and its cloud environment) and its token once on the web, and the manager starts each worker with `POST https://api.anthropic.com/v1/claude_code/routines/<trigger>/fire`, naming the issue and `feat/{FID}`. It is documented but untested, a research preview behind the `experimental-cc-routine-2026-04-01` header whose behaviour may change, and claude.ai-only. The fire text arrives marked as untrusted, so the saved prompt must opt in to following it. The session starts from the default branch and pushes to a `claude/` branch unless the prompt names another. Fires are limited to 30 per hour per task and 100 per hour per account. The plan's first task probes it, and A applies if the probe fails.
  - C) Start `claude --cloud` under a pseudo-terminal from the manager — untried. The installed CLI carries the error "a program can't drive a cloud session if another Claude Code session started it or opened its terminal", which a manager that is itself a Claude Code session would likely meet.
  - Recommended: B, with A as the fallback when its probe fails — step 6, goal **Runs finish unattended**, then **Build on the host**: it is the host's own route for starting a session from a program. Step 1 does not drop it, because the saved prompt decides what the fire text may ask. Its research-preview status is a maintenance risk the probe and the fallback contain.
  - Default if unanswered: A.
- **Q-D. Must a Claude start be proven to clone from GitHub and upload nothing from this machine?** Started from a terminal, `claude --cloud` can upload a bundle of the local repository: its history across all branches plus uncommitted changes to tracked files. That would send other builds' unpushed landings on local `dev`. The live test did not check whether an upload happened alongside the GitHub clone (`design-spike.md` C15). Route B in Q-C starts from GitHub and uploads nothing.
  - A) Yes: the plan's start probe checks the clone source, and any Claude start route that uploads is refused — keeps local work on this machine, at the cost of one more probe check.
  - B) Accept an upload — no check, but local history and uncommitted changes leave this machine.
  - Recommended: A — step 1: an upload sends more than Q4's pushed `feat/{FID}` branch, which is all the owner agreed to publish.
  - Default if unanswered: A.
- **Q-G. Should Codex be probed again in this cycle?** Codex started and resumed a cloud session from a script, but its push was refused with a 403 (`design-spike.md` C12). The refusal may come from how Codex's GitHub access was set up. Whether bkit's hooks run there is unknown. Antigravity had no probe, and OpenCode has no vendor-hosted cloud agent.
  - A) Keep Codex, Antigravity and OpenCode unsupported, with the Q9 warning and their recorded reasons, and probe Codex again when its GitHub connection has push rights — no work now.
  - B) Probe Codex again in this cycle with push rights — needs the owner to change Codex's GitHub access, and hook execution would still need its own check.
  - Recommended: A — step 1: with hooks unproven, supporting Codex would loosen security, and `Scope discipline` keeps the re-probe out of this cycle.
  - Default if unanswered: A.
- **Q-H. May the pre-push hook also block a push of a fenced branch on a cloud machine?** The owner approved one hook change in principle: the lighter gate for work-in-progress pushes (Q3). The live test showed that a fenced session can still push after a hand `git pull`, and the host's stop hook asks a session to push unpushed commits (`design-spike.md` C2, C16). Blocking that push in the hook is a second change to the same sensitive file.
  - A) Approve the block — `bkit ci wip-push` returns the fenced code on a cloud runtime, and the hook refuses the push with the fence reason. One more line in the hook and its template.
  - B) Keep only the gate swap, and rely on the engine stops in F3 and F4 — no extra hook change, but a hand pull and push after the fence still writes a second line of work onto the branch.
  - Recommended: A — step 1: without it, the single-writer rule (`826-single-active-publisher`) is held by an instruction, not a check.
  - Default if unanswered: A, listed under the plan's `Sensitive-file changes` for the owner's plan sign-off.

**Settled assumptions:**

- **Q-E. A woken Claude session reading an answer pushed from this machine is checked in the plan's first-task probe, beside the start route.** The Cursor agent read such an answer (`design-spike.md` C11), and the git side works with bkit's own fast-forward (C2 case B). The Claude case was not tested (C17). Step: 5. Evidence: [settled questions](design-settled-1.md), `ladder:cost`. The check costs one step inside a probe the plan runs anyway, while shipping without it risks a replacement session (F4 step 10) at every pause a woken session misses; an owner answer overrides it.
- **Q-F. A reclaimed Claude session's resume time is measured during the first managed cloud run, with no separate probe.** The design is correct either way, because the engine fast-forwards onto the branch first and a replacement session resumes from it. Only the time cost is unknown (`design-spike.md` C13). Step: 5. Evidence: [settled questions](design-settled-1.md), `ladder:cost`. The answer changes no design element, so a separate probe would spend hours of waiting on a time-only figure; an owner answer overrides it.

**Dependencies and probes:**

- **Blockers:** #924 with its plans #936, #937 and #938 (the landing resolver, the local start base and the local ship), #1073 (the installed manager, its `active` marker and run-setting header), and #1300 (`bkit decisions apply --by=manager` and the reader that matches an `active` line to the FID; open, milestone v6.4). #1355's watcher is not a blocker: `bkit branches follow` runs from #1073's background watcher, and #1355 can call it later.
- **Prerequisites outside this design's scope:**
  - `.vale.ini` line 5, `Packages = write-good`, carries no version. In the Claude cloud, `vale sync` got a 403 on the release list and installed the newest rules, which failed prose on untouched files. It passed with write-good v0.4.1 (`design-spike.md` C16). The package must be pinned before cloud builds run in this repo. No issue is filed for it yet.
  - Claude: a cloud environment that installs vale, the repo's dependencies and the husky hook, and the Claude GitHub App on the repo.
  - Cursor: GitHub connected to Cursor, and a Cursor environment that installs the repo's dependencies and the husky hook.
- **Probes in the plan's first task:**
  - The Claude start route Q-C picks, with the clone source (Q-D) and a woken session reading a pushed answer (Q-E).
  - One Cursor cloud build with the hook active in its environment. The Cursor start, wake and branch push are proven (C11). Only the Claude cloud route had run end to end before (`1010-cloud-route-claude-proven-others-unproven`).
  - On each supported host: the REST pull lookup with `head={owner}:{branch}` through the host's proxy, `gh` presence, the whole pre-push hook with `bkit ci wip-push`, and the time a `heartbeat` push takes.
  - Whether the manager can read a Claude session's state from the CLI, as the second signal before a fence and for the ended-session rule (F5 step 3), including which run the newest wake began: the wake's JSON reply carries a session id and URL but no run id (`design-spike.md` C10). **If** it cannot → Claude workers use `heartbeat` rows, and a Claude worker that stops without a row on its branch and without a stop-check comment shows only as silence.
  - On each supported host: the worker posts the stop-check comment from its cloud machine while its push is refused (§ Components / Flows **Stop-check comment**). The engine's GitHub comment call uses REST (`postComment`, `tracker.ts:588`), which the Claude proxy is expected to allow, but no live test has posted a comment from a cloud machine. Record which account the comment is posted as, because the author check depends on it.
- **Stopping a session:** how to stop a Claude cloud session from the CLI is not established. The fence does not depend on it (D13). An unstopped session stops at its next fetch or push.

**Risks:**

- **Command time limits:** the cloud's 10-minute cap on a foreground command bounds each push. The checks above the gate line plus `bkit:gate:min` took 100 s in the Claude cloud once the environment was set up (`design-spike.md` C16), but a consumer's may take longer. A push that times out between steps is carried by the next push, up to 3 in a row (D9). A pause or close push that times out fails the step, which the manager sees. The remedy for a slow consumer gate is `BASH_DEFAULT_TIMEOUT_MS` and `BASH_MAX_TIMEOUT_MS` on the Claude environment (`cloud.md`). Long build gates must run as background commands, and the worker must not end a turn while one is still running.
- **Host environment drift:** the push checks depend on tools the host environment installs. A tool that drifts to a new version (as the unpinned vale package did) turns every step push red. The first-step setup check catches a missing tool, not a changed one, so the pinned versions live in the environment's setup.
- **Research-preview start route:** if Q-C picks the saved-task route, its behaviour, limits and API may change without notice. The plan's probe and the Q-C fallback contain a break, which shows as a refused start (no cloud slot).
- **GraphQL refused in the Claude cloud:** `gh pr` and `gh issue` get a 403 there. Tracker writes fall back to the tracker MCP (`tracker.done: false`). Board writes stay best-effort, and the manager sets the board status at landing. `bkit ci wip-push` must use REST, or it reads every push as "PR unknown" and runs the full gate.
- **Every reader of the `active` marker:** the plan must list each reader and decide which ones honour the branch binding (`Contract changes`). Known readers: `bkit decisions answers`, § Managed-run ask-point authority, `isManagedRun` (`.bkit/core/engine/commands/lib.ts:1225`, called by `bkit workflows fail` at `workflows.ts:792`, which honours the branch binding per D23), and the hooks' `guardManaged` (`.bkit/core/hooks/guardrails-context.js:42`) and `retryManagedDirs`. The hooks probably need no change, because a cloud build runs under a live workflow lock, so the guard already treats it as a workflow.
- **The landing queue at scale:** each cloud landing takes this machine's `tests` lock for its pre-land check, and each takeover takes a local build slot. With many cloud builds, landing rather than quota becomes the limit. Builds started from an older local `dev` also conflict more often as `dev` moves.
- **Derived artifacts at landing:** in this repo every engine change rebuilds `dist/` and the capability register, so two parallel engine builds almost always conflict on them. Whether the local ship's conflict step rebuilds them, rather than merging their text, is #938's to settle. If it does not, Q6 takeovers rise.
- **Engine version skew:** a cloud worker runs the engine from the local `dev` it was cut from, while the manager may already run a newer one. `follow` reads a small, stable set of rows (`step-done`, `owner-pause`, `decision-answer`, `cloud-gap`, `cloud-handoff`, `heartbeat`, `workflow-done`, `workflow-failed`), writes an `unreadable` line for an unknown `schema` or type with a `[bkit-branches]` line, and gets a contract test.
- **Platform gap:** cloud machines run Linux and this machine runs macOS. A platform-specific failure can pass the cloud gates and the pre-land check, and surface only on the owner's batch push. Accepted.
- **Orphan branches:** a manager crash between landing and deletion, or a delete that fails twice, leaves an `origin/feat/*` head that holds every intermediate step commit. The run-start sweep (F1 step 9) lists and removes them.
- **Cursor concurrency cap:** each Cursor plan caps how many cloud agents run at once. A refused start counts as "no cloud slot", and the build waits for a local or cloud slot.
- **Private pauses depend on the worker's judgement:** the engine cannot tell that a question describes a security weakness. Marking it private is the worker's call, as it is for local workers today (goal **Agents mean well**).
- **Report file shape:** this design owns the report file's format (D27). If #1352 later adds a `bkit manage` family, it reads this format or replaces it in its own change. A contract test pins the line shape.
- **Silence threshold:** the 45-minute default for `--silent-after` is a starting value, not a measurement. The first managed cloud runs should check it against real step lengths, and #1355 may later supply the value.

## Risks and Action Items

None

## Recommended Next Step

```text
File the Suggested Plans issues, then /bkit-plan <first root plan's new issue>
```

Or, to address the reasons first: `/bkit-design #1293`
