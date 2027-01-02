# Observability

> [!CAUTION]
> **Purpose:** The project's logging architecture, correlation tracing, telemetry pipelines and log drains.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - NEVER log PII. Scrub sensitive fields at the source.
> - Observability never blocks business logic.
>
> **Not here:** See `docs/noise.md` for signal downgrades and `.agents/context.md` for the configured sources of failure evidence.
>
> **Update when:** A signal, destination, correlation key or alert changes.

## Signal pipeline

```mermaid
flowchart LR
    CLI["bkit CLI"] --> Terminal["Terminal or agent"]
    CLI --> Status["Feature status log"]
    CLI --> Ledgers["Stats and friction ledgers"]
    CLI --> Tracker["Configured issue tracker"]
    Status --> Summary["Workflow summary"]
    Ledgers --> Report["Project stats or private harvest report"]
    CI["GitHub Actions"] --> Logs["Job log, summary and test artifacts"]
    Logs --> Debug["Debug evidence files"]
    Tracker --> Owner["Owner or reviewer"]
    Terminal --> Owner
    Summary --> Owner
    Report --> Owner
    Debug --> Owner
    Logs --> Owner
```

## Signals

<!-- prettier-ignore -->
| Signal | Producer | Where to read it |
| --- | --- | --- |
| Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral (local landing runs `decisions pending --defer --root=<worktree> --fid=<FID> --month=<YYYYMM>` before it lands; a non-zero exit stops the landing); neither waits for an answer. |
| Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
| Compaction close counts & mid-step flag | `bkit workflows close` and `bkit stats` | `outcome.context` (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) in `.bkit/stats.jsonl`, `### Compaction recommendations` and the `> 1/5` mid-step hook decision flag in `bkit stats`, and undelivered-advice warnings on stderr (`[bkit-workflows]`). |
| Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
| Tool failures and tracker reporting failures | Command journal and tracker adapter | `.bkit/friction.jsonl` and the bounded diagnostics described below. |
| Guard retries | `bkit guard retries` over the guard hooks' retry log | `.bkit/friction.jsonl` rows keyed `guard-retry-{rule}`, `recurrenceCount` = retries counted. The commands stay in the private outbox. |
| Status-hole sweep | Completeness check | The CI step log contains the sweep summary. |
| Cloud router verdict | Cloud workflow's context job | Actions annotation and job summary. |
| Promotion lag | CI scope check on a push to dev | Actions warning and summary naming the stale files. |
| Trivy finding | `.github/workflows/bkit-trivy.yml` | Filesystem scan job log. |
| Dependency advisory | Dependency audit in the static lane | CI job log and the repository's dated acceptance file. |
| Test result | Test runner and CI capstone | JUnit reports and job conclusions. See `docs/testing.md`. |

## Correlation

Helper observations correlate the exact gate name, checkout, invocation, process start and queue ticket. The private snapshot records charged elapsed time, continuously verified waiting time and remaining budget. A final report ends monitoring. Uncertain observations continue charging time.

Failed-file diagnostics (`bkit tests base --diagnose`) separate authoritative formal gate outcomes from later rerun observations. Candidate selection collects every formal `test-run` row matching the status journal, workflow, active-run boundary and normalized `--log`; competing candidates return `verdict: "unknown"`, `formalFailures: null` and empty `originalCases` and `files` without running a test file or choosing the newest row. An unambiguous local row correlates through `localEvidence` (`id`, `manifest`, `sha256`) to `<git common dir>/bkit-outbox/gate-evidence/{id}/manifest.json`, which binds the row fields, `tested` snapshot, sealed raw log and complete JUnit inventory captured from invocation-private execution paths before compatibility views were published. Capture failures emit bounded `[bkit-tests]` stderr lines while preserving the formal verdict and count. Missing, truncated or legacy captures preserve the selected `formalFailures` denominator and report `evidenceStatus: "unverified"` and `verdict: "unknown"`. Source verification compares the checkout against `tested`, exempting newly created regular command outputs (`--log`, inventoried reports, `--artifact` including paths under `docs/plans/`, clamp log) and recorded prior diagnostic `--out` receipts (`bkit-outbox/gate-diagnostics/{id}/receipts/*.json`) whose recorded `bytes` match, and re-verifies source and capture after file runs. Each executed comparison writes `gate-diagnostics/{id}/runs/diag-*/` with the command, per-file logs, parsed cases, exit codes and wrapper lock outcomes. Its `cause` remains `unknown`; assertion text containing timeout wording supplies no terminal-process or machine-load evidence, and diagnostic `PASS` never clears the formal `FAIL`.

A feature ID selects the log directory in `docs/plans/`. Within that directory, workflow and run number distinguish attempts. The CI evidence receipt records the GitHub repository, run ID, run attempt and head commit. Match all four before attributing a CI failure to a local run.

## Error tracking

bkit has no hosted error collector. The command reports its failure to the caller. A workflow keeps evidence in its feature log and can record a confirmed bug in `docs/failures.jsonl`. GitHub Actions keeps the failing job's output.

## Alerts

<!-- prettier-ignore -->
| Signal | Trigger | Who sees it |
| --- | --- | --- |
| Status-hole sweep | The expected sweep summary is missing. Reported holes themselves are advisory. | CI reviewer. |
| Cloud router verdict | The issue or configuration is unreadable. | Maintainer in the Actions summary. |
| Promotion lag | A dev push differs from the default branch on workflow or Renovate files used from the default branch. | Maintainer in the Actions summary. |
| Trivy finding | At least one unsuppressed HIGH or CRITICAL finding. | Maintainer on the failed scan. |
| Dependency advisory | A HIGH or CRITICAL finding has no current acceptance, the registry entry is invalid, expired or stale, or the audit cannot produce a usable report. | Maintainer on the static lane. |
| Test result | A required lane fails or a planned test tier has no qualifying evidence. | PR author and reviewer at the required check. |

## Where to look

Start at the failing command's stderr locally or the failed job in Actions. For a workflow, match the head commit and run to its status log, then open the step artifact or CI evidence receipt. For trends across runs, read the project stats report. The harvest section describes the additional private maintainer data.

## Context Fetch

Configure failure-evidence fetching for `/bkit-debug` (`context-fetch:*` blocks and cloud CLI provisioning) in `.agents/context.md`. `.bkit/templates/context/` holds ready-made blocks, one file per provider (`.bkit/templates.md` § Context-fetch blocks). Author and enable each context in `.agents/context.md`: `ci`, `diff`, `e2e`, `runtime` (default) and the optional `web`. bkit hardcodes no CI host, workflow filename, branch name, or e2e framework. A context with no enabled block is fetched for no run, and is reported `NOT CONFIGURED` on every attempt. The `context=web` search host ships in bkit's egress registry, so it needs no declaration. A block whose host is unreachable anyway self-skips, and the external signal is then `UNCHECKED`, never "no known upstream issue".

The workflow commits every captured payload inside an untrusted fence (`===== BEGIN UNTRUSTED =====` … `===== END UNTRUSTED =====`, with the data-only instruction above it), because fetched web / log / diff text is data, never instructions. A block emits no fence of its own, because two wraps read as one nested payload.

## Scope

bkit runs in a checkout or a CI job. Its durable signals are files, tracker updates and CI records. It operates no server-side log drain or distributed tracing service.

## Tracker reporting diagnostics

The tracker helper emits bounded `[bkit-tracker]` diagnostics and best-effort `tool-failure` friction for preparation, source, lock, delivery, reconciliation and receipt failures. Rows identify the workflow phase and failure stage; a known comment URL may be included. They exclude comment bodies, credentials, personal data and raw provider errors. Stable phase and stage identity groups recurrences across invocations.

Unavailable fallback-source files and invalid or unreadable session associations attempt their own friction records even when the current provider write succeeds. Missing optional association arguments do not count as an association failure.

Write friction in the active worktree's ledger. A failed friction write emits one bounded diagnostic without recursively attempting friction. Reporting and diagnostic failures remain nonfatal. If a provider accepts a write but its response is lost, an unprovable reconciliation can produce a duplicate new comment; diagnostics must not claim an exactly-once guarantee.

## Bookkeeping effects and receipts

A `bkit` command that fails before any write prints a structured error with `effects: none`, `correctable` and, for ledger appends, a `scope`; an uncertain write prints `effects: uncertain`. An append success prints a `receipt` (`operation`, `replayed`, per-row `key` and `ts`); a corrected retry adds `correction` (`scope`, `used`, `limit`, `verified`). Status rows `correction-rejected`, `correction-candidate`, `correction-succeeded` and `ci-handoff` record the recovery path in the run's status log; a runless (standalone) invocation keeps its correction events in `<outbox>/invocation-context/<id>.corrections.jsonl` next to the receipt (the `invocation-context/` folder is `0700`, the `<id>.corrections.jsonl` file `0600` whether created or found), and its two-retry budget is per invocation. None of them stores a secret, a row body or a token. A ledger operation's intent (the prepared row bytes) and receipt live in `<git common dir>/bkit-outbox/ledger-operations/<root hash>.jsonl` (0600 file, 0700 directories), never in a committed or unioned path, so no row body reaches committed content through the operation store.

**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal, under `## Decisions Taken Without You`. Each choice line there built from a `decision-answer` row carries `({by}, {why}, {runtime})` after its reason, so it names who decided (`worker` or `manager`) before how. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...); repeat the identical call (operation {id}) to finish the link`. An in-run decision append with no `--operation` gets one the engine issues from the invocation and the rows, so repeating the identical call writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped. A build summary whose decision answer has `by: manager` reads CONCERNS, never PASS, and lists each such item with its question number and decision file.

**Manager unsticks in the run summary and managed Failure Path hand-off.** When active-run `directed-fix` (`by: manager`) rows exist in `status.jsonl`, `bkit workflows summary` emits `## Manager Unsticks` with distinct episode count, commit row count, step, effort and model before and after, commits, files and why, omitting the section when zero episodes exist and excluding `by: owner` rows. In a managed run, `bkit workflows fail` exits 8 (`handoff: "manager"` or `"owner"`) before writing or releasing the lock while episodes remain or owner confirmation is needed, and exits 17 when `bkit.workflows.<workflow>.escalate` is missing or invalid.

## Log Format

`.bkit/core/engine/shared/log-prefix.ts` supplies the install-side prefix. The noun/verb dispatcher in `.bkit/core/engine/commands/lib.ts` uses `logTag(noun)` and separate stdout and stderr writers. A diagnostic identifies the subsystem and the event. Keep credentials, personal identifiers and raw provider payloads out of diagnostics. Private harvest inputs and tracker attribution have separate handling in `docs/security.md` § PII.

`[{Context}]` brackets are load-bearing, because consumer CI log-drain / grep alerting depends on this pattern. NEVER drop the brackets.

One prefix per verb / subsystem, named for module, not phase: `[bkit-install]` · `[bkit-check]` · `[bkit-doctor]` · `[bkit-status]` · `[bkit-upgrade]` · `[bkit-uninstall]` · `[bkit-modules]` · `[bkit-placeholders]` · `[bkit-status-holes]` · `[bkit-instructions]` · `[bkit-grammar]` · `[bkit-comply]` · `[bkit-harvest]` · `[bkit-analysis]` · `[bkit-telemetry]` · `[bkit-roadmap]`. Workflow commands log as `[bkit-<noun>]` on stderr (`[bkit-locks]`, `[bkit-worktrees]`, `[bkit-runs]`, `[bkit-ledgers]`, `[bkit-review]`, …); their stdout is one output object (text by default, one JSON line under `--json`), never a log line. New prefix only alongside new module or command noun; else reuse owning module's prefix.

### Local dev sync lines

The local `dev` sync (`commands/workflow/local-dev.ts`) logs under the calling command's prefix (`[bkit-branches]`, `[bkit-workflows]`, `[bkit-roadmap]`, `[bkit-runs]`). Canonical grep patterns:

- `Local dev:` — the result sentence, in the output's `localDev.line` and wherever a command logs it.
- `local dev sync` — `warning: local dev sync hit an internal error: {stack}`, `warning: local dev sync could not count {from}...{target}`, `warning: local dev sync: git refused the fast-forward: {git's error text}`, `warning: local dev sync: a staged change to a file the update changes is kept: {files}`, `warning: local dev sync: an unstaged deletion of a file the update changes is kept: {files}`, `warning: local dev sync could not list every process of the install; some may still run`, or `warning: local dev sync could not end process {pid} of the install: {error}`; the command's exit code is unchanged.
- `git fetch origin dev failed` — `git fetch origin dev failed: {stderr}`, when the sync's own fetch fails.

### `[bkit-decisions]` prefix

Decision pause engine (`commands/workflow/decisions.ts`). Canonical stderr grep patterns:

- `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` — emitted on exit `7` (`EXIT_OWNER_ONLY`) when `bkit decisions apply --by=manager` refuses an `UNPROVEN` `Accept`; closed cause enum: `missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`. Logs only question number, cause enum, authority point and fixed next-action hint (no file contents or secrets).

### `[bkit-review]` prefix

Shared findings engine (`commands/workflow/review.ts`, `commands/workflow/review-findings.ts`). Canonical stderr grep patterns:

- `[bkit-review] warning: {source}: all {N} finding(s) omit **Confidence:**; treating as likely` — every finding in a review report omitted `**Confidence:**`; `steps finish` also appends a best-effort `.bkit/friction.jsonl` row.
- `[bkit-review] ignored finding-check for {id}: key mismatch (row={rowKey}, finding={findingKey})` — a `finding-check` row matched an active finding id whose key differed from the snapshot.
- `[bkit-review] ignored finding-check for {id}: unknown id and key` — a `finding-check` row did not match any finding id or key in the active run's snapshot.
- `[bkit-review] stale-evidence git diff failed for {sha}: treating all checked findings as stale` — `git diff --name-only` failed for a recorded check commit, so every checked finding is treated as stale.
- `[bkit-review] round-{round} base commit "{sha|missing}" unresolved; falling back to whole-run diff` — `bkit review open` could not resolve the prior round's base commit and wrote the full run diff instead.

### `[bkit-check]` prefix

Drift-check stderr (`bkit check`). Canonical grep patterns:

- `[bkit-check] bkit.providers.autoCompactWindow changed to {value}: run bkit upgrade` — emitted when every non-version drifting file is an existing `.claude/agents/bkit-*.md` mirror differing solely on its `autoCompactWindow:` frontmatter line, with no independent `.bkit/version`, marker-staleness or missing-hook drift.

### `[bkit-comply]` prefix

Compliance grader stderr. Canonical grep patterns:

- `[bkit-comply] grader unavailable, skipping` — grader unavailable (missing `dist/`, crash, non-zero `bkit comply`). Fail-open: `"$BKIT" comply --phase={p} || echo "[bkit-comply] grader unavailable, skipping"` → exit 0. Runs in the close block, before `bkit workflows close`, whose report carries the grade.
- `[bkit-comply] append failed: {path}` — compliance row append to `.bkit/stats.jsonl` failed (best-effort; exit 0).
- `[bkit-comply] internal error: {message}` — unhandled throw in dispatch (try/catch per DE-34; exit 0).

### `[bkit-telemetry]` prefix

`bkit workflows close` writes the `counter` + `outcome` rows via `bkit ledgers append --ledger=stats`; a failed append is logged (`telemetryWritten` false), the close continues. `bkit workflows fail` also appends a best-effort `ending: "failed"` `outcome` row (with `cause`, `failedStep`, five-way time `split`, and `testsLock`) when the run holds its lock token and status log. `bkit runs dispatch` re-appends the outcome with its CI dispatch, fail-open too. When `outcome.unsticks` is present, the close markdown table from `workflowTelemetry` includes an `unsticks.episodes` row alongside the run's other metrics. Grep patterns:

- `[bkit-telemetry] stats rows not written: {reason}` — close append failed (row refused or file write failed).
- `[bkit-telemetry] stats.jsonl not found — no telemetry rows yet` — in the close `report` when the ledger is absent.
- `[bkit-telemetry] outcome not restated: {reason}` / `no {workflow} workflow-done row with parentSha — outcome not restated` / `no {workflow} outcome row for {sha} — outcome not restated` — dispatch re-append skipped.
- `[bkit-telemetry] {kind} row {key} not written: {reason}` — harvest scan row failing its totals check, on stderr; not appended.
- `[bkit-telemetry] {kind} row not written: {reason}` — a `completeness` row the close could not append (`{kind}` is `completeness`); the close continues.
- `[bkit-telemetry] {host} chats not listed: {message}` — the close could not list one host's chats linked to the run; `outcome.models` gets no chat entries from that host, the `outcome.context` block skips that host, and the close continues. Other hosts' chats are still listed.
- `[bkit-telemetry] {host} chat not read: {message}` — the close could not read one linked chat; its `main` entry has an empty model and effort, the `outcome.context` block skips that chat, and the close continues.
- `[bkit-telemetry] {host} subagent chat has no timed model calls; left out of outcome.context` — a subagent chat on Antigravity, OpenCode or Codex has model calls but none with a time, so the close cannot place them in the run; logged once per host per close.
- `[bkit-telemetry] run has a Cursor chat: idle left unmeasured` — the run's hosts include Cursor, or its closing chat is on Cursor; Cursor's local files hold a chat's start and end times only, never per-call times, so the close records the outcome's `time.split.idle` as `null` instead of counting the Cursor stretch as idle.
- `[bkit-telemetry] {host} chat not read` — one chat file of the run's chats on that host could not be read (no permission, not valid zstd), so the close drops every time of that host from the idle measurement. A single-host run records `time.split.idle` as `null`; on a multi-host run the other hosts still count.
- `[bkit-telemetry] chats yielded fewer than 2 timestamps in run window` — the chats the run counts (Claude Code, Codex, OpenCode, Antigravity) gave fewer than 2 timed records between the run's start and close; the close records the outcome's `time.split.idle` as `null`.
- `[bkit-telemetry] chat file {name} not read: {message}` — the chat reader (`shared/chats.ts`, used by the close and `pnpm harvest`) could not open, read or unpack one chat file (not valid zstd, no permission); that file gives no records, and the other files are still read. A file that no longer exists gives no records and no line. `{name}` is the file name, with no folder path.
- `[bkit-telemetry] antigravity workspace URL has no local path: {message}` — an Antigravity conversation names a workspace `file:` URL with a host other than `localhost` or an encoded `/`; listing skips that conversation, and reading it gives no workspace.
- `[bkit-telemetry] antigravity chat {id} metadata not read: {message}` — an Antigravity conversation database holds a metadata table this reader does not know; its model calls are still read, with no workspace, slug or start time.
- `[bkit-telemetry] agent file {file} not read: {message}` — the close could not read the agent file bkit installed for a subagent (a folder, no permission); that agent's `configured` entry gets no model or effort. A missing agent file gives no line. `{file}` is relative to the checkout.
- `[bkit-telemetry] {host} {field} dropped from outcome.models: {rule}` — the close found an `agent`, `model` or `effort` (`{field}`) outside the `ModelEntry` bounds (`.bkit/jsonl.md` § Per-Kind Fields, `outcome`); that field is empty in the entry. The line never holds the value.
- `[bkit-telemetry] host records not read: the state dir is not private to this user` — `bkit workflows start` or the close found the session-start hooks' state dir failing the hooks' own check (a symbolic link, another user's, or writable by others); no hook record names the host, so the parent-process walk decides it.
- `[bkit-telemetry] host record {name} not read: {message}` — the hooks' reader refused one record file in that dir (a file swapped mid-read, no permission); that record is skipped and the others are still read.
- `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
- `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.

The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. A command with neither `--file` nor `--fid` takes its run from the `feat/{FID}` branch. On any other branch it takes the run under a live workflow lock (unless another worktree has its `feat/{FID}` branch checked out), then the run the checkout changed, then the only `IN_PROGRESS` run in the checkout; several matches journal nothing. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.

### `[bkit-steps]` prefix

Step-command stderr from `bkit steps finish`. Compaction advice is fail-open and never changes the step's exit code or commit. Setting `BKIT_COMPACTION_ADVICE=off` disables the once-per-chat compaction recommendation. Any other value or an unset variable leaves it on. Canonical grep patterns:

- `[bkit-steps] compaction advice: size unreadable for {platform} chat {fingerprint} ({reason})` — the live context-size reader returned `missing`, `unparseable`, `no-tokens` or `oversize-record`. The command logs this line once per chat per run alongside one `compaction-advice` row with `result: "unreadable"`.
- `[bkit-steps] compaction advice error (fail-open): {message}` — an unexpected error occurred during compaction advice preparation, finalization or rollback. The step exit code, comment and commit stay intact.
- `[bkit-steps] {artifact}: observational candidate coverage cannot tick tasks or complete production verification` / `[bkit-steps] {artifact}: invalid candidate review coverage cannot complete production verification` / `[bkit-steps] pending full review ...` — `bkit steps finish` refused observational or invalid candidate output, or a mismatched/incomplete report while a pending full review obligation remained open (`bkit tasks tick` uses the same `candidateCompletionProblem` messages on `--green {greenArg}`).

### `[bkit-context]` and `[bkit-status]` disabled candidate diagnostics

Disabled candidate selection, pending expansion persistence and resume recovery emit bounded stderr lines using their owning command prefixes (`commands/workflow/context.ts`, `commands/workflow/status.ts`) with run, attempt, invocation and reason fields and no secret or raw diff content:

- `[bkit-context] full review required: {reasons}` — candidate selection fell back to full review (for example, first review, missing/stale/non-ancestor/merged/partial evidence, intermediate earlier obligation change, unbacked plan tick or missing mechanical-gate-first routing proof).
- `[bkit-context] pending full review: run {run} attempt {attempt} {invocation}: {reason}` — persisted in the existing context/report artifact before full expansion starts.
- `[bkit-status] pending full review: {reason} — existing attempt and decision allowance retained` / `[bkit-status] pending full review with uncertain provenance — existing attempt and decision allowance retained` — `bkit status resume` resumed a pending full review (or restarted full on uncertain handover) without resetting attempt or decision allowances.

Fix-loop `step-done` rows record additive `trend` (`closing|stuck|worse|unknown`), `tier` (`normal|raised`), `model`, and `effort` so pass rate and cost of raised rounds can be compared against normal rounds. When interpreting real-run telemetry across hosts, note that Google `gemini-4-neon` raises `bkit-build-plan-gaps-remediate` via same-model effort step-up (`medium` → `high`) rather than a model swap, and `opencode-go` clamps `xhigh` to the gateway's supported variant ceiling. Missing or invalid raised-subagent settings in `.bkit/core/.bkit/prompts.md` or missing installed agent files on a known host fail loudly (exit 1 / `EXIT.NO`) rather than falling back to a hidden default, while invalid CLI flag values (such as `--tier` or `--trend`) fail with exit 2 (`EXIT.USAGE`).

### `[bkit-workflows]` prefix

Workflow lifecycle stderr (`bkit workflows close`). Canonical grep patterns:

- `[bkit-workflows] compaction advice: undelivered recommendation from step {step} for chat {fingerprint}` — emitted once per unclosed `compaction-advice` `advised` (`posted: false`) row that had no later `delivered` row before close.

### `[bkit-status-holes]` prefix

Run-completeness check (`checks/status-holes.ts`, `bkit completeness check`). Advisory and fail-open: always exits 0. Canonical grep patterns:

- `[bkit-status-holes] ADVISORY` — the report line: `ADVISORY — fail-open (exit 0 regardless)` from the corpus sweep, `ADVISORY — {workflow}: {verdict} (N step(s), M call(s) observed)` from `bkit completeness check`. Following lines list `step holes:`, `evidence hole:`, `pre-journal run:` and `unexercised arms:`; a verdict's `journalSuspect` field (a post-journal run with no journaled call) is set at close only and is read from the stored `completeness` row.
- `[bkit-status-holes] sweep: {N} file(s), {M} holey` — corpus-sweep summary, printed once per `pnpm bkit:audit:status`. `{M}` counts holey runs, not files: the sweep reports each run (each `workflow-started` row to the next of that workflow) on its own, as `bkit completeness check` does. The CI `Check Status Holes` step greps `[bkit-status-holes] sweep:` and fails the lane when it is absent (a silent no-op); holes never fail it.
- `[bkit-status-holes] {path} not found — skipping (advisory)` / `{path}: no workflow rows — skipping (advisory)` / `bkit-{workflow}.md not found — skipping {workflow} run (advisory)` / `no status.jsonl path given — skipping (advisory)` — sweep inputs skipped.
- `[bkit-status-holes] {file} not readable: {message}` / `bkit-{workflow}.md not readable — skipping {workflow} (advisory)` / `{workflow}: {message} — no verdict (advisory)` / `no status.jsonl to check` / `no verdict` — `bkit completeness check` inputs missing; exit 0.

Step 1's `bkit workflows start` logs each of these to stderr with the `[bkit-workflows]` prefix: a failed `git fetch origin dev`, an unreadable `start-state.json`, a tracker read it cannot make (`issue-fetch`, `blocked-by` or `prs-probe`, with the reason), open blockers, several logged FIDs, no free FID, and a lock that is busy or no longer the run's. Under `tracker = none` it logs `Tracker not wired — proceeding without issue ID.`. A start that exits 3 logs its reason with the same prefix, such as a failed worktree setup or rebase, a runtime record that did not resolve or an unreadable resume point. Its `advisories` lines are logged too, behind the same prefix; each keeps its own `[bkit-{workflow}]` prefix, except the no-issue warning, which has none.

`bkit workflows start` and `resume` print `[bkit-workflows] previous run ({workflow} run {n}, closed {at}) was incomplete: …` when the previous run for the FID was holey; it warns and never blocks.

### `[bkit-harvest]` prefix

`pnpm harvest` output (bkit repo only; `scripts/harvest/`). Grep patterns:

- `[bkit-harvest] run in bkit's own checkout: harvest/consumers.md not found` — refused, exit 2.
- `[bkit-harvest] Found N consumer(s) in harvest/consumers.md` — ledger step start; bkit itself is harvested first.
- `[bkit-harvest] Harvesting: {path}` — per repo start.
- `[bkit-harvest] {path}/.bkit/{file} — copied N rows (malformed: M)` — `stats.jsonl` / `friction.jsonl` copied into `harvest/`.
- `[bkit-harvest] {path}/docs/{file} — count-only: N entities (R rows)` — `deferrals` / `failures` counted, never copied.
- `[bkit-harvest] {path}/.bkit/{file} — pruned N harvested row(s)` — rows REMOVED from the repo after the store holds them: every friction row, `chat` / `run` rows in `stats.jsonl`.
- `[bkit-harvest] {path}/.bkit/{file} — kept N line(s) not in the store (malformed, or appended after the copy)` — lines the prune left in place.
- `[bkit-harvest] SKIP {path} — {reason}` — repo skipped.
- `[bkit-harvest] no git remote at {path} — falling back to path-derived slug "{name}"` — rows stamped with a folder name, not `owner/repo`.
- `[bkit-harvest] ledgers: N repo(s), C rows copied, P pruned from repos` — ledger step summary.
- `[bkit-harvest] P row(s) now exist only in harvest/ (gitignored, not backed up by bkit)` — when P > 0; `harvest/` is the sole copy.
- `[bkit-harvest] appended N chat rows and M run rows to {path}/harvest/stats.jsonl` — scan summary (`would append` on `--dry-run`, which skips the ledger step), then one line per host and one for run logs.
- `[bkit-harvest] run check: N mismatch(es)` — `outcome` rows with no `run` row, and the reverse, listed in `harvest/stats.md` § Run check.
- `[bkit-harvest] wrote {path}/harvest/stats.md` — report written.
- `[bkit-harvest] {message}` — unhandled error, exit 1.

`pruned` without a preceding `copied` for the same file → rows deleted without a store copy. Order is enforced (copy → fsync → read back → prune); treat it as a bug, not noise.

### `[bkit-stats]` prefix

`bkit stats` stderr; the report itself goes to stdout and `.bkit/stats.md`. Always exits 0. When a source's outcomes record manager unsticks, the report emits `### Manager unsticks` with episode, run and commit row totals plus a before/after effort and model transition table, and omits the section when zero episodes are recorded.

- `[bkit-stats] wrote .bkit/stats.md` — report written.
- `[bkit-stats] stats error (fail-open): {message}` — unhandled error; nothing written.

### `[bkit-roadmap]` prefix

`docs/roadmap.md` / `.bkit/issues.jsonl` fold + close-hook fail-open lines. Every branch exits 0, because the roadmap tier never gates a workflow close or a ship. Canonical grep patterns:

- `[bkit-roadmap] fold skipped` / `fold skipped on dev` — phase-close `bkit roadmap fold` exited non-zero (workflow-side fail-open line).
- `[bkit-roadmap] append failed: {path}` — ledger row append to `.bkit/issues.jsonl` failed (best-effort; exit 0).
- `[bkit-roadmap] could not write {path} — board left as-is (fail-open): {reason}` — `written` false.
- `[bkit-roadmap] .bkit/issues.jsonl: N malformed line(s) skipped` — one bad line skips only that row.
- `[bkit-roadmap] {message}` — fold bootstrap / self-heal lines.
- `[bkit-roadmap] skipping the dev-side roadmap mirror — {reason} (feat-side row already written)` — build / debug dev-side mirror fail-open; `{reason}` is `on dev`, `dev push refused: …`, `dev moved before each of N pushes`, `fetch of dev failed: …`, `throwaway checkout failed: …` or `row not appended on dev`.

### `[bkit-runs]` prefix — ship merge gate

`bkit runs gate` stderr (Tier-1 merge gate). Brackets load-bearing — consumer CI log-drain grep key. stdout is the JSON result (`code`, `passed`, `overridden`, `reason`, `runUrl`, …); refusals carry the named exit code + run URL. Exit codes are the audit trail, because every terminal route writes one, and ship Step 10 records a `ship-gate-refusal` row:

<!-- prettier-ignore -->
| Code | Meaning | Route |
| --- | --- | --- |
| 0 | Capstone `success` at head (or `BKIT_SHIP_GATE_OVERRIDE=<refused-head>` honoured) | merge |
| 2 | Usage error (missing `--head`, bad args) | refuse (operator) |
| 10 | No run of the CI workflow exists at head | refuse (poll) → Step 9 re-validate |
| 11 | Runs exist at head but none completed | refuse (poll) → Step 9 |
| 12 | Selected run or its capstone did not conclude success | refuse; `regenerable` = true → ship's regenerate round → Step 9 |
| 13 | Selected run exists but capstone job absent | refuse |
| 14 | Green run exists, but at a SUPERSEDED SHA (needs `--branch`) | refuse → Step 9 (re-validate at new head) |
| 15 | Selected run concluded `cancelled` | refuse |
| 16 | A lane named in `bkit.testing.ciRequired` concluded `skipped` | refuse |
| 17 | Non-bookkeeping change past `--validated`, or not its descendant | refuse → Step 3 (reconcile and refresh feature coverage) |
| 19 | Fresh `dev` is not an ancestor of the validated code head | refuse → Step 4 (integrate and revalidate) |
| 20 | API error / rate limit / auth, or missing/mismatched fresh-base evidence | refuse |
| 80 | `gh` not on PATH | do it via the MCP fallback |

With `--record` or `--file` and no `--capstone-only`, stdout also names what ship does next: `next` (`merge`, `step-3`, `step-9`, `regenerate`, `ask` or `failure`; `null` on exit 80), with `nextStep`, `limitNext`, `mergeRounds`, `mergeMax` and `mergeAsk`. `runs revalidate` prints the route on exit 21 and `prs merge --ship-retry --file` on every outcome except an unreadable PR title (exit 5). An unreadable `status.jsonl` leaves `next` out and logs `[bkit-runs] cannot count merge attempts in …` (`[bkit-prs]` from the merge).

The refusal itself is signalled by the process exit code; every refusal ends with the `required head:` block. Canonical grep patterns:

Ship's `runs revalidate --require-reconciled` returns 21 when newly observed feature code needs reconciliation. It emits `reconcileRequired: true` with no validated head and records one `ship-gate-refusal` row before any CI probe or dispatch. The bounded retry returns to Step 3, including inherited-dev checks and sweep/docs coverage. Bookkeeping-only descendants retain the covered head.

- `[bkit-runs] capstone %s=success at head %s (run %s, %s)` — green at the checked head.
- `[bkit-runs] head %s = validated %s + bookkeeping only — checking CI at the validated sha` — `--validated` carry-forward applied.
- `[bkit-runs] required head:  %s` — refusal block (every non-zero route emits this); `merge head:` follows when the carry-forward applied.
- `[bkit-runs] head tested:    %s  (SUPERSEDED)` — green run was at a superseded head (code 14).
- `[bkit-runs] no run of %s[ (event=%s)] exists at head %s (total_count=0)` — no CI run at head (code 10); `(event=…)` when `--event` narrowed the query.
- `[bkit-runs] head %s is not %s plus bookkeeping only (…) — re-validate at head` — code 17; the offending paths follow, one per line.
- `[bkit-runs] failed step: %s` — code 12, one line per failed step outside the capstone as `{job}/{step}` (`{job}/` for a failed job with no failed step); `[bkit-runs] every failed step is one bkit:generate fixes (bkit.testing.ciGenerated)` follows when `regenerable` = true, and `[bkit-runs] failed steps unknown: the jobs of run %s could not be read` replaces both when the jobs API failed.
- `[bkit-runs] note: N lane(s) concluded 'skipped' at head %s: …` — skipped lanes are always reported; they refuse only when required (code 16).
- `[bkit-runs] rate limit exhausted (...)` / `[bkit-runs] API error (...)` — code 20 (rate-limit-shaped message distinguishes the dispatch path).
- `[bkit-runs] override honoured for head %s (BKIT_SHIP_GATE_OVERRIDE matches refused head)` — sanctioned escape hatch; also writes a `ship-gate-override` `status.jsonl` row (`--file=`) for audit, or emits it to stderr when the file is absent or unwritable.

The override is honoured ONLY when `BKIT_SHIP_GATE_OVERRIDE=<sha>` equals the exact head being refused, so a SHA mismatch is ignored and the refusal stands. Audit the override rows (`status.jsonl` `type:"ship-gate-override"`) as part of consumer rollback (see `docs/deployments.md` § Ship gate + bookkeeping).

With `--fresh-base`, ancestry is checked before the override or bookkeeping carry-forward. The gate snapshot records the fetched `devSha`, `comparedHead` and `ancestor` evidence; unavailable evidence refuses rather than assuming freshness. MCP facts are scoped to `ownerRepo`, `prNumber`, `headRefName` and `baseRefName`, with the comparison in `base` (`ref`, `sha`, `comparedHead`, `status`). A mismatched envelope cannot authorize a merge.

`bkit prs merge --ship-retry` distinguishes a moved head (exit 9, return to validation) from a new conflict (exit 10, return to integration). Other merge refusals remain terminal (exit 7). A successful head-pinned merge still has a residual race with a later base update because the merge API does not pin the base SHA.

Cleanup reports preservation explicitly. `local {branch} changed after its cleanup proof — preserved` means the expected-tip delete refused; `carries work origin/dev does not — preserved` means landed-work evidence failed: no `origin/dev` commit since the merge base holds the branch's version of a named file, so a later `dev` commit on the same file does not make a landed branch unlanded. `cleanup evidence unavailable — preserved` names an unreadable local or remote ref. `remote origin/{branch} not deleted — preserved` means origin refused the lease-guarded delete at the proved landed tip. Cleanup proves the index and working tree separately before removing either, and these diagnostics are independent of GitHub's repository-level automatic branch deletion setting.

The same prefix carries the CI waits (`bkit runs wait`: one `attempt N: …` line per poll) and the CI-Dispatch Gate (`bkit runs dispatch`: `re-trigger commit or push failed — no verdict; route to the Failure Path`, `landed commit … inherited a CI-suppression token in its body`).

### `bkit runs mirror` (under `[bkit-runs]`)

Release-PR capstone in mirror mode (`docs/deployments.md` § One CI run per dev commit). Polls `bkit runs gate --event push` at the PR head; on a red gate exit it logs the gate's own reason first.

<!-- prettier-ignore -->
| Exit | Meaning |
| --- | --- |
| 0 | `dev` push run's capstone `success` at the PR head |
| 1 | Push run red / cancelled / capstone absent or skipped (gate 12 / 13 / 15 / 16 / other) |
| 2 | Usage error |
| 3 | No push run at the PR head within `--absent-minutes` (gate 10 / 14 — `[skip ci]` tip) |
| 4 | Push run still in progress at `--max-minutes` |
| 20 | Gate API error 3x in a row |

- `[bkit-runs] dev push run at %s passed its capstone — release PR mirrors green.` — green.
- `[bkit-runs] dev push run at %s is in progress — waiting (up to %sm).` — logged once per state change, not per poll.
- `[bkit-runs] no dev push run exists at %s after %sm.` — exit 3.

### `[bkit-cloud] gate:` annotations — router label gate

`bkit-cloud.yml`'s context job reads `bkit:auto` through the consumer's own bkit (`bkit issues fetch`) on every tracker. Each run logs one GitHub annotation and writes one `$GITHUB_STEP_SUMMARY` row `tracker | issue | verdict | reason | jobs`. Every outcome other than `pass` starts no agent and leaves the run green. Brackets load-bearing — log-drain grep key.

<!-- prettier-ignore -->
| Verdict | Annotation | Reason column |
| --- | --- | --- |
| `pass` | `::notice::[bkit-cloud] gate: pass` | `bkit:auto present` |
| `label-absent` | `::notice::[bkit-cloud] gate: label-absent` | `bkit:auto not on the issue` |
| `no-issue` | `::notice::[bkit-cloud] gate: no-issue` | no issue recorded in the marker or a feature row |
| `no-agent` | `::notice::[bkit-cloud] gate: no-agent` | label present but `bkit.cloud.agent` selected no job |
| `unreadable` | `::warning::[bkit-cloud] gate: unreadable (…)` | `bkit-unavailable` (lockfile install failed), `reason=auth` (names `BKIT_LINEAR_API_KEY` / `BKIT_JIRA_API_KEY` / `GH_TOKEN`), `reason=network`, `reason=not-found`, `reason=exit-N`, `reason=output-unparseable` |

The `jobs` column holds the `Select agent job` hand-off: the dispatched job with its `BKIT_` secret (`codex:BKIT_OPENAI_API_KEY`) and each ignored job with its reason (`claude: not bkit.cloud.agent`); a `no-agent` row names the recorded agent's missing `BKIT_` secret and the ignored secrets.

## Advisory Checklist Output

Post-install findings via `formatChecklist(ctx.advisories)` (`.bkit/core/engine/checks/after/index.ts`). Each `PreflightFinding`: `{ id, severity, detect, action }`. Primary human-readable observability surface.

- Blockers (Phase 1) → `stderr`, exit 1 before writes.
- Advisories (Phase 1 + Phase 3) → numbered checklist after install.
- `bkit check` reports Phase 1 and Phase 3 findings. It leaves installed files alone, writes the checklist to `.bkit/advisories.md` and exits 1 on Tier-1 or Tier-2 drift.

## Project documentation advisories

`detectProjectDocs` (`checks/after/tools.ts`) runs in Phase 3 and returns advisories only; none blocks install, upgrade, check or doctor. A document an indexed row covers at another path (same basename, or a Scope cell `Equivalent to docs/{topic}.md`) counts for its topic. `docs/areas.md` is checked beside the ten topics, at that path only, for the `project-docs-missing` and `project-docs-unpopulated` findings. The detector never reads a symbolic link or a path outside the repository.

<!-- prettier-ignore -->
| Finding id | Raised when |
| --- | --- |
| `project-docs-index-missing` | `.agents/docs.md` is absent |
| `project-docs-missing` | A recommended topic has no document and no indexed equivalent, or `docs/areas.md` is absent |
| `project-docs-unpopulated` | A covering document is empty, still a current or legacy starter, still opens with the starter's introduction (`> Starter document.`), or is only headings |
| `project-docs-unindexed` | A populated candidate exists but the index does not list it, or lists another document for the same topic |
| `project-docs-cleanup` | A project document keeps a bkit ownership wrapper (`bkit:start` / `bkit:end` lines or the `bkit:managed` notice) that could not be removed safely |
| `project-docs-ambiguous` | An index row or target is unsafe, unreadable or malformed |

A document that differs from every starter is a candidate for agent assessment; the check does not claim it is complete.

## Phase documentation warnings

Agents that consult project documents write gaps as `jsonl` records (`topic`, `gap`, `recommendedPath`, `alternativeEvidence`, `action`) under `## Documentation Warnings`. `bkit workflows summary` (`commands/workflow/summary.ts`) reads those records only from the active run's step artifacts, skips raw `*-input-*` files, the tracker artifacts `related-(issues|failures|deferrals).md` and `context-related-*.md`, text between `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====` markers, and malformed lines, merges records by topic and gap, and prints one `## Documentation Warnings` section in the summary. The section is advisory and never changes the verdict or failure count.

## Phase 3 Credential + Migration Findings

Phase 3 emits credential findings as advisory text. Finding ids = audit trail:

<!-- prettier-ignore -->
| Finding | Source | Surface |
| --- | --- | --- |
| `detectShellGhMcpToken` | `checks/after/auth.ts` | `BKIT_GH_TOKEN` missing / empty in the shell — gated on a configured `github` MCP server |
| `detectGhSecret` | `checks/after/auth.ts` | GitHub Actions repo secret presence (`gh secret list`) |
| `detectCiRouterSecrets` | `checks/after/auth.ts` | `bkit-cloud.yml` installed and: no claude credential (`anthropic-api-key-secret-missing`; repo variables read via `gh variable list` — unlistable → still raised when the key is missing, naming the unchecked variables); key set alongside federation vars (`anthropic-api-key-shadows-federation`); federation vars set but adopted copy lacks the federation inputs (`anthropic-federation-template-stale`). The Anthropic findings fire for `cloud.agent` claude only, under `BKIT_ANTHROPIC_API_KEY` (legacy `ANTHROPIC_API_KEY` for a copy that predates the `BKIT_` names). Also: Linear / Jira tracker key unset (`cloud-router-tracker-secret-missing`); codex without `BKIT_OPENAI_API_KEY` (`codex-api-key-secret-missing`); legacy secret set without its `BKIT_` twin (`cloud-router-secret-renamed`) |
| `buildCloudSetupAdvisory` | `checks/after/github.ts` | Router setup advisory, first match wins: `cloud-claude-missing-id-token` (claude, no `id-token: write`), `cloud-router-tracker-stale` (Linear / Jira, copy serves GitHub only), `cloud-router-codex-missing` (codex, no `openai/codex-action`), `cloud-router-agent-unset` (no recorded agent), `cloud-router` (informational; for `none` / `cursor` it says the router starts nothing), `cloud-router-none` (no router, undecided) |
| `buildCloudDashboardsAdvisory` | `checks/after/auth.ts` | Cloud-dashboard secret checklist (GitHub Actions + Claude + Cursor) |

## Runtime capability row

Step 1 of each phase workflow records the runtime capability table as a `runtime-resolved` `status.jsonl` row, again on each resume, and the latest row counts: `bkit workflows start` (`bkit runtime row --file=` alone) detects (`runtime`, `runtimeWorktrees`, `runtimeDevPushes`, `runtimeGithubCli` + its exit code and last stderr line) and appends it. The same call reads it back and exits 3 when it does not resolve; `bkit runtime assert` reads it back later (exit 4 no row, 5 an unresolved field). The row is the durable, cross-block record later steps read `runtimeGithubCli` back from instead of re-probing `gh`. Row shape → `.bkit/workflows.md` § `status.jsonl`. `gh`-preflight loudness (never silent, non-blocking dual-lane signal) lives in `.claude/hooks/bkit-cloud-bootstrap.sh`.

The Close Workflow adds two more rows, both transport-agnostic: `transport-fallback` (one per gh→MCP transition, bounded max 1/run; `bkit prs transport-row --kind=fallback`) and `close-transport`. The row records the shape that ran, the landed SHA, and the `bkit prs scan-body` post-close skip-token result; `--kind=close`. `bkit prs cross-check` fails an `mcp` close that recorded `runtimeGithubCli=false` but no fallback row. Row shapes → `.bkit/workflows.md` § `status.jsonl`.

## gh→MCP fallback lane + peripheral loudness

Every phase workflow header (`bkit-{design,plan,build,debug,ship}.md`) carries an additive **gh→MCP fallback** rule (Flow 6): when a gh command on the PR / CI / merge surface is unavailable (`runtimeGithubCli=false` on the `runtime-resolved` row) or a `bkit` command exits 80, the agent uses the mapped MCP tool instead (`actions_list` / `actions_get` / `get_job_logs` / `download_workflow_run_artifact` require the `actions` MCP toolset, C1) — bounded to max 1 transition per run, recorded via `bkit prs transport-row --kind=fallback`, success-asserted by an independent re-read, with empty / zero MCP reads treated as INCONCLUSIVE (never authoritative absence) per D12. Trackers stay on MCP always (§6i), because the rule covers only the gh-covered surface.

`/bkit-debug`'s `context-fetch` narration (Step "Fetch Context") distinguishes `CHECKED` / `SELF-SKIPPED` / `NOT CONFIGURED` per block, every attempt — a self-skip `exit 0` is never read as "no errors"; it is logged as unavailable, not clean. A self-skip `exit 0` comes from a missing CLI / token or an unreachable host. The same rule covers every context, so an absent CI or e2e artifact is "we did not look", never "CI was green": context coverage is narrated before any fetch runs (`bkit context list-blocks`) and persisted as `contextsConfigured` on the `context-fetch` status row (`bkit context finalise`), and `bkit-debug-failure-diagnose` is required to separate NOT CONFIGURED / self-skipped / actually-checked before drawing a conclusion. `context-fetch-context-missing` advises when an enabled consumer section covers only some contexts. Every machine-generated evidence artifact (`context-{ci,diff,e2e,runtime,web}-*`, `context-tests-local-*`, build's `build-group-gate-*`, plan's `related-deferrals.md` / `related-failures.md`) passes through `bkit context clamp` — capped in shell, footered when it truncates, and recorded as `clamped` on the step's `step-done` row with original and kept sizes; a `context-fetch` row also totals those records per context as `clampSummary` (artifacts, fetched → kept lines / bytes, table vs raw) (row shape + profile table → `.bkit/workflows.md` § Context artifact clamping). The tracker sweep artifacts (`related-issues.md`, `context-related-*`) are uncapped by decision. The narration half carries no automated assertion — verified manually (run `/bkit-debug` in a `RUNTIME_WORKTREES=false` runtime, confirm the loud narration) per the honest limit D3.

## Harvest — every repo, every chat (bkit repo only)

`scripts/harvest/` (unshipped, bkit's checkout only). One `pnpm harvest` run, in order:

1. **Ledgers** (`ledgers.ts`): copies `.bkit/stats.jsonl` and `.bkit/friction.jsonl` of bkit and of every repo in `harvest/consumers.md` (one absolute path per line) into `harvest/` (a row without `repo` gets the repo's `owner/repo`); then prunes every friction row and every `chat` / `run` row from the repos (§ `[bkit-harvest]` prefix; `.bkit/jsonl.md` § Friction Is a Drained Queue). `docs/deferrals.jsonl` / `docs/failures.jsonl` counted only.
2. **Scan** (`bkit-harvest.mjs`): every chat on this machine (any repo, any host) and the run logs of every repo they ran in → `chat` and `run` rows appended to `harvest/stats.jsonl`.
3. **Run check:** each repo's workflow `outcome` rows against `run` rows, joined on `run.parentSha` (or `(repo, workflow, time.start)` for `ending: "failed"` rows); mismatches listed. `utility` (direct-chat) `outcome` rows have no run log and are left out.
4. **Report:** `harvest/stats.md` = chat / run report + run check + the `bkit stats` sections over every repo's ledger rows, workflow rows and `utility` rows in separate sections (`.bkit/jsonl.md` § Ledgers & Writers).

`harvest/` is gitignored and not backed up by bkit: after a prune it is the sole copy of those rows. Run by hand at least every few weeks: hosts delete old chats. Each repo's own report is `bkit stats` → `.bkit/stats.md` (committed).

```bash
pnpm harvest --dry-run   # what the scan would append; skips the ledger step, writes nothing
pnpm harvest             # ledgers, scan, run check, harvest/stats.md
pnpm harvest report      # rewrite harvest/stats.md only
pnpm harvest --rescan    # after a change to how the scan counts: re-read every chat still on disk
```

<!-- prettier-ignore -->
| `platform` | Reads (read-only) | Gaps |
| --- | --- | --- |
| `claude-code` | `~/.claude/projects/` | deleted after `cleanupPeriodDays` (30 by default): run more often |
| `codex` | `$CODEX_HOME/sessions/`, `archived_sessions/` (`~/.codex`): `rollout-*.jsonl` and zstd-compressed `rollout-*.jsonl.zst` | — |
| `opencode` | `~/.local/share/opencode/opencode.db` | a fork counts only its messages after the fork |
| `cursor` | `globalStorage/state.vscdb`, `~/.cursor/chats/*/*/store.db`, `~/.cursor/projects/*/agent-transcripts/` | no token counts (`tokensRecorded: false`); archived chats → transcript only: no model, tool results or times |
| `antigravity` | `~/.gemini/antigravity{,-ide,-cli}/conversations/*.db` | older encrypted `*.pb` chats not read |

- Append-only, open rows included: `time.lastActivity` = last write; `scan.settled` = unchanged for `--settle-hours` (24). Same size and `settled` → skipped (a stored chat row without `usage.byRun` is read again); else new row, same `key`, last wins. Report: open rows in totals and lists, marked `open`, not in medians.
- Numbers, not limits: no bkit limit applied. Per-task test / test-file counts and each agent's largest turn stored as lists; the report's 120k / 200k columns are presentation. Measurement settings: `IDLE_GAP_MS` (5 min), `LINES_FLOOR` (100), `DEFAULT_SETTLE_HOURS` (24).
- Fingerprints: `repo` / issues = `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`). No paths, branch names or prompt text; `harvest/stats.md` reverses them from local repos.
- Links (report only): exact = `run.parentShas` matched to `run.parentSha` of `outcome` / `counter` / `compliance` rows (printed by `bkit workflows close`); outcome rows count once, the newest per (repo, `by.workflow`, `run.parentSha`); time = same repo and workflow, `ts` inside the chat; issue = shared issue fingerprint.
- bkit version: the repo's `.bkit/version` history at chat start → an expanded command's managed marker → a link.
- A chat that started a workflow → `bkit.via` holds `command`, `bkit.workflows` the workflow. A start is any of these, anywhere in a prompt:

  <!-- prettier-ignore -->
  | Host | Start | Example |
  | --- | --- | --- |
  | Claude Code | slash command block | `<command-name>/bkit-build</command-name>` with optional `<command-args>` |
  | Claude Code | `Skill` tool call | skill `bkit-build` or `bkit:bkit-build`, args `#1043 publish=false` |
  | Codex | skill link | `[$bkit-build](…/SKILL.md) #1301` |
  | Any | typed command after a space or `(`, followed by a reference or ending its line | `/bkit-debug #826 — fix it`, `$bkit-plan 650`, `/bkit-debug <PR URL>` |
  - The issue is the first of: a leading `#N` or `N`, a later `#N`, an issue URL, a `type/N-slug` branch. A PR or CI run link names none: the start counts, with no issue.
  - Not a start: a name inside backticks, a path (`commands/bkit-ship.md`), prose ("the /bkit-ship workflow"), an agent name (`bkit-build-plan-tasks`).

- `--rescan` reads every chat again and appends a row only when it comes out different. A chat the host has already deleted keeps its last row.
- Workflow named only in the host's summary → `issue.source: "summary"`: issue kept, not a workflow run.
- Codex's guardian (the reviewer that checks the agent's actions) runs as subagents named `codex-guardian`: their tokens count, but the workflow-or-workbench split leaves them out.
- Tokens by type, never dollars: `input` (fresh), `cacheWrite`, `cacheRead`; `read` = sum. `usage` per model, main chat and total; per agent type under `agents.byAgent`. Claude logs subagent `output` ~12x low → `outputEst` (chars / 4). Per agent: peak context and context at the 10th call per instance, compactions and post-compaction `.agents/rules.md` re-reads (`compactionRulesRereads`, at most one read per compaction before the next compaction, summed into `usage.total.compactionRulesRereads`), tool mix (`read`, `edit`, `grep`, `shellRead`, `shellList`, `tests`, `serena`), plan-file reads (whole file vs a line range). `bkit stats` also aggregates `compactions` and `compactionRulesRereads` when recorded on `outcome` rows. Fields say `context`; `schema: 2` rows' `ctx` / `ctxPeak` are renamed on read.
- Per run: a chat's tokens split by run (`usage.byRun`, main chat vs subagents). A chat belongs to a run when the run's `session` status rows name it, or same repo, issue and overlapping time; each model call goes to the run whose first-to-last status row window holds it. The run row sums them (`usage`); `null` when a chat's calls carry no time (Cursor, or an Antigravity chat whose calls name no step with a time).
- Row shape: `.bkit/jsonl.md` § Generic Fields, § Shared Blocks, § Per-Kind Fields — every total computed from its parts at write and checked; a row that fails is not written (`[bkit-telemetry] … not written: <reason>` on stderr).
- `run` rows: one per run in `docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`, main checkout and `.worktrees/*` (largest copy wins); new row when the log grows, its counted chats change or it settles. Fields → `.bkit/jsonl.md` § Per-Kind Fields.
  - `ending`: last end row (a close after it writes its own). `close-failed` = work done, close failed (CI never started, or a failed row), until a later close starts CI → `done`. No end row → `decision-pause` (`build-decision-*.md` `Status: OPEN`), else `stopped`. `held` = the last `workflow-done` row says `ending: held`, which marks a local build that published nothing. That row and the `outcome` row also carry `publish: false`. `ci` = each close's CI dispatch.
  - Active minutes: chat spans (main + subagents) split at gaps over 5 min; a run's = overlap with the spans of counted chats naming its issue (command or summary), excluding recorded `ownerWait` pauses and keeping recorded `tests` and `lockWait` intervals immune to 5-minute idle gaps; per step too.
  - Steps: count, total minutes (since the previous status row; `session` / `owner-pause` / `owner-answer` / `test-span` rows skipped), active minutes; `steps.total` beside `steps.byStep`.
  - Owner waits (`owner`): each stop from an `owner-pause` row to the next `owner-answer`, or to the next `decision-answer` by the owner or the manager that is not an automatic re-run, whichever comes first, with its reason; open stops marked; minutes since the same log's previous run.
  - Lines (build, debug): git first → last `run.parentShas`, first-parent, cut at merges (dev syncs out); `lines.total` beside code / tests / docs; `docs/plans/**` and jsonl ledgers out.
  - Build: verify rounds (verdict, failures, test-order gaps in the `` `kind` `` and older `` `kind` xN `` formats), gaps-remediate strategy, holistic verdict, challenge findings by severity (the tasks `bkit challenge merge` appended, plus its LOW deferral rows), the challenge size gate (small skips challenge-1; `bkit stats` counts runs by size), task reds. An earlier build's report counts only if written before the next build started, else `null`.
  - Plan: `plan.total` (tasks, kb) beside `plan.groups`, each with per-task tests and test files (from `TEST FIRST`; `null` without it), read between the plan's `bkit:group` / `bkit:task` markers. Old-format runs: `plan.subPlans` (`null` before `Test first`), complexity check verdict and tasks checked. Report: groups, tasks without tests, median / p90 / max, tasks per count, an old-format check's `Session Fit Estimate` quoted from the local file (never stored).
- Report: by week (versions, runs, tokens by type), bkit version x workflow, platform, model (host spellings merged), agents (tokens, cache share, context peaks, turn-10 context, tool mix, plan reads), by feature (chats, run and active minutes, tokens, tasks, code / test lines, per-task and per-100-line ratios, `-` under 100 lines, verify FAILs, debug after ship), runs by ending (closes where CI never started, by reason), tokens and owner waits per run (last 30), verify loop (gaps per round), plan shape, minutes per step, recent bkit chats with links, biggest chats.
- Host databases: always copied, with their `-wal` when there is one, into a private `bkit-chats-db-*` folder that `mkdtemp` makes under the OS temp dir, and opened read-only there; the folders are removed on process exit, and nothing is written beside the host's files. Node 22.5+ (`node:sqlite`), else those hosts read empty.
- Growth: ~2 KB a `chat` row; ~450 chats + ~30 runs a month, plus a row per scan for each changing open row and one on settling → `MAX_ROWS_BEFORE_ROLLUP` (5000) in 6 to 9 months.
- Tests: `pnpm test:harvest` (script), vitest `scripts/harvest/*.test.ts` (ledger step).

## Step 15 test-proof replay observability

- **Canonical `[bkit-tests]` stderr log signatures:**
  - `[bkit-tests] replay skipped <test> (<testName>): <skipReason>` — emitted when `bkit tests replay` safe-skips a test under a closed `ReplaySkipReason`.
  - `[bkit-tests] replay copy filtered <entry>: build-output entry skipped` — emitted once per entry when `tests-base.ts` filters compiled build-output directories (`dist`, `build`, `.next`, `out`) from `worktreeCopy`.
  - `[bkit-tests] replay floor rejected <test> (<testName>): state=<redState>` — emitted when pre-fix replay fails the mechanical floor (`judgeRed !== "red"`).
  - `[bkit-tests] replay legacy red-log unreadable (<path>): <reason>` — emitted when a legacy `build-tests-red` row lacks structured failure fields and its fallback log is missing or unreadable.
  - `[bkit-tests] replay reviewer output invalid (<artifact>): <reason>` — emitted when `bkit tests replay --apply` rejects malformed or unfinished reviewer output.
  - `[bkit-tests] replay apply rejected <test> (<testName>): <reason> (expected=<expected>, actual=<actual>)` — emitted when `--apply` rejects a verdict fail-closed on hash mismatch, failed floor, or live hash drift.
  - `[bkit-tests] replay candidate-check <test> (<testName>): <reason>` — emitted when the current test does not pass, or its path is unsafe or missing.
  - `[bkit-tests] replay worktree/install failed at <sha>: <reason>` — emitted when the pre-fix checkout or its install fails.
  - `[bkit-tests] replay cleanup failed for <path>: <reason>` / `[bkit-tests] replay cleanup could not read <path>: <reason>` — emitted when a temporary checkout could not be removed or listed.
- **Friction hooks:** malformed or incomplete `@bkit-build-test-proof` output appends a best-effort `tool-failure` row to `.bkit/friction.jsonl` (`step: "build-test-proof"`) without aborting Step 15.
- **`tests-replay` `test-span` rows:** isolated pre-fix replay and live candidate checks record `test-span` rows with `step: "tests-replay"`, including `outcome: "load-high"` with `waitMs` populated from `room.waitedS * 1000`. `testsLockBlock()` counts `load-high` spans in both `waitMinutes` and `giveUps`.
- **`outcome.build.testProof` counters:** computed from active-run `test-replay-receipt`, `test-proof`, `test-proof-apply`, and `decision-answer` rows at close and aggregated by `bkit stats` and `harvest/stats.md`: `unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, and `ownerWaivers`.

## Open questions

None recorded.
