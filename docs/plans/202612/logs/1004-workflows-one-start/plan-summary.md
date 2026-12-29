Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 2 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-v1-draft.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/related-deferrals.md`, `docs/plans/202612/logs/1004-workflows-one-start/related-failures.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-related-issues.md` |
| plan-review | CONCERNS | 13 | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-review-1.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-review-2.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-v2-reviewed.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1004-workflows-one-start/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-v1-draft.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1004-workflows-one-start/related-deferrals.md`, `docs/plans/202612/logs/1004-workflows-one-start/related-failures.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-review-1.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-review-2.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1004-workflows-one-start/plan-v2-reviewed.md`, `docs/plans/202612/logs/1004-workflows-one-start/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Ship worktree entry boundary:** When the ship workflow starts, should the new start command finish after preparing the feature worktree, outbox folder, labels, and session-deduped start comment (releasing the feature lock automatically if any setup check fails before the run log opens) so the workflow switches into that folder and opens the run log in the next sub-step, or should the start command also open the ship run log itself?
  - A) Keep switching folders and opening the ship run log as a separate zero-condition sub-step — keeps run-log opening identical across all five workflows, deduplicates the start comment per session rather than against an unopened log file, and respects that a child command cannot change the caller's working directory
  - B) Open the ship run log inside the start command — removes one zero-condition command block from ship, but makes the start command open a run log for ship alone while the other four workflows open theirs in the worktree setup step
  - Recommended: A) Keep switching folders and opening the ship run log as a separate zero-condition sub-step — a child process cannot change its parent shell's directory anyway, session-level comment deduplication avoids reading a prior run's log, and keeping run-log opening separate leaves a uniform seam for the upcoming Step 2 preparation work
  - Default if unanswered: the plan assumes A
- **Assumption:** Existing standalone `bkit repo info`, `bkit fids parse|resolve|design`, `bkit branches parse`, `bkit issues fetch|blocked-by|labels|comment`, `bkit locks acquire|release`, `bkit prs probe`, and `bkit status route` verbs stay intact and share internal helpers with `bkit workflows begin` → if any existing verb were removed or changed incompatibly, `/bkit-auto`, `.bkit/router.md`, `bkit-cloud.yml`, and manual CLI callers would break.
- **Assumption:** `bkit workflows begin` calls `fids.ts`'s `freeFid` / `resolve` logic directly and emits `noIssueWarning` verbatim when a wired tracker runs issue-less → if it minted FIDs separately or omitted `noIssueWarning`, [#981 — Design: a stop between close and land loses the finished run](https://github.com/cbartens/bkit/issues/981)'s unlanded-close continuation and Close Workflow `--warning` display would regress.
- **Assumption:** Updating `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` directly alongside shrinking `.bkit/core/workflows/*.md` is expected → if `workflows.ceiling` stayed at `56706`, `pnpm bkit:text:ceiling check` (`agent-text-ceiling.test.ts`) would fail on net word shrinkage.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1004
```

Or, to address the reasons first: `/bkit-plan #1004`
