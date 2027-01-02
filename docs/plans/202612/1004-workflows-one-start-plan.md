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

Consolidate the repeated Step 1 (`Start Workflow`) and most of Step 2 (`Worktree Setup`) of `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md` into the existing engine verb `bkit workflows start --workflow=<name>`, backed by shared Step 1 clauses in `.bkit/instructions.md`. One call finds the feature, reads the issue, takes the lock, prepares the worktree, opens the run in `status.jsonl`, sets the labels and prints the step to continue at. A first run and a resumed run use the same call.

Today each phase workflow invokes up to nine separate engine commands in Step 1 (`repo info`, `fids parse --prompt-file`, `branches parse`, `fids parse --branch`, `issues fetch`, `issues blocked-by`, `fids resolve`, `locks acquire`, `fids design` / `prs probe` / `status route` / `worktrees setup`, `issues labels --write`, and `issues comment --post`). Step 2 adds up to seven more (`ledgers commit`, `worktrees setup`, `branches rebase`, `workflows start`, `runtime row`, `runtime assert`, `status route`), and the `**Resume:**` line adds `status resume`. Since `f9269821c` (28 December) Step 2 of all five also runs `worktrees serena-check`, which says whether the language server may switch to the worktree. Each file branches on the exit codes in prose. With one `workflows start`, Step 1 becomes: resolve `BKIT` and `SESSION_DIR`, write `{SESSION_DIR}/prompt.md`, call `workflows start`, hold the returned values, route on `route` (`go | ask | stop`), `cd` into the worktree, and switch the language server to it where that is allowed. The change also:

- Keeps `fids` resolution, `freeFid` unlanded-close continuation, and the issue-less `noIssueWarning` (`--warning`) contract compatible with [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981).
- Defines an explicit CLI flag, stdout schema (both default `key: value` text and `--json`), `route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, and held-values contract that [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) builds on.
- Completes the command set `start`, `pause`, `close`, `fail` that [#1375 — End every workflow run through bkit workflows fail or pause](https://github.com/cbartens/bkit/issues/1375) and [#1377 — Make bkit workflows close do the whole successful ending](https://github.com/cbartens/bkit/issues/1377) define for the end of a run.
- Shrinks the `.bkit/core/workflows/*.md` word count and lowers `scripts/gate/bkit-text-ceiling.json` (`workflows.ceiling`) in lockstep.

**Related Issues:**

- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #997 — Workflows: five step routes move from prose into the engine (closed) — https://github.com/cbartens/bkit/issues/997
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #981 — Design: a stop between close and land loses the finished run (open) — https://github.com/cbartens/bkit/issues/981
- #1014 — Engine fills in what agents copy, count, hand-write or tick (open) — https://github.com/cbartens/bkit/issues/1014
- #1375 — End every workflow run through bkit workflows fail or pause (open) — https://github.com/cbartens/bkit/issues/1375
- #1377 — Make bkit workflows close do the whole successful ending (open) — https://github.com/cbartens/bkit/issues/1377
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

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
- `/bkit-ship` starts without a question only when it knows every word of its prompt. It asks about any other word, and it never drops one (Q146 A, owner, 2 January 2027).
- When a bare number without `#` is all that the prompt names (`/bkit-ship 101`), ship asks for the issue, with the same `Action needed — Issue reference` question as the other four workflows ("Q154 B", owner, 2 January 2027). A bare number beside any other word gets the branch question. Ship never starts on a bare number and never drops it. Once the branch question is answered, ship still reads no bare number as a feature id, also when a log folder has that number as its name.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** an orchestrator starts `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, or `/bkit-ship` with a clear prompt and an available lock **→ THEN** `bkit workflows start --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"` resolves the repo and issue facts, takes the feature lock, prepares the worktree, opens the run, records the runtime, writes the labels and the Step 1 comment, and exits `0` with `route: "go"`, all held values, `advisories` and `resume` (the step to continue at after Step 2); the workflow then runs `cd "{WORKTREE_PATH}"` as its own line.
- **WHEN** the session prompt names multiple issues, an invalid `feat/` branch slug, a bare number without an issue prefix, or a missing/ambiguous prompt branch in an attended runtime **→ THEN** `workflows start` persists `pendingAsk` in `{SESSION_DIR}/start-state.json` and exits `0` with `route: "ask"` and the formatted `question`; on the owner's reply in `--answer-file="{SESSION_DIR}/owner-answer.md"`, re-running `workflows start` consumes the reply (`"stop"` → `route: "stop"`; valid choice → advances to the next `ask` or `route: "go"` while keeping `prompt.md` intact).
- **WHEN** another healthy run holds the feature's workflow lock, `ship` gets a prompt that names `dev` or `main` (releasing the lock it just took), the owner answers `"stop"` to a Step 1 question, or a headless runtime hits a Step 1 `ask` **→ THEN** `workflows start` exits `0` with `route: "stop"` and the owner-facing `message`, and the workflow stops without entering **Failure Path** or writing labels, comments, or status rows.
- **WHEN** a read-side tracker or GitHub CLI probe is unavailable (`issue-fetch`, `blocked-by`, or `prs-probe`) **→ THEN** `workflows start` exits `80` naming `mcpStep` (emitting `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails), and re-running `workflows start` after writing `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json`, or `--open-pr=<number|none>` reuses any held `lockToken` in `start-state.json` and finishes cleanly.
- **WHEN** `build` finds open blocking issues (exit `14`), several features are logged for the issue (exit `4`), or a repo, input, setup or worktree error occurs before the run is open **→ THEN** `workflows start` releases the lock it took before it exits non-zero and the workflow enters **Failure Path** with no stranded `.lock`; **IF** the error comes after the run is open **→ THEN** the lock stays held and the exit prints `fid`, `month`, `lockToken`, `file` and `worktreePath`, so **Failure Path** ends that run through `workflows fail --token`.

### Concrete Example

**Setup:** Operator invokes `/bkit-debug #101 #102 [soak]` in an attended local checkout where `#101` has an open PR `#450` on `feat/101-auth-timeout` and no active workflow lock.

**Steps:**

1. Orchestrator runs bare `repo info` (without `--fetch`) to hold only `BKIT` and `SESSION_DIR`, writes `/bkit-debug #101 #102 [soak]` verbatim to `{SESSION_DIR}/prompt.md`, and runs `"{BKIT}" workflows start --workflow=debug --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`.
2. `workflows start` fetches `origin/dev` once, detects two candidate issues (`#101`, `#102`), writes `pendingAsk` (`kind: "issue-ambiguous"`) to `{SESSION_DIR}/start-state.json`, and exits `0` with `route: "ask"` and `question` formatted with `**Q1 — Issue:**`, options `A) Use #101`, `B) Use #102`, `C) Stop`, `Recommended: none`, and `Default if unanswered:`.
3. Orchestrator shows `question` in plain text, writes no status row, and ends the turn (`end turn → wait for the answer; no status file yet`). Operator replies `A`.
4. Orchestrator writes `A` to `{SESSION_DIR}/owner-answer.md` and re-runs `workflows start` with `--answer-file="{SESSION_DIR}/owner-answer.md"`. `workflows start` maps `A` → `#101`, preserves `[soak]` from `prompt.md`, fetches `#101`, resolves `FID = 101-auth-timeout`, takes `.lock`, probes PR `#450` (`pushMode: "PR"`), derives `debugMode: "SOAK"`, resumes the worktree `.worktrees/101-auth-timeout`, opens the run in its `status.jsonl`, records the runtime, writes the `bkit:debug` labels, posts the Step 1 comment, and exits `0` with `route: "go"`, all held values and `resume.number: 3`.
5. Orchestrator holds the printed values, runs `cd "{WORKTREE_PATH}"`, switches the language server where `languageServer.canSwitch` and the chat's isolation allow it, records `debug-start-workflow`, runs Gate 1 (`steps gate`), shows `progressLine`, and proceeds to Step 2, which writes the input file and resolves the CI evidence.
6. The session ends during Step 6. The operator runs `/bkit-debug #101` again. The same `workflows start` call finds the open run and prints `resumed: true` and `resume.number: 6`; after Step 2 the workflow continues at Step 6.

**Outcome:** One command resolved the ambiguous issue, kept the prompt flags, took the lock, prepared the worktree, opened the run, updated the tracker and, on the second start, named the step to continue at.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session prompt names multiple issues (`#101 #102`) in an attended run, then owner replies with a letter (`A`, `A)`) or `"stop"` | First call exits `0` with `route: "ask"` and formatted `**Q1 — Issue:**` question; `--answer-file` with `A` persists `101` in `start-state.json` and continues to `route: "go"`, while `"stop"` (or the `Stop` option letter) exits `0` with `route: "stop"` and no side effects. |
| Two sequential Step 1 questions occur in one session (e.g. ambiguous issue `#101 #102` plus missing `branch=feat/nope` in `/bkit-debug`) | Answer 1 resolves the issue in `start-state.json` and advances to `askKind: "branch-select"` (`route: "ask"`); Answer 2 resolves the branch while keeping `{SESSION_DIR}/prompt.md` intact for `[soak]`/`[repro]` and Step 2 `workflows input`. |
| Wired tracker with no issue in prompt and current branch is `feat/Bad_Slug` vs `dev` | On `feat/Bad_Slug`, returns `route: "ask"` (`**Action needed — Branch name:**`); on `dev`, runs issue-less (`issueId: ""`), mints/continues `FID` via `freeFid` (preserving `#981` unlanded-close reuse), and emits `noIssueWarning` both as its own field and in `advisories`. |
| Unwired tracker (`bkit.tracker.default = "none"`) | Logs `[bkit-workflows] Tracker not wired — proceeding without issue ID.` on stderr, sets `issueId: ""` and `noIssueWarning: null`, skips all tracker reads/labels/comments, and returns `route: "go"`. |
| Prompt holds only a bare number (`/bkit-plan 1004`) under a wired tracker | `fids resolve` bare-number guard triggers `route: "ask"` (`**Action needed — Issue reference:**`); `--answer-file` holding `#1004` resolves `issueId = "1004"`, fetches the issue, and completes Step 1. |
| Headless runtime (`GITHUB_ACTION`, `runtimeHeadless = true`) hits any Step 1 `ask` condition | Nobody can be asked (`the run stops when nobody can be asked`): `workflows start` returns exit `0` with `route: "stop"` and `message` naming the unresolved prompt/branch input, never hanging on an unanswered turn. |
| Another healthy `IN_PROGRESS` run (<30 min idle) holds the feature's workflow lock | `workflows start` returns exit `0` with `route: "stop"`, `message`, and `heldBy`; no label, comment, or status row is written and the healthy holder keeps its lock. |
| `/bkit-ship` runs on a feature branch vs `dev`/`main`, or prompt omits / names a missing / ambiguous branch, or `repo preflight` fails | Omitted prompt branch resolves `shipBranch` from `FID`/issue/current branch without asking; ambiguous explicit prompt branches trigger `route: "ask"` (`askKind: "branch-select"`); `dev`/`main` (`worktrees setup` exit `7`) releases `lockToken` and returns exit `0` with `route: "stop"`; `repo preflight` runs before the setup, and when it fails `workflows start` prints its warning and carries on; a successful setup creates `{OUTBOX_ROOT}/{FID}` (`outbox`), sets `branch = shipBranch`, and posts the Step 1 comment with `--tree="{shipBranch}"` and `--session-dir` dedup; any post-lock error (a non-`7` `worktrees setup`, including a missing explicit prompt branch) releases `lockToken` before exiting `3` (`EXIT_START_SETUP`). |
| `/bkit-ship` prompt holds a word ship does not know (`to`, `switch`, `please`, a mistyped name, `branch:x`, a `/tree/` URL, `publish=true`), `#101 to dev` included | `route: "ask"` (`askKind: "branch-select"`) with the existing branches the prompt names, then those of the issue, never `dev` or `main`; no lock is taken and nothing is posted. |
| `/bkit-ship 101` under a wired tracker: a bare number is all that the prompt names (Q154 B) | `route: "ask"` (`askKind: "issue-reference"`) from every checkout, a feature branch of another issue included; `#101` as the answer starts the run on that issue. `101 and 102`, `101 into dev` and `feat/x 101` get the branch question. No lock is taken and nothing is posted. |
| `/bkit-ship 101 please`, `#101 101` or `#102 101` under a wired tracker, with a log folder named `101`, answered with the branch `claude/x` | The run goes on as it does without that folder: the feature id is not `101`, and there is no exit 3. `GitHub issue: 101` still names the issue, and the answer `feat/101` still gives the feature `101`. |
| `/bkit-ship` prompt or answer names a branch that only `origin` has | `workflows start` reads the branch names of `origin` once, fetches that one branch and goes on. When `origin` cannot be read, it asks the branch question. |
| `/bkit-ship 102-import` or `/bkit-debug 102-import` in the checkout of another issue, and the log folder of 102 is only on its own branch | The bare word names the feature because `feat/102-import` exists here or on `origin`, so the run works on 102. |
| `/bkit-build` issue has `open > 0` blockers in `bkit:blocked-by` / Linear / Jira relations | `workflows start` emits `blockers` on stdout and exits `14` (`EXIT_BLOCKED_BY`), routing to **Failure Path** before acquiring a lock or mutating labels. |
| Several features are already logged for the issue (`EXIT_SEVERAL`) | `workflows start` emits non-empty `fids` on stdout and exits `4` (`EXIT_SEVERAL`, used exclusively for multiple logged `fids`), routing to **Failure Path** listing `fids` so the owner can name one in the next prompt. |
| Read-side CLI transport fails (`issues fetch`, `issues blocked-by`, or `debug` `prs probe` exits `80`), or write-side `labelsWrite.done` / `boardWrite.done` / `tracker.done` is `false` | Read-side unavailability exits `80` with `mcpStep` (`"issue-fetch" \| "blocked-by" \| "prs-probe"`, plus `fid`, `month`, and `lockToken` when `mcpStep = "prs-probe"` so **Failure Path** can release `.lock` if MCP fails); re-running after MCP writes `{SESSION_DIR}/issue-*`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id, state, open? }>`), or `--open-pr=<number\|none>` reuses any held `lockToken` in `start-state.json` and finishes cleanly. Write-side failures stay non-fatal on `route: "go"` and surface `add`, `labelsWrite`, `boardWrite`, and `tracker` + `commentFile` for Step 1's MCP fallback. |
| `/bkit-debug` starts while checked out on `dev` or `main`, or post-lock `plan`/`debug` step fails | On `dev` or `main`, `workflows start` sets `pushMode: "LOCAL"` and `prNumber: null` directly without probing `gh`. On any post-lock fatal error (`plan` missing design/audit file exit `7`, `debug` `prs probe` or `status route` error exit `3`), `workflows start` releases `lockToken` before exiting non-zero so `.lock` is never stranded. |
| `origin/dev` moved and the worktree's rebase hits a conflict | `workflows start` runs the same resolver as `branches rebase` in process, then repeats the worktree setup. A refused rebase is aborted, the lock is released and the exit is `3` with the resolver's reason. |
| Worktree setup fails (`git fetch`, disk full, dependency install, `git worktree add`, shared checkout busy) | `workflows start` releases the lock it took and exits `3`, naming the failed part in `reason`. A worktree that was already created stays, and the next start resumes it. |
| The host cuts the command off after the lock was taken and before the run is open (e.g. during a long install) | `lockToken` is written to `{SESSION_DIR}/start-state.json` as soon as the lock is taken, so the same call run again in that session keeps its lock, resumes the worktree and opens the run once. |
| Another run takes the lock while the worktree is being prepared | Before it opens the run, `workflows start` checks that the lock still carries its own token. **If** it does not → exit `0` with `route: "stop"` and `heldBy`, and no status row. |
| The run is open and a later part fails (`runtime assert` cannot resolve the runtime, a missing route row) | `workflows start` keeps the lock, exits `3` and prints `fid`, `month`, `lockToken`, `file` and `worktreePath`; **Failure Path** records the failure with `workflows fail --token`. |
| A previous run of the same workflow is `IN_PROGRESS`, with or without an unanswered owner question | The same call prints `resumed: true`, writes no second `workflow-started` row and prints `resume` (`step`, `number`, `title`, `after`, `group` and the build and debug fields of `status resume`) and `openDecision` (`null` when no question is open). `resume.number` never names Step 1 or 2, because both always run again. |
| The main checkout has uncommitted or unpushed work when design, plan or build starts | The tracked core ledgers are committed first (`ledgers commit --only-if-dirty-tracked --scope=core`), nothing is pushed, stashed or cleaned, and the feature branch starts from `origin/dev`. |
| The runtime works in place (`runtimeWorktrees` = false) | `worktreePath` is the adopted checkout and `mode` is `adopted`; the workflow runs the same `cd "{WORKTREE_PATH}"` line, which then changes nothing. |
| The worktree's settings do not let the language server switch back, or cannot be read | `workflows start` still exits `0` with `route: "go"` and prints `languageServer.canSwitch: false` with its `reason`. The chat leaves the project unchanged and uses text search within `languageServer.searchRoot`. |
| A resumed run starts in a new chat | `workflows start` makes the language-server check again, because the new chat has not switched yet. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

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
| `workflows start` chains two sequential Step 1 `ask` turns in `start-state.json` without mutating `prompt.md` and releases any newly acquired `lockToken` on post-lock fatal errors (non-`7` `worktrees setup`, `fids design`) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` preserves text and `--json` stdout schema parity (with no `textOmit`) across all held Step 1 keys for all five workflows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` prepares the worktree, outbox, run row, runtime row and held paths for all five workflows, prints `languageServer` for the prepared worktree, still starts when the switch is refused, and an adopted checkout keeps its folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` resolves a rebase conflict itself and repeats the setup, and exits `3` with the lock released when the resolver refuses | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` releases the lock on a failure before the run is open, keeps it and prints `lockToken` / `file` / `worktreePath` after, reuses its token after an interruption, and stops when another run took the lock | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` on an `IN_PROGRESS` run writes no second run row and prints `resumed`, `openDecision` and the same `resume` values as `status resume`, never Step 1 or 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` commits dirty tracked core ledgers of the main checkout before a design, plan or build worktree and pushes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| Every phase workflow runs bare `repo info` + `workflows start` in Step 1 with fewer condition lines than at `138a8e9e1` (`debug < 29`, `ship < 22`, `plan < 20`, `build < 20`, `design < 17`) and in Step 2 than at `99c66d2ae` (`debug < 16`, `plan < 7`, `build < 6`, `design < 5`), no Step 1 or 2 calls a command `start` replaces, and each Step 2 heading, `--title=` and `--step=` matches the new title and step name in `WORKFLOW_STEPS` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Step 1 wording across all five phase workflows is backed by shared `workflow-start-*` clauses in `.bkit/instructions.md` rather than five local copies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every phase workflow runs `cd "{WORKTREE_PATH}"` on its own line after `workflows start` and before its first `steps done`, and `none`-tracker rendering strips wired-only Step 1 blocks | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every phase workflow routes the language-server switch in Step 1, after `cd "{WORKTREE_PATH}"`, on `languageServer.canSwitch` and verified isolation, and Step 2 holds no switch (existing test, updated) | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 4 |
| `workflows start` formats every Step 1 `ask` question and `Action needed` prompt in the shared question-option shape and wires `{SESSION_DIR}/owner-answer.md` | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 4 |
| Rendered workflow reporting parity checks assert `calls.length > 0` and explicit `--session-dir="{SESSION_DIR}"` on `workflows start --post` across all five workflows, wired trackers, and hosts | Unit | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` | 4 |
| End-to-end `workflows start` in a temporary git repository drives `ask` → `--answer-file` → `go`, creates the worktree, opens the run, holds the lock and resumes on a second call | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| End-to-end `workflows start` exits `0` with `route: "stop"` without mutating git or leaving `.lock` behind when `ship` targets `dev` or another run holds the lock | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 5 |
| Extracted Step 1 `workflows start` snippets from all five workflow files resolve only the target issue's FID, list `EXIT_SEVERAL` `fids` (exit `4`), take `.lock`, and stop cleanly on a live lock holder | Integration | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` | 5 |
| workflows start ships the picked branch under its own feature and issue | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| workflows start ships the picked branch when the other branch of the issue has a worktree | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| workflows start takes the feature id from the answered branch when the prompt names a missing feature | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| workflows start opens the run of the answered branch, not of the missing one the prompt names | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| workflows start refuses to ship a named branch when the feature's worktree is on another branch | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| workflows start reads an option's own text and letter forms as that branch option | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| workflows start stops on the full Stop option of the branch question | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| workflows start ships after a mistyped branch answer is corrected in the same session | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| workflows start asks again when a Linear or Jira reply is a bare number | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| workflows start takes a corrected issue answer after the first could not be read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| workflows start asks again when the issue reply names two issues | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| workflows start stops ship when the prompt names dev or main without branch= | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| workflows start ships an existing branch the prompt names without a slash | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| workflows start asks again when the answer names more than one issue | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| workflows start does not take the issue an answer rules out | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 12 |
| workflows start ships the picked branch outside the feature of the session's checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| workflows start ships a branch the prompt names outside the feature of the session's checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 13 |
| workflows start ships a wrapped or punctuated branch name with a slash | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 14 |
| workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 15 |
| workflows start ignores a merge target with a slash | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| workflows start asks about a branch word after switch, change or set | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| workflows start ships a branch word next to a merge target | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 16 |
| workflows start ignores a merge target with a slash in its name | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| workflows start asks when the prompt rules out a branch with a slash in its name | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| workflows start ships a branch with a slash named in quotes or with end punctuation | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| workflows start reads origin/ before a branch name as that branch | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| workflows start stops ship when the prompt names dev or main without branch= | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start ignores a merge target with a slash | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start ships a branch word next to a merge target | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start ignores a merge target with a slash in its name | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start reads `branch` between `to` and a merge target | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start asks when a ship prompt names a merge target | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start asks when a merge target follows the branch to ship | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start asks about a merge target at the end of a sentence | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start asks about a word that ship does not know | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start ships without a question when it knows every word of the prompt | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 19 |
| workflows start ships a branch of origin that this checkout never fetched | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| workflows start refuses dev, main and a missing branch after --branch= | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| workflows start takes an answer that names a branch only origin has | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| workflows start offers the branches of the issue that only origin has | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| workflows start asks when origin cannot be read | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 20 |
| workflows start works on the feature a bare feature id names when only its branch exists | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 21 |
| workflows start says that the branch of the checkout cannot be chosen for another issue | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 21 |
| ship writes the session prompt to a file and passes it to `workflows start` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| workflows start asks ship for the issue when a bare number is all that the prompt names | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 23 |
| workflows start ships the issue that answers a lone bare number | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 23 |
| workflows start reads no bare number as a feature id after the ship branch is answered | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 24 |
| workflows start ships the issue named beside a bare number after the ship branch is answered | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 24 |
| workflows start reads no bare number as a feature id on a keyed tracker | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 24 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

`bkit workflows start` changes its interface. The five phase workflows are its only callers outside tests, and they change in the same commit. The `status.jsonl` row format stays; only the Step 2 step names change (below). `repo info`, `fids parse|resolve|design`, `branches parse|rebase`, `issues fetch|blocked-by|labels|comment`, `locks acquire|release`, `prs probe`, `worktrees setup`, `runtime row|assert`, `ledgers commit`, `status route` and `status resume` keep their exact interfaces for `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later workflow steps and manual callers.

- **Name:** the verb stays `start`. There is no `workflows begin` and no `workflows resume`; a resumed run uses the same call.
- **Removed flags:** `--fid`, `--month`, `--file`, `--lock-held`, `--token`, `--branch`. `start` finds these values itself. Tests that open a run call the exported helper `openRun` instead.
- **Removed output keys:** `lock` (now `lockToken`), `row`, `lastDoneStep` (now `resume.after`).
- **Changed exit codes:** `3` now means a setup failure (it meant an invalid `status.jsonl`, which is one of those failures). `6` (lock not held), `8` (lock busy) and `15` (wrong branch) are gone: a lost or busy lock is `route: "stop"`, and `start` sets up the branch itself.
- **Removed command:** `bkit worktrees serena-check`. Its only callers are the five workflows, and `workflows start` prints its answer as `languageServer`. The function behind it, `serenaWorktreeCheck`, stays. So do Serena, its setup and the switch itself: only the separate call goes.
- **Moved row:** `design-start-workflow`, `plan-start-workflow`, `build-start-workflow` and `debug-start-workflow` are recorded at the end of Step 1, as `ship-start-workflow` already is.
- **Renamed Step 2:** the title, the `status.jsonl` step name and the commit subject all change together (owner, 28 December):
  - Design, plan, build and debug: `Worktree Setup` → `Prepare Input`, and `<name>-worktree-setup` → `<name>-prepare-input`. The commit subject ends in `prepare-input` instead of `worktree-setup`.
  - Ship: `Verify PR (Worktree Setup + Regression Guard)` → `Verify PR`. Its two rows `ship-worktree-setup` and `ship-regression-guard`, written together at the end of Step 2, become one row `ship-verify-pr`.
  - The step numbers stay. The engine reads only the new names, with no fallback to the old ones. A run that is open during the upgrade may fail its close check and is then started again; the owner accepts that.
- **Upgrade during a run:** a session that read the old workflow text and has not reached Step 2 when bkit is upgraded gets exit `2` for the removed flags and the removed command. Starting the workflow again fixes it.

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
  - `route: "stop"` — clean stop with no **Failure Path**, label, comment, or status row (`message: string` — empty on owner `"stop"` reply, populated on a busy or lost lock, `ship` with a prompt that names `dev`/`main` after releasing its transient lock, or headless `ask`; `heldBy` populated on a busy or lost lock); orchestrator shows `message` when non-empty and **STOP**s.
- **Order inside `start`, the same for every workflow:** repo facts and one fetch → issue, branch and FID → `build` blockers → lock → workflow-specific reads (`plan` parent design and audits, `debug` push mode and start modes, `ship` runtime detection and `repo preflight`) → pre-worktree ledger commit (`design`, `plan`, `build`) → worktree setup, with rebase conflicts resolved in process → lock token check → run opened → outbox folder → runtime row and assert → `build` publish decision → labels and board → Step 1 comment → language-server check (read-only) → resume point.
- **Non-zero exit codes (all `3..79` constants declared on `workflowsCommand.verbs.start.exitCodes` for `conventions.test.ts`). Before the run is open, any fatal exit releases a lock this call took. After it is open, the lock stays and the exit prints `fid`, `month`, `lockToken`, `file` and `worktreePath` for `workflows fail --token`:**
  - `80` (`EXIT.USE_MCP`): read-side CLI transport unavailable (`mcpStep: "issue-fetch" | "blocked-by" | "prs-probe"`, `reason` emitted; when `mcpStep = "prs-probe"`, `fid`, `month`, and `lockToken` are also emitted on stdout so **Failure Path** can release `.lock` if MCP fails); orchestrator writes `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, `{SESSION_DIR}/issue-blockers.json` (`Array<{ id: string; state: string; open?: boolean }>`, with `open` derived from non-terminal `state` when omitted), or `--open-pr=<number|none>` via MCP and re-runs `workflows start`.
  - `2` (`EXIT.USAGE`), `3` (`EXIT_START_SETUP` — not inside a git repository, detached `HEAD`, an invalid `status.jsonl`, or a failed `prs probe`, `status route`, `ledgers commit`, worktree setup, rebase, `runtime` or resume read; `reason` names which), `4` (`EXIT_SEVERAL` — used exclusively when multiple features are logged for `--issue`, always with non-empty `fids: string[]`), `5` (`EXIT_NO_FREE`), `7` (`EXIT_SPLIT_BUCKET` — split month buckets or missing `plan` design/audit file), `13` (`EXIT_NO_INPUT` — missing `--prompt-file` or `--answer-file`), and `14` (`EXIT_BLOCKED_BY` — `build` issue has `open > 0` blockers, with `blockers: Array<{ id, state }>`) → **Failure Path**.
- **Held-values output schema (identical keys in default `key: value` text and `--json`; no `textOmit`, because `start` no longer prints `row`, and `commentFile` + `tracker` without a raw `comment` field):**
  - **Shared across all five workflows:** `route`, `askKind`, `question`, `message`, `advisories` (`string[]`), `bkit`, `ownerRepo` (`OWNER_REPO`), `owner` (`OWNER`), `repo` (`REPO`), `branch` (`BRANCH` — on `route: "go"` the branch checked out in `worktreePath`), `behindDev`, `divergedAgo`, `repoRoot` (`REPO_ROOT`), `outboxRoot` (`OUTBOX_ROOT`), `outbox` (`OUTBOX`, `string | null` — `"{outboxRoot}/{fid}"`, created on disk on `route: "go"`), `sessionDir` (`SESSION_DIR`), `bkitAdvisory`, `fid` (`FID`), `month` (`YYYYMM`), `lockToken` (`LOCK_TOKEN`), `heldBy`, `fids`, `trackerKind` (`"github" | "linear" | "jira" | "none"`), `trackerTeam` (`TRACKER_TEAM`), `trackerProject` (`TRACKER_PROJECT`), `trackerSite` (`TRACKER_SITE`), `issueId` (`ISSUE_ID`, `""` when issue-less or `none`), `ref` (`REF`), `state` (`STATE`), `labels` (`LABELS`), `add` (`string[]` — newly added label names for Linear MCP `save_issue_label` fallback), `title` (`TITLE`), `url` (`URL`), `noIssueWarning` (`NO_ISSUE_WARNING`, `string | null`), `trackerState` (`TRACKER_STATE`), `board` (`BOARD`), `boardSkipped`, `labelsWrite` (`TrackerOutcome | null` for label writes), `boardWrite` (`TrackerOutcome | null` for board moves), `commentFile`, `tracker` (`TrackerOutcome | null` for the `--session-dir`-deduped Step 1 comment), `mcpStep`, `reason`, `tasks` (`{ maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask }` held by `plan` and `build`).
  - **Worktree and run, shared across all five workflows:** `worktreePath` (`WORKTREE_PATH`), `mode` (`"created" | "resumed" | "adopted"`), `branchWarning` (`string | null`), `logDir` (`LOG_DIR`), `bookRoot` (`BOOK_ROOT`), `file` (`STATUS`), `run` (`RUN`), `resumed` (`boolean`), `openDecision` (as `start` prints it today), `baseSha` (`BASE_SHA`), `startSha` (`START_SHA`), `runtime` (`RUNTIME`), `runtimeHeadless` (`RUNTIME_HEADLESS`), `runtimeWorktrees` (`RUNTIME_WORKTREES`), `languageServer` (the object `serenaWorktreeCheck` returns: `languageServer.canSwitch`, `languageServer.reason`, `languageServer.searchRoot`; `null` unless `route` is `go`), and `resume` (the object `status resume` prints: `resume.number`, `resume.step`, `resume.title`, `resume.after`, `resume.group`, plus the build and debug fields; a run with no finished step after setup gets Step 3).
  - **Workflow-specific keys (present on every workflow output, `null` / `[]` when inapplicable so schema shape is uniform for `#910`):**
    - `plan`: `parentFid` (`PARENT_FID`, `""` when none), `parentMonth` (`PARENT_YYYYMM`, `""` when none), `auditPaths` (`AUDIT_PATHS`, `string[]`), `workstreams` (`WORKSTREAMS`, `string[]`).
    - `build`: `blockers` (`Array<{ id, state }>`), `publish` (`PUBLISH`, `boolean | null`), `publishSource` (`PUBLISH_SOURCE`, `string | null`).
    - `debug`: `namedBranch` (`NAMED_BRANCH`, `string | null`), `pushMode` (`PUSH_MODE`, `"PR" | "LOCAL" | null`), `prNumber` (`PR_NUMBER`, `number | null`), `debugAttempt` (`DEBUG_ATTEMPT`, `number | null`), `debugMode` (`DEBUG_MODE`, `"NORMAL" | "SOAK" | null`), `repro` (`REPRO`, `boolean | null`), `gates` (`GATES`, `string[]`).
    - `ship`: `shipBranch` (`SHIP_BRANCH`, `string | null`).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — One start command:** Should the command that starts a run also prepare the worktree and open the run in the step log, for a new run and for a resumed one?
  - A) One `bkit workflows start` does the whole start; only `cd` into the worktree stays a separate line — one name to learn, one call per run, and the same steps in all five workflows
  - B) A new `begin` command for Step 1, with today's `start` kept in Step 2 — smaller change, but two commands with nearly the same name, and Step 2 keeps its setup commands and exit-code branches
  - Recommended: A) One `bkit workflows start` — `Decision order` step 4, goal `Same job, same steps`, then `Engine over agents` and `Fewer tokens`
  - Owner answer (Owner, 28 December): A — one `start` does everything, and only switching into the folder stays separate. This replaces the owner's answer of 27 December, which kept opening the run log in its own sub-step.
- **Assumption:** `start` resolves a rebase conflict itself, with the resolver `branches rebase` runs today, and does not hand the conflict back to the workflow → today's workflows always run that resolver and then repeat the setup, with no judgement in between; if a conflict needed an agent's decision first, `start` would have to stop and return it.
- **Assumption:** Existing standalone `bkit repo info`, `bkit fids parse|resolve|design`, `bkit branches parse|rebase`, `bkit issues fetch|blocked-by|labels|comment`, `bkit locks acquire|release`, `bkit prs probe`, `bkit worktrees setup`, `bkit runtime row|assert`, `bkit ledgers commit`, `bkit status route` and `bkit status resume` verbs stay intact and share internal helpers with `bkit workflows start` → if any existing verb were removed or changed incompatibly, `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later steps and manual CLI callers would break.
- **Assumption:** `bkit workflows start` calls `fids.ts`'s `freeFid` / `resolve` logic directly and emits `noIssueWarning` verbatim when a wired tracker runs issue-less → if it minted FIDs separately or omitted `noIssueWarning`, [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981)'s unlanded-close continuation and Close Workflow `--warning` display would regress.
- **Assumption:** `pnpm bkit:text:ceiling lower` shrinks `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` once the shorter `.bkit/core/workflows/*.md` files are staged; nobody edits the record by hand (confirmed by the owner on 2026-12-27) → if `workflows.ceiling` stayed at its old value (`57895` on 2026-12-28), `pnpm bkit:text:ceiling check` (`agent-text-ceiling.test.ts`) would fail on net word shrinkage.
- **Assumption (added 30 December 2026):** The chat, not `start`, judges whether its host keeps the language server's project separate per chat (decision `1308-serena-session-isolation`) → no engine command can see that today. If one could, the switch would need no condition in the workflow at all.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-28)_

---

## Alternative Approaches & Recommendations

1. **Smallest approach: share the Step 1 sentences in `.bkit/instructions.md` and add no engine work (Rejected — `Decision order` step 4, goal `Engine over agents`):** It leaves out the engine state machine and gives up the shorter Steps 1 and 2. Step 1 already shares several clauses (`workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-lock-busy`), yet it still has 17 to 29 condition lines per file, and every orchestrator still runs 6 to 9 calls and branches on each exit code.
2. **A new `workflows begin` for Step 1 beside today's `workflows start` in Step 2 (Rejected by the owner — `Decision order` step 4, goal `Same job, same steps`):** Two commands with nearly the same name would share one job, ship would open its run in Step 1 and the other four in Step 2, and Step 2 would keep its setup, rebase and runtime commands with their exit-code branches.
3. **A separate `workflows resume` (Rejected — `Decision order` step 4, goal `Same job, same steps`):** A resumed run needs the same lock, worktree and labels as a new one, and only the engine knows which of the two it is. A second command would make the agent decide that first.
4. **`start` returns a rebase conflict and the workflow runs `branches rebase`, then `start` again (Rejected — `Decision order` step 4, goal `Engine over agents`):** The resolver already works without the agent, so the round trip adds two calls and three condition lines per file and decides nothing.
5. **Overwrite `{SESSION_DIR}/prompt.md` on owner answers instead of persisting `{SESSION_DIR}/start-state.json` + `--answer-file` (Rejected — `Decision order` step 3):** Overwriting `prompt.md` with `#101` or `branch=feat/x` destroys prompt modifiers (`[soak]`, `[repro]`, `[live=off]`, `grill=false`, `publish=false`, audit paths, and user instructions) needed later by `status route` and Step 2 `workflows input`, and fails when two Step 1 questions fire sequentially (such as an ambiguous issue followed by an invalid `debug` branch). Storing `pendingAsk`, resolved choices, and any `lockToken` in `{SESSION_DIR}/start-state.json` keeps `prompt.md` immutable.
6. **Eliminate `repo info` in Step 1 sub-step 1 by passing prompt text as a CLI flag to `workflows start` (Rejected — `Decision order` step 2):** Passing raw user prompt text inside a fenced shell command risks shell quoting errors and host `$0`–`$9` / `$ARGUMENTS` expansion (`.bkit/authoring.md` § Workflows Only, **No slash-command argument markers**), and `**Commands:**`, `**Comments:**`, and `catalog-parity.test.ts` all anchor `{BKIT}` and `{SESSION_DIR}` on Step 1 `repo info`. A bare `repo info` sub-step (without `--fetch`, holding only `BKIT` and `SESSION_DIR`) before writing `{SESSION_DIR}/prompt.md` with the file tool avoids shell-escaping user input and a double `git fetch origin dev`, and adds no condition line.
7. **Switch into the worktree inside `start` (Rejected — `Decision order` step 3):** A child process cannot change its parent shell's working directory, so `cd "{WORKTREE_PATH}"` stays a line of its own in every workflow.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Consolidating `/bkit-auto` Step 1 (`bkit-auto.md`) and `.bkit/router.md` into `bkit workflows start` | `#1004` scopes the start of the five phase workflows (`ship`, `debug`, `plan`, `design`, `build`); `/bkit-auto` dispatches `{PHASE} {ARG}` via `bkit runs context` without workflow locks, FID minting, or phase-label writes | `docs/deferrals.jsonl` key `1004-auto-and-router-step-1-outside-workflows-begin` (`own-cycle`) |
| Persisting the held values inside engine-owned state across Steps 2–16 | `workflows start` prints the held values for the orchestrator to carry into later steps; removing those placeholders from every later step is a separate multi-step architecture | `#910`; `docs/deferrals.jsonl` key `1004-engine-persisted-held-values-across-later-steps` (`own-cycle`) |
| Writing the Step 2 input file, debug's CI evidence question and the Step 2 finish inside `start` | They run after the worktree exists, and debug's evidence step can ask the owner with the run already open, which `route: "ask"` does not cover | Step 2 of the workflow files, where they stay; debug's hand-written `issue-text.md` belongs to `#1014` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Bookkeeping: the engine keeps what the orchestrator remembers | `#910` — https://github.com/cbartens/bkit/issues/910 | Held values printed by `bkit workflows start`, `{SESSION_DIR}/start-state.json`, and the resume point | Keep separate (`#910` is blocked by `#1004`); its plan extends what `workflows start` prints in `resume` with `state` and `pause`. |
| Engine fills in what agents copy, count, hand-write or tick | `#1014` — https://github.com/cbartens/bkit/issues/1014 | `bkit-debug.md` Step 2 (`issue-text.md`) | Keep separate; it changes one debug Step 2 command that this plan leaves in place. |
| Design: a stop between close and land loses the finished run | `#981` — https://github.com/cbartens/bkit/issues/981 | `fids.ts` (`freeFid`), `workflows.ts` (`workflows start`), `bkit-design.md`, `bkit-plan.md` | Keep separate (parallel cycle). `#981` adds `pendingLand` and `finalReturn` to what `workflows start` prints: whichever lands second carries them into the one `start`, and `start` keeps delegating to `freeFid` and emits `noIssueWarning` verbatim. |
| End every workflow run through bkit workflows fail or pause | `#1375` — https://github.com/cbartens/bkit/issues/1375 | `workflows.ts` and the Failure Path of the five workflow files | Keep separate; it changes how a run ends. `start` prints the `lockToken` and `file` that `fail` and `pause` need. |
| Make bkit workflows close do the whole successful ending | `#1377` — https://github.com/cbartens/bkit/issues/1377 | `workflows.ts` and Close Workflow of the five workflow files | Keep separate; no shared step. |
| Issue-less re-run FID lookup on the same branch | `docs/deferrals.jsonl` key `650-issue-less-fid-continuity` | Step 1 issue-less FID resolution in `.bkit/core/.bkit/workflows.md` and `fids.ts` | Keep separate; `scope-declared` feature for its own cycle rather than Step 1 orchestration consolidation. |
| `gateMerged` comparing against `origin/dev` instead of `merge-base` | `docs/deferrals.jsonl` key `1042-ship-s-pr-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1689` | `.bkit/core/engine/commands/workflow/workflows.ts` | Keep separate; Step 12 merge-gate comparison is unrelated to Step 1 `workflows start`. |
| Plan Step 8 plan-check stop route clause wording | `docs/deferrals.jsonl` key `1008-plan-design-owner-challenge-low-bkit-core-workflows-bkit-plan-md-554` | `.bkit/core/workflows/bkit-plan.md` and `.bkit/instructions.md` | Keep separate; requires an owner decision on Step 8 wording outside Step 1. |
| `workflows start` keying run boundary on last run overall | `docs/deferrals.jsonl` key `58-status-jsonl-run-boundary-keys-on-last-run-overall` | `openRun` in `.bkit/core/engine/commands/workflow/workflows.ts` | Keep separate; `openRun` moves today's run-boundary logic unchanged, and `status.jsonl` run-boundary semantics belong to their own status-ledger cycle. |
| Ship merge-question Stop combining `workflows handover` and `locks release` in one block | `docs/failures.jsonl` key `ship-stop-handover-and-lock-release-in-one-block` | `.bkit/core/workflows/bkit-ship.md` | Keep separate; belongs to the mid-run owner-Stop rewrite across `debug`, `build`, and `ship`. |
| Capitals in `plan-out-of-scope` and `build-blockers` clauses | `docs/failures.jsonl` key `shared-clause-capitals-outside-five-harms` | `.bkit/instructions.md` | Keep separate; owner wording decision on non-Step-1 clauses. |
| Multi-line clause support in `.bkit/instructions.md` | `docs/failures.jsonl` key `structured-result-file-clause-many-instructions-one-bullet` | `.bkit/instructions.md` shared Step 1 clauses modified in TASK 4 | Keep separate; single-line `workflow-start-*` clauses cover Step 1 cleanly within the current `instructions.ts` parser. |
| Instruction corpus sync scan timeout under parallel load | `docs/failures.jsonl` keys `.bkit/core/engine/tools/instructions.test.ts sync has nothing left to rewrite` and `instructions-corpus-store-timeout-under-full-gate` | `.bkit/core/engine/tools/instructions.test.ts` run in TASK 4 | Keep separate; shrinking `.bkit/core/workflows/*.md` slightly reduces corpus scan work, while timeout tuning belongs to test-runner budgets. |
| Build Step 6 installed skills handoff to code-writing subagents | `docs/failures.jsonl` key `build-installs-skills-that-no-code-writing-agent-is-told-to-open` | `.bkit/core/workflows/bkit-build.md` and `.bkit/instructions.md` | Keep separate; Step 6 subagent context handoff is unrelated to Step 1 `workflows start`. |
| Debug worktree adoption timeout under full pre-push load | `docs/failures.jsonl` key `.bkit/core/engine/commands/workflow/worktrees.test.ts bkit worktrees setup — debug > adopts a requested debug branch without mutating conflicting worktrees` | `.bkit/core/engine/commands/workflow/worktrees.ts` touched in TASKS 2 and 3 | Keep separate; the pre-push parallel load timeout in `worktrees.test.ts` is a test-runner budget. |

## Security & Privacy

None — no new HTTP routes, database tables, secrets, or untrusted-content bypasses. `bkit workflows start` validates every resolved or recovered `FID` through `fids.ts` (`fidProblem` / `FID_PATTERNS` / `SLUG` allowlists, `docs/security.md` § CI Auto-Route Trust), passes all git and `gh` arguments via `runGit` / `runTool` argv arrays (`docs/security.md` § Shell Injection), reads user prompt text from `{SESSION_DIR}/prompt.md` rather than shell interpolation, and keeps `{SESSION_DIR}/start-state.json` inside the private `<git common dir>/bkit-outbox/sessions/` directory (`docs/security.md` § Workflow comment ownership).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; no new runtime or dev dependencies are needed.
- [x] **Dependency Versions:** Checked toolchain (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`, `gh 2.102.0`) and ran `pnpm run bkit:deps:outdated` (`@vitest/coverage-v8`, `vitest`, `lint-staged`, `oxlint`, `oxlint-tsgolint`, `prettier`, `@types/node`, `vite` dev updates available; none blocks build or tests).
- [x] **Existing-Solution Search (reuse over duplicate):** Searched `.bkit/core/engine/commands/workflow/`, `.bkit/core/workflows/`, `.bkit/instructions.md`, and `docs/capabilities.md`; every capability extends existing owner modules (`Reuse Inventory`).
- [x] **User Context:** Access to all target engine, workflow, instruction-store, catalog, snapshot, and test files in this repository is confirmed; `Q1` and assumptions are documented in `Open Questions & Assumptions`.
- [x] **Project Context:** Queried active `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` rows (`467-centralise-workflows`, `467-fid-check-at-step-1-always`, `467-workflows-fail-needs-lock-token`, `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `a-plan-line-reads-an-escaped-backtick-inside-a-code-span-not-a-double-backtick-span`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`) and read `docs/plans/202612/981-design-stop-between-plan.md`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/deployments.md`, `docs/data-schema.md`, `docs/capabilities.md`, `docs/components.md`, `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/trackers.md`, `.bkit/router.md`, `.bkit/authoring.md`, and `.bkit/jsonl.md` via `.agents/docs.md` (`Documentation Consultation`).
- [x] **Prerequisite Plans:** None (`#1004` has zero open blockers and unblocks `#910`; `#981` touches `workflows start`, Close Workflow and `freeFid` and composes with this plan).

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` — no committed JSONL ledger schema changes; `{SESSION_DIR}/start-state.json` lives solely inside the transient, owner-only (`0700` / outbox) session directory under `<git common dir>/bkit-outbox/sessions/`.
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` — CLI verb and helpers stay in `.bkit/core/engine/commands/workflow/`, workflow sources in `.bkit/core/workflows/`, shared clauses in `.bkit/instructions.md`, and host mirrors regenerate via `bkit upgrade`; no UI exists.
- [x] **Observability:** Confirmed against `docs/observability.md` — `workflows start` emits `[bkit-workflows]` stderr diagnostics (reusing the owning `workflows` noun prefix) and structured stdout (`key: value` text and `--json`), and `docs/observability.md` records the Step 1 diagnostics.
- [x] **Deployments & Setup:** Confirmed against `docs/deployments.md` and `.bkit/router.md` — CI workflows, branch protection, `/bkit-auto` `runs context`, and `.bkit/router.md` remain untouched.
- [x] **Notifications:** Not applicable — bkit has no toast or alert notification tier beyond CLI output and tracker comments.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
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
| Observability | `docs/observability.md` | yes — `[bkit-workflows]` stderr log prefix and tracker reporting diagnostics | `docs/observability.md` § Tracker reporting diagnostics, § Log Format | covered | Update `docs/observability.md` in TASK 5 to record `[bkit-workflows]` Step 1 diagnostics from `workflows start`. |
| Deployments | `docs/deployments.md` | yes — branch rules and cloud/CI entry boundaries | `docs/deployments.md` § Environments, § Branch protection | covered | None. |
| Data schema | `docs/data-schema.md` | yes — private outbox session files vs committed `status.jsonl` | `docs/data-schema.md` § Checkout records, § Private outbox records; `.bkit/jsonl.md` | covered | None (`{SESSION_DIR}/start-state.json` is ephemeral inside `sessions/`). |
| Capabilities & Components | `docs/capabilities.md` | yes — single-owner capability register and module symbol/edge graph | `docs/capabilities.md` § Register; `docs/components.md` § Primary workflows | covered | Refresh `docs/capabilities.md` (and `DETAILS.md` if its embedded graph block moves) in TASK 5 via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed; or `pnpm bkit:graph:refresh` once staged, per `bkit-generate-graph-refresh-reads-index-not-worktree`). |
| Workflows, CLI & Instructions | `.bkit/workflows.md`, `.bkit/cli.md`, `.bkit/instructions.md` | yes — Step 1 contract, shared clauses, word ceiling, and CLI spec sync | `.bkit/core/.bkit/workflows.md` § Tracker reporting & § Tracker Blocks, `.bkit/core/.bkit/cli.md` § Contract, `.bkit/instructions.md` § Clauses & § Local Instructions, `.bkit/authoring.md` § Workflows Only | covered | Update `.bkit/instructions.md` (`pnpm instructions:sync`), `scripts/gate/bkit-text-ceiling.json` (`pnpm bkit:text:ceiling check`), `.bkit/core/.bkit/workflows.md`, and `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in TASKS 4–5. |
| UI Design | `docs/design.md` | no — CLI and Markdown workflow orchestration change with no UI | `none` | none | None. |
| Setup & Noise | `docs/setup.md`, `docs/noise.md` | no — no local setup prerequisites or signal-mute changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit uses checkout JSONL ledgers and Git-common `bkit-outbox` files rather than a database (`docs/data-schema.md`). No committed JSONL schema or `status.jsonl` event shape changes; the Step 2 `step-done` rows carry the new step names. `bkit workflows start` writes the same `workflow-started`, `session` and `runtime-resolved` rows that `workflows start` and `runtime row` write today, plus transient re-entry state (`{SESSION_DIR}/start-state.json`) alongside the existing `progress-id`, `prompt.md`, `owner-answer.md`, `issue-*`, and `issue-blockers.json` files in `{SESSION_DIR}`.

### Data Schema Usage

- **Input (Read):** `package.json` (`bkit` config), `.bkit/version`, `.bkit/issues.jsonl` (`featureIssueIds` for branch recovery), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and `.lock` (via `fids.ts` and `locks.ts`), `{SESSION_DIR}/prompt.md`, `{SESSION_DIR}/owner-answer.md`, `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}`, and `{SESSION_DIR}/issue-blockers.json` (JSON array `Array<{ id: string; state: string; open?: boolean }>` written by Step 1 MCP fallback when `mcpStep = "blocked-by"`, where `open` defaults to non-terminal `state` classification matching `tracker.ts`). `{SESSION_DIR}/start-state.json` is parsed leniently so truncated or malformed JSON logs a `[bkit-workflows]` stderr diagnostic and resets cleanly rather than crashing with an uncaught syntax exception.
- **Output (Write):** `{SESSION_DIR}/start-state.json` (`{ fetched, pendingAsk, resolvedIssue, resolvedRef, namedBranch, lockToken, month }`), `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` (via `issues fetch`), `docs/plans/{YYYYMM}/logs/{FID}/.lock` (via `acquireWorkflowLock`), the feature worktree and its `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (via `setupWorktreeForWorkflow`, `openRun` and `writeRuntimeRow`), and the `{OUTBOX_ROOT}/{FID}/` folder.

### Data Schema Changes

None (no committed ledger or `status.jsonl` schema change; `{SESSION_DIR}/start-state.json` and `{SESSION_DIR}/issue-blockers.json` are ephemeral per-invocation scratch state pruned by `newSessionDir`'s 7-day TTL and `sessionRemoval` at workflow close/fail).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Prompt issue parsing, branch `issueId` recovery, `FID` resolution, and `plan` parent-design/audit lookup | `.bkit/core/engine/commands/workflow/fids.ts` | `git grep -n "fidsCommand\|freeFid\|fromBranch" .bkit/core/engine/`, `docs/capabilities.md` | `fidsCommand` (`parse`, `resolve`, `design`), `fromBranch`, `freeFid`, `featureIssueIds` in `fids.ts` — implement CLI verbs directly on `RunContext`, missing pure programmatic return helpers for `workflows start` | EXTEND | Extract and export pure helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) in `fids.ts` called by both `fidsCommand` verbs and `workflows start`, calling `freeFid` directly without duplicating its branch/log-scan logic so parallel `#981` merges cleanly. |
| Issue fetch, `build` blocker check, phase label/board write, and Step 1 comment delivery | `.bkit/core/engine/commands/workflow/issues.ts` | `git grep -n "fetchVerb\|blockedByVerb\|labelsVerb\|postForVerb" .bkit/core/engine/` | `fetchVerb`, `blockedByVerb`, `labelsVerb`, `comment` verb in `issues.ts` and `tracker.ts` — run as standalone CLI verbs, missing programmatic helpers and `{SESSION_DIR}` MCP-file reuse | EXTEND | Export programmatic helpers in `issues.ts` so `workflows start` reuses `{SESSION_DIR}/issue-*` and `issue-blockers.json` when present, surfaces exit `80` `mcpStep` on read transport failure, returns `add` alongside `labelsWrite`/`boardWrite`, and posts Step 1 comments via `--session-dir` `sessionPublication` with explicit `o.key`. |
| `debug` mandatory/prompt branch parsing, `ship` optional prompt branch parsing, and in-process rebase resolution | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n "parse:\|rebaseVerb" .bkit/core/engine/commands/workflow/branches.ts`, `docs/capabilities.md` | `branches parse` and `branches rebase` (`rebaseVerb` over `resolveRebase`) in `branches.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic helpers and `ship` optional prompt-branch mode | EXTEND | Export `parsePromptBranches`, shared by `branches parse` and `workflows start`, and `finishRebase`, shared by `branches rebase` and `workflows start`, so both callers resolve and refuse the same conflicts. |
| `debug` start route derivation (`debugAttempt`, `debugMode`, `repro`, `gates`), `build` publish decision, and the resume point | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n "route:\|resume:\|resumePoint" .bkit/core/engine/commands/workflow/`, `docs/capabilities.md` | `status route` and `status resume` in `status.ts` over `resumePoint` in `step-table.ts` — bound to CLI `ctx.emit` / `CommandError`, missing programmatic return helpers | EXTEND | Export `resolveDebugStartRoute`, `resolvePublish` and `readResumeState` in `status.ts`, each called by its standalone verb and by `workflows start` without subprocess spawning or duplicated logic. |
| Worktree setup for all five workflows, and `ship`'s `dev`/`main` refusal | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "setup:" .bkit/core/engine/commands/workflow/worktrees.ts`, `docs/capabilities.md` | `worktrees setup` in `worktrees.ts` — bound to CLI `ctx.emit` / `CommandError`, missing a programmatic return helper | EXTEND | Export `setupWorktreeForWorkflow` in `worktrees.ts`, shared by `worktrees setup` and `workflows start`, so worktree resolution, `EXIT_REFUSED` (`7`), `EXIT_REBASE_CONFLICT` (`3`) and `branchWarning` have one implementation. |
| Check whether the language server may switch to the worktree | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -n "serenaWorktreeCheck\|serena-check" .bkit/core/`, `docs/decisions.jsonl` keys `1308-serena-*` | `serenaWorktreeCheck` in `worktrees.ts`, already exported — called today only by the verb `worktrees serena-check` | EXTEND | `workflows start` calls the existing function on the prepared worktree. The verb goes, because nothing would call it. |
| Runtime record of the run | `.bkit/core/engine/commands/workflow/runtime.ts` | `git grep -n "runtimeRow\|latestRuntimeRow\|assert:" .bkit/core/engine/commands/workflow/runtime.ts` | `runtime row` and `runtime assert` in `runtime.ts` over `detect` and `runtimeRow` — bound to CLI `ctx.emit` / `CommandError` | EXTEND | Export `writeRuntimeRow` and `assertRuntime` in `runtime.ts`, shared by the two verbs and `workflows start`. |
| Pre-worktree commit of tracked core ledgers | `.bkit/core/engine/commands/workflow/ledgers.ts` | `git grep -n "only-if-dirty-tracked" .bkit/core/engine/` | `ledgers commit --only-if-dirty-tracked --scope=core --mode=commit` in `ledgers.ts` — bound to CLI `ctx.emit` / `CommandError` | EXTEND | Export `commitDirtyCoreLedgers` in `ledgers.ts`, shared by `ledgers commit` and `workflows start` for `design`, `plan` and `build`. |
| Unified `bkit workflows start` state machine, `ask`/`stop`/`go` routing, question formatting and run opening | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n "workflowsCommand" .bkit/core/engine/`, read `workflows.ts`, `repo.ts`, `locks.ts`, `prs.ts`, `runtime.ts` | `start` on `workflowsCommand` in `workflows.ts` — opens or resumes a run whose FID, month, lock and worktree the caller already prepared; missing everything before that point | EXTEND | Move today's `start` body into an exported `openRun`, and rework `start` to orchestrate repo facts (`repo.ts`), prompt/answer state (`{SESSION_DIR}/start-state.json`), FID and lock (`fids.ts`, `locks.ts`), workflow-specific reads, the worktree, `openRun`, the runtime record, `--post` tracker writes and the resume point. |
| Shared Step 1 workflow clauses, word-ceiling update, host snapshots, and audit/catalog sync | `.bkit/instructions.md` | `pnpm exec tsx .bkit/core/engine/tools/instructions.ts --show --file .bkit/core/workflows/bkit-design.md`, `git grep -n "Step 1 — Start Workflow" .bkit/core/engine/` | `.bkit/instructions.md`, `.bkit/core/workflows/bkit-{design,plan,build,debug,ship}.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/.bkit/{workflows,cli}.md` | EXTEND | Replace per-workflow Step 1 prose with shared `workflow-start-*` clauses in `.bkit/instructions.md`, retire zero-carrier Step 1 clauses while retaining Step 2 clauses, lower `workflows.ceiling` in `bkit-text-ceiling.json`, and sync workflow shape/question/parity tests, snapshots, catalogs, `docs/capabilities.md`, `dist/`, and host mirrors. |

## Architecture & Component Changes

Changes span the workflow command modules (`fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, `worktrees.ts`, `runtime.ts`, `ledgers.ts`, `workflows.ts`), the step names (`step-table.ts`, `steps.ts`, `status-holes.ts`), the Antigravity render rules (`hosts.ts`), the five phase workflow sources (`bkit-{design,plan,build,debug,ship}.md`), the standing instruction store (`.bkit/instructions.md`), the workflow word-ceiling record (`scripts/gate/bkit-text-ceiling.json`), workflow/render/instruction/ceiling audit suites and `none`-tracker snapshots (`workflow-shape.test.ts`, `question-option-format.test.ts`, `catalog-parity.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `text-omit-audit.test.ts`, `workflow-lock-snippet.integration.test.ts`, `trackers.test.ts`, `hosts.test.ts`, `instructions.test.ts`, `agent-text-ceiling.test.ts`, `__snapshots__/*.none.txt`), the tests that open a run through today's flags, CLI/workflow/provider/testing/observability/capability docs, and generated `dist/` + host mirrors.

In `.bkit/core/engine/checks/status-holes.ts`, `deriveContract` needs no change: it already starts its window at the first `workflows start` line, so the calls after it in Step 1 become required in all five workflows, as they are for `ship` today.

**Ledger rows:** `1004-one-workflows-start-command`, `1004-step-2-names-match-its-title`, `1004-auto-and-router-step-1-outside-workflows-begin`, `1004-engine-persisted-held-values-across-later-steps`

### Database Migrations

None.

### Workflow Engine & Definitions

Summary: Extract programmatic helpers from `fids.ts`, `issues.ts`, `branches.ts`, `status.ts`, `worktrees.ts`, `runtime.ts` and `ledgers.ts`; rework `bkit workflows start` on `workflowsCommand` in `workflows.ts` with `{SESSION_DIR}/start-state.json` re-entry, formatted `route: "ask"` questions, clean `route: "stop"` exits, exit-`80` `mcpStep` resumption, worktree setup, run opening, lock cleanup by failure point, own exit codes, the resume point and uniform held-value emission; rewrite Steps 1 and 2 across the phase workflows via shared `.bkit/instructions.md` clauses; lower `scripts/gate/bkit-text-ceiling.json`; and sync render rules, tests, snapshots, catalogs, docs, `dist/`, and host mirrors.

#### [MODIFY] `.bkit/core/engine/commands/workflow/fids.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/fids.ts` exists.
- Extract and export programmatic helpers (`parsePromptIssues`, `recoverBranchFid`, `resolveWorkflowFid`, `resolvePlanInputs`) backing `fids parse`, `fids resolve` (delegating directly to `freeFid` without duplicating its branch/log-scan logic so `#981` composes cleanly, and preserving `EXIT_SEVERAL` `fids`), and `fids design` so `workflows start` invokes them in-process without duplicating regexes, slug minting, or month-bucket resolution.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/issues.ts` exists.
- Extract and export programmatic helpers for `workflows start`: `fetchIssueForSession` (reusing existing `{SESSION_DIR}/issue-{description.md,comments.json,facts.json}` when already populated for the resolved issue, or fetching and classifying exit-`80` `reason`), `readIssueBlockersForSession` (reusing `{SESSION_DIR}/issue-blockers.json` typed as `Array<{ id: string; state: string; open?: boolean }>` when written by MCP fallback and classifying omitted `open` via `tracker.ts` terminal-state rules, or calling `readBlockers`), `writeStartLabels` (wrapping `labels --write --phase=<workflow> --board=progress` and returning `add: string[]` alongside `labels`, `trackerState`, `board`, `boardSkipped`, `labelsWrite`, and `boardWrite` for Linear MCP `save_issue_label` fallback), and `postStartWorkflowComment` (building and posting the `--workflow-heading --step-number=1 --step-title="Start Workflow"` comment across all five workflows — `ship` included — via `--session-dir` `sessionPublication` with `o.file: undefined` and explicit `o.key = actionKey(workflow, 1, "step", "1", "comment")`, passing `--tree="{shipBranch}"` on `ship`, `plan` design/audit lines, and `debug` `Mode`/`Push`/`attempt` fields).

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/branches.ts` exists.
- Export `parsePromptBranches(cwd, promptText, options)` returning `{ status: "ok", branch, via, where } | { status: "none" } | { status: "missing", branch, candidates: [] } | { status: "ambiguous", candidates: string[] }` so both `branches parse` (`debug`) and `workflows start` share one implementation: `debug` resolves prompt or current feature branch and turns `missing`/`ambiguous` into `askKind: "branch-select"` (`route: "stop"` when headless), while `ship` (`optional: true`) returns `status: "none"` when the prompt omits a branch (never asking `branch-select` on `/bkit-ship #1004`), turns explicit `ambiguous` prompt branches into `askKind: "branch-select"` (`route: "stop"` when headless), and rejects an explicit `missing` prompt branch with `EXIT_START_SETUP` (`3`).
- Extract `finishRebase({ cwd, sentinel, logFile, statusFile })` from `rebaseVerb`: everything around the existing `resolveRebase` (the abort on a refusal, `rebuildRegisters`, the log file, the sentinel and `recordRebase`), returning what the verb prints. Both `branches rebase` and `workflows start` call it, and `resolveRebase` itself does not change.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/status.ts` exists.
- Export `resolveDebugStartRoute(cwd, { fid, month, promptText })` returning `{ debugAttempt, debugMode, repro, gates }` and `resolvePublish(file, promptText)` returning `{ publish, publishSource }`, both from the existing `status route --prompt-file` logic, so `workflows start` and `status route` compute identical values.
- Export `readResumeState(cwd, workflow, file)` from the `status resume` body, returning exactly what that verb prints. `workflows start` prints it as `resume` and replaces a setup step (`setup: true` in `WORKFLOW_STEPS`) with the first step after setup.

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/worktrees.ts` exists.
- Export programmatic `setupWorktreeForWorkflow(ctx, flags)` from `worktreesCommand.verbs.setup`, returning its output object and exit code for all five workflows. `workflows start` maps `EXIT_REFUSED` (`7`) of `ship` on `dev` or `main` to `route: "stop"` after releasing `lockToken`, answers `EXIT_REBASE_CONFLICT` (`3`) with `finishRebase` and one repeated setup, and maps every other failure to `EXIT_START_SETUP` (`3`) after releasing `lockToken`.
- Delete the verb `serena-check` from `worktreesCommand`. `serenaWorktreeCheck` stays exported and unchanged, and `worktrees.test.ts` calls it directly where it runs the verb today.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runtime.ts` and `.bkit/core/engine/commands/workflow/ledgers.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/runtime.ts` and `.bkit/core/engine/commands/workflow/ledgers.ts` exist.
- Export `writeRuntimeRow` (with `baseSha` for `design` and `plan`) and `assertRuntime` from `runtimeCommand`, and `commitDirtyCoreLedgers` (tracked core ledgers of the main checkout, commit only, never a push) from `ledgersCommand`, each called by its standalone verb and by `workflows start`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists.
- Move the body of today's `start` (create `status.jsonl`, clear `ship` sentinels, archive an earlier `build` run, freeze `limits`, append `workflow-started`, `recordChat`, find the open decision) unchanged into an exported `openRun({ cwd, workflow, fid, month, file, sessionDir, env, log })`. `workflows start` calls it with the worktree as `cwd`; tests that need an open run call it directly.
- Rework `start` on `workflowsCommand.verbs` (`--workflow`, `--prompt-file`, `--session-dir`, `--answer-file`, `--open-pr`, `--post`, `--no-fetch`; no `textOmit`; own exit codes `EXIT_START_SETUP = 3`, `EXIT_SEVERAL = 4`, `EXIT_NO_FREE = 5`, `EXIT_SPLIT_BUCKET = 7`, `EXIT_NO_INPUT = 13`, `EXIT_BLOCKED_BY = 14`, declared on `exitCodes` without importing colliding constants from `repo.ts` or `worktrees.ts`), and remove `--fid`, `--month`, `--file`, `--lock-held`, `--token` and `--branch`.
- Follow the order of the Breaking Changes section for every workflow. Write `lockToken` to `{SESSION_DIR}/start-state.json` as soon as the lock is taken, and check that the lock still carries it before `openRun`.
- Implement lenient `{SESSION_DIR}/start-state.json` persistence across multi-turn `ask` and exit-`80` re-entries, `[bkit-workflows]` stderr diagnostics, canonical question formatting (`**Q1 — Issue:**`, `**Q1 — Branch:**`, `**Action needed — Branch name:**`, `**Action needed — Issue reference:**`), headless `ask` → `stop` fallback, null-safe `build` `longBranchAdvisory` formatting when `behindDev`/`divergedAgo` are `null`, and the uniform held-values output object.
- Release a lock this call took on every fatal exit before `openRun`; after it, keep the lock and print `fid`, `month`, `lockToken`, `file` and `worktreePath`. On a `prs-probe` exit `80`, keep `.lock` and print `fid`, `month` and `lockToken`.
- Before the resume point, call `serenaWorktreeCheck(worktreePath)` and print its result as `languageServer`. A refused switch is an answer, not a failure, so it never changes `route` or the exit code.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** All five `.bkit/core/workflows/bkit-*.md` files exist.
- Replace Step 1 in all five files with the shared pattern:
  1. Bare `repo info` (without `--fetch`, holding only `bkit` as `BKIT` and `sessionDir` as `SESSION_DIR`), then write `{SESSION_DIR}/prompt.md`.
  2. `workflows start --workflow=<name> --post --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md" {START_FLAGS}` with exit-`80` MCP read fallback (`issue-fetch` writing `{SESSION_DIR}/issue-*`, `build` `blocked-by` writing `{SESSION_DIR}/issue-blockers.json`, and `debug` `prs-probe` holding `FID`/`YYYYMM`/`LOCK_TOKEN` before re-running with `--open-pr`), the held values, `advisories`, and the shared `Route:` on `go | ask | stop` + exit `4` (`fids`) / `14` (`blockers`) / non-zero **Failure Path**, which first holds `FID`, `YYYYMM`, `LOCK_TOKEN`, `STATUS` and `WORKTREE_PATH` when the exit printed them.
  3. Wired-tracker `tracker.done` / `labelsWrite.done` (`add` for Linear) / `boardWrite.done` fallback, kept in standalone `<!-- bkit:tracker true start -->` blocks strictly separated from any per-tracker + `false` group and without blank lines around inline markers.
  4. `cd "{WORKTREE_PATH}"` on its own line, checked with `pwd`.
  5. The language-server switch, with today's condition: verified per-chat isolation and `languageServer.canSwitch` = true → the chat may switch to `{WORKTREE_PATH}`; else it leaves the project unchanged, explains why and uses text search within `languageServer.searchRoot`.
  6. `steps done --step=<name>-start-workflow` and Gate 1 (`steps gate`).
- Reduce Step 2 of `design`, `plan` and `build` to `workflows input` and `steps finish --step=<name>-prepare-input`, and Step 2 of `debug` to `workflows input`, the evidence resolution, `status meta` and `steps finish`. Remove `ledgers commit`, `worktrees setup`, `branches rebase`, `mkdir`, `workflows start`, `runtime row`, `runtime assert` and `build`'s publish `status route`. Keep `debug`'s two evidence `status route` calls and its CI question, and `ship`'s Step 2 commands as they are, except its last sub-step (the `ship` line below).
- Remove the `**Language-server lookups:**` block (`worktrees serena-check` and its route) from Step 2 of all five files; Step 1 sub-step 5 replaces it. The `## Language-server restoration` sections and every **Restore `{REPO_ROOT}`** line stay as they are.
- Rename Step 2. `design`, `plan`, `build` and `debug`: headings, Gate 2 headings and `--title=` say `Prepare Input`, `--step=` says `<name>-prepare-input`, and `--message=` ends in `prepare-input`.
- `ship`: heading and `--title=` say `Verify PR`. Sub-step 6 runs one `steps finish --step=ship-verify-pr --verdict=PASS` with the `--artifact=` of today's `steps done`, which goes. Gate 2 and Gate 3 read `ship-verify-pr`.
- Remove `status path`, `runtime detect` and `repo preflight` from `ship` Step 1, whose values `workflows start` prints.
- Change `**Resume:**` to: Step 1's `workflows start` prints `resume`; after Step 2, continue at Step `resume.number`. `build` keeps its first-match route over `resume` and `openDecision`, `debug` its test-round values, and `ship` its "unless Step 1 or 2 routed elsewhere" and its return to Step 3. `status resume` stays in `build` Step 11.
- Update `**Locks:**` (`workflows start` takes the lock; a busy lock is `route` = `stop`), `**Worktrees:**` (Step 1 prepares it) and `**No issue:**` (`Once Step 1 holds FID`, removing `"sub-step 4"`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/step-table.ts` exists.
- Change the Step 2 rows of `WORKFLOW_STEPS`: `design-prepare-input`, `plan-prepare-input`, `build-prepare-input` and `debug-prepare-input` with title `Prepare Input`, and one `ship-verify-pr` row with title `Verify PR` in place of ship's two. Numbers and `setup` marks stay. Add no `RETIRED_STEPS` entry: the old names are not read.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts` and `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** both files exist.
- `steps.ts`: the `steps gate --progress-number` exception for ship's Step 3 names `ship-verify-pr`.
- `status-holes.ts`: `SHIP_STEP_ORDER` and `MERGED_ON_ENTRY_SKIP` list `ship-verify-pr` in place of the two old names. `classifyRun` decides `MERGED_ON_ENTRY` only by the `ship-merged-on-entry` row. Its fallback for logs without that row goes, because with one Step 2 row a single dropped row would look like an already merged PR.

#### [MODIFY] `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json` exist.
- Add shared `workflow-start-*` clauses in `.bkit/instructions.md` § Clauses (`carriers: workflow all except bkit-auto`, preserving `"end turn → wait for the answer; no status file yet"` on `route = ask`), and update `workflow-locks`, `workflow-resume`, `workflow-worktrees` and `workflow-session-prompt`, moving old texts to `retired` while guarding against retired-prefix collisions.
- Keep `workflow-fid-title-file` active (used in Step 2 across all five phase workflows). Keep `workflow-no-issue-rule`, `workflow-no-issue-warning`, `workflow-tracker-scope-held`, and `workflow-labels-held` active across `>= 2` workflows, or retire and move any single remaining carrier to `## Local Instructions` if `< 2`.
- Mark each clause that no file carries any more `- retired: yes`: the Step 1 clauses (`workflow-lock-busy`, `workflow-lock-acquire`, `workflow-lock-held`, `workflow-fid-named-held`, `workflow-issue-id-parsed`, `workflow-issue-id-missing`, `workflow-issue-id-parse-hit`, `workflow-issue-id-parse-none`, `workflow-issue-id-parse-slug`, `workflow-issue-id-parse-ambiguous`, `workflow-issue-id-none`, `workflow-issue-fetch`, `workflow-issue-fetch-hold`, `workflow-issue-fetch-fallback`, `workflow-issue-read-none`, `workflow-repo-held`, `workflow-fid-resolve`, `workflow-fid-ambiguous`, `workflow-fid-bare-number`, `workflow-fid-held`, `workflow-bkit-advisory`, `workflow-resolve-repo-branch`) and the Step 2 clauses (`workflow-worktree-commit`, `workflow-worktree-dirty`, `workflow-worktree-setup`, `workflow-worktree-rebase`, `workflow-worktree-held`, `workflow-runtime-read`, `workflow-runtime-held`, `workflow-runtime-headless-held`).
- Update the four switch clauses to read `languageServer` and move their old texts to `retired`: `workflow-language-server-check`, `workflow-lookup-eligibility`, `workflow-lookup-reason` and `workflow-lookup-search`. `workflow-lookup-fallback` and the clauses for switching back do not change.
- Hand-update `## Local Instructions` for `- **No issue:**` (`Once Step 1 holds FID`) before running `pnpm instructions:sync`, and lower `workflows.ceiling` with `pnpm bkit:text:ceiling lower`.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** `.bkit/core/engine/render/hosts.ts` exists.
- Antigravity runs each command in a fresh shell, so `applyAntigravityToolRewrites` prefixes `cd "{WORKTREE_PATH}" &&` where a command needs the worktree. Replace the two rules that match `workflows start` with one that prefixes the `steps done --step=<name>-start-workflow` line after the standalone `cd "{WORKTREE_PATH}"`. `workflows start` itself runs in the folder the session began in and gets no prefix.

#### [MODIFY] `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`, `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/text-omit-audit.test.ts`, `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/__snapshots__/*.none.txt`

- **Existence Check:** All of these test files and all five `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` files exist.
- Each test keeps the rule it guards and reads it from the new commands. TASK 4 names the affected cases by test title, and the further tests and the fixture that carry an old Step 2 name.

#### [MODIFY] Tests that open a run through today's flags

- **Existence Check:** `workflows.test.ts`, `workflows-close.test.ts`, `workflows.integration.test.ts`, `worktrees.test.ts`, `tracker.integration.test.ts` and `shared-checkout.integration.test.ts` in `.bkit/core/engine/commands/workflow/`, `close-squash.integration.test.ts` and `ship-verdict.integration.test.ts` in `.bkit/core/engine/audits/workflows/`, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` exist.
- Open the run with `openRun` instead of `workflows start --fid= --month=`. The assertions stay the same. Cases that assert the removed flags and exits (`--lock-held`, `--token`, `--branch`, exits `6`, `8` and `15`) assert the new outcome of the same situation: a busy or lost lock gives `route: "stop"`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, `docs/capabilities.md`, `dist/`, and host mirrors

- **Existence Check:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/providers.md`, `docs/testing.md`, `docs/observability.md`, `docs/capabilities.md`, and `dist/` exist.
- Document `bkit workflows start` (`route: go | ask | stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json`, MCP fallbacks, lock handling before and after the run opens, `resume`, `languageServer`, and held values) in `.bkit/core/.bkit/workflows.md`, and correct each line there that describes today's Step 1, Step 2, **Resume**, **Locks**, `workflows start --lock-held` or `worktrees serena-check`. Regenerate `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) and update its `§ Contract` Invocation paragraph and exit-code row, update the `workflows start` lines of `.bkit/core/.bkit/providers.md`, `docs/testing.md` and `docs/observability.md`, rebuild `dist/` (`pnpm build`), refresh installed mirrors via `node dist/cli.js upgrade`, and refresh `docs/capabilities.md` (and `DETAILS.md` if affected) via `bkit-graphify.sh`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

No file is replaced. Inside `workflows.ts`, the old flags, exits `6`, `8` and `15` and the output keys `lock`, `row` and `lastDoneStep` of `workflows start` are deleted with their tests' use of them. In `worktrees.ts`, the verb `serena-check` is deleted, because `workflows start` prints its answer. The standalone verbs (`repo info`, `fids parse|resolve|design`, `branches parse|rebase`, `issues fetch|blocked-by|labels|comment`, `locks acquire`, `prs probe`, `status route|resume`, `worktrees setup`, `runtime row|assert`, `ledgers commit`) remain active commands used by `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, later workflow steps, and `by-hand` callers. Superseded prose clauses in `.bkit/instructions.md` move to `- retired: yes` per `.bkit/instructions.md` rules.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `1004-one-workflows-start-command` with this plan revision; it supersedes `1004-workflows-begin-one-step-1-command` (no runbook task writes ledger rows). |
| `docs/deferrals.jsonl` | Updated `1004-auto-and-router-step-1-outside-workflows-begin` and `1004-engine-persisted-held-values-across-later-steps` with this plan revision. |
| `.bkit/core/.bkit/workflows.md` | Describe `bkit workflows start`, `route: go \| ask \| stop`, `{SESSION_DIR}/start-state.json`, `{SESSION_DIR}/issue-blockers.json` and `resume` (and `.bkit/workflows.md` via `upgrade`), and correct the Step 1, Step 2, **Resume**, **Locks**, resume-rule, language-server and status-row lines that name today's commands or the old Step 2 titles, step names and commit subjects. |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to regenerate `workflows start` in the CLI reference, and update `§ Contract` (**Invocation** / **Outdated bkit** and the exit-code row that names `workflows start`) for Step 1 bare `repo info` + `workflows start` (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/core/.bkit/providers.md` | Check the Antigravity telemetry row that names `bkit workflows start`, and describe the fresh-shell `cd` prefix on the start row. |
| `.bkit/instructions.md` | Add shared `workflow-start-*` clauses, update `workflow-locks`, `workflow-resume`, `workflow-worktrees` and `workflow-session-prompt`, retire zero-carrier Step 1 and Step 2 clauses (retaining `workflow-fid-title-file`), and refresh `## Local Instructions`. |
| `docs/testing.md` | Move the `runtime-resolved` rule from Step 2 (Worktree Setup) to Step 1's `workflows start`, and update the rows for `workflows.test.ts`, `status.test.ts`, `worktrees.test.ts` and `language-server-switch.test.ts` that describe `workflows start`, `status resume`, `worktrees setup` and `worktrees serena-check`. |
| `docs/observability.md` | Say that Step 1's `workflows start` records the `runtime-resolved` row, not Step 2 (Worktree Setup), and record the `[bkit-workflows]` diagnostics of `bkit workflows start` (unwired tracker notice, corrupt `start-state.json` reset, outdated-bkit / long-branch advisories, lock/blocker refusals, and the failed part of a setup). |
| `docs/capabilities.md` | Refresh the capability register (and `DETAILS.md` if its embedded graph block changes) via `bkit-graphify.sh` (`build` + `register` + `pnpm bkit:graph:check` when `graphify` is installed) so module symbol counts and dependency edges stay in sync with CI and `.husky/pre-push`. |

## Rollback Strategy

Code-only — `git revert` sufficient. (Reverting the merge commit restores `workflows.ts`, the five `.bkit/core/workflows/bkit-*.md` sources, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `dist/`, and rendered host mirrors together; transient `{SESSION_DIR}/start-state.json` files live in untracked `bkit-outbox/sessions/` and age out automatically.)

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Rework `bkit workflows start` with prompt resolution, the `{SESSION_DIR}/start-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build`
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

- [x] **TASK 2:** Extend `bkit workflows start` to `debug` and `ship` start modes, multi-turn `ask` chaining, lock cleanup, and uniform text/JSON output parity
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
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors` fails on `workflows start` losing `prompt.md` modifiers across `issue-ambiguous` then `branch-select` `ask` turns or leaving `.lock` behind when a non-7 `worktrees setup` or `fids design` fails
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start emits uniform held-value keys in text and json across all five workflows` fails on workflow-specific keys missing or diverging between default text output and `--json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags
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

- [x] **TASK 4:** Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits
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

- [x] **TASK 5:** Sync CLI/workflow/provider/testing/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows start` CLI execution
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** The owner picks branch B in the branch question, and the start still resolves the feature and issue from the branch named first in the prompt, so ship lands branch B under another feature's record or ships the branch that was not picked
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:776` · **Round:** 1
  - **DONE WHEN:** Once `state.branch` is set from an answer, it replaces every branch name of the prompt when the issue, the feature id and the month are resolved, while `prompt.md` and its modifiers stay as they are. The run, its worktree, its labels and its comment belong to the picked branch's feature.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch under its own feature and issue` fails on `fid` 101-export and a comment on #101 after the answer `B` picks feat/102-import
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch when the other branch of the issue has a worktree` fails on `shipBranch` feat/101-export after the answer picks feat/101-other
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes the feature id from the answered branch when the prompt names a missing feature` fails on exit 3 for `#101 branch=feat/nope` answered with feat/101-real, and for `#101 #102 branch=feat/nope` answered with the issue and then the branch
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start opens the run of the answered branch, not of the missing one the prompt names` fails on `fid` 101-nope for `#101 branch=feat/101-nope` answered with feat/101-real

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `/bkit-ship #101 branch=claude/fix-export` ships `feat/101-export` without a word, because the feature's worktree already exists on that other branch
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1020` · **Round:** 1
  - **DONE WHEN:** A ship whose prompt or answer names a branch never returns `go` with a different `shipBranch`: it exits 3 before the run opens, names both branches in `reason`, releases its lock and leaves the existing worktree as it was.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses to ship a named branch when the feature's worktree is on another branch` fails on `route` go with `shipBranch` feat/101-export

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** The owner answers ship's branch question with the option's own text, and the start reads it as a branch called "Use", exits 3 into the Failure Path, and keeps the bad answer so a corrected one fails too
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:739` · **Round:** 1
  - **DONE WHEN:** The letter forms and the text of an option pick that option, Stop included, and a reply that contains one existing branch name picks that branch. An answer that names no existing branch does not stay in `start-state.json`, so a corrected answer in the same session is read. A missing branch that the prompt itself names still exits 3 in ship. **Replaced (manager, 2027-01-01):** the part "a reply that contains one existing branch name picks that branch" no longer holds. An answer picks a branch only when it is an option letter alone, a letter with that option's text, an option's own text, or one branch name alone, also as `branch=name` or after `use` or `use branch`. Any other reply that contains an existing branch name gets the same question again. An answer that the start refuses, such as `dev`, does not stay in `start-state.json` either.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads an option's own text and letter forms as that branch option` fails on exit 3 for `Use branch feat/101-two`, `Q1: B` and `B.`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops on the full Stop option of the branch question` fails on exit 3 `branch Stop does not exist`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships after a mistyped branch answer is corrected in the same session` fails on a second exit 3 for the corrected name

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** On a Linear or Jira repo the owner answers the issue question with `#1004`, as the question suggests, and the session is stuck on an issue id that can never resolve
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:746` · **Round:** 1
  - **DONE WHEN:** With Linear or Jira, a reply without a valid key is not saved and the issue question is asked again. A later answer in the same session replaces an issue that came from an earlier answer and could not be read.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when a Linear or Jira reply is a bare number` fails on exit 80 with `start-state.json` holding issue `1004`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes a corrected issue answer after the first could not be read` fails on `start-state.json` still holding issue `999` after the answer `#101`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** The owner answers "not #101 but #102", and the run starts on #101
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:744` · **Round:** 1
  - **DONE WHEN:** A reply that names more than one issue picks none: the start asks the issue question again, and takes no lock and writes nothing to the tracker.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the issue reply names two issues` fails on `route` go with `issueId` 101 for the reply `not #101 but #102`

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** `/bkit-ship #101 main` (or `dev`, or any branch name without a slash) drops the named branch without a word, and ship goes on to merge another branch
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:797` · **Round:** 1
  - **DONE WHEN:** for `ship` only, a prompt word that is exactly `dev` or `main` ends in `route: "stop"` with the refusal message and no lock left, and a word without a slash that is an existing local or `origin` branch is used as the named branch, or asked about when the prompt names more than one. A word that only names the merge target (`/bkit-ship #101 to dev`) does not stop the run. `debug` reads its prompt as it does now. **Replaced (manager, 2027-01-01):** the part on a word without a slash that is an existing branch now reads: after `to`, `into` or `onto` it is the merge target and is ignored, whatever its name is. When it is the reference of the run's own issue, it is the issue. Ship uses it without a question only when the prompt holds nothing else than the command, issue references, `key=value` options and the word `branch`. In every other prompt ship asks which branch is meant. **Replaced by Q146 A (owner, 2 January 2027):** every promise on a word that names only the merge target and on a branch name inside a sentence. See TASK 19.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=` fails on `/bkit-ship #101 main` returning `route: "go"` with `shipBranch` = the feature branch instead of `stop`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships an existing branch the prompt names without a slash` fails on `/bkit-ship #101 hotfix-login` returning `shipBranch` = `feat/101-export-csv-report` instead of `hotfix-login`

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** The owner answers the issue question with "not #101, use #102", and the run starts on #101, the issue the owner ruled out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:744` · **Round:** 1
  - **DONE WHEN:** an answer picks an issue only when it is a single option letter, a letter with its option text (`A) Use #101 ...`), or one issue reference standing alone or after `use`. Any other reply that names an issue (`not #101, use #102`, `B, not #101`, `not #101`) saves no issue and returns the same question with `route: "ask"`. `stop` and `continue` work as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the answer names more than one issue` fails on `.answer("not #101, use #102")` returning `route: "go"` with `issueId` `"101"` instead of `ask` with no lock
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start does not take the issue an answer rules out` fails on `.answer("B, not #101")` returning `issueId` `"101"`

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** From a checkout on `feat/101-export`, the owner picks `claude/b` in ship's branch question (or writes `/bkit-ship hotfix-login`), and the start ships that branch as feature 101-export and writes the ship labels and comment to #101
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:990` · **Round:** 2
  - **DONE WHEN:** A ship or debug whose prompt or answer names a branch takes neither its issue nor its feature id from the session's checkout when that checkout is on a different branch. Without an issue in the prompt and without a feature in the branch name, the run is issue-less under a feature id of its own, and nothing is written to the checkout's issue. Without a named branch, both still use the checkout's branch. The FID sentence of `.bkit/workflows.md` says the same.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch outside the feature of the session's checkout` fails on `fid` 101-export, `issueId` 101 and a comment on #101 after the answer `B` picks claude/b in a checkout on feat/101-export
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch the prompt names outside the feature of the session's checkout` fails on `issueId` 101 for `/bkit-ship hotfix-login` in a checkout on feat/101-export

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** The owner writes ``/bkit-ship #101 `claude/fix-login` `` (or the name with a full stop, comma or brackets), and ship drops the named branch without a word and goes on to merge `feat/101-export-csv-report`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:780` · **Round:** 2
  - **DONE WHEN:** In a ship prompt, a word with a `/` that is an existing local or `origin` branch once its quotes, backticks, brackets, emphasis and end punctuation are removed, also when it is written as `origin/{branch}`, counts as that branch, exactly as the bare name does now. Ship never returns `go` for another branch without a question. `debug` and `branches parse` read their prompts as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a wrapped or punctuated branch name with a slash` fails on `shipBranch` feat/101-export-csv-report for `` `claude/fix-login` ``, `claude/fix-login.` and `origin/claude/fix-login`

<!-- bkit:task 14 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** The owner writes `/bkit-ship #101 to release/2.0`, naming the merge target, and ship goes on to merge the branch `release/2.0` itself
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:768` · **Round:** 2
  - **DONE WHEN:** Decided by the owner (2027-01-01, decision 4) and detailed by the manager: ship reads every existing branch name by one rule, with or without a `/`. Each word is cleaned once of quotes, backticks, brackets, emphasis, end punctuation and a leading `origin/`. After `to`, `into` or `onto` (also with `the`) the name is the merge target and never shipped without a question. Directly after `not` it is never shipped without the branch question. One difference stays: in a sentence, a name without a `/` can be an ordinary word, so ship asks, and a name with a `/` is clear and is used. When the whole word `switch`, `change` or `set` stands anywhere before the `to`, `into` or `onto`, ship asks the branch question and offers the named branch and the feature branch, with and without a `/` and with and without an issue (manager's directed fix, 2027-01-02; the owner's answer Q132 A covers `switch to claude/fix-login`). `dev` and `main` stay a plain merge target there, so `ship the CSV change to dev` ships the feature branch without a question. A merge target with its `to`, `into` or `onto` counts as plain prompt text, so `hotfix-login to dev` ships `hotfix-login` without a question. `branch={name}` and `debug` stay as they are. **Replaced by Q146 A (owner, 2 January 2027):** this task's whole promise; ship asks for each of these prompts. See TASK 19.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash` fails on `shipBranch` release/2.0 for `/bkit-ship #101 to release/2.0`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a branch word after switch, change or set` fails on `/bkit-ship #101 switch to hotfix-login` and `/bkit-ship #101 set the branch to hotfix-login` returning `route: "go"` with the feature branch, and on `/bkit-ship switch to hotfix-login` starting a new feature, and on `/bkit-ship #101 switch to claude/fix-login` shipping `claude/fix-login` without a question, instead of `askKind: "branch-select"`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch word next to a merge target` fails on `/bkit-ship hotfix-login to dev` and `/bkit-ship #101 hotfix-login to main` returning `askKind: "branch-select"` instead of `shipBranch` = `hotfix-login`

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `/bkit-ship #101 to release/1.0` ships `release/1.0` into `dev` without a question, although the prompt names it only as the merge target
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:781` · **Round:** 2
  - **DONE WHEN:** in a ship prompt, an existing branch with a `/` that stands after `to`, `into` or `onto` (also with `the`) is the merge target and is never the shipped branch, as for a name without a `/`. One that stands directly after `not` is never shipped without the branch question. `branch={name}`, a prompt that only lists references and branch names, and `debug` work as they do now. **Replaced by Q146 A (owner, 2 January 2027):** the promise that a merge target is ignored; ship asks for it. See TASK 19.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name` fails on `/bkit-ship #101 to release/1.0` and `/bkit-ship #101 into release/1.0` returning `shipBranch` = `release/1.0` instead of `feat/101-export-csv-report`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when the prompt rules out a branch with a slash in its name` fails on `/bkit-ship #101 not claude/fix-export` returning `route: "go"` with `shipBranch` = `claude/fix-export` instead of `askKind: "branch-select"`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** A ship prompt names `claude/fix-export` in backticks, with end punctuation or as `origin/hotfix-login`, the name is dropped without a word, and ship goes on to merge the feature branch instead
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:780` · **Round:** 2
  - **DONE WHEN:** in a ship prompt, a word that is an existing branch with a `/` once its quotes, backticks, brackets and end punctuation are removed names that branch. `origin/{name}` names the branch `{name}` when `origin` has it, and `origin/dev` and `origin/main` stop the run as `dev` and `main` do. A quoted `branch={name}` reads as `branch={name}`. `debug` reads its prompt as it does now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch with a slash named in quotes or with end punctuation` fails on `/bkit-ship #101 claude/fix-export.` and on the name in backticks returning `shipBranch` = `feat/101-export-csv-report` instead of `claude/fix-export`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads origin/ before a branch name as that branch` fails on `/bkit-ship #101 origin/hotfix-login` returning `shipBranch` = `feat/101-export-csv-report` instead of `hotfix-login`

<!-- bkit:task 18 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** With Linear read through MCP, the owner's first branch is refused after its issue was read, the owner picks the branch of another issue, and every further start exits 80 although the issue files it asks for are there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1046` · **Round:** 2
  - **DONE WHEN:** After an exit 80 for an issue, the next start in that session uses the issue files written since then for that issue, also when an earlier issue of the session was read before. Files of the earlier issue are still not used for the new one.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read` fails on a second exit 80 for ENG-102 after its files were written

<!-- bkit:task 15 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 3 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Ship tries to understand a sentence, so a form it does not know drops the named branch without a word, and ship goes on to merge another branch. One rule replaces the word rules (Q146 A, owner, 2 January 2027)
      **Severity:** HIGH · **Class:** architectural · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:843` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: one reader of the words of a ship prompt in place of `MERGE_TARGET`, `SWITCH_WORD`, `PLAIN_PROMPT_WORD`, `promptWords` and `shipPromptBranches`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/fids.ts`: the text that each issue reference of a prompt spans
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Branch eligibility and the close note `Branch eligibility`
  - **DONE WHEN:** Ship starts without a question only when it knows every word of its prompt. Known are: the command (`/bkit-ship`, `$bkit-ship`); an issue reference in any form the issue parser reads, with all words inside it; a feature id (`feat/{FID}` or a bare word, each with a log folder or a branch `feat/{FID}`, or a `docs/plans/` path); an existing branch, with the wrapping, end punctuation and `origin/` that are removed today; and `branch={name}` or `--branch={name}` in any letter case, with one meaning. `workflows start` reads no other `key=value` for ship, so any other one is unknown. Every other word gives the branch question, which offers the existing branches the prompt names and then those of the issue, never `dev` or `main`. Without an unknown word, `dev` or `main` stops the run, more than one branch asks, and `branch=` with a missing name exits 3. The code holds no list of words with a meaning, and the engine files this group changes are shorter together than before. `debug` reads its prompt as it does now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=` fails on `/bkit-ship #101 to dev` returning `route: "go"` instead of `askKind: "branch-select"` — TASK 11's test, taken over because this task changes that part of it
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash` fails on its four prompts returning `route: "go"` instead of the branch question — TASK 16's test, taken over
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch word next to a merge target` fails on its five prompts returning `route: "go"` instead of the branch question — TASK 16's test, taken over
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name` fails on its four prompts returning `route: "go"` instead of the branch question — TASK 17's test, taken over
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads \`branch\` between \`to\` and a merge target` fails on its first two prompts starting the run instead of giving the branch question
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when a ship prompt names a merge target` fails on the twelve prompts of the three tests `ships the feature branch for`, `ignores a merge target that is not dev or main` and `keeps the merge target in` returning `route: "go"`; it replaces those three
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when a merge target follows the branch to ship` fails on the seven prompts with `to` of the test `ships the branch … names` returning `route: "go"`; the three prompts without `to` stay in that test
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a merge target at the end of a sentence` fails on the ten prompts of the test `reads a merge target after to` returning `route: "go"`; it replaces that test
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a word that ship does not know` fails on `/bkit-ship #101 claude/fix-logn`, `#101 branch:claude/fix-export`, `#101 https://github.com/o/r/tree/claude/fix-export`, `#101 please` and `#101 publish=true` returning `route: "go"` with `shipBranch` feat/101-export-csv-report
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships without a question when it knows every word of the prompt` fails on `/bkit-ship #101 --branch=claude/fix-export` and `#101 Branch=claude/fix-export` shipping feat/101-export-csv-report; it also holds the forms that must keep starting without a question, `/bkit-ship {FID} {REF}` of `/bkit-auto` among them

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** The owner names a branch that another machine or a cloud session pushed and this checkout has never fetched, and ship does not find it
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:843` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the branch names of `origin`, read with one `git ls-remote --heads` and a time limit
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: the lookup of a name that is unknown here
  - **DEPENDS ON:** 19
  - **DONE WHEN:** For ship, a name that is unknown here is looked up on `origin`, at most once per start. A branch that exists there is fetched, that one branch only, and the start goes on with it. This holds for a word of the prompt, for `branch=`, for an answer to the branch question, and for the `feat/{ISSUE_ID}-` branches that the question about another issue's checkout offers. When `origin` cannot be read, a word that is unknown here asks, `branch=` included, and is never dropped.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch of origin that this checkout never fetched` fails on `shipBranch` feat/101-export-csv-report for `/bkit-ship #101 claude/fix-login`, and on exit 3 for `#101 branch=claude/fix-login`, after a second clone pushed claude/fix-login
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses dev, main and a missing branch after --branch=` fails on `/bkit-ship #101 --branch=main` returning `route: "go"` instead of `"stop"`, and on `#101 --branch=nope/none` returning exit 0 instead of 3
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes an answer that names a branch only origin has` fails on exit 3 for an answer that names a branch pushed by a second clone
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start offers the branches of the issue that only origin has` fails on a question with no `feat/102-` branch, after a second clone pushed feat/102-import and the checkout is on feat/101-export-csv-report
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when origin cannot be read` fails on `/bkit-ship #101 claude/fix-login` returning something else than the branch question while the `origin` remote points to a missing folder

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `/bkit-ship 102-import` or `/bkit-debug 102-import` from the checkout of `feat/101-export` works on #101 when the log folder of 102 is only on its own branch
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/fids.ts:443` · **Round:** 3
  - **UPDATE:** `namedFid` in `.bkit/core/engine/commands/workflow/fids.ts`: a bare word that starts with an issue id also names a feature when `feat/{word}` exists
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: the question about the checkout of another issue
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: rule 1 of § FID generation, and the sentences on the checkout of another issue
  - **DEPENDS ON:** 20
  - **DONE WHEN:** A bare word that starts with an issue id names the feature when it has a log folder, or when `feat/{word}` exists here or on `origin`. Rule 1 of § FID generation says the same. The question about the checkout of another issue says that the checkout's own branch cannot be chosen here. Both places in `.bkit/core/.bkit/workflows.md` say that this question comes only for another issue with the same project key. The deferral `1004-workflows-one-start-stale-issue-facts-after-other-answer`, which TASK 15 fixed, is closed with a new row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start works on the feature a bare feature id names when only its branch exists` fails on `/bkit-ship 102-import` and `/bkit-debug 102-import` working on 101-export from the checkout of feat/101-export, with feat/102-import here and only on `origin`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start says that the branch of the checkout cannot be chosen for another issue` fails on the question for `/bkit-ship #102` in the checkout of #101 not saying so

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** Ship asks at every start inside a manager's brief and through `/bkit-auto ship`, because Step 1 writes the whole session prompt and not only ship's own command (manager, 2 January 2027, part of TASK 19, which is at its limit of 10 tests)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:160` · **Round:** 3
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the sentence of Step 1 that writes `prompt.md`
  - **UPDATE:** `.bkit/instructions.md`: a wording of its own for ship; the other four workflows keep the shared clause
  - **DEPENDS ON:** 19
  - **DONE WHEN:** The sentence tells the agent to write the `/bkit-ship` command with all its arguments word for word, without the text around it (a manager's brief, the `/bkit-auto` command). It stays one sentence and adds no word to the total that `pnpm bkit:text:ceiling check` counts. The sentence of design, plan, build and debug does not change. `/bkit-ship #101`, `/bkit-ship 101 feat/101-name` and `/bkit-ship {FID} {REF}` start without a question; a bare number counts as known only when it is the issue of a feature id that the prompt names.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship writes the session prompt to a file and passes it to \`workflows start\`` fails on ship's Step 1 telling the agent to write the whole session prompt

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `/bkit-ship 101` asks for a branch, while the other four workflows ask for the issue as `#101` ("Q154 B", owner, 2 January 2027: one exception to Q146 A)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1046` · **Round:** 3
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: one case before the branch question, with the issue question that exists already
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Branch eligibility; the sentence **Bare number** stays as it is
  - **DEPENDS ON:** 19
  - **DONE WHEN:** When a bare number is the only thing that the prompt names, ship asks for the issue with the `Action needed — Issue reference` question, from every checkout, and the answer `#101` starts the run on that issue. A bare number beside any other word, branch or issue gets the branch question, as now. Ship never starts on a bare number and never drops it. No second word rule is added, and the three engine files of this group stay shorter together than before the group. The test `every workflow's Step 1 slug and bare-number stops show the Action needed line` passes unchanged. One more test for each neighbour (`101 and 102`, `101 into dev`, `feat/x 101`) keeps the branch question; those three pass before the code too, so they are no planned tests.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks ship for the issue when a bare number is all that the prompt names` fails on `/bkit-ship 101` returning `askKind: "branch-select"` instead of `"issue-reference"`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the issue that answers a lone bare number` fails on the answer `#101` to `/bkit-ship 101` ending in exit 3 or a second question instead of `route: "go"` with issue 101

<!-- bkit:task 23 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Whole-plan check findings

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** After the branch question is answered, ship still reads a bare number as a feature id when a log folder has that number as its name (decision pause 5, Q2 "Fix now", manager, 2 January 2027; it carries out the owner's "Q154 B")
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1008`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: the text that `startFromPrompt` searches for a feature id (`namedFid`)
  - **DEPENDS ON:** 23
  - **DONE WHEN:** With a tracker, ship reads no bare number as a feature id, before and after the branch question is answered. With a log folder named `101`, each prompt below goes on exactly as it does without that folder. The rule has one place: the test for a bare number that `readShipPrompt` and the lone-number case use today is shared, and no second rule is added beside it. The three engine files `workflows.ts`, `worktrees.ts` and `fids.ts` stay shorter together than before group 6 (10186 lines). No workflow, prompt or protected file changes. One more test keeps each of these, with the log folder `101`: `GitHub issue: 101` still names the issue; the answer `feat/101` still gives the feature `101`; `feat/101` and a path under `docs/plans/` in the prompt still name their feature; `branch=101` still names the branch; a prompt without a tracker and the other four workflows do not change. Those pass before the code too, so they are no planned tests.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads no bare number as a feature id after the ship branch is answered` fails on `/bkit-ship 101 please`, answered with `claude/x`, starting with `fid` `101` from the log folder `101`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the issue named beside a bare number after the ship branch is answered` fails on `/bkit-ship #101 101` and `/bkit-ship #102 101`, answered with `claude/x`, ending in exit 3 with the log folder `101`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads no bare number as a feature id on a keyed tracker` fails on `/bkit-ship 101 please` in a Linear or Jira repository, answered with `claude/x`, taking `fid` `101` from the log folder `101`

<!-- bkit:task 24 end -->
<!-- bkit:group 7 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `node dist/cli.js help && node dist/cli.js workflows start --help`, `node dist/cli.js check`, and (when `graphify` is installed) `pnpm bkit:graph:check` pass.
- [ ] **Instruction & Ceiling Synchronization:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` pass.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` and `**/*.integration.test.ts`, and `pnpm bkit:check:dist` confirms `dist/` matches `.bkit/core/engine/`.
- [ ] **Unit (`workflows.test.ts`, standalone refactored CLI verbs, conventions/omit/cli-doc audits, and workflow/render audits):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/fids.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/commands/workflow/runtime.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/audits/workflows/text-omit-audit.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/language-server-switch.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/catalog-parity.test.ts .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/commands/workflow/completeness.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/render/hosts.test.ts` passes using isolated temporary directories and git fixtures.
- [ ] **Integration (`workflows.integration.test.ts`, `workflow-lock-snippet.integration.test.ts` and the suites that open a run with `openRun`):** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/workflows.integration.test.ts .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts .bkit/core/engine/commands/workflow/tracker.integration.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` passes against freshly initialized temporary git repositories and built `dist/cli.js`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer checkout (`bkit install --claude --tracker=github`), create `{SESSION_DIR}/prompt.md` containing `/bkit-plan #1 #2`, run `node dist/cli.js workflows start --workflow=plan --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"`, confirm `route: ask` prints `**Q1 — Issue:**`, write `A` to `{SESSION_DIR}/owner-answer.md`, re-run with `--answer-file="{SESSION_DIR}/owner-answer.md"`, and inspect the printed held values (`route: go`), `.lock`, the folder named by `worktreePath` and its `status.jsonl`. Run the same command again and confirm `resumed: true` and a `resume.number` of 3 or more.
