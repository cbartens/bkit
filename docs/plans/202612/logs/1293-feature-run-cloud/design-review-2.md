Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

Reviewed: `design-v1-draft.md` against `design-input-1.md`, `docs/observability.md`, `docs/deployments.md`, the installed manager prompt (`.claude/commands/manage.md`), `.bkit/core/workflows/bkit-build.md` and `.husky/pre-push`. The product here is a CLI plus agent workflows, so "on-call" is the owner and the manager chat, and the monitoring stack is `status.jsonl`, `.bkit/stats.jsonl`, the `[bkit-<noun>]` stderr prefixes and the tracker (`docs/observability.md` § Scope).

Severity key: `high` = needs a design change before the plan, `medium` = fix in the plan, `low` = accept.

<!-- prettier-ignore -->
| # | Component or flow | What fails | How on-call detects it, as designed | Blast radius | Severity |
| --- | --- | --- | --- | --- | --- |
| FM1 | F2 start | `setup --cloud-for` push refused (pre-push gate, REST lookup, push protection), the host start command prints no session id, or Cursor refuses a start at its concurrency cap | Engine exit code in the manager chat. No log line is named. | One build. The slot returns. | low |
| FM2 | F3 step push, transient | Network blip between steps | Warning in the cloud session only. The next push carries the commit. | None | low |
| FM3 | F3 step push, permanent | `bkit ci wip-push` fails closed (REST lookup refused, `gh` missing, or a consumer's copy-and-own `.husky/pre-push` that lacks the new line), so the full gate runs against the 10-minute command cap. Push protection rejects a commit. Auth or proxy expires. | Only as `silent`, after the stall threshold. The branch is the sole report channel, so a failed push cannot report itself. | Every cloud build when the cause is systematic. One build otherwise. Unpushed commits are lost if the machine is reclaimed. | high |
| FM4 | F3 machine reclaimed mid-step | Unpushed commits lost, conversation kept | `silent`, or the wake finds the work missing | One step of one build | low |
| FM5 | Failure Path hand-off (`workflows fail` exit 8, `handoff` = manager or owner) | The worker stops and "reports `message` to the manager", or asks the owner in its own session. Exit 8 happens before any write, so nothing reaches the branch. | Only as `silent` | Every cloud build whose gate fails. This is the most common stop. | high |
| FM6 | F4 Decision Pause and answer | Pause push fails, wake not delivered, session not resumable, private pause | `pause-open` inbox line. A lost wake shows only as `silent` after the answer. | One build | medium |
| FM7 | `bkit branches follow` | `git fetch` fails (outage, expired token, rate limit), unknown `schema`, diverged checkout | Not specified. A failed fetch leaves every branch looking old. | The whole cloud fleet of the run | high |
| FM8 | `silent` verdict (F5 step 1) | False positive on a long step, or a pause answered hours after the last worker push. Nudge count lost on a manager restart. | Not detectable as a false positive | One build per false positive: the in-flight step, cloud quota, a local slot and a context reload | high |
| FM9 | Fence and takeover (F5, F8) | Fence push races a worker push. Session cannot be stopped. A fenced session fast-forwards onto the fence and resumes. | Non-fast-forward refusal covers only the push case. Nothing covers the resume case. | One build: two writers, or a surprise PR and CI run | high |
| FM10 | Landing (F6) | Conflict, red pre-land check, remote branch delete fails | The local ship's own output. A leftover branch is found only by the next run's start sweep. | One build, plus a public branch holding every step commit until a later sweep | medium |
| FM11 | Quota | Running cloud sessions after the 90% mark. A session whose manager died. | The weekly meter only | The account's shared quota, so every host's work | medium |
| FM12 | Version skew | The cloud worker's engine comes from the local `dev` it was cut from. The consumer's pre-push copy predates `wip-push`. | `follow` refuses an unknown `schema` "loudly" with no channel named. No check exists for the hook copy. | One build or every cloud build | medium |

## Observability Coverage

What the design gives every failure mode: a correlation key. The feature ID selects the log directory, rows carry `parent` and `host`, the branch head is a SHA, and inbox lines are keyed `(fid, kind, rowAt)`. That matches `docs/observability.md` § Correlation, and no trace service is needed (§ Scope).

What it gives none of them: a named `[bkit-<noun>]` log line at the point of failure, or a counter. `docs/observability.md` § Log Format makes the bracket prefix load-bearing for consumer log alerting, and the design never names one for `follow`, `wip-push`, the fence or the branch-route pushes. It adds no `counter` or `outcome` field to `.bkit/stats.jsonl`.

<!-- prettier-ignore -->
| # | Log at failure point | Counter | Correlation | Coverage |
| --- | --- | --- | --- | --- |
| FM1 | Missing | Missing | FID, `manage-bound` row | Partial |
| FM2 | Warning named, no prefix | Missing | FID | Partial |
| FM3 | Missing. `wip-push` fails closed without saying why. | Missing | FID | Missing (C4) |
| FM4 | n/a | Missing | FID | Partial |
| FM5 | Missing | Missing | FID | Missing (C2) |
| FM6 | Row and inbox line named | Missing | FID, `rowAt` | Covered for the push. Missing for a lost wake. |
| FM7 | Missing | Missing | None | Missing (C3) |
| FM8 | Missing | Missing | FID, push age | Missing (C3) |
| FM9 | Distinct exit code named for the push case only | Missing | `manage-handover` row, `reason` | Partial (C1) |
| FM10 | Ship's output. Sweep deletions unlogged. | Missing | FID | Partial |
| FM11 | n/a | Weekly meter exists | None | Partial |
| FM12 | "Loudly", channel unnamed | Missing | `schema` | Partial |

Cloud runs also lose measurements the local close takes from chat files on this machine. `docs/observability.md` § `[bkit-telemetry]` prefix records `time.split.idle` as `null` when a run's chats give fewer than 2 timestamps, so a cloud build's time and cost are partly unmeasured. See O1.

## On-Call Ergonomics

<!-- prettier-ignore -->
| Anticipated alert | Runbook obvious from the payload? | Recovery | Noise tuning |
| --- | --- | --- | --- |
| `pause-open`, owner-only (F4 step 6) | Yes. The decision file holds the question with lettered options, `Recommended:` and `Default if unanswered:`, and the manager's "Waiting on you" block carries it. | Human judgement. Idempotent, because `bkit decisions apply` skips answered items. | Fine. One alert per question, as for a local build. |
| `pause-open`, manager-answerable (F4 step 5) | Yes | Manager acts. Idempotent. | Fine |
| `silent` (F5 step 1) | No. The line names the FID but not the push age, the stall threshold in force, the nudges used or the session URL. The manager must find the URL in its notes. | Automatic: nudge, then fence. The fence is hard to undo, because the in-flight step is lost. | Untuned. The threshold is "the manager's existing stall rule" and #1355 has not landed (:387). Push age is a much sparser signal than the local watchdog's (C3). |
| `cloud-gap` | Yes. The row carries `missing` and the step. | Automatic takeover by a local worker | Fine. A wrong "cloud-fit" call costs one start plus one takeover, which the design accepts. |
| `failed` and the exit 8 hand-off | No. No flow exists for either (C2, O3). | Undefined | Not tuned |
| `diverged` | No. No flow exists. | Undefined | Not tuned |
| Pre-land check red or conflict ship cannot resolve | Yes, because it comes from ship's own output | Automatic takeover, using one local slot | Fine |
| Run-start warnings (F1 steps 3 to 5) | Mixed. Q-B and Q9 give the fix inline. The CI `create` / `delete` trigger warning names files and triggers but no fix. | The owner edits the consumer's workflows or accepts it | Warn once. A manager restart repeats them or loses them, which the design does not say. |
| Weekly usage at 90% | Existing | Existing | Existing. Running cloud workers are not covered (O5). |

The design's recoveries are mostly automatic and mostly idempotent, which is good for on-call. The weak spot is that the automatic paths all start from one detector (`silent`), which is the least reliable signal in the design.

## Operational Dependencies

New burdens the design adds. None of these blocks the design on its own.

- **Inbox kinds to watch:** eight new `kind` values in the run's `inbox.jsonl` (`step-done`, `pause-open`, `pause-answered`, `cloud-gap`, `failed`, `done`, `diverged`, `silent`). Each needs a documented manager action (O3).
- **Signals and alerts rows in `docs/observability.md`:** new rows for the inbox, the fence, `wip-push` and the run-start warnings. The design's doc list (:155) omits this file, and its own header says to update it when a signal or alert changes.
- **Log-prefix patterns:** new grep patterns under `[bkit-branches]`, `[bkit-ci]`, `[bkit-worktrees]`, `[bkit-workflows]` and `[bkit-steps]`, which consumer log alerting may depend on.
- **A runbook:** `.bkit/core/.bkit/workflows.md` § Cloud workers should hold the takeover and fence procedure and the probe results, because the manager prompt is not where an on-call reader looks first.
- **Pre-push hook drift:** every consumer's copy-and-own `.husky/pre-push` needs the `wip-push` line, or cloud pushes run the full gate (C4). That is a check at run start, plus a `docs/deployments.md` § pre-push checklist edit.
- **Manager notes:** one line per cloud worker (FID, host, session id, URL). They are the only place a session URL lives.
- **Probes before ship:** Claude start, Cursor live run, and (missing from the design) the REST pull lookup, `gh` presence and the whole pre-push hook inside each cloud host.
- **Branch hygiene:** `origin/feat/*` heads on GitHub for the life of a build, and the start-of-run sweep.
- **Owner time:** answering owner-only pauses for cloud workers through the manager chat's Allow prompt.

## Verdict Reasoning

`CONCERNS`. The architecture is operable: the branch is one durable, ordered record, pushes are plain and never forced, answers survive a lost machine, recoveries are mostly automatic and idempotent, and the fence gives a single writer. Nothing here needs a different design.

Four gaps must be closed in the design before the plan starts, because each one hides a likely failure behind the one signal the design relies on (`silent`):

- C1: a fenced branch only stops a session that tries to push. A session that reads the fence first flips to the PR route.
- C2: a failed step on a cloud worker reports nothing, although it is the most common stop.
- C3: `silent` can be wrong in both directions and triggers an automatic, hard-to-undo fence.
- C4: failures of the push itself cannot be reported through the branch, and the design neither bounds nor names them.

All four are fixed by adding rules or lines to flows the design already has, so this is not `FAIL`. The eight OPTIONAL items add counters, log lines, a runbook, and the docs the design leaves off its list. The open questions Q-A and Q-B each carry lettered options on separate lines, a `Recommended:` and a `Default if unanswered:`, so they raise no finding.

## CRITICAL

- **C1. A fenced branch stops only a session that pushes, so a session that reads the fence first can flip to the PR route.** The design stops a fenced worker when its push is refused (F3 step 3). A resumed or woken session does a fast-forward onto `origin/feat/{FID}` before anything else (F4 step 8), so it pulls the fence in with no push refused. The binding is then closed, and D3 sends a run with no open binding to today's `pr` rule. The build can open a PR and start CI while a local worker writes the same branch. That breaks success criterion 2 and the single-writer rule, and the worker's honest next step (a rejected push, then `git pull`) leads to it. Fix: make the route resolver and `steps finish` treat a branch that holds a `manage-handover` row as `stop`, the same distinct exit code as the refused push. Run the check straight after the resume fast-forward, and print one `[bkit-steps]` line naming the fence reason.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:129`, `:175`, `:218`, `:232`, `:278`
  **Confidence:** likely
  **Evidence:** § Architecture components table (route resolves `branch` only with an open binding), § Data Model `manage-handover` row ("A cloud session's next plain push is refused"), F3 step 3 (stop only on a refused push), F4 step 8 (fast-forward on resume), D3 (no binding means `pr`).

- **C2. A failed step on a cloud worker reports nothing to the manager, so the most common stop looks like silence.** In a managed run `bkit workflows fail` exits 8 with `handoff` = manager or owner before it writes anything. The local worker then stops and reports the `message` to the manager, or asks the owner in its own session. A cloud worker has no report path: nothing is pushed, and the owner is not in the cloud session. The manager's unstick procedure also reads the raw gate log, the branch diff and the earlier `directed-fix` rows, and the design does not say which of these reach the branch. F3 and F4 cover only the Decision Pause, so a failing gate (the usual reason a build needs the manager) waits out the silence threshold, takes up to three nudges, and ends in a fence. That is the stall this issue exists to remove. Fix: define the cloud form of the hand-off. The engine pushes a row that carries the hand-off `message` or the owner `question` before the worker stops, and the inbox gets a `handoff` kind. Say which unstick inputs the branch carries. Where the raw gate log cannot reach it, say that the manager hands the build to a local worker on the first exit 8.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:188`, `:214-234`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:148-152` (exit 8 routes: manager STOP and report, owner question in the session), `docs/observability.md:107` (exit 8 "before writing or releasing the lock"), `.claude/commands/manage.md:318-325` (§ Unsticking a worker reads the raw gate log, branch diff, `status.jsonl` and `directed-fix` rows). The design's flows name only the Decision Pause file.

- **C3. The `silent` verdict is the only detector for cloud trouble, and it can be wrong in both directions before it triggers a hard-to-undo fence.** Four gaps, one fix. (a) It uses push age alone. The local watchdog also reads the last commit, the `status.jsonl` tail, log-folder mtimes, lock holders and open decision files, and cloud pushes happen only at step ends, so a step with a long background gate looks silent. The threshold is the manager's 25-minute watchdog, with #1355 not yet landed. (b) The clock is not said to restart when an answer is recorded, and owner waits are long (p90 about 710 minutes), so the tick after an answer reads an old push as silence. (c) A failed `git fetch` (outage, expired token) leaves every branch looking old, so one outage spends every worker's nudges and fences the fleet once GitHub returns. (d) The "3 unsticks" cap counts `directed-fix` episodes in the engine, not nudges, and the design keeps no nudge count, so a manager restart resets it. Fix: `follow` prints `fetch-failed` as its own line and freezes all silence clocks while it lasts. The clock restarts at the newest of worker push, manager push and wake. A second cheap signal gates the fence (the host's session state where it reports one, or a heartbeat row per long gate). The cloud threshold is a stated number. The nudge count is an engine-written row that survives a restart.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:191`, `:236-241`, `:266-267`, `:387`
  **Confidence:** likely
  **Evidence:** § Data Model (`silent` "comes from the push age"), F5 steps 1 to 3, F8 (restart recovers branches and session ids only), § Risks (silence threshold), `.claude/commands/manage.md:282-286` (25-minute watchdog and the wider evidence the local check reads), `.bkit/stats.md` § Build time split (Owner wait p90 709.6 min, Tests p90 398.7 min).

- **C4. Failures of the push itself cannot be reported through the branch, and the design neither bounds nor names them.** D1 makes the branch the only report channel, so a worker that cannot push looks exactly like a silent one. Several causes are plausible and are not in the probe list. `bkit ci wip-push` fails closed on an unknown PR lookup, and the REST pull lookup through the cloud proxy is asserted, not probed. A consumer's `.husky/pre-push` is a copy-and-own template, so a repo whose copy predates the new line runs the full gate against the 10-minute command cap on every step push. Push protection can reject a commit for good. D9 tolerates failed pushes between steps with no limit, so a permanent failure piles up unpushed commits on a machine that can be reclaimed, which loses them (§ Cloud limits). Fix: classify push failures as fenced, transient or permanent. Stop the worker after a set number of consecutive failures with a distinct exit code and one line naming the cause. Make `wip-push` print why it chose the full gate. Add to the plan's first-task probes the REST pull lookup, `gh` presence and the whole hook (not only `wip-push`) on each cloud host. Add a run-start advisory when the consumer's hook copy lacks `bkit ci wip-push`, with the fix inline (`Advisories self-contained`).
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:132`, `:150-153`, `:250-255`, `:284`, `:366-372`
  **Confidence:** likely
  **Evidence:** D1 and D9, F7 step 4 ("`wip-push` fails closed"), § Cloud limits (10-minute cap, reclaim loses unpushed commits, GraphQL refused), § Dependencies and probes (no REST or hook probe), `.bkit/core/.bkit/templates.md:57` (the hook is copied, not rewritten by install), `.husky/pre-push:518-528` (the gate choice), `.agents/rules.md:229`.

## OPTIONAL

- **O1. Add counters and a cloud marker to the stats rows.** The design's reason for existing is throughput, but nothing records whether it pays off. Without counts, a takeover rate that makes cloud builds dearer than local ones is invisible. Add `counter` rows for cloud starts, takeovers by `reason`, fences, nudges, pushes by outcome and which gate `wip-push` chose. Add a `runtime: cloud` field to the build's `outcome` row. A cloud build's close also cannot read this machine's chat files, so its idle time is recorded as `null` (`docs/observability.md` § `[bkit-telemetry]` prefix). Say so in the field, so the stats report does not mix the two kinds silently.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:157-194` (§ Data Model)
  **Confidence:** likely
  **Evidence:** § Data Model lists no `counter` or `outcome` change. `docs/observability.md` § `[bkit-telemetry]` prefix describes the null-idle case. `.bkit/stats.md` § Build time split is the report that would mix them.

- **O2. Name the log lines and list `docs/observability.md` and `docs/deployments.md` among the doc surfaces.** The build changes signals, alerts and the pre-push gate choice, but the design's doc list (:155) leaves out both files. `docs/observability.md` says to update it when a signal, destination, correlation key or alert changes, and treats the `[Context]` brackets as load-bearing. Give each new failure point one line with its prefix (`follow` fetch failure and diverged checkout under `[bkit-branches]`, `wip-push` gate choice under `[bkit-ci]`, the fence under `[bkit-workflows]`, push refusals under `[bkit-steps]`, sweep deletions under `[bkit-worktrees]`), and add the grep patterns to § Log Format.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:155`
  **Confidence:** proven
  **Evidence:** `docs/observability.md` header ("Update when: A signal, destination, correlation key or alert changes") and § Log Format. The design's § Architecture doc list.

- **O3. Give every inbox kind a manager action, and add the missing ones.** F5 covers `silent`, and F4 covers `pause-open`. `failed`, `diverged` and `done` with a failed landing have no flow, and "refuses an unknown `schema` loudly" (:381) has no kind to appear as. Add an `unreadable` kind and a short table of kind, meaning and manager action. Define the `silent` key too, because it has no `rowAt` (suggest the tip SHA, so a re-run writes nothing twice). Include the host and session URL in the manager's alert text, so on-call need not find them in the notes.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:188-189`, `:381`
  **Confidence:** likely
  **Evidence:** § Data Model inbox bullets and § Risks (engine version skew).

- **O4. Say what happens when the fence push itself fails.** The manager's fence is a plain push on top of the head it last followed. A worker that pushes between that fetch and the fence (always possible at run end, when workers are still active) makes the fence push non-fast-forward. Specify fetch, fast-forward and retry with a bound, and what the manager does when the bound is spent (report, and start no local worker, as the component table already requires). A refused fence should not leave a run that ends with `run-end` fences unplaced.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:134`, `:240`, `:266`
  **Confidence:** likely
  **Evidence:** Component table (Fence row), F5 step 3, F8 (run end fences every bound worker).

- **O5. Bound running cloud sessions at the 90% mark and when the manager is gone.** "No new builds start" (D7) leaves running cloud workers burning the shared quota, and the design cannot stop a session (§ Dependencies and probes). Say what the manager does at 90% for a running cloud worker (a wake message to stop at the next step, then a fence). Give each cloud brief a time limit after which the worker stops at a step boundary, so a dead manager does not leave a session running unattended.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:53`, `:282`, `:372`
  **Confidence:** likely
  **Evidence:** Process Sketch last line, D7, § Dependencies and probes (stopping a session), F8.

- **O6. Make the remote branch delete observable and retried.** `bkit worktrees remove` is the only thing that deletes `origin/feat/{FID}`, from this machine, and F1 step 6 sweeps leftovers only at the next run start. A failed delete leaves a public branch that holds every intermediate step commit until then. Log each delete and each refusal with the branch name, retry once at landing, and list sweep candidates in the run-start summary before deleting them.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:205`, `:248`, `:383`
  **Confidence:** likely
  **Evidence:** F1 step 6, F6 step 4, § Risks (orphan branches), D16.

- **O7. Put the fix in the run-start CI warning and keep the warnings across a restart.** F1 step 4 names each workflow file and trigger but not what to change (for example add a branch filter or an `if:` on the `create` and `delete` events). F1 steps 3 to 5 warn "once", and a manager restart either repeats or loses them, so record them in the manager notes.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:202-204`
  **Confidence:** likely
  **Evidence:** F1 steps 3 to 5, D19, `.agents/rules.md:229` (advisories carry the load-bearing fix inline).

- **O8. Mark cloud-built landings so a red batch push can be traced.** The owner's push of `dev` is the first full-suite run on cloud-built code, and cloud machines run Linux while this machine runs macOS (:382). Record the build's `host` and runtime on its landing's status row, which the local ship already carries onto `dev`, so a red suite can be matched to the platform gap quickly.
  **Location:** `docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md:174`, `:382`
  **Confidence:** possible
  **Evidence:** § Data Model `manage-bound` row (`host`) and § Risks (platform gap).

## OUT OF SCOPE

- **Security questions:** whether a worker marks a pause private correctly, the push-protection policy in Q-B, and the `[skip ci]` exception to **Code commits** belong to the security lens. They are not assessed here.
- **#1355's watcher tuning and #938's conflict step:** both are other issues' work. This review asks the design to state the threshold it needs (C3) and does not set it.
- **Hosted dashboards or distributed tracing:** bkit operates none (`docs/observability.md` § Scope). The FID, `parent` and head SHA are enough correlation for this feature.
- **Codex, Antigravity and OpenCode operability:** the design supports none of them yet (D17). Review each when its probe lands.
- **A `bkit manage` command family:** #1352 has not decided it, and the design keeps `follow` on the `branches` noun.
