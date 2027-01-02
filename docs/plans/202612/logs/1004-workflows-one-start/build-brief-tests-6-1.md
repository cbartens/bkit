# Brief: group 6 — Challenge round 3 findings (tests)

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
- `/bkit-ship` starts without a question only when it knows every word of its prompt. It asks about any other word, and it never drops one (Q146 A, owner, 2 January 2027).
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

## Where it fits

- Group 1: One `bkit workflows start`, Shared Step 1 Clauses, and Synced Catalogs — done
  - TASK 1: Rework `bkit workflows start` with prompt resolution, the `{SESSION_DIR}/start-state.json` `ask` state machine, and `stop` routes for `design`, `plan`, and `build` — done
  - TASK 2: Extend `bkit workflows start` to `debug` and `ship` start modes, multi-turn `ask` chaining, lock cleanup, and uniform text/JSON output parity — done
  - TASK 3: Prepare the worktree and open or resume the run inside `bkit workflows start` for all five workflows, and remove its old flags — done
  - TASK 4: Consolidate Steps 1 and 2 of the five workflow files into shared `.bkit/instructions.md` clauses, lower `bkit-text-ceiling.json`, and update render rules and workflow audits — done
  - TASK 5: Sync CLI/workflow/provider/testing/observability/capability documentation, rebuild `dist/`, re-render host mirrors, and verify end-to-end `workflows start` CLI execution — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: The owner picks branch B in the branch question, and the start still resolves the feature and issue from the branch named first in the prompt, so ship lands branch B under another feature's record or ships the branch that was not picked — done
  - TASK 7: `/bkit-ship #101 branch=claude/fix-export` ships `feat/101-export` without a word, because the feature's worktree already exists on that other branch — done
  - TASK 8: The owner answers ship's branch question with the option's own text, and the start reads it as a branch called "Use", exits 3 into the Failure Path, and keeps the bad answer so a corrected one fails too — done
  - TASK 9: On a Linear or Jira repo the owner answers the issue question with `#1004`, as the question suggests, and the session is stuck on an issue id that can never resolve — done
  - TASK 10: The owner answers "not #101 but #102", and the run starts on #101 — done
- Group 3: Challenge round 1 findings — done
  - TASK 11: `/bkit-ship #101 main` (or `dev`, or any branch name without a slash) drops the named branch without a word, and ship goes on to merge another branch — done
  - TASK 12: The owner answers the issue question with "not #101, use #102", and the run starts on #101, the issue the owner ruled out — done
- Group 4: Challenge round 2 findings — done
  - TASK 13: From a checkout on `feat/101-export`, the owner picks `claude/b` in ship's branch question (or writes `/bkit-ship hotfix-login`), and the start ships that branch as feature 101-export and writes the ship labels and comment to #101 — done
  - TASK 14: The owner writes ``/bkit-ship #101 `claude/fix-login` `` (or the name with a full stop, comma or brackets), and ship drops the named branch without a word and goes on to merge `feat/101-export-csv-report` — done
  - TASK 16: The owner writes `/bkit-ship #101 to release/2.0`, naming the merge target, and ship goes on to merge the branch `release/2.0` itself — done
  - TASK 17: `/bkit-ship #101 to release/1.0` ships `release/1.0` into `dev` without a question, although the prompt names it only as the merge target — done
  - TASK 18: A ship prompt names `claude/fix-export` in backticks, with end punctuation or as `origin/hotfix-login`, the name is dropped without a word, and ship goes on to merge the feature branch instead — done
- Group 5: Challenge round 2 findings — done
  - TASK 15: With Linear read through MCP, the owner's first branch is refused after its issue was read, the owner picks the branch of another issue, and every further start exits 80 although the issue files it asks for are there — done
- Group 6: Challenge round 3 findings — this group
  - TASK 19: Ship tries to understand a sentence, so a form it does not know drops the named branch without a word, and ship goes on to merge another branch. One rule replaces the word rules (Q146 A, owner, 2 January 2027) — open
  - TASK 20: The owner names a branch that another machine or a cloud session pushed and this checkout has never fetched, and ship does not find it — open
  - TASK 21: `/bkit-ship 102-import` or `/bkit-debug 102-import` from the checkout of `feat/101-export` works on #101 when the log folder of 102 is only on its own branch — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Ship tries to understand a sentence, so a form it does not know drops the named branch without a word, and ship goes on to merge another branch. One rule replaces the word rules (Q146 A, owner, 2 January 2027)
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

- [ ] **TASK 20:** The owner names a branch that another machine or a cloud session pushed and this checkout has never fetched, and ship does not find it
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

- [ ] **TASK 21:** `/bkit-ship 102-import` or `/bkit-debug 102-import` from the checkout of `feat/101-export` works on #101 when the log folder of 102 is only on its own branch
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
| `workflows start` chains two sequential Step 1 `ask` turns in `start-state.json` without mutating `prompt.md` and releases any newly acquired `lockToken` on post-lock fatal errors (non-`7` `worktrees setup`, `fids design`) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` preserves text and `--json` stdout schema parity (with no `textOmit`) across all held Step 1 keys for all five workflows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `workflows start` prepares the worktree, outbox, run row, runtime row and held paths for all five workflows, prints `languageServer` for the prepared worktree, still starts when the switch is refused, and an adopted checkout keeps its folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` resolves a rebase conflict itself and repeats the setup, and exits `3` with the lock released when the resolver refuses | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` releases the lock on a failure before the run is open, keeps it and prints `lockToken` / `file` / `worktreePath` after, reuses its token after an interruption, and stops when another run took the lock | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` on an `IN_PROGRESS` run writes no second run row and prints `resumed`, `openDecision` and the same `resume` values as `status resume`, never Step 1 or 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `workflows start` commits dirty tracked core ledgers of the main checkout before a design, plan or build worktree and pushes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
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

### Planned tests that already exist

- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads \`branch\` between \`to\` and a merge target` — exists at `.bkit/core/engine/commands/workflow/workflows.test.ts:11445`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=` — taken over from TASK 11; rewrite that test case so it fails until this task's code exists
- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash` — taken over from TASK 16; rewrite that test case so it fails until this task's code exists
- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch word next to a merge target` — taken over from TASK 16; rewrite that test case so it fails until this task's code exists
- TASK 19 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name` — taken over from TASK 17; rewrite that test case so it fails until this task's code exists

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
- This round carries out the owner's answer "Q146 A" (2 January 2027). Its order, word for word:

**1. The rule, for `/bkit-ship` prompts only.** Ship starts without a question only if it recognises EVERY word of the prompt. Recognised is:
- the command itself (`/bkit-ship`, `$bkit-ship`);
- an issue reference in any form that the issue parser already reads, all words inside that reference included (`issue #101`, `ENG-101`, an issue URL);
- a feature id: `feat/{FID}`, a `docs/plans/` path, or a bare word with a log folder or with a branch `feat/{word}`, here or on `origin`. `/bkit-auto` starts `/bkit-ship {FID} {REF}`, so that form must start without a question;
- an existing branch, with the quotes, brackets, end punctuation and `origin/` that are already peeled off today;
- `branch={name}` and `--branch={name}`, in any letter case, with one and the same meaning;
- a `key=value` option that the start command really reads for ship. Any other `key=value` is an unknown word.
Any other word gives the existing branch question. It offers the existing branches that the prompt names, then the branches of the issue, in today's order, never `dev` or `main`. So `to`, `into`, `onto`, `switch`, `not`, `and`, `please`, a mistyped name, `branch:x` and a `/tree/` URL all ask. `#101 to dev` asks too.
- Without an unknown word: `dev` or `main` named as the branch stops the run, more than one branch asks, and `branch=` with a missing name exits 3, all as today.
- A name that is unknown here is looked up on `origin` once per start (one `git ls-remote --heads`, with a time limit). If it exists there, fetch that one branch and go on. This holds for `branch=`, for an answer to the question, and for the `feat/{ISSUE_ID}-` branches that the question about another issue's checkout offers. If `origin` cannot be read, an unknown word asks. It is never dropped.
- Remove what the rule makes useless: `MERGE_TARGET`, `SWITCH_WORD`, and the target, aside and doubtful handling in `promptWords` and `shipPromptBranches`. The finished code must be shorter than today's. If you need a new word list, stop: that is the design the owner replaced.
- `debug` keeps its free text. The only change that also reaches `debug` is point 2.

**2.** `/bkit-ship 102-import` or `/bkit-debug 102-import` from the checkout of `feat/101-export` works on #101, when the log folder of 102 is only on its own branch. In `namedFid` also accept a bare word that starts with an issue id when `feat/{word}` exists here or on `origin`, and correct rule 1 in `.bkit/core/.bkit/workflows.md` § FID generation.

**3.** The question about a checkout of another issue says that the checkout's own branch cannot be chosen here. `.bkit/core/.bkit/workflows.md`, the close note `Branch eligibility` (near line 1586) and § Branch eligibility (near line 1812): the question comes only for another issue with the same project key. Rewrite the sentences on `to`, `switch` and `set` there to the new rule.

**Tests:** an existing test that expects ship to understand a sentence now expects the question. No prompt of theirs may disappear from the tests, and no other assertion changes. If the engine refuses a test edit, report its exact message and work around nothing.

- No conditionals inside test bodies (the lint refuses them). Do not change the body, name or constants of an existing planned test, except the tests that TASK 19 and TASK 20 name in their `TEST FIRST`. Put no git hooks setting and no global git setting in a script.
