<!-- bkit:anchor
baseSha: 615aa9131537cdd520c5e0f753777cf1ad496f9a
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Workflow Step 1 Single Start Command Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Consolidate the repeated Step 1 (`Start Workflow`) orchestration across `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` into a single deterministic engine verb, `bkit workflows begin --workflow=<name>`, backed by shared Step 1 clauses in `.bkit/instructions.md`.

Today each phase workflow invokes up to nine separate engine commands in Step 1 (`repo info`, `fids parse --prompt-file`, `branches parse`, `fids parse --branch`, `issues fetch`, `issues blocked-by`, `fids resolve`, `locks acquire`, `fids design` / `prs probe` / `status route` / `worktrees setup`, `issues labels --write`, and `issues comment --post`) and branches on every intermediate exit code in prose. Moving that startup sequence into `bkit workflows begin` collapses Step 1 to resolving `BKIT` and `SESSION_DIR`, writing `{SESSION_DIR}/prompt.md`, calling `workflows begin`, holding the returned values, and routing on `route` (`go | ask | stop`), while:

- Keeping `fids` resolution, `freeFid` unlanded-close continuation, and the issue-less `noIssueWarning` (`--warning`) contract compatible with [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981).
- Defining an explicit CLI flag, stdout schema (both default `key: value` text and `--json`), `route: go | ask | stop`, `{SESSION_DIR}/begin-state.json`, and held-values contract so downstream [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) and [#1014 — Workflows: one command prepares Step 2](https://github.com/cbartens/bkit/issues/1014) build on a stable seam.
- Shrinking `.bkit/core/workflows/*.md` word count cleanly and lowering `scripts/gate/bkit-text-ceiling.json` (`workflows.ceiling`) in lockstep.

**Related Issues:**

- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #997 — Workflows: five step routes move from prose into the engine (closed) — https://github.com/cbartens/bkit/issues/997
- #905 — Model-independent orchestrators (open) — https://github.com/cbartens/bkit/issues/905
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #1014 — Workflows: one command prepares Step 2 (open) — https://github.com/cbartens/bkit/issues/1014
- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #964 — Review: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Area: Development coordination (open) — https://github.com/cbartens/bkit/issues/753
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Step 1 (Start) of ship, debug, plan, design and build does the same job in each file: work out which feature the run is for, read its issue, take the workflow lock (the marker that stops two runs working on the same feature), and write the labels. Each file runs the same engine commands in the same order (`fids parse` / `fids resolve`, `issues fetch`, `locks acquire`, the labels write) and then decides on every exit code in prose.

On `dev` at `138a8e9e1` that costs these many `**If**` / `**Else if**` / `**Else**` lines in Step 1 alone: debug 29, ship 22, plan 20, build 20, design 17. A check of the v6.2 close-out (2026-11-17) found that almost all of them are decisions the engine (the `bkit` command line tool) already makes or could make.

### Success Criteria

- Unit tests cover every `route` value for each of the five workflows.
- Step 1 in each file has fewer condition lines than at `138a8e9e1`.
- The Step 1 wording is one shared clause in `.bkit/instructions.md`, not five copies.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** an orchestrator starts `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, or `/bkit-ship` with a clear prompt and available lock **→ THEN** `bkit workflows begin --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"` resolves repo and issue facts, acquires the feature lock, completes workflow-specific Step 1 derivations (creating `{OUTBOX_ROOT}/{FID}` and updating `branch = shipBranch` for `ship`), writes tracker labels and the `--session-dir`-deduped Step 1 comment, and exits `0` with `route: "go"` plus all held values and `advisories`.
- **WHEN** the session prompt names multiple issues, an invalid `feat/` branch slug, a bare number without an issue prefix, or a missing/ambiguous prompt branch in an attended runtime **→ THEN** `workflows begin` persists `pendingAsk` in `{SESSION_DIR}/begin-state.json` and exits `0` with `route: "ask"` and the formatted `question`; on the owner's reply in `--answer-file="{SESSION_DIR}/owner-answer.md"`, re-running `workflows begin` consumes the reply (`"stop"` → `route: "stop"`; valid choice → advances to the next `ask` or `route: "go"` while keeping `prompt.md` intact).
- **WHEN** another healthy run holds the feature's workflow lock, `ship` is invoked on `dev` or `main` (releasing the lock it just acquired), the owner answers `"stop"` to a Step 1 question, or a headless runtime hits a Step 1 `ask` **→ THEN** `workflows begin` exits `0` with `route: "stop"` and the owner-facing `message`, and the workflow stops without entering **Failure Path** or writing labels, comments, or status rows.
- **WHEN** a read-side tracker or GitHub CLI probe is unavailable (`issue-fetch`, `blocked-by`, or `prs-probe`) **→ THEN** `workflows begin` exits `80` naming `mcpStep` (emitting `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails), and re-running `workflows begin` after writing `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json`, or `--open-pr=<number|none>` reuses any held `lockToken` in `begin-state.json` and finishes cleanly.
- **WHEN** `build` finds open blocking issues (exit `14` with `blockers`), `fids resolve` finds several logged features for the issue (exit `4` exclusively with `fids`), or a fatal repo, detached-HEAD, missing-file, split-bucket, `repo preflight`, or non-`7` `ship` `worktrees setup` error occurs **→ THEN** `workflows begin` releases any transient Step 1 `lockToken` it just acquired before exiting non-zero (`3`, `5`, `7`, `13`) and the workflow enters **Failure Path** with no stranded `.lock`.

### Concrete Example

**Setup:** Operator invokes `/bkit-debug #101 #102 [soak]` in an attended local checkout where `#101` has an open PR `#450` on `feat/101-auth-timeout` and no active workflow lock.

**Steps:**

1. Orchestrator runs bare `repo info` (without `--fetch`) to hold only `BKIT` and `SESSION_DIR`, writes `/bkit-debug #101 #102 [soak]` verbatim to `{SESSION_DIR}/prompt.md`, and runs `"{BKIT}" workflows begin --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`.
2. `workflows begin` fetches `origin/dev` once, detects two candidate issues (`#101`, `#102`), writes `pendingAsk` (`kind: "issue-ambiguous"`) to `{SESSION_DIR}/begin-state.json`, and exits `0` with `route: "ask"` and `question` formatted with `**Q1 — Issue:**`, options `A) Use #101`, `B) Use #102`, `C) Stop`, `Recommended: none`, and `Default if unanswered:`.
3. Orchestrator shows `question` in plain text, writes no status row, and ends the turn (`end turn → wait for the answer; no status file yet`). Operator replies `A`.
4. Orchestrator writes `A` to `{SESSION_DIR}/owner-answer.md` and re-runs `workflows begin` with `--answer-file="{SESSION_DIR}/owner-answer.md"`. `workflows begin` maps `A` → `#101`, preserves `[soak]` from `prompt.md`, fetches `#101`, resolves `FID = 101-auth-timeout`, acquires `.lock`, probes PR `#450` (`pushMode: "PR"`), derives `debugMode: "SOAK"`, writes `bkit:debug` labels, posts the Step 1 comment, and exits `0` with `route: "go"` and all held values.
5. Orchestrator holds the printed values, runs Gate 1 (`steps gate`), shows `progressLine`, and proceeds to Step 2 (`Worktree Setup`).

**Outcome:** Step 1 resolved the ambiguous issue, preserved prompt flags, acquired the lock, updated the tracker, and handed every required placeholder to Step 2 through one engine verb and one shared Step 1 clause in `.bkit/instructions.md`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session prompt names multiple issues (`#101 #102`) in an attended run, then owner replies with a letter (`A`, `A)`) or `"stop"` | First call exits `0` with `route: "ask"` and formatted `**Q1 — Issue:**` question; `--answer-file` with `A` persists `101` in `begin-state.json` and continues to `route: "go"`, while `"stop"` (or the `Stop` option letter) exits `0` with `route: "stop"` and no side effects. |
| Two sequential Step 1 questions occur in one session (e.g. ambiguous issue `#101 #102` plus missing `branch=feat/nope` in `/bkit-debug`) | Answer 1 resolves the issue in `begin-state.json` and advances to `askKind: "branch-select"` (`route: "ask"`); Answer 2 resolves the branch while keeping `{SESSION_DIR}/prompt.md` intact for `[soak]`/`[repro]` and Step 2 `workflows input`. |
| Wired tracker with no issue in prompt and current branch is `feat/Bad_Slug` vs `dev` | On `feat/Bad_Slug`, returns `route: "ask"` (`**Action needed — Branch name:**`); on `dev`, runs issue-less (`issueId: ""`), mints/continues `FID` via `freeFid` (preserving `#981` unlanded-close reuse), and emits `noIssueWarning` both as its own field and in `advisories`. |
| Unwired tracker (`bkit.tracker.default = "none"`) | Logs `[bkit-workflows] Tracker not wired — proceeding without issue ID.` on stderr, sets `issueId: ""` and `noIssueWarning: null`, skips all tracker reads/labels/comments, and returns `route: "go"`. |
| Prompt holds only a bare number (`/bkit-plan 1004`) under a wired tracker | `fids resolve` bare-number guard triggers `route: "ask"` (`**Action needed — Issue reference:**`); `--answer-file` holding `#1004` resolves `issueId = "1004"`, fetches the issue, and completes Step 1. |
| Headless runtime (`GITHUB_ACTION`, `runtimeHeadless = true`) hits any Step 1 `ask` condition | Nobody can be asked (`the run stops when nobody can be asked`): `workflows begin` returns exit `0` with `route: "stop"` and `message` naming the unresolved prompt/branch input, never hanging on an unanswered turn. |
| Another healthy `IN_PROGRESS` run (<30 min idle) holds the feature's workflow lock | `workflows begin` returns exit `0` with `route: "stop"`, `message`, and `heldBy`; no label, comment, or status row is written and the healthy holder keeps its lock. |
| `/bkit-ship` runs on a feature branch vs `dev`/`main`, or prompt omits / names a missing / ambiguous branch, or `repo preflight` fails | Omitted prompt branch resolves `shipBranch` from `FID`/issue/current branch without asking; ambiguous explicit prompt branches trigger `route: "ask"` (`askKind: "branch-select"`); `dev`/`main` (`worktrees setup` exit `7`) releases `lockToken` and returns exit `0` with `route: "stop"`; successful setup creates `{OUTBOX_ROOT}/{FID}` (`outbox`), runs `repo preflight`, sets `branch = shipBranch`, and posts the Step 1 comment with `--tree="{shipBranch}"` and `--session-dir` dedup; any post-lock error (`repo preflight` or non-`7` `worktrees setup`, including a missing explicit prompt branch) releases `lockToken` before exiting `3` (`EXIT_BEGIN_SETUP`). |
| `/bkit-build` issue has `open > 0` blockers in `bkit:blocked-by` / Linear / Jira relations | `workflows begin` emits `blockers` on stdout and exits `14` (`EXIT_BLOCKED_BY`), routing to **Failure Path** before acquiring a lock or mutating labels. |
| Several features are already logged for the issue (`EXIT_SEVERAL`) | `workflows begin` emits non-empty `fids` on stdout and exits `4` (`EXIT_SEVERAL`, used exclusively for multiple logged `fids`), routing to **Failure Path** listing `fids` so the owner can name one in the next prompt. |
| Read-side CLI transport fails (`issues fetch`, `issues blocked-by`, or `debug` `prs probe` exits `80`), or write-side `labelsWrite.done` / `boardWrite.done` / `tracker.done` is `false` | Read-side unavailability exits `80` with `mcpStep` (`"issue-fetch" \| "blocked-by" \| "prs-probe"`, plus `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails); re-running after MCP writes `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`), or `--open-pr=<number\|none>` reuses any held `lockToken` in `begin-state.json` and finishes cleanly. Write-side failures stay non-fatal on `route: "go"` and surface `add`, `labelsWrite`, `boardWrite`, and `tracker` + `commentFile` for Step 1's MCP fallback. |
| `/bkit-debug` starts while checked out on `dev` or `main`, or post-lock `plan`/`debug` step fails | On `dev` or `main`, `workflows begin` sets `pushMode: "LOCAL"` and `prNumber: null` directly without probing `gh`. On any post-lock fatal error (`plan` missing design/audit file exit `7`, `debug` `prs probe` or `status route` error exit `3`), `workflows begin` releases `lockToken` before exiting non-zero so `.lock` is never stranded. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `workflows begin` routes `design` across `go`, `ask` (ambiguous issue + `--answer-file` pick and `"stop"`), and `stop` (busy workflow lock) with held values and start comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` routes `plan` across `go` (parent design, `auditPaths`, `workstreams`, task caps), `ask` (bare-number prompt + `--answer-file`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` routes `build` across `go` (`longBranchAdvisory`, task caps), `ask` (invalid `feat/` slug + `--answer-file`), `stop` (busy lock and headless `ask`), and exit `14` on open blockers | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` emits `noIssueWarning` on issue-less wired runs and skips tracker reads/writes cleanly under `tracker = none` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` exits `4` exclusively with logged `fids` on `EXIT_SEVERAL`, maps repo/detached errors to exit `3`, and preserves `freeFid` continuation compatibility | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` exits `80` with `mcpStep` on unavailable `issue-fetch` / `blocked-by` reads, resumes from `{SESSION_DIR}` files (including `issue-blockers.json`), and surfaces non-fatal `labelsWrite` (`add`) / `tracker` fallback payloads | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` emits `[bkit-workflows]` stderr diagnostics, omits `"null"` from `longBranchAdvisory` when `origin/dev` is absent, and recovers from malformed `begin-state.json` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows begin` routes `debug` across `go` (`pushMode`, `prNumber`, `debugAttempt`, `debugMode`, `repro`, `gates`), `ask` (`branch-select` + `--answer-file` letter/branch/`"stop"`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows begin` skips PR probing for `debug` on `dev` or `main`, emits `fid`/`month`/`lockToken` on `prs-probe` exit `80`, and reuses `begin-state.json` `lockToken` across `--open-pr` re-entry | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows begin` routes `ship` across `go` (worktree setup, `{OUTBOX_ROOT}/{FID}` creation, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch), `ask` (ambiguous issue/branch), and `stop` (busy lock and `dev`/`main` refusal with lock released) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows begin` chains two sequential Step 1 `ask` turns in `begin-state.json` without mutating `prompt.md` and releases any newly acquired `lockToken` on post-lock fatal errors (`repo preflight`, non-`7` `worktrees setup`, `fids design`) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows begin` preserves text and `--json` stdout schema parity (with no `textOmit`) across all held Step 1 keys for all five workflows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Every phase workflow runs bare `repo info` + `workflows begin` in Step 1 with fewer condition lines than at `138a8e9e1` (`debug < 29`, `ship < 22`, `plan < 20`, `build < 20`, `design < 17`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Step 1 wording across all five phase workflows is backed by shared `workflow-begin-*` clauses in `.bkit/instructions.md` rather than five local copies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-ship.md` Step 1 wires `workflows begin --workflow=ship --post` ahead of `cd "{WORKTREE_PATH}"` + `status path` + `workflows start` and `none`-tracker rendering strips wired-only Step 1 blocks across all five phase workflows | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `workflows begin` formats every Step 1 `ask` question and `Action needed` prompt in the shared question-option shape and wires `{SESSION_DIR}/owner-answer.md` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 3 |
| Rendered workflow reporting parity checks assert `calls.length > 0` and explicit `--session-dir="{SESSION_DIR}"` on `workflows begin --post` across all five workflows, wired trackers, and hosts | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 3 |
| End-to-end `workflows begin` execution in a temporary git repository drives `ask` → `--answer-file` → `go` and holds the feature workflow lock | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| End-to-end `workflows begin` execution exits `0` with `route: "stop"` without mutating git or leaving `.lock` behind when `ship` targets `dev` or another run holds the lock | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| Extracted Step 1 `workflows begin` snippets from all five workflow files resolve only the target issue's FID, list `EXIT_SEVERAL` `fids` (exit `4`), acquire `.lock`, and stop cleanly on a live lock holder | Integration | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No breaking changes to existing CLI verbs, flags, exit codes, or `status.jsonl` row formats. Existing standalone `repo info`, `fids parse|resolve|design`, `branches parse`, `issues fetch|blocked-by|labels|comment`, `locks acquire|release`, `prs probe`, and `status route` verbs retain their exact interfaces for `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, and manual CLI callers.

New additive CLI verb, flags, output schema, and held-values contract introduced for Step 1 (and downstream `#910` and `#1014`):

- **Verb:** `bkit workflows begin` (`use: "workflow"` on `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`):
  - `--workflow=<design|plan|build|debug|ship>` (required)
  - `--prompt-file=<path>` (required — `{SESSION_DIR}/prompt.md`)
  - `--session-dir=<path>` (optional — reuses `repo info`'s `{SESSION_DIR}`; mints one via `newSessionDir` when omitted)
  - `--answer-file=<path>` (optional — `{SESSION_DIR}/owner-answer.md` after a `route: "ask"` turn)
  - `--open-pr=<number|none>` (optional — `debug` MCP fallback after `mcpStep: "prs-probe"` exit `80`)
  - `--post` (boolean — writes phase label/state/board transition and posts the Step 1 `Start Workflow` comment when `issueId` is non-empty)
  - `--no-fetch` (boolean — skips the once-per-session `git fetch origin dev` when opted out)
- **Routing contract (`route` on exit `0`):**
  - `route: "go"` — Step 1 succeeded (`question: null`, `message: null`); orchestrator holds printed values, shows each line of `advisories`, applies any non-fatal `tracker.done` / `labelsWrite.done` / `boardWrite.done` MCP fallback, and proceeds to Gate 1.
  - `route: "ask"` — owner input required before any lock, label, comment, or status write (`askKind: "issue-ambiguous" | "branch-select" | "branch-rename" | "issue-reference"`, `question: string` pre-formatted in the shared layout, `message: null`, `pendingAsk` saved in `{SESSION_DIR}/begin-state.json`); orchestrator displays `question` in plain text, writes no status row, ends the turn (`end turn → wait for the answer; no status file yet`), writes the reply to `{SESSION_DIR}/owner-answer.md`, and re-runs `workflows begin` with `--answer-file="{SESSION_DIR}/owner-answer.md"`.
  - `route: "stop"` — clean stop with no **Failure Path**, label, comment, or status row (`message: string` — empty on owner `"stop"` reply, populated on busy lock, `ship` on `dev`/`main` after releasing its transient lock, or headless `ask`; `heldBy` populated on busy lock); orchestrator shows `message` when non-empty and **STOP**s.
- **Non-zero exit codes (all `3..79` constants exported/declared on `workflowsCommand.verbs.begin.exitCodes` for `conventions.test.ts`; any post-lock fatal exit releases a newly acquired `lockToken` before returning):**
  - `80` (`EXIT.USE_MCP`): read-side CLI transport unavailable (`mcpStep: "issue-fetch" | "blocked-by" | "prs-probe"`, `reason` emitted; when `mcpStep = "prs-probe"`, `fid`, `month`, and `lockToken` are also emitted on stdout so **Failure Path** can release `.lock` if MCP fails); orchestrator writes `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id: string; state: string; open?: boolean }>`, with `open` derived from non-terminal `state` when omitted), or `--open-pr=<number|none>` via MCP and re-runs `workflows begin`.
  - `2` (`EXIT.USAGE`), `3` (`EXIT_BEGIN_SETUP` — not inside a git repository, detached `HEAD`, `prs probe` / `status route` / `repo preflight` failure, or non-`7` `ship` `worktrees setup` failure including a missing explicit prompt branch), `4` (`EXIT_SEVERAL` — used exclusively when multiple features are logged for `--issue`, always with non-empty `fids: string[]`), `5` (`EXIT_NO_FREE`), `7` (`EXIT_SPLIT_BUCKET` — split month buckets or missing `plan` design/audit file), `13` (`EXIT_NO_INPUT` — missing `--prompt-file` or `--answer-file`), and `14` (`EXIT_BLOCKED_BY` — `build` issue has `open > 0` blockers, with `blockers: Array<{ id, state }>`) → **Failure Path**.
- **Held-values output schema (identical keys in default `key: value` text and `--json`; no `textOmit` on `workflows begin`, emitting `commentFile` + `tracker` without a raw `comment` field so `text-omit-audit.test.ts` stays exact):**
  - **Shared across all five workflows:** `route`, `askKind`, `question`, `message`, `advisories` (`string[]`), `bkit`, `ownerRepo` (`OWNER_REPO`), `owner` (`OWNER`), `repo` (`REPO`), `branch` (`BRANCH` — updated to `shipBranch` on `ship` `route: "go"`), `behindDev` (`BEHIND_DEV`), `divergedAgo` (`DIVERGED_AGO`), `repoRoot` (`REPO_ROOT`), `outboxRoot` (`OUTBOX_ROOT`), `outbox` (`OUTBOX`, `string | null` — `"{outboxRoot}/{fid}"` once `fid` is resolved, created on disk during `ship` `route: "go"`), `sessionDir` (`SESSION_DIR`), `bkitAdvisory`, `fid` (`FID`), `month` (`YYYYMM`), `lockToken` (`LOCK_TOKEN`), `heldBy`, `fids`, `trackerKind` (`"github" | "linear" | "jira" | "none"`), `trackerTeam` (`TRACKER_TEAM`), `trackerProject` (`TRACKER_PROJECT`), `trackerSite` (`TRACKER_SITE`), `issueId` (`ISSUE_ID`, `""` when issue-less or `none`), `ref` (`REF`), `state` (`STATE`), `labels` (`LABELS`), `add` (`string[]` — newly added label names for Linear MCP `save_issue_label` fallback), `title` (`TITLE`), `url` (`URL`), `noIssueWarning` (`NO_ISSUE_WARNING`, `string | null`), `trackerState` (`TRACKER_STATE`), `board` (`BOARD`), `boardSkipped`, `labelsWrite` (`TrackerOutcome | null` for label writes), `boardWrite` (`TrackerOutcome | null` for board moves), `commentFile`, `tracker` (`TrackerOutcome | null` for the `--session-dir`-deduped Step 1 comment), `mcpStep`, `reason`, `tasks` (`{ maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask }` held by `plan` and `build`), `buildPublishRemote`, `buildPublishLocal`.
  - **Workflow-specific keys (present on every workflow output, `null` / `[]` when inapplicable so schema shape is uniform for `#910` and `#1014`):**
    - `plan`: `parentFid` (`PARENT_FID`, `""` when none), `parentMonth` (`PARENT_YYYYMM`, `""` when none), `auditPaths` (`AUDIT_PATHS`, `string[]`), `workstreams` (`WORKSTREAMS`, `string[]`).
    - `build`: `blockers` (`Array<{ id, state }>`).
    - `debug`: `namedBranch` (`NAMED_BRANCH`, `string | null`), `pushMode` (`PUSH_MODE`, `"PR" | "LOCAL" | null`), `prNumber` (`PR_NUMBER`, `number | null`), `debugAttempt` (`DEBUG_ATTEMPT`, `number | null`), `debugMode` (`DEBUG_MODE`, `"NORMAL" | "SOAK" | null`), `repro` (`REPRO`, `boolean | null`), `gates` (`GATES`, `string[]`).
    - `ship`: `runtimeWorktrees` (`RUNTIME_WORKTREES`, `boolean | null`), `worktreePath` (`WORKTREE_PATH`, `string | null`), `shipBranch` (`SHIP_BRANCH`, `string | null`), `branchWarning` (`string | null`).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-27)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Ship worktree entry boundary:** When the ship workflow starts, should the new start command finish after preparing the feature worktree, outbox folder, labels, and session-deduped start comment (releasing the feature lock automatically if any setup check fails before the run log opens) so the workflow switches into that folder and opens the run log in the next sub-step, or should the start command also open the ship run log itself?
  - A) Keep switching folders and opening the ship run log as a separate zero-condition sub-step — keeps run-log opening identical across all five workflows, deduplicates the start comment per session rather than against an unopened log file, and respects that a child command cannot change the caller's working directory
  - B) Open the ship run log inside the start command — removes one zero-condition command block from ship, but makes the start command open a run log for ship alone while the other four workflows open theirs in the worktree setup step
  - Recommended: A) Keep switching folders and opening the ship run log as a separate zero-condition sub-step — a child process cannot change its parent shell's directory anyway, session-level comment deduplication avoids reading a prior run's log, and keeping run-log opening separate leaves a uniform seam for the upcoming Step 2 preparation work
  - Owner answer (Owner, 27 December): A — switching folders and opening the ship run log stays a separate sub-step.
- **Assumption:** Existing standalone `bkit repo info`, `bkit fids parse|resolve|design`, `bkit branches parse`, `bkit issues fetch|blocked-by|labels|comment`, `bkit locks acquire|release`, `bkit prs probe`, and `bkit status route` verbs stay intact and share internal helpers with `bkit workflows begin` → if any existing verb were removed or changed incompatibly, `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, and manual CLI callers would break.
- **Assumption:** `bkit workflows begin` calls `fids.ts`'s `freeFid` / `resolve` logic directly and emits `noIssueWarning` verbatim when a wired tracker runs issue-less → if it minted FIDs separately or omitted `noIssueWarning`, [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981)'s unlanded-close continuation and Close Workflow `--warning` display would regress.
- **Assumption:** `pnpm bkit:text:ceiling lower` shrinks `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` once the shorter `.bkit/core/workflows/*.md` files are staged; nobody edits the record by hand (confirmed by the owner on 2026-12-27) → if `workflows.ceiling` stayed at its old value (`58587` on 2026-12-27), `pnpm bkit:text:ceiling check` (`agent-text-ceiling.test.ts`) would fail on net word shrinkage.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-27)_

---

## Alternative Approaches & Recommendations

1. **Deduplicate Step 1 sentences in `.bkit/instructions.md` without adding `bkit workflows begin` (Rejected):** Step 1 already shared several clauses (`workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-lock-busy`), yet still left 17 to 29 condition lines per workflow file and forced every orchestrator model to execute 6 to 9 sequential CLI calls and branch on each exit code. Moving the startup state machine into `bkit workflows begin` removes both the shell round-trips and the per-file branching.
2. **Overwrite `{SESSION_DIR}/prompt.md` on owner answers instead of persisting `{SESSION_DIR}/begin-state.json` + `--answer-file` (Rejected):** Overwriting `prompt.md` with `#101` or `branch=feat/x` destroys prompt modifiers (`[soak]`, `[repro]`, `[live=off]`, `grill=false`, `publish=false`, audit paths, and user instructions) needed later by `status route` and Step 2 `workflows input`, and fails when two Step 1 questions fire sequentially (such as an ambiguous issue followed by an invalid `debug` branch). Storing `pendingAsk`, resolved choices, and any acquired `lockToken` in `{SESSION_DIR}/begin-state.json` keeps `prompt.md` immutable.
3. **Eliminate `repo info` in Step 1 sub-step 1 by passing prompt text as a CLI flag to `workflows begin` (Rejected):** Passing raw user prompt text inside a fenced shell command risks shell quoting errors and host `$0`–`$9` / `$ARGUMENTS` expansion (`.bkit/authoring.md` § Workflows Only, **No slash-command argument markers**), and `**Commands:**`, `**Comments:**`, and `catalog-parity.test.ts` all anchor `{BKIT}` and `{SESSION_DIR}` on Step 1 `repo info`. Keeping a zero-condition bare `repo info` sub-step (without `--fetch`, holding only `BKIT` and `SESSION_DIR`) before writing `{SESSION_DIR}/prompt.md` with the file tool avoids shell-escaping user input and avoids a double `git fetch origin dev` while adding zero condition lines.
4. **Move `ship`'s `cd "{WORKTREE_PATH}"` and `workflows start` inside `workflows begin` (Rejected — `Q1` Option B):** A child Node process cannot change the parent shell's working directory, `hosts.ts` (`applyAntigravityToolRewrites`) and `status-holes.ts` (`ship-start-workflow`) anchor on `ship`'s worktree-open block, and keeping `workflows start` separate leaves run-log opening uniform across all five workflows for `#1014`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Consolidating `/bkit-auto` Step 1 (`bkit-auto.md`) and `.bkit/router.md` into `bkit workflows begin` | `#1004` scopes Step 1 of the five phase workflows (`ship`, `debug`, `plan`, `design`, `build`); `/bkit-auto` dispatches `{PHASE} {ARG}` via `bkit runs context` without workflow locks, FID minting, or phase-label writes | `docs/deferrals.jsonl` key `1004-auto-and-router-step-1-outside-workflows-begin` (`own-cycle`) |
| Persisting Step 1 held values inside engine-owned state across Steps 2–16 and collapsing Step 2 setup | `#1004` specifies that `workflows begin` prints the held values for the orchestrator to carry into later steps; removing cross-step orchestrator placeholders and unifying Step 2 setup are separate multi-step architectures | `#910` and `#1014`; `docs/deferrals.jsonl` key `1004-engine-persisted-held-values-across-later-steps` (`own-cycle`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Bookkeeping: the engine keeps what the orchestrator remembers | `#910` — https://github.com/cbartens/bkit/issues/910 | Held values printed by `bkit workflows begin` and `{SESSION_DIR}/begin-state.json` | Keep separate (`#910` is blocked by `#1004`); `#1004` delivers the uniform held-values schema and `{SESSION_DIR}/begin-state.json` seam `#910` builds on. |
| Workflows: one command prepares Step 2 | `#1014` — https://github.com/cbartens/bkit/issues/1014 | Step 1 → Step 2 handoff across `bkit-{design,plan,build,debug,ship}.md` and `workflows.ts` | Keep separate (`#1014` is blocked by `#1004`); keeping `workflows start` at the Step 2 seam (`Q1` = A) gives `#1014` a clean starting point. |
| Design: a stop between close and land loses the finished run | `#981` — https://github.com/cbartens/bkit/issues/981 | `fids.ts` (`freeFid`), `workflows.ts` (`workflows start`), `bkit-design.md`, `bkit-plan.md` | Keep separate (parallel cycle); `workflows begin` delegates directly to `fids.ts`'s `freeFid` without duplicating branch/log-scan logic and emits `noIssueWarning` verbatim so both merge cleanly. |
| Issue-less re-run FID lookup on the same branch | `docs/deferrals.jsonl` key `650-issue-less-fid-continuity` | Step 1 issue-less FID resolution in `.bkit/core/.bkit/workflows.md` and `fids.ts` | Keep separate; `scope-declared` feature for its own cycle rather than Step 1 orchestration consolidation. |
| `gateMerged` comparing against `origin/dev` instead of `merge-base` | `docs/deferrals.jsonl` key `1042-ship-s-pr-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1689` | `.bkit/core/engine/commands/workflow/workflows.ts` | Keep separate; Step 12 merge-gate comparison is unrelated to Step 1 `workflows begin`. |
| Plan Step 8 plan-check stop route clause wording | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554` | `.bkit/core/workflows/bkit-plan.md` and `.bkit/instructions.md` | Keep separate; requires an owner decision on Step 8 wording outside Step 1. |
| `workflows start` keying run boundary on last run overall | `docs/deferrals.jsonl` key `58-status-jsonl-run-boundary-keys-on-last-run-overall` | `.bkit/core/engine/commands/workflow/workflows.ts`, `bkit-build.md`, `bkit-debug.md` | Keep separate; `status.jsonl` run-boundary semantics belong to their own status-ledger cycle. |
| Ship merge-question Stop combining `workflows handover` and `locks release` in one block | `docs/failures.jsonl` key `ship-stop-handover-and-lock-release-in-one-block` | `.bkit/core/workflows/bkit-ship.md` | Keep separate; belongs to the mid-run owner-Stop rewrite across `debug`, `build`, and `ship`. |
| Capitals in `plan-out-of-scope` and `build-blockers` clauses | `docs/failures.jsonl` key `shared-clause-capitals-outside-five-harms` | `.bkit/instructions.md` | Keep separate; owner wording decision on non-Step-1 clauses. |
| Multi-line clause support in `.bkit/instructions.md` | `docs/failures.jsonl` key `structured-result-file-clause-many-instructions-one-bullet` | `.bkit/instructions.md` shared Step 1 clauses modified in TASK 3 | Keep separate; single-line `workflow-begin-*` clauses cover Step 1 cleanly within the current `instructions.ts` parser. |
| Instruction corpus sync scan timeout under parallel load | `docs/failures.jsonl` keys `.bkit/core/engine/tools/instructions.test.ts sync has nothing left to rewrite` and `instructions-corpus-store-timeout-under-full-gate` | `.bkit/core/engine/tools/instructions.test.ts` run in TASK 3 | Keep separate; shrinking `.bkit/core/workflows/*.md` slightly reduces corpus scan work, while timeout tuning belongs to test-runner budgets. |
| Build Step 6 installed skills handoff to code-writing subagents | `docs/failures.jsonl` key `build-installs-skills-that-no-code-writing-agent-is-told-to-open` | `.bkit/core/workflows/bkit-build.md` and `.bkit/instructions.md` | Keep separate; Step 6 subagent context handoff is unrelated to Step 1 `workflows begin`. |
| Debug worktree adoption timeout under full pre-push load | `docs/failures.jsonl` key `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug > adopts a requested debug branch without mutating conflicting worktrees` | `.bkit/core/engine/commands/workflow/worktrees.ts` touched in TASK 2 | Keep separate; pre-push parallel load timeout in `worktrees.test.ts` is unrelated to Step 1 `ship` worktree setup delegation. |

## Security & Privacy

None — no new HTTP routes, database tables, secrets, or untrusted-content bypasses. `bkit workflows begin` validates every resolved or recovered `FID` through `fids.ts` (`fidProblem` / `FID_PATTERNS` / `SLUG` allowlists, `docs/security.md` § CI Auto-Route Trust), passes all git and `gh` arguments via `runGit` / `runTool` argv arrays (`docs/security.md` § Shell Injection), reads user prompt text from `{SESSION_DIR}/prompt.md` rather than shell interpolation, and keeps `{SESSION_DIR}/begin-state.json` inside the private `<git common dir>/bkit-outbox/sessions/` directory (`docs/security.md` § Workflow comment ownership).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (`@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite` dev updates available; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/workflows/`, `.bkit/instructions.md`, and `docs/capabilities.md`; every capability extends existing owner modules (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, instruction-store, catalog, snapshot, and test files in `.worktrees/1004-workflows-one-start` is confirmed; `Q1` and assumptions are documented in `Open Questions & Assumptions`.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`467-centralise-workflows`, `467-fid-check-at-step-1-always`, `467-workflows-fail-needs-lock-token`, `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`) and read `docs/plans/202612/981-design-stop-between-plan.md`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/capabilities.md`, `docs/components.md`, `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/trackers.md`, `.bkit/router.md`, `.bkit/authoring.md`, and `.bkit/jsonl.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#1004` has zero open blockers and unblocks `#910` and `#1014`; `#981` touches Step 2 / Close Workflow / `freeFid` and composes cleanly).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — no committed JSONL ledger schema changes; `{SESSION_DIR}/begin-state.json` lives solely inside the transient, owner-only (`0700` / outbox) session directory under `<git common dir>/bkit-outbox/sessions/`.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI verb and helpers stay in `.bkit/core/engine/commands/workflow/`, workflow sources in `.bkit/core/workflows/`, shared clauses in `.bkit/instructions.md`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — `workflows begin` emits `[bkit-workflows]` stderr diagnostics (reusing the owning `workflows` noun prefix) and structured stdout (`key: value` text and `--json`), and `docs/observability.md` records the Step 1 diagnostics.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` and `.bkit/router.md` — CI workflows, branch protection, `/bkit-auto` `runs context`, and `.bkit/router.md` remain untouched.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI output and tracker comments.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [x] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [x] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [x] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command layer vs workflow sources and host mirrors | `docs/architecture.md` § Package boundaries, § Tracker reporting boundary, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit/integration tiers, canonical payload sources | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — FID slug allowlist, subprocess argv safety, private session-dir ownership | `docs/security.md` § Input validation, § Workflow comment ownership, § Shell Injection, § CI Auto-Route Trust | covered | None. |
| Testing | `docs/testing.md` | yes — Unit vs Integration tier selection, runners, and shape-guard rules | `docs/testing.md` § Tiers this project has, § Where tests live, § A guard asserts the rule, § Which tier does a behaviour need? | covered | None. |
| Observability | `docs/observability.md` | yes — `[bkit-workflows]` stderr log prefix and tracker reporting diagnostics | `docs/observability.md` § Tracker reporting diagnostics, § Log Format | covered | Update `docs/observability.md` in TASK 4 to record `[bkit-workflows]` Step 1 diagnostics from `workflows begin`. |
| Deployments | `docs/deployments.md` | yes — branch rules and cloud/CI entry boundaries | `docs/deployments.md` § Environments, § Branch protection | covered | None. |
| Data schema | `docs/data-schema.md` | yes — private outbox session files vs committed `status.jsonl` | `docs/data-schema.md` § Checkout records, § Private outbox records; `.bkit/jsonl.md` | covered | None (`{SESSION_DIR}/begin-state.json` is ephemeral inside `sessions/`). |
| Capabilities & Components | `docs/capabilities.md` | yes — single-owner capability register and module symbol/edge graph | `docs/capabilities.md` § Register; `docs/components.md` § Primary workflows | covered | Refresh `docs/capabilities.md` (and `DETAILS.md` if its embedded graph block moves) in TASK 4 via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed; or `pnpm bkit:graph:refresh` once staged, per `bkit-generate-graph-refresh-reads-index-not-worktree`). |
| Workflows, CLI & Instructions | `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/instructions.md` | yes — Step 1 contract, shared clauses, word ceiling, and CLI spec sync | `.bkit/core/.bkit/workflows.md` § Tracker reporting & § Tracker Blocks, `.bkit/core/.bkit/cli.md` § Contract, `.bkit/instructions.md` § Clauses & § Local Instructions, `.bkit/authoring.md` § Workflows Only | covered | Update `.bkit/instructions.md` (`pnpm instructions:sync`), `scripts/gate/bkit-text-ceiling.json` (`pnpm bkit:text:ceiling check`), `.bkit/core/.bkit/workflows.md`, and `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in TASKS 3–4. |
| UI Design | `docs/design.md` | no — CLI and Markdown workflow orchestration change with no UI | `none` | none | None. |
| Setup & Noise | `docs/setup.md`, `docs/noise.md` | no — no local setup prerequisites or signal-mute changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit uses checkout JSONL ledgers and Git-common `bkit-outbox` files rather than a database (`docs/data-schema.md`). No committed JSONL schema or `status.jsonl` event shape changes: `bkit workflows begin` writes only transient Step 1 re-entry state (`{SESSION_DIR}/begin-state.json`) alongside the existing `progress-id`, `prompt.md`, `owner-answer.md`, `issue-*`, and `issue-blockers.json` files in `{SESSION_DIR}`.

### Data Schema Usage

- **Input (Read):** `package.json` (`bkit` config), `.bkit/version`, `.bkit/issues.jsonl` (`featureIssueIds` for branch recovery), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and `.lock` (via `fids.ts` and `locks.ts`), `{SESSION_DIR}/prompt.md`, `{SESSION_DIR}/owner-answer.md`, `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, and `{SESSION_DIR}/issue-blockers.json` (JSON array `Array<{ id: string; state: string; open?: boolean }>` written by Step 1 MCP fallback when `mcpStep = "blocked-by"`, where `open` defaults to non-terminal `state` classification matching `tracker.ts`). `{SESSION_DIR}/begin-state.json` is parsed leniently so truncated or malformed JSON logs a `[bkit-workflows]` stderr diagnostic and resets cleanly rather than crashing with an uncaught syntax exception.
- **Output (Write):** `{SESSION_DIR}/begin-state.json` (`{ fetched, pendingAsk, resolvedIssue, resolvedRef, namedBranch, lockToken, month }`), `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` (via `issues fetch`), `docs/plans/{YYYYMM}/logs/{FID}/.lock` (via `acquireWorkflowLock`), and `{OUTBOX_ROOT}/{FID}/` (`outbox` directory created during `ship`).

### Data Schema Changes

None (no committed ledger or `status.jsonl` schema change; `{SESSION_DIR}/begin-state.json` and `{SESSION_DIR}/issue-blockers.json` are ephemeral per-invocation scratch state pruned by `newSessionDir`'s 7-day TTL and `sessionRemoval` at workflow close/fail).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Prompt issue parsing, branch `issueId` recovery, `FID` resolution, and `plan` parent-design/audit lookup | `.bkit/core/engine/commands/workflow/fids.ts` | `git grep -n "fidsCommand\|freeFid\|fromBranch" .bkit/core/engine/`, `docs/capabilities.md` | `fidsCommand` (`parse`, `resolve`, `design`), `fromBranch`, `freeFid`, `featureIssueIds` in `fids.ts` — implement CLI verbs directly on `RunContext`, missing pure programmatic return helpers for `workflows begin` | EXTEND | Extract and export pure helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) in `fids.ts` called by both `fidsCommand` verbs and `workflows begin`, calling `freeFid` directly without duplicating its branch/log-scan logic so parallel `#981` merges cleanly. |
| Issue fetch, `build` blocker check, phase label/board write, and Step 1 comment delivery | `.bkit/core/engine/commands/workflow/issues.ts` | `git grep -n "fetchVerb\|blockedByVerb\|labelsVerb\|postForVerb" .bkit/core/engine/` | `fetchVerb`, `blockedByVerb`, `labelsVerb`, `comment` verb in `issues.ts` and `tracker.ts` — run as standalone CLI verbs, missing programmatic helpers and `{SESSION_DIR}` MCP-file reuse | EXTEND | Export programmatic helpers in `issues.ts` so `workflows begin` reuses `{SESSION_DIR}/issue-*` and `issue-blockers.json` when present, surfaces exit `80` `mcpStep` on read transport failure, returns `add` alongside `labelsWrite`/`boardWrite`, and posts Step 1 comments via `--session-dir` `sessionPublication` with explicit `o.key`. |
| `debug` mandatory/prompt branch parsing and `ship` optional prompt branch parsing | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "parse:" .bkit/core/engine/commands/workflow/branches.ts`, `docs/capabilities.md` | `branches parse` in `branches.ts` — bound to `--workflow=debug` CLI `ctx.emit` / `CommandError`, missing programmatic helper and `ship` optional prompt-branch mode | EXTEND | Export `parsePromptBranches` in `branches.ts` shared by `branches parse` and `workflows begin` (`debug` branch selection and `ship` optional explicit prompt branch without prompting when omitted). |
| `debug` Step 1 start route derivation (`debugAttempt`, `debugMode`, `repro`, `gates`) | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n "route:" .bkit/core/engine/commands/workflow/status.ts`, `docs/capabilities.md` | `status route --workflow=debug --prompt-file` in `status.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic return helper | EXTEND | Export `resolveDebugStartRoute` in `status.ts` called by both `status route` and `workflows begin --workflow=debug` without subprocess spawning or duplicated logic. |
| `ship` Step 1 worktree setup and `dev`/`main` refusal detection | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "setup:" .bkit/core/engine/commands/workflow/worktrees.ts`, `docs/capabilities.md` | `worktrees setup` in `worktrees.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic return helper for `workflows begin --workflow=ship` | EXTEND | Export `setupWorktreeForWorkflow` in `worktrees.ts` shared by `worktrees setup` and `workflows begin --workflow=ship` so Step 1 worktree resolution, `EXIT_REFUSED` (`7`) lock release, and `branchWarning` share one implementation. |
| Unified Step 1 `bkit workflows begin` state machine, `ask`/`stop`/`go` routing, and question formatting | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "workflowsCommand" .bkit/core/engine/`, read `workflows.ts`, `repo.ts`, `locks.ts`, `prs.ts`, `runtime.ts` | `workflowsCommand` in `workflows.ts` — owns `start`, `fail`, `handover`, `close`, `input`, `promote`, `links`, `summary`, missing `begin` | EXTEND | Add `begin` verb to `workflowsCommand` in `workflows.ts` orchestrating repo facts (`repo.ts`), prompt/answer state (`{SESSION_DIR}/begin-state.json`), FID & lock acquisition (`fids.ts`, `locks.ts`), post-lock cleanup, workflow-specific Step 1 steps, and `--post` tracker writes. |
| Shared Step 1 workflow clauses, word-ceiling update, host snapshots, and audit/catalog sync | `.bkit/instructions.md` | `pnpm exec tsx .bkit/core/engine/tools/instructions.ts --show --file .bkit/core/workflows/bkit-design.md`, `git grep -n "Step 1 — Start Workflow" .bkit/core/engine/` | `.bkit/instructions.md`, `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/.bkit/{workflows,cli}.md` | EXTEND | Replace per-workflow Step 1 prose with shared `workflow-begin-*` clauses in `.bkit/instructions.md`, retire zero-carrier Step 1 clauses while retaining Step 2 clauses, lower `workflows.ceiling` in `bkit-text-ceiling.json`, and sync workflow shape/question/parity tests, snapshots, catalogs, `docs/capabilities.md`, `dist/`, and host mirrors. |

## Architecture & Component Changes

Changes span the workflow command modules (`fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, `worktrees.ts`, `workflows.ts`), the five phase workflow sources (`bkit-{design,plan,build,debug,ship}.md`), the standing instruction store (`.bkit/instructions.md`), the workflow word-ceiling record (`scripts/gate/bkit-text-ceiling.json`), workflow/render/instruction/ceiling audit suites and `none`-tracker snapshots (`workflow-shape.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `workflow-lock-snippet.integration.test.ts`, `trackers.test.ts`, `instructions.test.ts`, `agent-text-ceiling.test.ts`, `__snapshots__/*.none.txt`), CLI/workflow/observability/capability docs (`.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/observability.md`, `docs/capabilities.md`), and generated `dist/` + host mirrors.

**Ledger rows:** `1004-workflows-begin-one-step-1-command`, `1004-auto-and-router-step-1-outside-workflows-begin`, `1004-engine-persisted-held-values-across-later-steps`

### Database Migrations

None.

### Workflow Engine & Definitions

Summary: Extract programmatic Step 1 helpers from `fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, and `worktrees.ts`; implement `bkit workflows begin` on `workflowsCommand` in `workflows.ts` with `{SESSION_DIR}/begin-state.json` re-entry, formatted `route: "ask"` questions, clean `route: "stop"` exits, exit-`80` `mcpStep` resumption, post-lock failure lock cleanup, disambiguated own exit codes, and uniform held-value emission; rewrite Step 1 across all five phase workflows via shared `.bkit/instructions.md` clauses; lower `scripts/gate/bkit-text-ceiling.json`; and sync tests, snapshots, catalogs, `docs/capabilities.md`, `dist/`, and host mirrors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/fids.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/fids.ts` exists.
- Extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) backing `fids parse`, `fids resolve` (delegating directly to `freeFid` without duplicating its branch/log-scan logic so `#981` composes cleanly, and preserving `EXIT_SEVERAL` `fids`), and `fids design` so `workflows begin` invokes them in-process without duplicating regexes, slug minting, or month-bucket resolution.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/issues.ts` exists.
- Extract and export programmatic helpers for `workflows begin`: `fetchIssueForSession` (reusing existing `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` when already populated for the resolved issue, or fetching and classifying exit-`80` `reason`), `readIssueBlockersForSession` (reusing `{SESSION_DIR}/issue-blockers.json` typed as `Array<{ id: string; state: string; open?: boolean }>` when written by MCP fallback and classifying omitted `open` via `tracker.ts` terminal-state rules, or calling `readBlockers`), `writeStartLabels` (wrapping `labels --write --phase=<workflow> --board=progress` and returning `add: string[]` alongside `labels`, `trackerState`, `board`, `boardSkipped`, `labelsWrite`, and `boardWrite` for Linear MCP `save_issue_label` fallback), and `postStartWorkflowComment` (building and posting the `--workflow-heading --step-number=1 --step-title="Start Workflow"` comment across all five workflows — `ship` included — via `--session-dir` `sessionPublication` with `o.file: undefined` and explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`, passing `--tree="{shipBranch}"` on `ship`, `plan` design/audit lines, and `debug` `Mode`/`Push`/`attempt` fields).

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- Export `parsePromptBranches(cwd, promptText, options)` returning `{ status: "ok", branch, via, where } | { status: "none" } | { status: "missing", branch, candidates: [] } | { status: "ambiguous", candidates: string[] }` so both `branches parse` (`debug`) and `workflows begin` share one implementation: `debug` resolves prompt or current feature branch and turns `missing`/`ambiguous` into `askKind: "branch-select"` (`route: "stop"` when headless), while `ship` (`optional: true`) returns `status: "none"` when the prompt omits a branch (never asking `branch-select` on `/bkit-ship #1004`), turns explicit `ambiguous` prompt branches into `askKind: "branch-select"` (`route: "stop"` when headless), and rejects an explicit `missing` prompt branch with `EXIT_BEGIN_SETUP` (`3`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/status.ts` exists.
- Export `resolveDebugStartRoute(cwd, { fid, month, promptText })` returning `{ debugAttempt, debugMode, repro, gates }` from the existing `status route --workflow=debug --prompt-file` logic so `workflows begin --workflow=debug` and `status route` compute identical values.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/worktrees.ts` exists.
- Export programmatic `setupWorktreeForWorkflow(ctx, flags)` from `worktreesCommand.verbs.setup` so `workflows begin --workflow=ship` runs `ship`'s Step 1 worktree setup directly, catches `EXIT_REFUSED` (`7`, shipping `dev` or `main`) to release `lockToken` and return `route: "stop"`, maps any non-`7` `worktrees setup` failure to `EXIT_BEGIN_SETUP` (`3`) after releasing `lockToken`, and surfaces `worktreePath`, `branch` (`shipBranch`), and `branchWarning` on success.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists.
- Add `begin` to `workflowsCommand.verbs` (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`, with no `textOmit` and all `3..79` own exit codes — `EXIT_BEGIN_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, `EXIT_BLOCKED_BY = 14` — declared on `exitCodes` without importing colliding constants from `repo.ts` or `worktrees.ts`). Implement lenient `{SESSION_DIR}/begin-state.json` persistence across multi-turn `ask` and exit-`80` re-entries, `[bkit-workflows]` stderr diagnostics, canonical question formatting (`**Q1 — Issue:**`, `**Q1 — Branch:**`, `**Action needed — Branch name:**`, `**Action needed — Issue reference:**`), headless `ask` → `stop` fallback, post-lock failure `lockToken` cleanup (releasing any newly acquired `lockToken` before exiting non-zero on fatal post-lock errors, while keeping `.lock` and emitting `fid`, `month`, and `lockToken` on `prs-probe` exit `80`), `ship` `{OUTBOX_ROOT}/{FID}` (`outbox`) creation and `branch = shipBranch` update before `repo preflight` and comment posting, null-safe `build` `longBranchAdvisory` formatting when `behindDev`/`divergedAgo` are `null`, and the uniform held-values output object (including `outbox` and `add`).

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** All five `.bkit/core/workflows/bkit-*.md` files exist.
- Replace Step 1 sub-steps in all five files with the shared 3-sub-step pattern: (1) bare `repo info` (without `--fetch`, holding only `bkit` as `BKIT` and `sessionDir` as `SESSION_DIR`) + writing `{SESSION_DIR}/prompt.md`; (2) `workflows begin --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md" {BEGIN_FLAGS}` with exit-`80` MCP read fallback (`issue-fetch` writing `{SESSION_DIR}/issue-*`, `build` `blocked-by` writing `{SESSION_DIR}/issue-blockers.json`, and `debug` `prs-probe` holding `FID`/`YYYYMM`/`LOCK_TOKEN` before re-running with `--open-pr`), held values (`OUTBOX`, `ADD`, `TRACKER_TEAM`/`TRACKER_PROJECT`/`TRACKER_SITE`, `LABELS`/`TRACKER_STATE`/`BOARD`, `plan`/`build` `` `tasks.maxPerGroup` `` / `` `tasks.maxTestsPerGroup` `` / `` `tasks.maxTestsPerTask` `` / `` `tasks.maxTestFilesPerTask` ``, and `ship` `BRANCH` + `SHIP_BRANCH`), `advisories`, and shared `Route:` on `go | ask | stop` + exit `4` (`fids`) / `14` (`blockers`) / non-zero **Failure Path**; and (3) wired-tracker `tracker.done` / `labelsWrite.done` (`add` for Linear) / `boardWrite.done` fallback, kept in standalone `<!-- bkit:tracker true start -->` blocks strictly separated from any per-tracker + `false` group and without blank lines around inline markers. Retain `ship`'s zero-condition sub-step 4 (`cd "{WORKTREE_PATH}"`, `status path`, `workflows start`, `steps done`, `runtime row`, `runtime assert`) and Gate 1 (`steps gate`), and update `**Locks:**` and `**No issue:**` (`Once Step 1 holds FID`, removing `"sub-step 4"`).

#### [MODIFY] `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json` exist.
- Add shared `workflow-begin-*` clauses in `.bkit/instructions.md` § Clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), update `workflow-locks` and `workflow-session-prompt` (moving old texts to `retired` while guarding against retired-prefix collisions), keep `workflow-fid-title-file` active (used in Step 2 across all five phase workflows), keep `workflow-no-issue-rule`, `workflow-no-issue-warning`, `workflow-tracker-scope-held`, and `workflow-labels-held` active across `>= 2` workflows (or retire and move any single remaining carrier to `## Local Instructions` if `< 2`), mark all zero-carrier Step 1 clauses (`workflow-lock-busy`, `workflow-lock-acquire`, `workflow-lock-held`, `workflow-fid-named-held`, `workflow-issue-id-parsed`, `workflow-issue-id-missing`, `workflow-issue-id-parse-hit`, `workflow-issue-id-parse-none`, `workflow-issue-id-parse-slug`, `workflow-issue-id-parse-ambiguous`, `workflow-issue-id-none`, `workflow-issue-fetch`, `workflow-issue-fetch-hold`, `workflow-issue-fetch-fallback`, `workflow-issue-read-none`, `workflow-repo-held`, `workflow-fid-resolve`, `workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-fid-held`, `workflow-bkit-advisory`, `workflow-resolve-repo-branch`) `- retired: yes`, hand-update `## Local Instructions` for `- **No issue:**` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`, and lower `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` to match `pnpm bkit:text:ceiling check`.

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`, `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/__snapshots__/*.none.txt`

- **Existence Check:** All eight test files and all five `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` files exist.
- Update Step 1 and whole-file assertions in `workflow-shape.test.ts` (`:394-464`, `:1867-1878` `tasks.*` caps on `workflows begin`, `:2323-2341` `boardFences >= 1` for Close Workflow plus Step 1 `workflows begin --post`, `:2343-2360` Step 1 wired `STOP` check, `:2362-2379` `steps gate --issue="{ISSUE_ID}"` and `workflows begin`, `:2425-2449`, `:2460-2466`, `:2599-2607`, and `:2628-2635`) and add new guards for condition-line reductions, shared `workflow-begin-*` clauses, `ship` Step 1 ordering, and `none`-tracker wired-block stripping; update `question-option-format.test.ts` (`:739-747`, `:759-766`, `:783-796`, `:889-952`) to assert canonical formatting directly against `workflows begin`'s `question` outputs and `{SESSION_DIR}/owner-answer.md`; update `catalog-parity.test.ts` (`:251-265`, `reportingCommands` and non-empty `calls.length > 0` per wired phase workflow) to enforce `--session-dir="{SESSION_DIR}"` on `workflows begin --post`; update `ci-dispatch-gate-alignment.test.ts` (`:79`), `ship-invariants.test.ts` (`:494-508` rationale/ordering with pre-open lock cleanup, `:913-921` `branchWarning`, and `:946-955` `dev`/`main` refusal stop), `trackers.test.ts` (`:377, 392`), `instructions.test.ts` (`:1196-1270`), and `workflow-lock-snippet.integration.test.ts`; and refresh the five `none`-tracker render snapshots.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/observability.md`, `docs/capabilities.md`, `dist/`, and host mirrors

- **Existence Check:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/observability.md`, `docs/capabilities.md`, and `dist/` exist.
- Document `bkit workflows begin` (`route: go | ask | stop`, `{SESSION_DIR}/begin-state.json`, `{SESSION_DIR}/issue-blockers.json`, MCP fallbacks, post-lock cleanup, and held values) in `.bkit/core/.bkit/workflows.md`, regenerate `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) and update its `§ Contract` Invocation paragraph, add `[bkit-workflows]` Step 1 diagnostics to `docs/observability.md`, rebuild `dist/` (`pnpm build`), refresh installed mirrors via `node dist/cli.js upgrade`, and refresh `docs/capabilities.md` (and `DETAILS.md` if affected) via `bkit-graphify.sh`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — standalone Step 1 CLI verbs (`repo info`, `fids parse|resolve|design`, `branches parse`, `issues fetch|blocked-by|labels|comment`, `locks acquire`, `prs probe`, `status route`, `worktrees setup`) remain active public/workflow commands used by `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later workflow steps, and `by-hand` callers; superseded Step 1 prose clauses in `.bkit/instructions.md` move to `- retired: yes` per `.bkit/instructions.md` rules.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `1004-workflows-begin-one-step-1-command` during planning (no runbook task writes ledger rows). |
| `docs/deferrals.jsonl` | Appended `1004-auto-and-router-step-1-outside-workflows-begin` and `1004-engine-persisted-held-values-across-later-steps` during planning. |
| `.bkit/core/.bkit/workflows.md` | Update Step 1 FID resolution, lock acquisition, and tracker startup notes (and `.bkit/workflows.md` via `upgrade`) to describe `bkit workflows begin`, `route: go \| ask \| stop`, `{SESSION_DIR}/begin-state.json`, and `{SESSION_DIR}/issue-blockers.json`. |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to add `workflows begin` to the generated CLI reference and update `§ Contract` (**Invocation** / **Outdated bkit**) for Step 1 bare `repo info` + `workflows begin` (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Add shared `workflow-begin-*` clauses, update `workflow-locks` and `workflow-session-prompt`, retire zero-carrier Step 1 clauses (retaining Step 2 `workflow-fid-title-file`), and refresh `## Local Instructions`. |
| `docs/observability.md` | Record `[bkit-workflows]` Step 1 diagnostics emitted by `bkit workflows begin` (unwired tracker notice, corrupt `begin-state.json` reset, outdated-bkit / long-branch advisories, and lock/blocker refusals). |
| `docs/capabilities.md` | Refresh the capability register (and `DETAILS.md` if its embedded graph block changes) via `bkit-graphify.sh` (`build` + `register` + `pnpm bkit:graph:check` when `graphify` is installed) so module symbol counts and dependency edges stay in sync with CI and `.husky/pre-push`. |

## Rollback Strategy

Code-only — `git revert` sufficient. (Reverting the merge commit restores `workflows.ts`, the five `.bkit/core/workflows/bkit-*.md` sources, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `dist/`, and rendered host mirrors together; transient `{SESSION_DIR}/begin-state.json` files live in untracked `bkit-outbox/sessions/` and age out automatically.)

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Implement `bkit workflows begin`, Consolidate Step 1 Clauses, and Sync Catalogs

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Implement `bkit workflows begin` core resolution, `{SESSION_DIR}/begin-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build`
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) shared by `fids parse|resolve|design` and `workflows begin`, calling `freeFid` directly without duplicating its branch/log-scan logic (for parallel `#981` compatibility) and preserving `EXIT_SEVERAL` `fids`
  - **UPDATE:** `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: extract and export programmatic helpers (`fetchIssueForSession`, `readIssueBlockersForSession`, `writeStartLabels`, `postStartWorkflowComment`) reusing `{SESSION_DIR}/issue-*` and `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`) when populated via MCP fallback, surfacing exit `80` `reason` on read transport failure, emitting `add: string[]` on label writes for Linear MCP fallback, and posting Step 1 comments via `--session-dir` `sessionPublication` (`o.file: undefined`, explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`)
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `begin` verb (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`, no `textOmit`, declaring `EXIT_BEGIN_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, and `EXIT_BLOCKED_BY = 14` on `exitCodes`) covering repo facts, lenient `{SESSION_DIR}/begin-state.json` persistence, `[bkit-workflows]` stderr diagnostics, `route: "go" | "ask" | "stop"`, `design` / `plan` / `build` Step 1 derivations (`outbox`, `add`, null-safe `longBranchAdvisory`), post-lock `lockToken` release on fatal errors, exit `80` `mcpStep` (`"issue-fetch" | "blocked-by"`), exit `4` exclusively with non-empty `fids`, and exit `14` `blockers`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 7 unit tests covering `design`, `plan`, and `build` across `go`, `ask` + `--answer-file`, `stop`, `noIssueWarning` / `tracker = none`, exclusive exit `4` `fids` vs exit `3` repo/detached errors, exit `80` / `issue-blockers.json` / `add` MCP fallback outputs, and `[bkit-workflows]` stderr diagnostics + null-safe `longBranchAdvisory` + malformed `begin-state.json` recovery
  - **READ:** `repoCommand` in `.bkit/core/engine/commands/workflow/repo.ts`: `resolveOwnerRepo`, `behindDev`, `resolveBkitBinary`, `newSessionDir`, and `trackerScope` contracts
  - **READ:** `acquireWorkflowLock` in `.bkit/core/engine/commands/workflow/locks.ts`: workflow lock acquisition, `EXIT_LOCK_BUSY`, and `resolveMonth` contracts
  - **READ:** `docs/architecture.md`: CLI command and tracker reporting boundaries
  - **READ:** `docs/security.md`: FID slug allowlist, subprocess argv safety, and private outbox session ownership
  - **READ:** `docs/testing.md`: Vitest unit test conventions and temporary repository isolation
  - **READ:** `docs/data-schema.md`: private outbox session records vs committed `status.jsonl`
  - **DONE WHEN:** `bkit workflows begin` handles `design`, `plan`, and `build` across `route = go | ask | stop`, `{SESSION_DIR}/begin-state.json` re-entry, issue-less `noIssueWarning`, `tracker = none`, exclusive `EXIT_SEVERAL` (exit `4` with non-empty `fids`), open blockers (exit `14` with `blockers`), and exit `80` `mcpStep` (`issue-fetch`, `blocked-by`), and all 7 new unit tests in `workflows.test.ts` plus standalone backwards-compatibility suites (`fids.test.ts`, `issues.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin routes design across go ask and stop with held values and start comment` fails on `workflowsCommand` having no `begin` verb and exiting 2 on unknown verb `"begin"`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin routes plan across go ask and stop with parent design audits and workstreams` fails on `workflows begin` missing `parentFid`, `parentMonth`, `auditPaths`, `workstreams`, and bare-number `ask` handling
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin routes build across go ask and stop and exits 14 on open blockers` fails on `workflows begin` missing `longBranchAdvisory`, invalid `feat/` slug `ask`, headless `stop`, and exit 14 `blockers` rejection
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin emits noIssueWarning on issue-less wired runs and skips tracker work under none` fails on `workflows begin` omitting `noIssueWarning` or attempting tracker calls under `tracker = none`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid` fails on `workflows begin` failing to emit `fids` with exit 4 or colliding repo/detached errors onto exit 4
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels` fails on `workflows begin` not returning exit 80 with `mcpStep` or not reusing `{SESSION_DIR}/issue-facts.json`, `issue-blockers.json`, and `add` label outputs
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt begin-state` fails on `workflows begin` missing `[bkit-workflows]` stderr lines, printing `"null"` in `longBranchAdvisory`, or throwing on malformed `begin-state.json`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extend `bkit workflows begin` to `debug` and `ship` Step 1 modes, multi-turn `ask` chaining, post-lock failure cleanup, and uniform text/JSON output parity
  - **UPDATE:** `branchesCommand` in `.bkit/core/engine/commands/workflow/branches.ts`: extract and export `parsePromptBranches` returning `{ status: "ok" | "none" | "missing" | "ambiguous" }` for `branches parse` (`debug`) and `workflows begin` (`debug` mandatory/current branch resolution and `ship` `optional: true` prompt branch without prompting when omitted)
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: extract and export `resolveDebugStartRoute` shared by `status route --workflow=debug --prompt-file` and `workflows begin`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export programmatic `setupWorktreeForWorkflow` shared by `worktrees setup` and `workflows begin --workflow=ship`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: wire `debug` Step 1 (`branch-select` `ask` + `--answer-file`, multi-turn `issue-ambiguous` → `branch-select` chaining, `dev`/`main` PR-probe skip, `prs-probe` exit `80` emitting `fid`/`month`/`lockToken` on stdout and reusing `begin-state.json` `lockToken` on `--open-pr=<number|none>`, `debugAttempt`/`debugMode`/`repro`/`gates`, and `Mode`/`Push`/`attempt` start comment) and `ship` Step 1 (`runtime detect`, optional/missing/ambiguous prompt branch handling, `worktrees setup` releasing `lockToken` and returning `route: "stop"` on exit `7` `dev`/`main` refusal, `{OUTBOX_ROOT}/{FID}` `outbox` creation, `repo preflight`, `branch = shipBranch` + `--tree="{shipBranch}"` `--session-dir`-deduped comment, post-lock `lockToken` cleanup on any fatal error, and uniform held keys across text and `--json`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 5 unit tests covering `debug` `go`/`ask`/`stop`, `debug` `dev`/`main` PR-probe skip + `prs-probe` exit-`80` `fid`/`month`/`lockToken` + `--open-pr` re-entry, `ship` `go`/`ask`/`stop` (outbox, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch, `dev`/`main` lock release), sequential two-question `ask` → `ask` → `go` + post-lock fatal `lockToken` release, and 5-workflow text/JSON schema parity
  - **READ:** `probePr` in `.bkit/core/engine/commands/workflow/prs.ts`: open-PR probe return kinds (`ok` vs `unavailable` vs error)
  - **READ:** `docs/technology.md`: CLI TypeScript conventions and Vitest unit coverage rules
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary git checkouts and worktrees
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows begin` covers every `route` (`go`, `ask`, `stop`) for `debug` and `ship` (skipping PR probes on `dev`/`main`, emitting `fid`/`month`/`lockToken` on `prs-probe` exit `80` and reusing `lockToken` across `--open-pr`, creating `{OUTBOX_ROOT}/{FID}` and setting `branch = shipBranch` for `ship`, and releasing `lockToken` on both `ship` exit-`7` refusals and any post-lock fatal error), emits identical held-value schemas in text and `--json` with no `textOmit` across all five workflows, and all 5 new unit tests in `workflows.test.ts` plus standalone suites (`branches.test.ts`, `status.test.ts`, `worktrees.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin routes debug across go ask and stop for branch selection and start modes` fails on `workflows begin` missing `debug` `branch-select` `ask`, `pushMode`, `debugAttempt`, `debugMode`, `repro`, and `gates`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr` fails on `workflows begin` calling `prs probe` on `dev`/`main`, omitting `fid`/`month`/`lockToken` on exit 80, or self-colliding on `.lock` when re-run with `--open-pr`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev` fails on `workflows begin` not running `ship` `worktrees setup`, not creating `{OUTBOX_ROOT}/{FID}` or updating `branch = shipBranch`, prompting on omitted `ship` branch, or leaving `.lock` behind when refusing `dev` or `main`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin chains two sequential ask turns in begin-state and releases lockToken on post-lock fatal errors` fails on `workflows begin` losing `prompt.md` modifiers across `issue-ambiguous` then `branch-select` `ask` turns or leaving `.lock` behind when `repo preflight`, non-7 `worktrees setup`, or `fids design` fails
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows begin emits uniform held-value keys in text and json across all five workflows` fails on workflow-specific keys missing or diverging between default text output and `--json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Consolidate Step 1 across all five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update workflow shape/question/parity audits
  - **UPDATE:** `.bkit/instructions.md`: add shared `workflow-begin-*` clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), update `workflow-locks` and `workflow-session-prompt` (moving old texts to `retired` without retired-prefix collisions), keep `workflow-fid-title-file` active for Step 2, keep `workflow-no-issue-rule`, `workflow-no-issue-warning`, `workflow-tracker-scope-held`, and `workflow-labels-held` active across `>= 2` workflows (or retire and record any single-carrier line in `## Local Instructions`), mark all zero-carrier Step 1 clauses (`workflow-lock-busy`, `workflow-lock-acquire`, `workflow-lock-held`, `workflow-fid-named-held`, `workflow-issue-id-parsed`, `workflow-issue-id-missing`, `workflow-issue-id-parse-hit`, `workflow-issue-id-parse-none`, `workflow-issue-id-parse-slug`, `workflow-issue-id-parse-ambiguous`, `workflow-issue-id-none`, `workflow-issue-fetch`, `workflow-issue-fetch-hold`, `workflow-issue-fetch-fallback`, `workflow-issue-read-none`, `workflow-repo-held`, `workflow-fid-resolve`, `workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-fid-held`, `workflow-bkit-advisory`, `workflow-resolve-repo-branch`) `- retired: yes`, and hand-update `## Local Instructions` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: replace Step 1 sub-steps with bare `repo info` (holding `BKIT` and `SESSION_DIR`) + `workflows begin --workflow=design --post` + shared `Route:` and MCP fallback (`add` for Linear), updating `**Locks:**` and `**No issue:**` (`Once Step 1 holds FID`)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: replace Step 1 sub-steps with bare `repo info` + `workflows begin --workflow=plan --post` + shared `Route:` and MCP fallback, holding `PARENT_FID`, `PARENT_YYYYMM`, `AUDIT_PATHS`, `WORKSTREAMS`, and `` `tasks.maxPerGroup` `` / `` `tasks.maxTestsPerGroup` `` / `` `tasks.maxTestsPerTask` `` / `` `tasks.maxTestFilesPerTask` ``
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace Step 1 sub-steps with bare `repo info` + `workflows begin --workflow=build --post` + shared `Route:` and MCP fallback (including `blocked-by` exit-`80` writing `{SESSION_DIR}/issue-blockers.json` as `Array<{ id, state, open }>`), holding `BEHIND_DEV`, `DIVERGED_AGO`, and `` `tasks.*` `` caps
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: replace Step 1 sub-steps with bare `repo info` + `workflows begin --workflow=debug --post` + shared `Route:` and MCP fallback (holding `FID`, `YYYYMM`, and `LOCK_TOKEN` on `prs-probe` exit `80` before `--open-pr`), holding `NAMED_BRANCH`, `PUSH_MODE`, `PR_NUMBER`, `DEBUG_ATTEMPT`, `DEBUG_MODE`, `REPRO`, and `GATES`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace Step 1 sub-steps 1–7 and 9–11 with bare `repo info` + `workflows begin --workflow=ship --post` (holding `OUTBOX`, `WORKTREE_PATH`, `BRANCH`, and `SHIP_BRANCH`) + shared `Route:` and MCP fallback while retaining the zero-condition worktree `cd "{WORKTREE_PATH}"` + `status path` + `workflows start` sub-step (`Q1` = A)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the edited `.bkit/core/workflows/*.md` files, then run `pnpm bkit:text:ceiling lower`, which sets `workflows.ceiling` to the new word count; do not edit the record by hand
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update Step 1 and whole-file assertions (`:394-464`, `:1867-1878`, `:2323-2341` `boardFences >= 1` + Step 1 `workflows begin --post`, `:2343-2360`, `:2362-2379`, `:2425-2449`, `:2460-2466`, `:2599-2607`, `:2628-2635`) and add tests for bare `repo info` + `workflows begin`, condition-line counts strictly below `138a8e9e1` (`debug < 29`, `ship < 22`, `plan < 20`, `build < 20`, `design < 17`), shared `workflow-begin-*` clauses, `ship` Step 1 worktree-open ordering, and `none`-tracker wired-block stripping
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: update Step 1 question-shape tests (`:739-747`, `:759-766`, `:783-796`, `:889-952`) to verify `workflows begin` formats `**Q1 — Issue:**`, `**Q1 — Branch:**`, `**Action needed — Branch name:**`, and `**Action needed — Issue reference:**` in the shared layout and Step 1 passes `--answer-file="{SESSION_DIR}/owner-answer.md"`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: include `workflows begin --post` alongside `issues comment --post` in `reportingCommands` and rendered call checks (`:251-265`, asserting `calls.length > 0` per wired phase workflow) so `--session-dir="{SESSION_DIR}"` is enforced across all 5 workflows, 3 wired trackers, and 5 hosts
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: update `debug` Step 1 setup check (`:79`) from `branches parse --workflow=debug` to `workflows begin --workflow=debug`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: update `bkit-ship.md` Step 1 ordering, `branchWarning`, and `dev`/`main` refusal checks (`:494-508`, `:913-921`, `:946-955`) for `workflows begin --workflow=ship --post` while keeping `cd "{WORKTREE_PATH}"` + `status path` (`:481-492`) intact
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: update `WIRED_ONLY` Step 1 check (`:377, 392`) from `fids parse --branch` to the wired-only Step 1 `workflows begin` block
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: update `issue-less workflow clauses` (`:1196-1270`) for the new `workflow-begin-*` clauses and retired Step 1 entries
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: update `none`-tracker snapshot for Step 1 `workflows begin`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: update `none`-tracker snapshot for Step 1 `workflows begin`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update `none`-tracker snapshot for Step 1 `workflows begin`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update `none`-tracker snapshot for Step 1 `workflows begin`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: update `none`-tracker snapshot for Step 1 `workflows begin`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, and § Workflows Only
  - **READ:** `docs/testing.md`: shape-guard assertion rules (`A guard asserts the rule, not the sentence that explains it`)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Step 1 in all five `.bkit/core/workflows/bkit-*.md` files uses bare `repo info` + `bkit workflows begin` and shared `.bkit/instructions.md` clauses with fewer condition lines than `138a8e9e1` (`<= 8` per file), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit `0`, and `workflow-shape.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `block-locality-audit.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`, and `hosts.test.ts` all pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow runs bare repo info and workflows begin in Step 1 with fewer condition lines than 138a8e9e1` fails on the five workflow files calling `repo info --fetch`, `fids parse`, and `locks acquire` directly with 17 to 29 Step 1 condition lines
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 1 shared clauses in instructions.md cover all five phase workflows without five copies` fails on `.bkit/instructions.md` lacking shared `workflow-begin` clauses across the five phase workflows
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship Step 1 runs workflows begin before worktree entry and none-tracker rendering strips wired Step 1 blocks` fails on `bkit-ship.md` lacking `workflows begin --workflow=ship --post` ahead of `cd "{WORKTREE_PATH}"` and `none` renders still referencing pre-`begin` Step 1 blocks
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `workflows begin formats every Step 1 ask question and Action needed prompt in the shared shape` fails on Step 1 question tests finding no `workflows begin` question helper or Step 1 `--answer-file="{SESSION_DIR}/owner-answer.md"` wiring
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `every wired phase workflow renders a non-empty workflows begin --post call with explicit session-dir` fails on rendered phase workflows having 0 `workflows begin --post` calls ("expected 0 to be greater than 0") and `reportingCommands` omitting `workflows begin`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Sync CLI/workflow/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows begin` CLI execution
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update Step 1 FID resolution, lock acquisition, and startup notes to document `bkit workflows begin`, `route: go | ask | stop`, `{SESSION_DIR}/begin-state.json`, `{SESSION_DIR}/issue-blockers.json`, and held outputs
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to add `workflows begin` to the generated CLI reference and update `§ Contract` (**Invocation** and **Outdated bkit**) to describe Step 1 bare `repo info` + `workflows begin`
  - **UPDATE:** `docs/observability.md`: document `[bkit-workflows]` Step 1 diagnostics emitted by `bkit workflows begin`
  - **UPDATE:** `docs/capabilities.md`: refresh the capability register from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` when `graphify` is installed (avoiding the unstaged `git write-tree` index overwrite in `pnpm bkit:graph:refresh`, per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: add 2 integration tests exercising `workflows begin` against real temporary git repositories across `ask` → `--answer-file` → `go` and clean exit-`0` `route: "stop"` (`ship` on `dev` lock release and busy lock)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`: extract and execute `"{BKIT}" workflows begin --workflow=<phase>` from all five `.bkit/core/workflows/bkit-*.md` files against `dist/cli.js` across issue-FID lookup (`#68` vs `#680` and leftover `.lock`), Linear/Jira keys, `EXIT_SEVERAL` exit `4`, title minting, feature lock acquisition, and busy-lock `route: "stop"`
  - **UPDATE:** `dist/cli.js`: rebuild compiled CLI output (`dist/`) with `pnpm build`, smoke-check `node dist/cli.js help && node dist/cli.js workflows begin --help`, and refresh installed host/doc mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/`) via `node dist/cli.js upgrade`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/architecture.md`: canonical source vs generated `dist/` and host mirror boundaries
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr log format rules
  - **READ:** `docs/capabilities.md`: capability register rules and `scripts/graphify/bkit-graphify.sh` working-tree vs index rebuild behavior
  - **READ:** `docs/testing.md`: Integration tier boundaries against real temporary git checkouts
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`cli-doc.test.ts` green), `docs/observability.md`, and `docs/capabilities.md` (`pnpm bkit:graph:check` green when `graphify` is installed) match `workflows begin`, `pnpm build`, `node dist/cli.js help && node dist/cli.js workflows begin --help`, and `node dist/cli.js upgrade` leave `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js check` green, and all integration tests in `workflows.integration.test.ts` and `workflow-lock-snippet.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows begin drives an ask-then-go start and holds the feature lock in a real git repo` fails on the built CLI (`dist/cli.js`) exiting 2 on unknown verb `"begin"` instead of transitioning `ask` to `go` and creating `.lock`
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows begin exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held` fails on `dist/cli.js` exiting 2 on unknown verb `"begin"` rather than exiting 0 with `route: "stop"` and a non-empty refusal/holder `message`
    - `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` `extracted Step 1 workflows begin lines resolve issue FIDs acquire locks and stop on live holders` fails on Step 1 of the five workflow files containing 0 `workflows begin` lines and `dist/cli.js` lacking `workflows begin`

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `node dist/cli.js help && node dist/cli.js workflows begin --help`, `node dist/cli.js check`, and (when `graphify` is installed) `pnpm bkit:graph:check` pass.
- [ ] **Instruction & Ceiling Synchronization:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` pass.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` and `**/*.integration.test.ts`, and `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`workflows.test.ts`, standalone refactored CLI verbs, conventions/omit/cli-doc audits, and workflow/render audits):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/audits/workflows/text-omit-audit.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/render/trackers.test.ts` passes using isolated temporary directories and git fixtures.
- [ ] **Integration (`workflows.integration.test.ts`, `workflow-lock-snippet.integration.test.ts`):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` passes against freshly initialized temporary git repositories and built `dist/cli.js`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer checkout (`bkit install --claude --tracker=github`), create `{SESSION_DIR}/prompt.md` containing `/bkit-plan #1 #2`, run `node dist/cli.js workflows begin --workflow=plan --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`, confirm `route: ask` prints `**Q1 — Issue:**`, write `A` to `{SESSION_DIR}/owner-answer.md`, re-run with `--answer-file="{SESSION_DIR}/owner-answer.md"`, and inspect `.lock` and printed held values (`route: go`).
