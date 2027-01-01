# Brief: group 1 — One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs (tests)

Plan: Workflow Step 1 Single Start Command Implementation Plan

## Why and what

### Narrative

Steps 1 and 2 of ship, debug, plan, design and build do the same job in each file: work out which feature the run is for, read its issue, take the workflow lock (the marker that stops two runs working on the same feature), prepare the worktree (the feature's own working folder), open the run in its step log (`status.jsonl`) and write the labels. Each file runs the same engine commands in nearly the same order and then decides on every exit code in prose.

On `dev` at `138a8e9e1` that costs these many `**If**` / `**Else if**` / `**Else**` lines in Step 1 alone: debug 29, ship 22, plan 20, build 20, design 17. Step 2 at `99c66d2ae` adds debug 16, plan 7, build 6 and design 5. A check of the v6.2 close-out (2026-11-17) found that almost all of the Step 1 lines are decisions the engine (the `bkit` command line tool) already makes or could make.

After this change the owner sees no difference in a run that starts cleanly. The agent runs one start command, whether the run is new or resumed, and that command says where to continue.

### Success Criteria

- Unit tests cover every `route` value for each of the five workflows, and the failures before and after the run opens.
- Step 1 in each file has fewer condition lines than at `138a8e9e1`, and Step 2 of design, plan, build and debug has fewer than at `99c66d2ae`.
- Each phase workflow opens and resumes its run with the one `bkit workflows start` call; none of them calls `locks acquire`, `worktrees setup`, `branches rebase`, `runtime row` or `runtime assert` in Step 1 or 2, or `status resume` to find where to continue.
- `workflows start` checks whether the language server may switch to the worktree. The rule for switching stands once, in Step 1, and the command `worktrees serena-check` is gone.
- The Step 1 wording is one shared clause set in `.bkit/instructions.md`, not five copies.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Consolidating `/bkit-auto` Step 1 (`bkit-auto.md`) and `.bkit/router.md` into `bkit workflows start` | `#1004` scopes the start of the five phase workflows (`ship`, `debug`, `plan`, `design`, `build`); `/bkit-auto` dispatches `{PHASE} {ARG}` via `bkit runs context` without workflow locks, FID minting, or phase-label writes | `docs/deferrals.jsonl` key `1004-auto-and-router-step-1-outside-workflows-begin` (`own-cycle`) |
| Persisting the held values inside engine-owned state across Steps 2–16 | `workflows start` prints the held values for the orchestrator to carry into later steps; removing those placeholders from every later step is a separate multi-step architecture | `#910`; `docs/deferrals.jsonl` key `1004-engine-persisted-held-values-across-later-steps` (`own-cycle`) |
| Writing the Step 2 input file, debug's CI evidence question and the Step 2 finish inside `start` | They run after the worktree exists, and debug's evidence step can ask the owner with the run already open, which `route: "ask"` does not cover | Step 2 of the workflow files, where they stay; debug's hand-written `issue-text.md` belongs to `#1014` |

### Sensitive-file changes

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`: Step 1 becomes the shared start pattern; Step 2 of design, plan, build and debug loses the setup, rebase, run-open and runtime commands; Step 2 of all five gets its new title and step name; the language-server switch moves from Step 2 to Step 1 of all five under the same condition; the `**Locks:**`, `**No issue:**`, `**Resume:**` and `**Worktrees:**` lines name `workflows start`. No gate, question or approval is removed.
- `scripts/gate/bkit-text-ceiling.json`: `workflows.ceiling` goes down to the new word count, written only by `pnpm bkit:text:ceiling lower`.
- `.bkit/core/engine/checks/status-holes.ts`: `SHIP_STEP_ORDER` and `MERGED_ON_ENTRY_SKIP` list `ship-verify-pr` in place of the two old step names, as the `[MODIFY]` section below describes.
- The tests in `.bkit/core/engine/audits/workflows/` that the `[MODIFY]` sections below name: they expect the new steps instead of the old ones. _(Both entries approved by the owner on 2026-12-30, "Q58 A": https://github.com/cbartens/bkit/issues/1004#issuecomment-8213241638)_

The verb's flags, output schema and held-values contract (which `#910` builds on):

- **Verb:** `bkit workflows start` (`use: "workflow"` on `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`):
  - `--workflow=<design|plan|build|debug|ship>` (required)
  - `--prompt-file=<path>` (required — `{SESSION_DIR}/prompt.md`)
  - `--session-dir=<path>` (optional — reuses `repo info`'s `{SESSION_DIR}`; mints one via `newSessionDir` when omitted)
  - `--answer-file=<path>` (optional — `{SESSION_DIR}/owner-answer.md` after a `route: "ask"` turn)
  - `--open-pr=<number|none>` (optional — `debug` MCP fallback after `mcpStep: "prs-probe"` exit `80`)
  - `--post` (boolean — writes phase label/state/board transition and posts the Step 1 `Start Workflow` comment when `issueId` is non-empty)
  - `--no-fetch` (boolean — skips the once-per-session `git fetch origin dev` when opted out)
- **Routing contract (`route` on exit `0`):**
  - `route: "go"` — the run is open and the worktree is ready (`question: null`, `message: null`); orchestrator holds printed values, shows each line of `advisories`, applies any non-fatal `tracker.done` / `labelsWrite.done` / `boardWrite.done` MCP fallback, runs `cd "{WORKTREE_PATH}"`, routes the language-server switch on `languageServer`, records the start step and proceeds to Gate 1. After Step 2 it continues at Step `resume.number`.
  - `route: "ask"` — owner input required before any lock, label, comment, or status write (`askKind: "issue-ambiguous" | "branch-select" | "branch-rename" | "issue-reference"`, `question: string` pre-formatted in the shared layout, `message: null`, `pendingAsk` saved in `{SESSION_DIR}/start-state.json`); orchestrator displays `question` in plain text, writes no status row, ends the turn (`end turn → wait for the answer; no status file yet`), writes the reply to `{SESSION_DIR}/owner-answer.md`, and re-runs `workflows start` with `--answer-file="{SESSION_DIR}/owner-answer.md"`.
  - `route: "stop"` — clean stop with no **Failure Path**, label, comment, or status row (`message: string` — empty on owner `"stop"` reply, populated on a busy or lost lock, `ship` on `dev`/`main` after releasing its transient lock, or headless `ask`; `heldBy` populated on a busy or lost lock); orchestrator shows `message` when non-empty and **STOP**s.
- **Order inside `start`, the same for every workflow:** repo facts and one fetch → issue, branch and FID → `build` blockers → lock → workflow-specific reads (`plan` parent design and audits, `debug` push mode and start modes, `ship` runtime detection and `repo preflight`) → pre-worktree ledger commit (`design`, `plan`, `build`) → worktree setup, with rebase conflicts resolved in process → lock token check → run opened → outbox folder → runtime row and assert → `build` publish decision → labels and board → Step 1 comment → language-server check (read-only) → resume point.
- **Non-zero exit codes (all `3..79` constants declared on `workflowsCommand.verbs.start.exitCodes` for `conventions.test.ts`). Before the run is open, any fatal exit releases a lock this call took. After it is open, the lock stays and the exit prints `fid`, `month`, `lockToken`, `file` and `worktreePath` for `workflows fail --token`:**
  - `80` (`EXIT.USE_MCP`): read-side CLI transport unavailable (`mcpStep: "issue-fetch" | "blocked-by" | "prs-probe"`, `reason` emitted; when `mcpStep = "prs-probe"`, `fid`, `month`, and `lockToken` are also emitted on stdout so **Failure Path** can release `.lock` if MCP fails); orchestrator writes `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id: string; state: string; open?: boolean }>`, with `open` derived from non-terminal `state` when omitted), or `--open-pr=<number|none>` via MCP and re-runs `workflows start`.
  - `2` (`EXIT.USAGE`), `3` (`EXIT_START_SETUP` — not inside a git repository, detached `HEAD`, an invalid `status.jsonl`, or a failed `prs probe`, `status route`, `repo preflight`, `ledgers commit`, worktree setup, rebase, `runtime` or resume read; `reason` names which), `4` (`EXIT_SEVERAL` — used exclusively when multiple features are logged for `--issue`, always with non-empty `fids: string[]`), `5` (`EXIT_NO_FREE`), `7` (`EXIT_SPLIT_BUCKET` — split month buckets or missing `plan` design/audit file), `13` (`EXIT_NO_INPUT` — missing `--prompt-file` or `--answer-file`), and `14` (`EXIT_BLOCKED_BY` — `build` issue has `open > 0` blockers, with `blockers: Array<{ id, state }>`) → **Failure Path**.
- **Held-values output schema (identical keys in default `key: value` text and `--json`; no `textOmit`, because `start` no longer prints `row`, and `commentFile` + `tracker` without a raw `comment` field):**
  - **Shared across all five workflows:** `route`, `askKind`, `question`, `message`, `advisories` (`string[]`), `bkit`, `ownerRepo` (`OWNER_REPO`), `owner` (`OWNER`), `repo` (`REPO`), `branch` (`BRANCH` — on `route: "go"` the branch checked out in `worktreePath`), `behindDev`, `divergedAgo`, `repoRoot` (`REPO_ROOT`), `outboxRoot` (`OUTBOX_ROOT`), `outbox` (`OUTBOX`, `string | null` — `"{outboxRoot}/{fid}"`, created on disk on `route: "go"`), `sessionDir` (`SESSION_DIR`), `bkitAdvisory`, `fid` (`FID`), `month` (`YYYYMM`), `lockToken` (`LOCK_TOKEN`), `heldBy`, `fids`, `trackerKind` (`"github" | "linear" | "jira" | "none"`), `trackerTeam` (`TRACKER_TEAM`), `trackerProject` (`TRACKER_PROJECT`), `trackerSite` (`TRACKER_SITE`), `issueId` (`ISSUE_ID`, `""` when issue-less or `none`), `ref` (`REF`), `state` (`STATE`), `labels` (`LABELS`), `add` (`string[]` — newly added label names for Linear MCP `save_issue_label` fallback), `title` (`TITLE`), `url` (`URL`), `noIssueWarning` (`NO_ISSUE_WARNING`, `string | null`), `trackerState` (`TRACKER_STATE`), `board` (`BOARD`), `boardSkipped`, `labelsWrite` (`TrackerOutcome | null` for label writes), `boardWrite` (`TrackerOutcome | null` for board moves), `commentFile`, `tracker` (`TrackerOutcome | null` for the `--session-dir`-deduped Step 1 comment), `mcpStep`, `reason`, `tasks` (`{ maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask }` held by `plan` and `build`).
  - **Worktree and run, shared across all five workflows:** `worktreePath` (`WORKTREE_PATH`), `mode` (`"created" | "resumed" | "adopted"`), `branchWarning` (`string | null`), `logDir` (`LOG_DIR`), `bookRoot` (`BOOK_ROOT`), `file` (`STATUS`), `run` (`RUN`), `resumed` (`boolean`), `openDecision` (as `start` prints it today), `baseSha` (`BASE_SHA`), `startSha` (`START_SHA`), `runtime` (`RUNTIME`), `runtimeHeadless` (`RUNTIME_HEADLESS`), `runtimeWorktrees` (`RUNTIME_WORKTREES`), `languageServer` (the object `serenaWorktreeCheck` returns: `languageServer.canSwitch`, `languageServer.reason`, `languageServer.searchRoot`; `null` unless `route` is `go`), and `resume` (the object `status resume` prints: `resume.number`, `resume.step`, `resume.title`, `resume.after`, `resume.group`, plus the build and debug fields; a run with no finished step after setup gets Step 3).
  - **Workflow-specific keys (present on every workflow output, `null` / `[]` when inapplicable so schema shape is uniform for `#910`):**
    - `plan`: `parentFid` (`PARENT_FID`, `""` when none), `parentMonth` (`PARENT_YYYYMM`, `""` when none), `auditPaths` (`AUDIT_PATHS`, `string[]`), `workstreams` (`WORKSTREAMS`, `string[]`).
    - `build`: `blockers` (`Array<{ id, state }>`), `publish` (`PUBLISH`, `boolean | null`), `publishSource` (`PUBLISH_SOURCE`, `string | null`).
    - `debug`: `namedBranch` (`NAMED_BRANCH`, `string | null`), `pushMode` (`PUSH_MODE`, `"PR" | "LOCAL" | null`), `prNumber` (`PR_NUMBER`, `number | null`), `debugAttempt` (`DEBUG_ATTEMPT`, `number | null`), `debugMode` (`DEBUG_MODE`, `"NORMAL" | "SOAK" | null`), `repro` (`REPRO`, `boolean | null`), `gates` (`GATES`, `string[]`).
    - `ship`: `shipBranch` (`SHIP_BRANCH`, `string | null`).

## Where it fits

- Group 1: One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs — this group
  - TASK 1: Rework `bkit workflows start` with prompt resolution, the `{SESSION_DIR}/start-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build` — open
  - TASK 2: Extend `bkit workflows start` to `debug` and `ship` start modes, multi-turn `ask` chaining, lock cleanup, and uniform text/JSON output parity — open
  - TASK 3: Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags — open
  - TASK 4: Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits — open
  - TASK 5: Sync CLI/workflow/provider/testing/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows start` CLI execution — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Rework `bkit workflows start` with prompt resolution, the `{SESSION_DIR}/start-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build`
  - **UPDATE:** `fidsCommand` in `.bkit/core/engine/commands/workflow/fids.ts`: extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) shared by `fids parse|resolve|design` and `workflows start`, calling `freeFid` directly without duplicating its branch/log-scan logic (for parallel `#981` compatibility) and preserving `EXIT_SEVERAL` `fids`
  - **UPDATE:** `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: extract and export programmatic helpers (`fetchIssueForSession`, `readIssueBlockersForSession`, `writeStartLabels`, `postStartWorkflowComment`) reusing `{SESSION_DIR}/issue-*` and `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`) when populated via MCP fallback, surfacing exit `80` `reason` on read transport failure, emitting `add: string[]` on label writes for Linear MCP fallback, and posting Step 1 comments via `--session-dir` `sessionPublication` (`o.file: undefined`, explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`)
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: rework the `start` verb (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`, declaring `EXIT_START_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, and `EXIT_BLOCKED_BY = 14` on `exitCodes`; the old flags stay until TASK 3) covering repo facts, lenient `{SESSION_DIR}/start-state.json` persistence, `[bkit-workflows]` stderr diagnostics, `route: "go" | "ask" | "stop"`, `design` / `plan` / `build` derivations (`outbox`, `add`, null-safe `longBranchAdvisory`), `lockToken` release on fatal errors before the run is open, exit `80` `mcpStep` (`"issue-fetch" | "blocked-by"`), exit `4` exclusively with non-empty `fids`, and exit `14` `blockers`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 7 unit tests covering `design`, `plan`, and `build` across `go`, `ask` + `--answer-file`, `stop`, `noIssueWarning` / `tracker = none`, exclusive exit `4` `fids` vs exit `3` repo/detached errors, exit `80` / `issue-blockers.json` / `add` MCP fallback outputs, and `[bkit-workflows]` stderr diagnostics + null-safe `longBranchAdvisory` + malformed `start-state.json` recovery
  - **READ:** `repoCommand` in `.bkit/core/engine/commands/workflow/repo.ts`: `resolveOwnerRepo`, `behindDev`, `resolveBkitBinary`, `newSessionDir`, and `trackerScope` contracts
  - **READ:** `acquireWorkflowLock` in `.bkit/core/engine/commands/workflow/locks.ts`: workflow lock acquisition, `EXIT_LOCK_BUSY`, and `resolveMonth` contracts
  - **READ:** `docs/architecture.md`: CLI command and tracker reporting boundaries
  - **READ:** `docs/security.md`: FID slug allowlist, subprocess argv safety, and private outbox session ownership
  - **READ:** `docs/testing.md`: Vitest unit test conventions and temporary repository isolation
  - **READ:** `docs/data-schema.md`: private outbox session records vs committed `status.jsonl`
  - **DONE WHEN:** `bkit workflows start` handles `design`, `plan`, and `build` across `route = go | ask | stop`, `{SESSION_DIR}/start-state.json` re-entry, issue-less `noIssueWarning`, `tracker = none`, exclusive `EXIT_SEVERAL` (exit `4` with non-empty `fids`), open blockers (exit `14` with `blockers`), and exit `80` `mcpStep` (`issue-fetch`, `blocked-by`), and all 7 new unit tests in `workflows.test.ts` plus standalone backwards-compatibility suites (`fids.test.ts`, `issues.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes design across go ask and stop with held values and start comment` fails on `workflows start` exiting 2 on the unknown flag `--prompt-file`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes plan across go ask and stop with parent design audits and workstreams` fails on `workflows start` missing `parentFid`, `parentMonth`, `auditPaths`, `workstreams`, and bare-number `ask` handling
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes build across go ask and stop and exits 14 on open blockers` fails on `workflows start` missing `longBranchAdvisory`, invalid `feat/` slug `ask`, headless `stop`, and exit 14 `blockers` rejection
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none` fails on `workflows start` omitting `noIssueWarning` or attempting tracker calls under `tracker = none`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid` fails on `workflows start` failing to emit `fids` with exit 4 or colliding repo/detached errors onto exit 4
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels` fails on `workflows start` not returning exit 80 with `mcpStep` or not reusing `{SESSION_DIR}/issue-facts.json`, `issue-blockers.json`, and `add` label outputs
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state` fails on `workflows start` missing `[bkit-workflows]` stderr lines, printing `"null"` in `longBranchAdvisory`, or throwing on malformed `start-state.json`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Extend `bkit workflows start` to `debug` and `ship` start modes, multi-turn `ask` chaining, lock cleanup, and uniform text/JSON output parity
  - **UPDATE:** `branchesCommand` in `.bkit/core/engine/commands/workflow/branches.ts`: extract and export `parsePromptBranches` returning `{ status: "ok" | "none" | "missing" | "ambiguous" }` for `branches parse` (`debug`) and `workflows start` (`debug` mandatory/current branch resolution and `ship` `optional: true` prompt branch without prompting when omitted)
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: extract and export `resolveDebugStartRoute` shared by `status route --workflow=debug --prompt-file` and `workflows start`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export programmatic `setupWorktreeForWorkflow` shared by `worktrees setup` and `workflows start`, used here for `ship`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: wire `debug` (`branch-select` `ask` + `--answer-file`, multi-turn `issue-ambiguous` → `branch-select` chaining, `dev`/`main` PR-probe skip, `prs-probe` exit `80` emitting `fid`/`month`/`lockToken` on stdout and reusing `start-state.json` `lockToken` on `--open-pr=<number|none>`, `debugAttempt`/`debugMode`/`repro`/`gates`, and `Mode`/`Push`/`attempt` start comment) and `ship` (`runtime detect`, optional/missing/ambiguous prompt branch handling, `repo preflight` before the worktree setup, `worktrees setup` releasing `lockToken` and returning `route: "stop"` on exit `7` `dev`/`main` refusal, `{OUTBOX_ROOT}/{FID}` `outbox` creation, `shipBranch` + `--tree="{shipBranch}"` `--session-dir`-deduped comment, `lockToken` release on any fatal error before the run is open, and uniform held keys across text and `--json`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 5 unit tests covering `debug` `go`/`ask`/`stop`, `debug` `dev`/`main` PR-probe skip + `prs-probe` exit-`80` `fid`/`month`/`lockToken` + `--open-pr` re-entry, `ship` `go`/`ask`/`stop` (outbox, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch, `dev`/`main` lock release), sequential two-question `ask` → `ask` → `go` + fatal `lockToken` release, and 5-workflow text/JSON schema parity
  - **READ:** `probePr` in `.bkit/core/engine/commands/workflow/prs.ts`: open-PR probe return kinds (`ok` vs `unavailable` vs error)
  - **READ:** `docs/technology.md`: CLI TypeScript conventions and Vitest unit coverage rules
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary git checkouts and worktrees
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows start` covers every `route` (`go`, `ask`, `stop`) for `debug` and `ship` (skipping PR probes on `dev`/`main`, emitting `fid`/`month`/`lockToken` on `prs-probe` exit `80` and reusing `lockToken` across `--open-pr`, creating `{OUTBOX_ROOT}/{FID}` and setting `branch = shipBranch` for `ship`, and releasing `lockToken` on both `ship` exit-`7` refusals and any post-lock fatal error), emits identical held-value schemas in text and `--json` with no `textOmit` across all five workflows, and all 5 new unit tests in `workflows.test.ts` plus standalone suites (`branches.test.ts`, `status.test.ts`, `worktrees.test.ts`, `conventions.test.ts`, `text-omit-audit.test.ts`) pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes debug across go ask and stop for branch selection and start modes` fails on `workflows start` missing `debug` `branch-select` `ask`, `pushMode`, `debugAttempt`, `debugMode`, `repro`, and `gates`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr` fails on `workflows start` calling `prs probe` on `dev`/`main`, omitting `fid`/`month`/`lockToken` on exit 80, or self-colliding on `.lock` when re-run with `--open-pr`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev` fails on `workflows start` not running `ship` `worktrees setup`, not creating `{OUTBOX_ROOT}/{FID}` or updating `branch = shipBranch`, prompting on omitted `ship` branch, or leaving `.lock` behind when refusing `dev` or `main`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors` fails on `workflows start` losing `prompt.md` modifiers across `issue-ambiguous` then `branch-select` `ask` turns or leaving `.lock` behind when `repo preflight`, non-7 `worktrees setup`, or `fids design` fails
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits uniform held-value keys in text and json across all five workflows` fails on workflow-specific keys missing or diverging between default text output and `--json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags
  - **UPDATE:** `branchesCommand` in `.bkit/core/engine/commands/workflow/branches.ts`: extract and export `finishRebase` from `rebaseVerb` (the abort, `rebuildRegisters`, log file, sentinel and `recordRebase` around the unchanged `resolveRebase`), shared by `branches rebase` and `workflows start`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: return the full setup output and exit code from `setupWorktreeForWorkflow` for all five workflows, `EXIT_REBASE_CONFLICT` included
  - **UPDATE:** `runtimeCommand` in `.bkit/core/engine/commands/workflow/runtime.ts`: export `writeRuntimeRow` and `assertRuntime`, shared by `runtime row`, `runtime assert` and `workflows start`
  - **UPDATE:** `ledgersCommand` in `.bkit/core/engine/commands/workflow/ledgers.ts`: export `commitDirtyCoreLedgers`, shared by `ledgers commit` and `workflows start` for `design`, `plan` and `build`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: export `resolvePublish` and `readResumeState`, shared by `status route`, `status resume` and `workflows start`
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: move today's `start` body unchanged into the exported `openRun`; in `start`, run the pre-worktree ledger commit, the worktree setup (one repeat after `finishRebase`), the lock token check, `openRun` in the worktree, the outbox folder, the runtime record, the `build` publish decision, the tracker writes, `serenaWorktreeCheck` on the prepared worktree and the resume point in that order; print `worktreePath`, `mode`, `logDir`, `bookRoot`, `file`, `run`, `resumed`, `openDecision`, `baseSha`, `startSha`, the runtime values, `languageServer` and `resume`; keep the lock and print the run's identity on a fatal exit after `openRun`; remove `--fid`, `--month`, `--file`, `--lock-held`, `--token`, `--branch`, exits `6`, `8` and `15`, `textOmit` and the keys `lock`, `row` and `lastDoneStep`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: add 5 unit tests, and open every other case's run with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: open runs with `openRun`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/text-omit-audit.test.ts`: drop the `workflows start` entry from the omitted keys
  - **READ:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: resume rules and `setup` steps
  - **READ:** `docs/testing.md`: Vitest unit tests with temporary git checkouts and worktrees
  - **DEPENDS ON:** 2
  - **DONE WHEN:** one `workflows start` call takes each of the five workflows from the prompt to an open run in a ready worktree, a second call on that run resumes it without a second run row, no code or test passes a removed flag (`git grep -nE "lock-held" -- .bkit/core/engine` finds no `workflows start` use), and all 5 new unit tests plus `branches.test.ts`, `worktrees.test.ts`, `runtime.test.ts`, `ledgers.test.ts`, `status.test.ts`, `text-omit-audit.test.ts`, `conventions.test.ts` and each test file named above pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start prepares the worktree and opens the run for every phase workflow` fails on `workflows start` printing no `worktreePath` or `languageServer` and leaving no `workflow-started` or `runtime-resolved` row in the feature worktree
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses` fails on a conflicting feature branch leaving a rebase in progress, or on `.lock` staying behind after a refused rebase
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start releases the lock before the run opens and keeps it with its token after` fails on `.lock` staying behind after a failed worktree setup, on a missing `lockToken`, `file` or `worktreePath` after a failed runtime assert, or on a run opened after another run took the lock
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start resumes the open run and prints the step to continue at` fails on a second `workflow-started` row, a missing `resume` object, or `resume.number` naming Step 1 or 2
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start commits dirty core ledgers before the worktree and pushes nothing` fails on a dirty tracked ledger staying uncommitted in the main checkout, or on a changed `origin/dev`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits
  - **UPDATE:** `.bkit/instructions.md`: add shared `workflow-start-*` clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), update `workflow-locks`, `workflow-resume`, `workflow-worktrees`, `workflow-session-prompt` and the four switch clauses (moving old texts to `retired` without retired-prefix collisions), retire every clause the `Architecture & Component Changes` entry for this file lists once no file carries it, keep the active ones it lists, and hand-update `## Local Instructions` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: replace Step 1 with the shared start pattern, the language-server switch included, reduce Step 2 to `workflows input` and `steps finish`, and hold `BASE_SHA`, `STATUS`, `RUN`, `LOG_DIR` and `RUNTIME_HEADLESS` in Step 1
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: same change as `bkit-design.md`, also holding `PARENT_FID`, `PARENT_YYYYMM`, `AUDIT_PATHS`, `WORKSTREAMS`, and `` `tasks.maxPerGroup` `` / `` `tasks.maxTestsPerGroup` `` / `` `tasks.maxTestsPerTask` `` / `` `tasks.maxTestFilesPerTask` ``
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: same change as `bkit-design.md`, with the `blocked-by` exit-`80` fallback writing `{SESSION_DIR}/issue-blockers.json` as `Array<{ id, state, open }>`, holding `PUBLISH`, `PUBLISH_SOURCE`, `RUNTIME` and the `` `tasks.*` `` caps, keeping the coerced-publish warning, and reading `**Resume:**` and **Open decision** from Step 1's `resume` and `openDecision`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: replace Step 1 with the shared start pattern (holding `FID`, `YYYYMM`, and `LOCK_TOKEN` on `prs-probe` exit `80` before `--open-pr`), hold `NAMED_BRANCH`, `PUSH_MODE`, `PR_NUMBER`, `DEBUG_ATTEMPT`, `DEBUG_MODE`, `REPRO`, `GATES`, `START_SHA` with its `{BASE_FLAG}` and `{NOLEAK_BASE}` rules, and reduce Step 2 to `workflows input`, the evidence resolution, `status meta` and `steps finish`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: replace Step 1 with the shared start pattern, holding `OUTBOX`, `WORKTREE_PATH`, `BOOK_ROOT`, `STATUS`, `RUN`, `RUNTIME_WORKTREES`, `BRANCH`, and `SHIP_BRANCH`; Step 2 is titled `Verify PR` and loses its language-server block, and its sub-step 6 writes one `ship-verify-pr` row with one `steps finish`, which Gates 2 and 3 read
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: rename the Step 2 rows to `<name>-prepare-input` / `Prepare Input` (`design`, `plan`, `build`, `debug`) and to one `ship-verify-pr` / `Verify PR` row, with the same headings, Gate 2 headings, `--step=`, `--title=` and commit subjects in the five workflow files above; keep the numbers and add no `RETIRED_STEPS` entry
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: the `--progress-number` exception for ship's Step 3 names `ship-verify-pr`
  - **UPDATE:** `classifyRun` in `.bkit/core/engine/checks/status-holes.ts`: use `ship-verify-pr` here, in `SHIP_STEP_ORDER` and in `MERGED_ON_ENTRY_SKIP`, and decide `MERGED_ON_ENTRY` only by the `ship-merged-on-entry` row
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: use the new step names, and replace the cases that read a missing pair of Step 2 rows as `MERGED_ON_ENTRY` with cases that read the `ship-merged-on-entry` row
  - **UPDATE:** `tests/fixtures/status-holes/status.jsonl`: use `design-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/completeness.test.ts`: use the new step names
  - **UPDATE:** `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: use `ship-verify-pr` for both ship cases
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: use the new step names
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: use `ship-verify-pr`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: use `build-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: use `build-prepare-input`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tracker.integration.test.ts`: use the new Step 2 titles
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: expect the commit subject `chore({FID}): prepare-input bkit [skip ci]`
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: drop `(Step 2 — Worktree Setup)` from the `setup` summary, and delete the verb `serena-check`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: call `serenaWorktreeCheck` where a case runs the verb `serena-check` today
  - **UPDATE:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`: for all five workflows, assert that Step 1 routes the switch on `languageServer` after `cd "{WORKTREE_PATH}"` and that Step 2 holds none, in place of the `worktrees serena-check` line, and read debug's Step 2 by its new heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: read debug's Step 2 by its new heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: read debug's Step 2 by its new heading
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the edited `.bkit/core/workflows/*.md` files, then run `pnpm bkit:text:ceiling lower`, which sets `workflows.ceiling` to the new word count; do not edit the record by hand
  - **UPDATE:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: replace the two rules that match `workflows start` with one that prefixes `cd "{WORKTREE_PATH}" &&` to the `steps done --step=<name>-start-workflow` line
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: assert the new prefix in `rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start` and `prefixes worktree cd onto bkit-ship workflows start block`, renamed to the start row, for all five workflows, and use `ship-verify-pr` and the new Step 2 heading
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add 3 tests, and move the Step 1 and 2 cases (`resolves the binary once, in Step 1`, `debug Step 1 start decisions`, `Step 1 FID check`, `writes the session prompt to a file`, `build resumes an open decision from openDecision`, `pre-worktree commit`, `plan and build hold the caps`, `fids resolve and steps gate carry --issue`, `Step 1 recovers ISSUE_ID from the branch`, `resolves publish through status route`, `build writes one input file with every input in Step 2`) to the outputs of `workflows start`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: check the Step 1 issue, branch, slug and bare-number questions on `workflows start`'s `question` output in the shared layout, and that Step 1 passes `--answer-file="{SESSION_DIR}/owner-answer.md"`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`: include `workflows start --post` alongside `issues comment --post` in `reportingCommands` and in `renders explicit invocation association at fileless and lifecycle posting sites`, asserting `calls.length > 0` per wired phase workflow, so `--session-dir="{SESSION_DIR}"` is enforced across all 5 workflows, 3 wired trackers, and 5 hosts
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: change the setup check of `routes selected evidence through context diagnosis and generation-scoped fixes` from `branches parse --workflow=debug` to `workflows start --workflow=debug`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: read the status log location, run opening before tracker writes, `branchWarning` and the `dev`/`main` refusal from `workflows start --workflow=ship`, keep `every workflow writes its own workflow-started row (#492)`, and list `ship-verify-pr` in place of the two old names in `CANONICAL_SHIP_STEP_KEYS`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: recognise a wait before the run is open by Step 1's `route` = `ask` instead of its place above the `workflows start` line, and keep the check that it names no `owner-pause` row
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: update the `WIRED_ONLY` Step 1 check from `fids parse --branch` to the wired-only Step 1 `workflows start` block
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: update the issue-less workflow clause cases (`the fids parse routes: hit, no issue, non-slug STOP`, `phase-start label write keeps the snapshot when labels is null`) for the new `workflow-start-*` clauses and retired entries
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update `none`-tracker snapshot for Steps 1 and 2
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: update `none`-tracker snapshot for Step 1 and the renamed Step 2
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, and § Workflows Only
  - **READ:** `docs/testing.md`: shape-guard assertion rules (`A guard asserts the rule, not the sentence that explains it`)
  - **DEPENDS ON:** 3
  - **DONE WHEN:** Step 1 in all five `.bkit/core/workflows/bkit-*.md` files uses bare `repo info` + `bkit workflows start` and shared `.bkit/instructions.md` clauses with fewer condition lines than `138a8e9e1` (`<= 10` per file, two of them for the language-server switch), `git grep -n "serena-check" -- .bkit/core/workflows .bkit/core/engine ':!*.test.ts'` finds nothing, Step 2 of `design`, `plan`, `build` and `debug` has fewer than at `99c66d2ae`, `git grep -nE "Worktree Setup|(design|plan|build|debug|ship)-worktree-setup|ship-regression-guard" -- .bkit/core/workflows .bkit/core/engine tests` finds only the heading-anchor and `--step-title` sample data in `issues.test.ts`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit `0`, and `workflow-shape.test.ts`, `language-server-switch.test.ts`, `worktrees.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `runtime-prose-audit.test.ts`, `counter-prose-audit.test.ts`, `sensitive-files.test.ts`, `block-locality-audit.test.ts`, `status-holes.test.ts`, `completeness.test.ts`, `progress.integration.test.ts`, `status.test.ts`, `step-table.test.ts`, `tests.test.ts`, `workflows.test.ts`, `tracker.integration.test.ts`, `skip-ci-subject-audit.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`, and `hosts.test.ts` all pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2` fails on the workflow files calling `fids parse`, `locks acquire`, `worktrees setup` and `runtime row` directly, on Step 2 still named `Worktree Setup` and `<name>-worktree-setup`, with 14 to 25 condition lines in Step 1
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 1 shared clauses in instructions.md cover all five phase workflows without five copies` fails on `.bkit/instructions.md` lacking shared `workflow-start-*` clauses across the five phase workflows
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks` fails on `design`, `plan`, `build` and `debug` entering the worktree before `workflows start` and `none` renders still holding the old Step 1 blocks
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `workflows start formats every Step 1 ask question and Action needed prompt in the shared shape` fails on Step 1 having no `--answer-file="{SESSION_DIR}/owner-answer.md"` wiring for `workflows start`
    - `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir` fails on rendered phase workflows having 0 `workflows start --post` calls and `reportingCommands` omitting `workflows start`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Sync CLI/workflow/provider/testing/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows start` CLI execution
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit workflows start`, `route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json`, `resume`, `languageServer` and held outputs, and correct each Step 1, Step 2, **Resume**, **Locks**, resume-rule, language-server and status-row line that names the commands `workflows start` replaces or an old Step 2 title, step name or commit subject
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to regenerate `workflows start` in the CLI reference, and update `§ Contract` (**Invocation**, **Outdated bkit** and the exit-code row) to describe Step 1 bare `repo info` + `workflows start`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: describe where Antigravity gets the worktree `cd` prefix
  - **UPDATE:** `docs/testing.md`: move the `runtime-resolved` rule from Step 2 (Worktree Setup) to Step 1's `workflows start`, and update the rows that describe `workflows start`, `status resume`, `worktrees setup` and `worktrees serena-check` coverage
  - **UPDATE:** `docs/observability.md`: name Step 1's `workflows start` as the writer of the `runtime-resolved` row, and document the `[bkit-workflows]` diagnostics emitted by `bkit workflows start`
  - **UPDATE:** `docs/decisions.jsonl`: append an update of `test-suite-guard-reasons` with `bkit ledgers append`: its line that the canonical `ship-*` keys never change gives way to `1004-step-2-names-match-its-title`
  - **UPDATE:** `docs/capabilities.md`: refresh the capability register from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` when `graphify` is installed (avoiding the unstaged `git write-tree` index overwrite in `pnpm bkit:graph:refresh`, per `bkit-generate-graph-refresh-reads-index-not-worktree`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: add 2 integration tests exercising `workflows start` against real temporary git repositories across `ask` → `--answer-file` → `go` → resume and clean exit-`0` `route: "stop"` (`ship` on `dev` lock release and busy lock)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`: extract and execute `"{BKIT}" workflows start --workflow=<phase>` from all five `.bkit/core/workflows/bkit-*.md` files against `dist/cli.js` across issue-FID lookup (`#68` vs `#680` and leftover `.lock`), Linear/Jira keys, `EXIT_SEVERAL` exit `4`, title minting, feature lock acquisition, and busy-lock `route: "stop"`
  - **UPDATE:** `dist/cli.js`: rebuild compiled CLI output (`dist/`) with `pnpm build`, smoke-check `node dist/cli.js help && node dist/cli.js workflows start --help`, and refresh installed host/doc mirrors (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/`) via `node dist/cli.js upgrade`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/architecture.md`: canonical source vs generated `dist/` and host mirror boundaries
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr log format rules
  - **READ:** `docs/capabilities.md`: capability register rules and `scripts/graphify/bkit-graphify.sh` working-tree vs index rebuild behavior
  - **READ:** `docs/testing.md`: Integration tier boundaries against real temporary git checkouts
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`cli-doc.test.ts` green), `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, and `docs/capabilities.md` (`pnpm bkit:graph:check` green when `graphify` is installed) match `workflows start`, `pnpm build`, `node dist/cli.js help && node dist/cli.js workflows start --help`, and `node dist/cli.js upgrade` leave `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js check` green, and all integration tests in `workflows.integration.test.ts` and `workflow-lock-snippet.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start drives an ask-then-go start opens the run and resumes it in a real git repo` fails on the built CLI (`dist/cli.js`) exiting 2 on the unknown flag `--prompt-file` instead of moving from `ask` to `go`
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held` fails on `dist/cli.js` exiting 2 on the unknown flag `--prompt-file` rather than exiting 0 with `route: "stop"` and a non-empty `message`
    - `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` `extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders` fails on Step 1 of the five workflow files containing no `workflows start --prompt-file` line

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `workflows start` routes `design` across `go`, `ask` (ambiguous issue + `--answer-file` pick and `"stop"`), and `stop` (busy workflow lock) with held values and start comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `plan` across `go` (parent design, `auditPaths`, `workstreams`, task caps), `ask` (bare-number prompt + `--answer-file`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `build` across `go` (`longBranchAdvisory`, task caps), `ask` (invalid `feat/` slug + `--answer-file`), `stop` (busy lock and headless `ask`), and exit `14` on open blockers | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` emits `noIssueWarning` on issue-less wired runs and skips tracker reads/writes cleanly under `tracker = none` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` exits `4` exclusively with logged `fids` on `EXIT_SEVERAL`, maps repo/detached errors to exit `3`, and preserves `freeFid` continuation compatibility | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` exits `80` with `mcpStep` on unavailable `issue-fetch` / `blocked-by` reads, resumes from `{SESSION_DIR}` files (including `issue-blockers.json`), and surfaces non-fatal `labelsWrite` (`add`) / `tracker` fallback payloads | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` emits `[bkit-workflows]` stderr diagnostics, omits `"null"` from `longBranchAdvisory` when `origin/dev` is absent, and recovers from malformed `start-state.json` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `workflows start` routes `debug` across `go` (`pushMode`, `prNumber`, `debugAttempt`, `debugMode`, `repro`, `gates`), `ask` (`branch-select` + `--answer-file` letter/branch/`"stop"`), and `stop` (busy lock) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` skips PR probing for `debug` on `dev` or `main`, emits `fid`/`month`/`lockToken` on `prs-probe` exit `80`, and reuses `start-state.json` `lockToken` across `--open-pr` re-entry | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` routes `ship` across `go` (worktree setup, `{OUTBOX_ROOT}/{FID}` creation, `branch = shipBranch`, `--session-dir` comment dedup, optional/missing/ambiguous prompt branch), `ask` (ambiguous issue/branch), and `stop` (busy lock and `dev`/`main` refusal with lock released) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` chains two sequential Step 1 `ask` turns in `start-state.json` without mutating `prompt.md` and releases any newly acquired `lockToken` on post-lock fatal errors (`repo preflight`, non-`7` `worktrees setup`, `fids design`) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` preserves text and `--json` stdout schema parity (with no `textOmit`) across all held Step 1 keys for all five workflows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` prepares the worktree, outbox, run row, runtime row and held paths for all five workflows, prints `languageServer` for the prepared worktree, still starts when the switch is refused, and an adopted checkout keeps its folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` resolves a rebase conflict itself and repeats the setup, and exits `3` with the lock released when the resolver refuses | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` releases the lock on a failure before the run is open, keeps it and prints `lockToken` / `file` / `worktreePath` after, reuses its token after an interruption, and stops when another run took the lock | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` on an `IN_PROGRESS` run writes no second run row and prints `resumed`, `openDecision` and the same `resume` values as `status resume`, never Step 1 or 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` commits dirty tracked core ledgers of the main checkout before a design, plan or build worktree and pushes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Every phase workflow runs bare `repo info` + `workflows start` in Step 1 with fewer condition lines than at `138a8e9e1` (`debug < 29`, `ship < 22`, `plan < 20`, `build < 20`, `design < 17`) and in Step 2 than at `99c66d2ae` (`debug < 16`, `plan < 7`, `build < 6`, `design < 5`), no Step 1 or 2 calls a command `start` replaces, and each Step 2 heading, `--title=` and `--step=` matches the new title and step name in `WORKFLOW_STEPS` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Step 1 wording across all five phase workflows is backed by shared `workflow-start-*` clauses in `.bkit/instructions.md` rather than five local copies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every phase workflow runs `cd "{WORKTREE_PATH}"` on its own line after `workflows start` and before its first `steps done`, and `none`-tracker rendering strips wired-only Step 1 blocks | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `workflows start` formats every Step 1 `ask` question and `Action needed` prompt in the shared question-option shape and wires `{SESSION_DIR}/owner-answer.md` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| Rendered workflow reporting parity checks assert `calls.length > 0` and explicit `--session-dir="{SESSION_DIR}"` on `workflows start --post` across all five workflows, wired trackers, and hosts | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 4 |
| End-to-end `workflows start` in a temporary git repository drives `ask` → `--answer-file` → `go`, creates the worktree, opens the run, holds the lock and resumes on a second call | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| End-to-end `workflows start` exits `0` with `route: "stop"` without mutating git or leaving `.lock` behind when `ship` targets `dev` or another run holds the lock | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Extracted Step 1 `workflows start` snippets from all five workflow files resolve only the target issue's FID, list `EXIT_SEVERAL` `fids` (exit `4`), take `.lock`, and stop cleanly on a live lock holder | Integration | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` | 5 |

## Deviations

Instructions of the manager of managed run #1147, copied from the session messages:

- Build that plan, do not widen it. Work in this clone and adopt this branch; do not make another one, never rebase it and never reset it to `origin/dev`.
- Check every line number, symbol and count in the plan against the branch before you code. A moved line or a renamed helper is yours to correct. Anything that changes behaviour, the protected files, a promise of the plan or a task's goal is not: log it `BLOCKED` with the file, the exact change and the reason.
- The protected edits are exactly the plan's list `Sensitive-file changes`. Nothing else is approved. Never extend that list.
- Do not change `.husky/pre-push` and do not remove its four trial lines (https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870).
- No gate, question or approval of the five workflows may get lost. Compare each condition of today's Step 1 and Step 2 with the place that carries it afterwards, and put that list into the run's log folder.
- Your own run uses the workflow text it was started with. Do not run `bkit upgrade` in the middle of a task group in a way that changes the commands your run still needs; the plan's task order decides when it runs.
- Overlap: #1374 lands next and changes the sentences on `workflows input` in the five workflow files, plus the input code in `workflows.ts` and the plan check in `tests.ts`. #1440 waits to change `ci.ts`, `branches.ts` and `runs.ts`. #1401, #1375 and #936 come later. Change only the lines your tasks need, and add tests in blocks of their own.
- The word limit for the workflow files goes down with the text, only through `pnpm bkit:text:ceiling lower`. Raise no word limit. If one would have to go up, stop and report the exact old and new counts and the added sentences. The limit is the number on the branch today, not the 57895 in the plan.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.
- Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your report. Anything else: stop and report the file, the exact change and the reason.
- `.bkit/core/engine/commands/workflow/summary.test.ts` may follow the new interface of `workflows start`. Keep its test name and every assertion.
- Build's Step 2 holds `CONVERTED` from `workflows input` (from issue 1316). Keep that behaviour.
- The known test problems of this machine (it runs as `root`, and it has no `direnv`) are solved on this branch by #1399, so put no prefix in front of test commands. If a gate is still red only because of the machine, name the tests in your report.
- Inspect processes by name only (`ps -o pid,comm`), never with `args` or `command`, `ps aux` or `pgrep -fl`, and send a stop signal only to a process that your own script started, by the number the start call returned.
- Never: `git push`, `--no-verify`, `git stash`, `git reset --hard`, `git clean`, `git rebase`, a pull request. Report any refusal word for word, and never try the refused thing another way.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file. Start each test run once. If a check is red only from timeouts, rerun it once.
