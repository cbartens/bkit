# Data Schema

> [!CAUTION]
> **Purpose:** The files that persist bkit state, the records they contain, and how those records relate to host and tracker data.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - Give each database table its own field, index, access policy and pending-migration inventory if bkit adds one.
> - For a field whose existence is a decision, link its ADR in `decisions.jsonl`, and do not restate the rationale.
> - Keep the complete JSONL field contract in `.bkit/jsonl.md`.
>
> **Not here:** Personal-data handling belongs in `docs/security.md` § PII, file upgrade migrations in `docs/migrations.md` and fixtures in `docs/testing.md`.
>
> **Update when:** A persistent store, record key, relationship or personal-data field changes.

## Overview

bkit owns no production database or database migrations. The installed CLI persists workflow state in the checkout and Git common directory. The maintainer's harvest writes local files and reads agent-host databases in read-only mode. Upgrade migrations rewrite files. [File migration register](migrations.md)

Two joins connect committed workflow records to local evidence, and a local gate row can also reference its sealed capture. Each arrow names the fields used. None is a database foreign key.

```mermaid
flowchart LR
    Status["Workflow status events"]
    Harvest["Local harvest chat records"]
    Receipt["Local invocation receipts"]
    GateEvidence["Sealed gate captures and diagnostics"]
    Status -->|"session = fingerprint of chat key"| Harvest
    Status -->|"invocation id = receipt id"| Receipt
    Status -->|"localEvidence.id = capture id"| GateEvidence
```

## Checkout records

<!-- prettier-ignore -->
| Field | Type | Unique | Notes |
| --- | --- | --- | --- |
| Ledger `kind`, `ts`, `key` | String, number, optional string | A keyed entity can have several revisions. | `docs/{decisions,knowledge,failures,deferrals}.jsonl`, `.bkit/{friction,stats,issues}.jsonl`. The reader folds rows using the identity and order for that kind. |
| Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
| Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
| Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
| Status `failure-handover` `workflow`, `at`, `handover`, `blob` | Strings | One per new handover text | `bkit workflows handover` without `--question` writes it for a handover that Git shows as new or changed and whose text the newest earlier handover row of the workflow does not name. `handover` is the repo-relative path and `blob` the file's Git blob id. `bkit workflows input` reads it to tie the handover to the failed run. Not folded; step minutes skip it. |
| Status `question-handover` `blob` | Optional string | No | The Git blob id of the file the row's `handover` names. Absent without a handover file. |
| Status `decision-answer` `step`, `goal`, `words`, `evidence`, `why`, `verified`, `proofRef` | Optional number, optional strings, optional boolean | No | The `Decision order` step that picked the answer, the goal when one decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), `words` (the owner's exact words) with `evidence` (the decision link or key) when a manager approves a protected-file edit that carries out an earlier owner decision, and `why`, which says how the answer was taken: `ask:false`, `headless`, `settled` (settled open questions), `rerun` or `managed-run`. `verified: true` and `proofRef` (`proofId`) appear only on engine-verified `by: manager` closures for `workflow:build.test-proof-equivalent` (`assumed: false`). `by` says who decided: `owner`, `manager`, `worker`, or `ship` from `decisions pending --defer`. Rows written earlier omit them. |
| Status `decision-answer` `runnerUp`, `ruledOut`, `overturns` | Optional string, optional array of `{option, step}`, optional string | No | On `by: manager` rows: the second-best option and why it lost, the options ruled out by a rule, security or a checked fact, and the recorded decision or owner's answer the choice overturns (`none`). Rows written earlier omit them. |
| Status `decision-answer` `guardFiles` | Optional string array | No | On `by: manager` rows of `bkit decisions apply` (not for `Stop`) and `bkit decisions record`, and on owner rows of `bkit decisions apply`: the guard files that the text read by the command names. `apply` reads the question's title and text, and `record` reads `question`, `chose`, `reason` and `artifact`. Both add the plan's text of each `Task {N}` named there. Absent when the text names none. The summary compares the must-block cases again for a manager row that holds it. |
| Status `decision-answer` `questionHash` | Optional string (SHA-256 hex) | No | On rows for `Q1` of a plan review: the hash of the question from its `**Q1` heading to just before its first option or meta line at column 0, with line endings as `\n`, trailing spaces cut from each line and blank lines cut from the end. An `Accept` with another hash reads as unanswered. A missing value counts an `Accept` only when the question has no `Sensitive-file changes:` label; a `Stop` or another rejection counts either way. |
| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner, worker or manager answers for `Question: PLAN_REVIEW` pauses; the manager may answer it only where `.bkit/workflows.md` § Managed-run ask-point authority puts the point in Group 2. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
| Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
| Telemetry `outcome` `build.testProof` | Optional object (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close when active-run `test-replay-receipt`, `test-proof` or `test-proof-apply` rows exist; `replaySkippedByReason` keys are validated against the closed `ReplaySkipReason` set. Omitted on clean builds. |
| Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule; `2` also enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`). A row without it is a historical pause, read as written and never rewritten. |
| Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
| Status `compaction-advice` `step`, `stepLabel?`, `platform`, `session`, `result`, `size?`, `window?`, `posted?`, `reason?` | Strings, integers and a boolean | One `advised`, at most one `delivered` and at most one `unreadable` row per chat fingerprint per run | `bkit steps finish` appends this engine-only moment row. `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel`. An `unreadable` row carries `reason` from `missing\|unparseable\|no-tokens\|oversize-record`. The row stores fingerprints, numbers and closed enums only, and never stores raw transcript text. |
| Outcome `context` `host`, `byAgent`, `windowCrossedAdvised?`, `windowCrossedUnadvised?`, `sizeUnreadable?` | Enum (`claude-code\|codex\|antigravity\|opencode`), agent-peak map, optional non-negative integers | One per closed workflow outcome row when host data or `recommend-once` counts exist | Appended by `bkit workflows close` to `.bkit/stats.jsonl` (`1240-close-compaction-counts-and-stats-flag` in [decisions.jsonl](decisions.jsonl)). `byAgent` holds `orchestrator` plus one entry per subagent type; Cursor gets no block. `windowCrossedAdvised`, `windowCrossedUnadvised` and `sizeUnreadable` count distinct chats on `recommend-once` hosts (`antigravity` without override, `opencode`). |
| Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
| Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
| Status `workflow-started` `limits["<workflow>.escalate"]` | Optional `{ask: boolean, maxEscalate: number}` | No | Frozen at run start when `bkit.workflows.<workflow>.escalate` is present and valid in `package.json`, with no runtime fallback default (`1188-engine-escalate-setting-and-handoff` in [decisions.jsonl](decisions.jsonl)). |
| Ledger `outcome.unsticks` | Optional `{episodes, rows, list: [{episode, commits, effortBefore, effortAfter, modelBefore, modelAfter}]}` | No | Persisted on `.bkit/stats.jsonl` `outcome` rows by `bkit workflows close` when at least one manager `directed-fix` episode occurred in the run, and omitted when zero occurred. |
| Status `finding-check` `step`, `round`, `attempt`, `id`, `key`, `result`, `basis`, `why`, `evidence`, `sha` | Strings, numbers, `{run, files}` | One per active-run finding `id`/`key`. Identical retries replay. | Engine-only row appended by `bkit review check` (`status row` refuses it). `why` and `evidence.run` are secret-scrubbed and capped at 500 characters. `evidence.files` stores normalized repo-relative paths. `sha` records `HEAD` at check time for stale-evidence detection. |
| Status `test-replay-receipt` `evidenceHash`, `task`, `originTask`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `originalRed`, `testDiff`, `preFixSha`, `replay`, `candidatePassed` | Strings, numbers, boolean, nested snapshot objects | Incremental per active-run unproven test | Engine-only moment row appended by `bkit tests replay` (`status row` refuses it; skipped in step timing via `MARK_ROWS`). Embeds secret-scrubbed bounded failure snapshots and diffs. `build-tests-red` `RedTest` entries may also carry optional scrubbed `failureMessage` (500 chars) and `failureDetail` (2,000 chars). |
| Status `test-proof` `proofId`, `evidenceHash`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `outcome`, `originalRed`, `testDiff`, `preFixSha`, `replayFailure`, `candidatePassed`, `reviewer` | Strings, numbers, `true`, nested snapshot/reviewer objects | Idempotent per `proofId` (derived from `evidenceHash`) | Engine-only moment row appended by `bkit tests replay --apply` (`status row` refuses it; skipped in step timing via `MARK_ROWS`). `outcome` is `red-replayed` or `history-equivalent`; `red-replayed` clears live-matching tests in `bkit tests green` without mutating original `build-tests-red` rows. |
| Status `test-proof-apply` `artifact`, `malformed`, `ownerRequired`, `reviewerErrors`, `hashDriftRefusals` | String, boolean, and non-negative integers | One row per `--apply` call | Engine-only moment row appended on every `bkit tests replay --apply` call (`ENGINE_ROW_TYPES` & `MARK_ROWS`) recording whether the artifact failed malformed-output checks (`malformed`), `OWNER_REQUIRED` verdict counts, reviewer schema errors, and hash-drift refusals for `outcome.build.testProof`. `run-facts.ts` updates `verdictOwnerRequired` only from rows with `malformed !== true`. |
| Status `step-done` `challengeFindings` | Array of `{id, key, severity, location, title, goal, confidence, confidenceMarked, prior?, match?}` | Per `build-challenge` step-done row | Extended snapshot written by `steps finish --step=build-challenge`. It never stores derived status. Legacy entries carrying only `severity`, `location`, `title` and `goal` remain valid on read. |
| Status `step-done` `reviewFindings`, `round` | Array of `{id, key, severity, location?, title, confidence, confidenceMarked, prior?, match?}` and integer `round` | Per `plan-review` or `design-review` step-done row | Snapshot written by `steps finish --step=plan-review` and `steps finish --step=design-review`, with `severity` in `CRITICAL\|OPTIONAL` and no derived status. Legacy rows without `reviewFindings` remain valid on read. |
| Status `step-done` `trend`, `tier`, `model`, `effort` | Optional enums (`closing\|stuck\|worse\|unknown`, `normal\|raised`) and strings (`model`, `effort`) | Per fix-loop `step-done` row | Additive fields written by `steps finish` (`--tier`, `--trend`, `--host`) for fix-loop steps (`build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-diagnose`, `debug-failure-diagnose`, and challenge fix-group `build-plan-tests` / `build-plan-tasks` at `tier: "normal"`). `model` and `effort` resolve from the active host's installed agent file; legacy rows omit them. |
| Status `decision-counts` `loop.raised` | Optional boolean | Per loop-question `decision-counts` row | Persisted on `DecisionCountsLoop` for `build.tests` pauses when a raised `Try again` round is recommended so `decisions check` preserves the exact raised wording on resume (`debug.fix` emits `raised` in `decisions counts --loop=fix` output without writing a `decision-counts` row). |
| Status `challenge-merge` `round`, `trend`, `inGoalCounts` | Integer `round`, optional trend enum, optional string (`"{before}->{now}"`) | Per non-validate `challenge merge` run | Appended to `status.jsonl` by `bkit challenge merge` so `steps finish` resolves challenge fix-group resume trends without importing `challenge.ts`. |
| Verify report `## Review Coverage` body | JSON object (`run`, `attempt`, `invocation`, `plan`, `planRevision`, `reviewedRevision`, `currentRevision`, `scope`, `observational`, `fresh`, `retained`, `unresolved`, `partial?`) | Per verification report body | Lives inside existing verification report bodies with no new status event, machine header or ledger. Candidate observations (`scope: "candidate"`, `observational: true`) record each retained item's actual source report, source revision and applicability reason and cannot tick tasks or complete production verification. |
| Context `## Pending Full Review` / source report `## Full Review Handover` body | JSON object (`run`, `attempt`, `invocation`, `plan`, `planRevision`, `reviewedRevision`, `currentRevision`, `range`, `selectedSources`, `requestedScope`, `requiredScope`, `reason`, `destinationReport`) | Per pending full expansion | Persisted by `persistCandidateFullReview` as `## Full Review Handover` in the source report and `## Pending Full Review` in the selected-context artifact before full expansion begins. `bkit status resume` consults both before selection or continuation, and `bkit steps finish` clears them only when a matching completed applicable full report finishes. |
| `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |

**Indices and access.** The CLI reads and folds ledger files. The writer holds a file lock for append, compact and union. Filesystem permissions and repository access control who can read a checkout. Each ledger kind has designated writers. [Ledger types, fields and writers](../.bkit/jsonl.md)

## Private outbox records

Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 2 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs`, `extendedMs` (charged time given back for progress), `remainingMs` and `activity`, a hash of `HEAD` and the changed and untracked files that Git does not ignore, without the engine's own records and every helper snapshot (null when Git cannot read the checkout). Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.

Each local `bkit tests run` allocates invocation-private execution log and report paths before waiting on the tests lock or running the gate. On completion, `--file` seals the raw log and every JUnit report into `bkit-outbox/gate-evidence/{id}/` with `manifest.json` before appending the formal `test-run` row and publishing the requested `--log`, `{log}.reports/` and `--artifact` compatibility views; a raw-75 queue-only contender writes neither a capture nor compatibility views. Optional failed-file diagnosis (`bkit tests base --diagnose`) adds `diagnostic` to the base-check output while leaving top-level plain-base counts on `{log}.reports/`. When the journal, workflow, active-run boundary and normalized `--log` match multiple formal candidates, `diagnostic` returns `verdict: "unknown"`, `sourceStatus: "unverified"`, `evidenceStatus: "unverified"`, `formalFailures: null`, `originalCases: []` and `files: []`, preserving every candidate row and capture. For a single selected candidate, `sourceCommit` names its `tested` snapshot, `sourceStatus` is `verified`, `changed` or `unverified` (exempting proven command-owned formal outputs and unchanged recorded `--out` receipts), `evidenceStatus` is `complete` when the bound capture verifies and accounts for `formalFailures`, `originalCases` preserves captured JUnit failure occurrences in inventory order, and `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` per-file logs and `result.json` plus timestamp-sequence-random `receipts/*.json` provenance. Its cause remains `unknown`.

The engine places the outbox under Git's common directory. Linked worktrees share it.

<!-- prettier-ignore -->
| Field | Type | Unique | Notes |
| --- | --- | --- | --- |
| Invocation `id`, `worktree`, `bookRoot`, `statusPath` | Strings, with nullable book root and status path | `id` names the receipt file. | `bkit-outbox/invocation-context/` holds the issuing checkout and its absolute paths. A standalone invocation has no run status log. |
| Progress `comment.evidence.authorId`, `source` | Strings | No | `bkit-outbox/progress/` caches the provider identity and locally assembled report text used to recognize and revise an owned comment. |
| Ledger append intent and receipt | JSONL records | An operation ID identifies the request within its ledger scope. | `bkit-outbox/ledger-operations/` records intent and byte-range evidence so a retried append can verify its earlier write. |
| Gate capture `id`, `row`, `rawLog`, `artifactOutput`, `clampOutput`, `reportsComplete`, `reports` | JSON manifest and sealed log/XML files | `id` names `gate-evidence/{id}/`. | `bkit-outbox/gate-evidence/{id}/manifest.json` binds the formal row identity (including `tested`, `failures`, `failedTests` and `failedTestsTruncated`), sealed copies and preimage/postimage provenance of requested outputs. A later read checks shape, `id`, kind and size, not hashes or resolved paths. |
| Diagnostic receipt `kind`, `version`, `evidenceId`, `output` (`repoRel`, `resolvedPath`, `preExisted`, `sha256`, `bytes`) | JSON receipt and per-file run logs | Timestamp-sequence-random `receipts/*.json` files under `gate-diagnostics/{id}/`, folded in lexical order by `output.repoRel`. | `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` logs and `result.json`, plus `receipts/*.json` (`kind: "bkit-diagnostic-out-receipt"`, `version: 1`) so a later diagnostic recognizes only its unchanged checkout-relative `--out`. |
| Guard retry `at`, `host`, `session`, `agent`, `cwd`, `fid`, `rule`, `command` | JSONL record, one line per retried refused-once command | No | `bkit-outbox/guard/retries.jsonl` is appended by the guard hooks; `command` stays in this file and never reaches a ledger. |
| Guard roll-up cursor `lines`, `extra` | JSON object | One per outbox | `bkit-outbox/guard/rollup.json` holds `lines`, the number of leading `retries.jsonl` lines `bkit guard retries` has counted into friction (or skipped because their `at` does not parse), and `extra`, the indexes of counted lines past an uncounted one (a retry before `--since`); it is replaced under the lock on that file. |

**Indices and access.** The CLI locates receipts by invocation ID and progress records by a hash of the target and invocation. These files sit outside the tracked worktree. Progress and receipt files are created with owner-only permissions. [Tracker ownership and access](security.md#workflow-comment-ownership)

## Maintainer harvest records

<!-- prettier-ignore -->
| Field | Type | Unique | Notes |
| --- | --- | --- | --- |
| Chat `key`, `session.id` | Strings | One logical chat per platform and ID. | `harvest/stats.jsonl` holds successive summaries under the same key. The raw host ID is local. |
| Chat `time`, `usage` and run `owner` | Objects | No | Session timestamps and usage counts, and owner wait times and reasons. |
| Scanned `repo`, chat `issue`, run `run.fid` / `run.issue` | String, object with fingerprint fields, string / nullable string | No | Scanned chat and run rows fingerprint repository, issue and feature identities. Copied ledger rows can retain the original `repo` slug. |
| Consumer path list and report | Markdown | One file of each per checkout | `harvest/consumers.md` supplies checkout paths. `harvest/stats.md` resolves project and issue names for the local report. Copied friction goes to `harvest/friction.jsonl`. |

**Indices and access.** The scanner and report read local files in the gitignored `harvest/` directory. The source transcript and SQLite schemas belong to the agent hosts. [Harvest readers and retention](observability.md#harvest--every-repo-every-chat-bkit-repo-only)

## Git and tracker records

<!-- prettier-ignore -->
| Field | Type | Unique | Notes |
| --- | --- | --- | --- |
| Commit author / committer name and email | Strings in Git headers | No | Git owns the commit schema. Public repositories expose committed identities. |
| Issue body and comment body | Text managed by the tracker | No | Posted reports live in the configured tracker. The optional maintainer importer copies Linear issue descriptions and comment text into GitHub. |
| Linear CSV `Assignee`, `Creator` and comment `user.displayName`, `user.name`, `user.email` | Text, optional author fields | No | The importer writes the CSV attribution into the GitHub issue body. It takes the first available comment author field in the listed order for the posted comment body. |

**Indices and access.** Git identifies commits by object ID. Issues and comments use provider IDs. Source CSVs use filesystem permissions, and the destination repository and tracker control access to published records. [Personal-data handling](security.md#pii)

## Functions

Not applicable: bkit has no database tables, stored functions, triggers, row-level policies, database indices or pending database migrations.

## Open questions

The checkout owner sets local retention for the private outbox and harvest. The repository does not specify an expiry period for those records.
