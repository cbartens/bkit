<!-- bkit:anchor
baseSha: 028a97089c9bfe87fbcfb2003ff0e20e8aab2b8e
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->
Verdict: CONCERNS
<!-- verdict:end -->


# Design: Workflows: close and pull-request steps print their route

## Related Issues

- #997 — Workflows: five step routes move from prose into the engine (closed) — https://github.com/cbartens/bkit/issues/997
- #996 — Workflow wording: four steps say something the engine does not do (closed) — https://github.com/cbartens/bkit/issues/996
- #1003 — Ship: the merge gate prints the next step (open) — https://github.com/cbartens/bkit/issues/1003
- #1012 — Project goals audit (open) — https://github.com/cbartens/bkit/issues/1012
- #1017 — Workflows: engine prints rare-path sections and fallback calls (open) — https://github.com/cbartens/bkit/issues/1017

## Acceptance Scenario

Built from the input's `Draft Acceptance Scenario` (`DRAFT only`). Each changed part has a `Decisions` row (D2, D3, D13, D14, D16).

### Narrative

An orchestrator, whatever the model or host, reaches the close step of debug, plan, design or build, or the pull-request step at the start of ship. It runs one engine command, reads the `route` that command prints, and follows the line for that route, instead of reading dozens of `**If**` / `**Else**` lines and deciding for itself. The owner sees the same pauses, pushes, pull requests and results as today; a resumed run takes its route from the status log and the live pull request, not from what the agent remembers.

### Success Criteria

1. Debug Step 11, ship Step 2, plan Step 8, design Step 12 and build Step 16 (Held / Publish split and publish sub-steps 1-2) each route on a `route` value an engine command prints. Every value in each command's closed route list has a unit test. Every command that acts as well as routes has a re-run test (same inputs, same route, no second pull request, commit, comment or status row) and a stop-point test per write it makes (the command stops after that write, then a re-run reaches the same end state with no duplicate write).
2. Each of those five steps has fewer condition lines (`**If**` / `**Else if**` / `**Else**`) than at `138a8e9e1` and than on the rebased base the build starts from. A per-step ceiling row and a route-sync check in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` hold both. Each step ends with one **Any other route or exit** line, and the route-sync check requires it.
3. Every existing route, pause, limit and safety check stays. No step pushes where it does not push today, and the owner-answers round commits to local `dev` only. The red-run check in debug's CI waits (`conclusion` != `success` → **Failure Path**) and the selected-CI "wait ran out → **Failure Path**" route survive the wait fold, each with a unit test.
4. `checks/status-holes.ts` reads the new route-line notation as conditional, so the calls under a route line stay optional in the `completeness` row. A `deriveContract` unit test on each rewritten step proves it.
5. `pnpm bkit:gate:static-unit-integration` is green, `dist/` is rebuilt, the mirrors and the five render snapshots are re-rendered, the workflow word ceiling is lowered in the same change, and a dogfood close of each changed workflow runs on a scratch consumer, including one with `gh` missing and one resumed mid-close. `pnpm bkit:audit:status` runs over one pre-change and one post-change dogfood run, and its expected-step coverage does not shrink unexplained.
6. The work is one plan and one pull request, built in the order the owner confirms (Risks & Open Questions, build order), after #1137 lands.

### Key Edge Cases

- **Resume mid-close:** a debug or build close interrupted after its push re-runs the close probe and gets the same route, because the route comes from the live pull request and the status log. A ship run interrupted after `prs ensure` opened the pull request but before the CI wait re-runs `prs ensure`, finds the pull request, reads `openedPr` from the active run's status rows and still waits for CI and checks the verdict.
- **Stop mid-command:** `prs ensure` records `openedPr` before it opens the pull request, so a stop between the open and any later write still leaves the re-run treating the pull request as opened by this run. `workflows owner-answers` reprints the recorded route when a round row for the same invocation and the same checked content already exists, and it skips a comment it already posted and a commit with nothing left to commit.
- **No `gh` (exit 80):** each command prints the MCP call to make, exactly as today. The ship-entry facts file (`{OUTBOX}/ship-entry-facts.json`) and its `--facts-file` contract stay unchanged (Q4). The MCP check-run reading in ship Step 2 stays as prose. At `stage` = `open`, `prs ensure` has already recorded `openedPr` when it returns exit 80, as the ship prose does today (`case "$OPEN_EXIT" in 0 | 80)`).
- **Lock wait (exit 81):** an acting command that hits the tests lock, machine load or the git `index.lock` ends the turn and is re-run; the re-run test proves it opens no second pull request and writes no second row.
- **Answers after close, status log missing:** `status invocation --require-log` refuses a run-scope invocation whose `status.jsonl` does not exist, with its own exit code and a `[bkit-status]` line naming the missing path, so the round records nothing and a mistyped `--file` (exit 2) is never reported as a missing run. This replaces the `test -f` guards at `bkit-plan.md:530` and `bkit-design.md:630`.
- **Plan answers fail the plan check twice:** the engine counts the failed rounds of the current owner-answer batch (keyed on the invocation `status invocation` issued for it) from status rows and prints `route: report` on the second, so the agent no longer counts "the second exit 1". A later batch starts again at zero.
- **Cross-feature overlap:** #1137 rewrites plan/design Step 12 sub-step 8; #1000 deletes build Step 16's `exit 81` lines; #1013 rewrites debug Step 3 and the Loop Question; #1003 rewrites ship Steps 9-10 in the same file as ship Step 2; #983 rewrites auto Step 1; #1188 and #1153 change `status.ts`, `counters.ts`, `workflows.ts` and every workflow file. Ceilings are recorded against the rebased file.

### Process Sketch

- WHEN debug reaches close → THEN `prs probe --close=debug` prints `route` (`pr`, `open-pr`, `dev` or `main`), `pushMode` and `triggerPr`; the agent records `pushMode` with `status meta` as today, runs that route's push and pull-request lines, and `runs gate --head --branch --wait` waits for and judges the CI run, failing on a red waited run.
- WHEN build reaches close → THEN `prs probe --close=build --publish={PUBLISH}` prints `route` (`held`, `publish` or `refuse`); an open pull request already on the branch refuses the publish exactly as today, and `branches force-build` runs the migration scan itself.
- WHEN ship enters Verify PR → THEN `prs ensure --ship-entry` finds or opens the pull request, records one `ship-entry` row, and prints `route` (`continue`, `merged`, `debug` or `failure`) with `prNumber`, `state`, `opened`, `entryHead` and the check verdict.
- WHEN the owner answers open questions after a design or plan close → THEN `status invocation --require-log` refuses a missing status log, the agent records the decision rows and runs the update subagent, and `workflows owner-answers` checks the result, records a round row with the route, and prints `route` (`commit`, `refix` or `report`); on `commit` it posts the comment and commits the named paths on local `dev`, without pushing (Q3).
- WHEN a printed route is not one the step names → THEN the route-sync audit fails the gate before release, and at run time the step's **Any other route or exit** line sends it to **Failure Path** naming the printed value.

## Out of Scope

- **Debug Step 3 and the Loop Question routing (issue item 2).** #1013 owns it: its reviewed plan (`docs/plans/202612/1013-tests-workflows-engine-plan.md`) replaces the routing blocks and the `counters progress` pre-checks with `bkit loops next --workflow=debug`, per decision `1013-debug-test-routing-shares-loops-next`. The `REPEAT_TESTS` line goes with #1013's follow-up on the Step 6-7 strategy reads. Building it here too would rewrite the same lines twice. Needs owner confirmation (Risks & Open Questions, item 2 ownership).
- **Auto Step 1 `runs context` routing (issue item 6).** #983 owns the block: it adds `--issue`, fills `issueId` on exits 1, 7, 8, 9 and 80, and makes Step 1 hold the printed `issueId` before **Failure Path**. Under Q6 every exit already reaches **Failure Path** through the **Commands** clause (`bkit-auto.md:36`), so this design has no route left to add. Needs owner confirmation (Risks & Open Questions, auto Step 1 ownership).
- **The repeated tracker re-read and label-write block and its `done = false` MCP fallback** in build Step 16, debug Step 11 and the plan / design closes. It is shared by every workflow and is not close routing (Q5); deferred with a suggested follow-up issue.
- **The "six turns" poll count for a still-running selected CI workflow** (`bkit-debug.md:941`). The limit stays verbatim (Q6); moving the count into the engine needs a status row per poll, a new mechanism.
- **Replacing hand-written MCP facts files.** #1014 owns it ("No agent hand-writes a file the engine then parses"); #1003 owns the merge-gate facts files in ship Steps 9-10 (Q4).
- **Engine-printed exit-80 fallback calls.** #1017 owns them; every exit-80 MCP line in these steps stays as prose.
- **A stateless close driver for every workflow** (brainstorm 2 Approach C, brainstorm 3 Approach C): plan-sized; deferred as its own cycle.
- **An import-cycle gate for `commands/workflow/`.** The repo has no cycle checker (no madge or equivalent), and a gate that fails on a new cycle covers every engine module, not only the ones this design touches. This design avoids a new load-time cycle by its module layout (D19).
- **Widening the `engine-call` journal row** for every bkit command to carry the exit code and the printed route. It changes the dispatch seam (`ledgers/journal.ts`, `commands/lib.ts`), and the row holds flag names only on purpose. This design persists the route only on the rows its own acting commands write (D20).
- **Retry or backoff for transient `gh` errors in `prs probe`.** A `gh` error ends the run through **Failure Path** today, and Q6 keeps that.
- **Consumer-side log-drain alerting on the new stderr lines.** This design documents the new grep patterns in `docs/observability.md`; building consumer alerts on them is not part of it.
- **Route-frequency stats across workflows** (a `bkit stats` figure counting `failure`, `report`, `refuse` and exit 80 by stage). The rows this design writes carry `route`, so a later change can read them; changing `bkit stats` is not part of this design.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Debug and build close route (push mode, open / create / refuse pull request, CI wait kind) | `prs probe` and its `--ship-entry` mode (`.bkit/core/engine/commands/workflow/prs.ts:1145`, `probePr` at `:96`); `status route` `publish` (`publishRoute`, `status.ts:482-501`, which needs the session prompt text, so `publish` is not on disk) | `EXTEND` | Add a read-only `--close=debug\|build` mode to `prs probe`, the same way `--ship-entry` is a mode. Probe is already the read-only "what is the pull request state" verb (`use: "by-hand"`), and both close steps call it today (`bkit-debug.md:776`, `bkit-build.md:1411`). Build passes the `publish` value it already holds as `--publish`. |
| Build's migration scan → `FORCE_BUILD` | The scan inside the non-exported `scanDiffVerb` (`branches.ts:1783`); `branches force-build`, which already owns `FORCE_BUILD` | `ADAPT` | Move the scan into `branches force-build`, in the same module as the scan, so `prs.ts` gains no import of `branches.ts`. The diff from `origin/dev` is the same after the feature push. |
| Wait for and judge the CI run at a pushed head | `runs gate --wait` (only with `--squash-of`, `runs.ts:2392-2393`; wait body `:2552-2568`; flag `:3443-3448`), `waitFor` (`runs.ts:1983-2045`) | `EXTEND` | Accept `--head` with `--branch` and `--wait`, so each `runs wait --until=completed` + `runs gate` pair becomes one call. The wait path today never checks the waited run's conclusion, and `--capstone-only` ignores it by contract (`runs.ts:3440`), so the `--head` wait adds that check and a distinct "wait ran out" result (D15). The 1800 s budget (`shared/timeouts.ts:8`) and the exit-81 hand-back stay. `gh pr checks --watch` has no overall budget, so it does not replace the engine's wait loop. |
| Ship entry: find or open the pull request, then the CI verdict on a pull request it opened | `probePr` (`prs.ts:96`, incl. `--facts-file`), `openPrFor` (`prs.ts:366`), `pushBranch` with `mode: "plain"` (`branches.ts:1037`), `status meta --opened-pr` (`status.ts:535`, `:1154`, read by nothing today), `waitFor` (`runs.ts:1983`, not exported), `checksFor` (`prs.ts:870`) | `ADAPT` (`prs ensure --ship-entry`, a thin composition) | Nothing prints one route for this sequence. Extending `probe` would break its read-only contract. Extending `prs open` with a CI wait would change what `open` means for its callers (the build, debug and ship workflows, and `branches land` through `openPrFor`, `branches.ts:3395`). The composition exports `waitFor` and uses `pushBranch` instead of the non-exported `pushPlain`, and it lives in its own lazily loaded module (D19), so it duplicates no logic and adds no load-time cycle. |
| Refuse an owner-answers round when local `dev` lacks the run's status log | `status invocation` (`status.ts:788-1010`), which supports a missing file on purpose: `:916-930` walks up missing parent directories, and `:975` appends the `invocation` row only when the file exists | `EXTEND` | Add an opt-in `--require-log` flag that refuses a `--file` that does not exist. It removes both `test -f` guards and leaves every other caller's behaviour as it is (D7). |
| Owner-answers round after a plan / design close: copy the answers, check, count failed rounds, comment, commit locally | `checkPlanText` / `planExistence` (`tests.ts:1646`, `:1932`), `postCommentOnce` (`tracker.ts:1666`, dedupes on the body hash and the latest `engine-action` row), `commitBookkeeping` (`ledgers.ts:1342`), `counters rows` / `counters route` internals (`counters.ts:1058`, `:792`), decision `1008-owner-answers-comment-names-run-status-file` | `NEW` (`workflows owner-answers`) | No verb covers the round. `workflows close` deletes the session folder and writes telemetry, so it cannot be reused after close. `decisions apply` / `decisions record` / `decisions answers` settle a pause's decision file, not a summary's `## Open Questions`. The verb reuses the plan check, the once-only comment post, the bookkeeping commit with a path-limited commit, and the counters internals for D9's count. |
| Closed route list per command, checked against the workflow prose | `DECISION_ROUTES` (`step-table.ts:218`) and its test; `route` outputs of `locks acquire`, `workflows handover`, `prs merge --ship-retry` | `EXTEND` | Each route-printing command exports its closed list as data, as `DECISION_ROUTES` does. No shared helper module. |
| Per-step condition-line ceiling | The Decision Pause ceiling test and the `conditionLines` helper (`workflow-shape.test.ts:3776-3777`, `:3807`; counts `**If**` / `**Else**` only) | `EXTEND` | Add one table-driven test with a row per named step. |
| Which workflow calls are conditional in the `completeness` row | `branchLines` R1 in `checks/status-holes.ts:249-282`, read by `workflows close` (`workflows.ts:1661-1698`) and the next start's warning (`:1704-1725`) | `EXTEND` | R1 marks a call conditional only under an `**If**` / `**Else**` arm. Teach it the route-line notation (D18), or every call under a route line becomes "required" and each run records false evidence holes. |
| Debug Step 3 routing | `LOOPS` (`loops.ts`); `bkit loops next` planned by #1000 and extended by #1013 | — (out of scope) | Owned by #1013 (Out of Scope). |

## Architecture

The design keeps the current split: the workflow prose holds the sequence and the MCP fallbacks; the engine decides everything with one right answer. Each named step gets one engine call that prints a closed `route` value. Each command is either a pure reader or an action that is safe to re-run.

<!-- prettier-ignore -->
| Component | Kind | Where | Called by | Reuse verdict |
| --- | --- | --- | --- | --- |
| `prs probe --close=debug\|build` | Pure reader | `.bkit/core/engine/commands/workflow/prs.ts` | Debug Step 11 sub-step 1; build Step 16 before Held / Publish | `EXTEND` |
| `branches force-build` runs the migration scan | Acting (unchanged kind) | `branches.ts` | Build Step 16, the force-build call | `ADAPT` |
| `runs gate --head --branch --wait` | Waits and judges (read-only against GitHub) | `runs.ts` | Debug Step 11 sub-step 7 (dev push run, selected-CI verification) | `EXTEND` |
| `prs ensure --ship-entry` | Acting, idempotent | Verb spec in `prs.ts`; body in its own module, loaded with `await import()` when the verb runs (D19) | Ship Step 2 sub-steps 2-5 | `ADAPT` |
| `status invocation --require-log` | Pure reader that refuses on the flag | `status.ts` | Plan Step 8 / design Step 12 sub-step 8 only | `EXTEND` |
| `workflows owner-answers --workflow=plan\|design` | Acting, idempotent | `workflows.ts` | Plan Step 8 / design Step 12 sub-step 8, after the update subagent | `NEW` |
| Route lists `CLOSE_ROUTES`, `SHIP_ENTRY_ROUTES`, `OWNER_ANSWERS_ROUTES` | Exported data | beside each verb | The verbs' help `output:` lines and the audit | `EXTEND` (pattern of `DECISION_ROUTES`) |
| R1 reads the route-line notation | Engine check | `.bkit/core/engine/checks/status-holes.ts` (`branchLines`) | `workflows close` (`completeness` row) and the next start's incomplete-run warning | `EXTEND` |
| Route-sync check + per-step ceiling table | Audit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `pnpm bkit:gate:static-unit-integration` | `EXTEND` |

Boundaries and contracts:

- **Route contract.** A command that prints a route exits 0 whenever it prints one, and the route is one value of its exported list. Non-zero exits keep their shared meanings: 2 usage, 80 use the MCP fallback (the command prints the call to make), 81 end the turn and re-run, 10 foreign path. Because a route never rides on an exit code, the route and the exit code cannot disagree.
- **`route: failure` versus a non-zero exit.** `route: failure` means a fact the command read rules the run out (a base other than `dev`, missing or mismatched facts, pending, cancelled or unreadable checks). Any other non-zero exit (for example exit 4 on a `gh` error) means the command could not read or act. Both go to **Failure Path**. The **Failure Path** error text carries the printed `stage` and `reason`, or the command's stderr line.
- **Route-line notation.** A step routes on a printed value with one line per value, written `- **Route `<value>`** → <action>`, plus one closing `- **Any other route or exit** → **Failure Path** naming the printed `route` or exit code.` line. Route lines are lookups, not conditions, so `conditionLines` does not count them. `checks/status-holes.ts` R1 treats a route line exactly as it treats an `**If**` / `**Else**` arm: lines indented under it, the sub-steps it names and the `**Name:**` blocks it routes to are conditional (D18).
- **Every route print carries `reason`.** It is one line saying which fact decided. The `engine-call` journal row does not hold it: that row (`ledgers/journal.ts`, `EngineCallRow`) stores noun, verb and flag names only, with no values, exit code or output.
- **Which routes are persisted (D20).** The acting commands write `route` and `reason` into the rows they already write: the round row of `workflows owner-answers`, and one `ship-entry` row of `prs ensure`. `prs probe --close` stays a pure reader. The facts behind its route are already on disk: debug records `pushMode` with the existing `status meta --push-mode` line, `prs open --file` records the pull request a debug run opens, build's `publish` comes from `status route`, and `route: refuse` reaches **Failure Path** with its `reason` and `prNumber` in the error text.
- **Pure readers write nothing.** `prs probe --close` reads `status.jsonl`, the branch and the live pull request. On exit 80, the agent re-runs it with the MCP answer as a flag (`--mcp-pr=<number>|none`), and records the fallback with the existing `prs transport-row` line, as sub-step 1 does today. `prs probe` keeps `use: "by-hand"` (`lib.ts:292-296`).
- **Acting commands are re-runnable at every stop point.** Each write is listed below in the order the command makes it. The build adds one test per write that stops the command right after it, re-runs the command, and asserts the same route and no duplicate write.
  - `prs ensure --ship-entry`: (1) plain push; (2) `openedPr` meta, written before the open, so a stop after the open, or exit 80 at `stage` = `open`, still leaves the pull request marked as opened by this run; (3) the open; (4) `ship-merged-on-entry`, only when absent; (5) the `ship-entry` row, at most once per invocation and route. A re-run probes first and opens only when no pull request exists.
  - `workflows owner-answers`: (1) append each answer entry once; (2) on `commit` only, post the comment once through `postCommentOnce` (decision `1008-owner-answers-comment-names-run-status-file`, so its `engine-action` row lands in the round's commit); (3) the round row with `route`, `reason` and the hash of the checked content; (4) on `commit` only, the commit. A re-run that finds a round row for the same invocation and the same content hash reprints that row's route and writes no second row. A re-run on `commit` skips a comment already posted and skips the commit when the named paths have no change against `HEAD`.
  - Commit failure: a held git `index.lock` exits 81 (end the turn, re-run). Any other commit failure exits with a code in the verb's own range and one stable `[bkit-workflows] owner-answers commit failed: <first git stderr line>` line, which **Failure Path** reports.
- **Module layout (D19).** `branches.ts` and `runs.ts` import `prs.ts`, and `branchesCommand` reads `FORCE_BUILD` (defined at `prs.ts:328`) at module scope (`branches.ts:4119`, `:4154`). A static import of either module from `prs.ts` therefore throws at load when `prs.ts` loads first, as `prs.test.ts` loads it. `prs ensure`'s body lives in its own module that only the verb's `run` loads, with `await import()` (precedent: `issues.ts:883`). `prs probe --close=build` imports nothing new, because the migration scan stays in `branches`.
- **Security.** Pull request titles, bodies and labels are untrusted input. The commands print structured fields only, never the raw body. Subprocesses use `execFileSync` / non-throwing `spawnSync` with argument arrays (`docs/security.md` § Shell Injection). `workflows owner-answers` asserts the current branch is `dev`, stages the named files only, never `git add -A`, and commits with a pathspec (`git commit --only -- <paths>`), so another run's files staged in the shared checkout's index stay out of the owner-answers commit. Comment posting keeps the workflow-run proof rule (`docs/security.md` § Workflow comment ownership).
- **Host parity.** `runs gate --head --branch --wait` and the waits inside `prs ensure` keep the 1800 s budget and the exit-81 hand-back the existing waits use, so host-timeout exposure is unchanged. A host that still kills a call is recovered by re-running it, because both commands resume from the status log and the live pull request. All prose changes go through the six workflow sources, and the mirrors are re-rendered.

## Data Model

No ledger schema changes. No migration is needed: only agents read the old workflow wording (`.agents/rules.md` § Repo Authoring, **bkit migrations**).

Printed fields (`key: value` stdout, JSON with `--json`):

<!-- prettier-ignore -->
| Command | `route` values | Other printed fields |
| --- | --- | --- |
| `prs probe --close=debug` | `pr` (an open pull request exists), `open-pr` (feature branch, none open), `dev`, `main` | `pushMode` (`LOCAL` or `PR`, the values `status meta --push-mode` records today), `prOpen`, `prNumber`, `prUrl`, `triggerPr`, `ciWait` (`none`, `pr`, `dev-push`), `ciCheck` (`capstone`, `selected`), `reason` |
| `prs probe --close=build` | `held`, `publish`, `refuse` (an open pull request to `dev` already exists) | `prNumber` (the existing one on `refuse`), `reason` |
| `prs ensure --ship-entry` | `continue` (including a merged pull request with extra feature work, after it opens a new one), `merged` (→ Step 11), `debug` (a check concluded red → `/bkit-debug {FID}`), `failure` | `prNumber`, `prBase`, `state`, `opened`, `entryHead`, `checks` (`failed`, `cancelled`, verdict) when it opened the pull request, `stage` on exit 80 (`probe`, `open` or `checks`), `reason` |
| `workflows owner-answers` | `commit`, `refix` (invoke the update subagent with the printed check log), `report` (second failed check in this batch, or another check error: tell the user, commit nothing) | `round`, `log`, `committed` (commit SHA, or null when nothing was left to commit), `comment` (`posted`, `skipped`, or `fallback` with `commentFile` when the tracker needs the MCP route), `reason` |

`runs gate --head --branch --wait` adds one printed field, `waited` (`completed` or `expired`). A waited run whose conclusion is not `success` fails the gate even under `--capstone-only`. A wait that ran out prints `waited: expired` and exits with a code distinct from 11, so the selected-CI path still reaches **Failure Path** and the six-turn poll still runs only when the gate itself reports a run still going (exit 11). The plan names the code from the verb's own range. With `--squash-of`, `--wait` keeps today's behaviour.

Status rows (`docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`):

- **Read:** `openedPr` meta (folded for the active run only, as `status route` folds the other meta), `ship-merged-on-entry`, transport rows, the round rows of the current invocation.
- **Passed in, not read from disk:** build's `publish`. `publishRoute` (`status.ts:482-501`) needs the session prompt and the `runtime-resolved` row, so build passes the value `status route` printed as `--publish`.
- **Written by existing code paths, unchanged:** `ship-merged-on-entry` (now by `prs ensure`, at most once per run), `openedPr` meta (now by `prs ensure`, before the open), the fallback transport row (still by the agent's `prs transport-row` line).
- **New, engine-written:**
  - One row per owner-answers check round, written by `workflows owner-answers`: `{type, workflow, invocation, round, verdict, route, reason, contentHash, at}`. `round` counts this invocation's rows only.
  - One `ship-entry` row per invocation and route, written by `prs ensure`: `{type, workflow, invocation, route, reason, prNumber, opened, stage, at}`.
  - Their type and field names follow the status-row naming reference in #1193; the plan settles the exact names. Both register in `ENGINE_ROW_TYPES` (`ledgers/status.ts:575`) with an owner entry in `status row` (`status.ts:1255-1261`), and each gets its own `.bkit/jsonl.md` section, as `finding-check` rows have. They do not go in `CORE_ROW_KEYS` (`steps.ts:651`, the `steps done` extras-clash set) or § Directed status rows (hand-written owner and manager rows).

Exported data: `CLOSE_ROUTES`, `SHIP_ENTRY_ROUTES` and `OWNER_ANSWERS_ROUTES` are readonly records, keyed by route value, with a one-line doc comment per value, beside each verb.

## Components / Flows

**Debug Step 11 (item 1).**

1. `prs probe --close=debug --head={BRANCH} --file={STATUS} [--ci-selection-file]` replaces sub-step 1's eight-line `PR_OPEN` / `PUSH_MODE` ladder and sub-step 4's `TRIGGER_PR` ladder. On `dev` / `main` it does not call `gh`, matching "with no probe". On exit 80 the agent makes the printed MCP call, records the fallback with the existing `prs transport-row` line, and re-runs with `--mcp-pr`.
2. The close block, the No-leak Assertion, the HEAD-Subject Assertion, the `status meta --push-mode` record and the lock release order stay as they are. They consume the printed `pushMode`, `prOpen` and `prNumber`.
3. Push lines are chosen by route (`dev` versus the rest). The push's own exit routes (81, `skipped`, 8 / 10 / 11 / 20) stay because they report an action's result.
4. `route` = `open-pr` → sub-steps 5-6 unchanged (`prs open --existing=reuse`, trigger push).
5. CI wait: each `runs wait --until=completed` + result / conclusion check + `runs gate` group becomes one `runs gate --head="{...}" --branch="{...}" --wait` call (D15).
   - Dev push run (`--capstone-only`): exit 0 → hold `runId` / `runUrl` as today. A red waited run, a wait that ran out and any other non-zero exit → **Failure Path** naming the run, as today's `result` != `found` and `conclusion` != `success` lines do.
   - Selected-CI verification: exit 0 → hold `verifyingRunId` / `verifyingRunUrl`. Exit 11 (the selected workflow is still running after a completed configured-workflow wait) → the six-turn poll, as today. A red waited run, `waited: expired` and any other non-zero exit → **Failure Path**.
   - Exit 81 from the wait → end the turn and re-run, as the existing wait's hand-back does.
   - The "six turns" limit stays as written (Out of Scope).
6. Tracker, comment and final-return sub-steps 8-12 are unchanged.

**Build Step 16 (item 5).** One `prs probe --close=build --publish={PUBLISH} --file={STATUS}` call replaces the Held / Publish `**If**` / `**Else**` pair and publish sub-step 1 (existing pull request → refuse, incl. its MCP branch). Publish sub-step 2 (migration scan → `FORCE_BUILD`) moves into `branches force-build`, which runs the scan on the diff from `origin/dev`, forces the build only when the scan finds a migration path, and prints `forced: true|false` (D22). The force-build call in the chain then runs unconditionally, which removes its condition line. The rest of Step 16 is a linear close → push → release → open → force-build → dispatch chain whose remaining condition lines are MCP fallbacks (Q4), tracker `done = false` fallbacks (Out of Scope) and `exit 81` lines that #1000 deletes. The shape does not fit there, so no route command is added for it (Q5).

**Ship Step 2 (item 3).** Sub-step 2's `branches sync --reconcile-feature` block stays first, because its routes (exit 24 → Step 4) are not pull-request routes. Then one `prs ensure --ship-entry --head={SHIP_BRANCH} --base=dev --fid={FID} --title-file=... --file={STATUS} --owner-repo={OWNER_REPO}` call runs:

1. The probe (`--state=all`, open first, then merged). On exit 80 at `stage` = `probe`, the agent writes `{OUTBOX}/ship-entry-facts.json` exactly as today and re-runs with `--facts-file`. Missing or mismatched facts → `route: failure` before anything opens or merges.
2. When no pull request exists, or the merged one leaves extra feature work (probe exit 1 today): plain push, `openedPr` meta, open, re-probe, and the `PR_BASE` = `dev` assertion. On exit 80 at `stage` = `open`, `openedPr` is already recorded; the agent calls `create_pull_request` with the printed fields and re-runs.
3. On MERGED: writes `ship-merged-on-entry` if absent and prints `route: merged`.
4. Reads `entryHead`.
5. When it opened the pull request (this call or an earlier one, from the active run's `openedPr`): waits present (120 s budget) and completed (the 1800 s `TIMEOUTS.SHIP_CI_WAIT_TIMEOUT_S` budget, with the exit-81 hand-back), then reads the checks. A completed wait that runs out falls through to the check read, as today's `[ "$WAIT_EXIT" -le 1 ]` does. A red check → `route: debug`. Pending, cancelled or unreadable checks → `route: failure` with a `reason` naming them. On exit 80 at `stage` = `checks`, the agent reads the check runs through MCP with today's four lines and routes as today.
6. Writes the `ship-entry` row with the printed route and `reason`.

Sub-steps 6-7 (bookkeeping, **Confirm Assumed Items**) stay.

**Plan Step 8 and design Step 12, sub-step 8 (item 4).** Built on #1137's rewrite of the same sub-step.

1. `status invocation ... --require-log --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"` refuses a missing log with its own exit code and one `[bkit-status]` line naming the missing path. One route line replaces the `test -f` block: that exit code → tell the user that local `dev` does not hold the landed run, record nothing. Exit 2 stays a usage error.
2. Decision rows (`bkit ledgers append --invocation`), the answers file and the update subagent stay with the agent, because they need judgement or a model turn.
3. `workflows owner-answers --workflow=plan|design --fid={FID} --month={YYYYMM} --run={RUN} --invocation={INVOCATION} --answers-file="{OUTBOX}/{workflow}-answers.md" [--issue] [--decisions]` appends the entries to `{workflow}-answers-{RUN}.md` (creating the heading), runs `tests plan-check --existence=refuse` for plan, counts this invocation's failed rounds with the `counters` internals, and prints `route`. On `refix` the agent re-invokes `@bkit-plan-update` with the printed log and re-runs. On `commit` the command posts the Owner Answers comment through the status file, writes the round row, and commits the named paths with `docs({FID}): owner answers bkit [skip ci]`, in the write order and with the stop-point behaviour in Architecture. On `comment: fallback` the agent posts `commentFile` through the tracker MCP, as other tracker fallbacks do. It NEVER pushes (Q3).

**Audits.**

- A route-sync table in `workflow-shape.test.ts` asserts, per named step, that every value of the step's route list appears once as a route line, that every route line names a listed value, and that the step ends with the **Any other route or exit** line. A failure names the step, the command and the missing or extra value.
- The per-step ceiling rows (`conditionLines(section) < ceiling`) are set to the post-change count, and each is below both the `138a8e9e1` count and the rebased pre-change count. A comment on the ceiling table names the base commit each number was recorded on, and a failure names the step, its count, its ceiling and that commit.
- A `deriveContract` unit test per rewritten step asserts that every call under a route line is conditional (for build, every call in **Held close** and **Publish close** is `branch: true`).
- Each deleted prose assertion in `.bkit/core/engine/audits/` maps to its replacement engine unit test. The plan lists the mapping, so no safety invariant is dropped silently. The red-run pin `ci-dispatch-gate-alignment.test.ts:395-400` maps to the `runs gate --head --wait` red-conclusion test.

**Docs and indexes, in the same change.** `.bkit/core/.bkit/workflows.md` (each changed step names the command and its route list instead of retelling the routes), `.bkit/core/.bkit/cli.md` (new flags, outputs, exit codes and the "pure reader or re-runnable" rule), `docs/observability.md` (the two new row types with their correlation keys, invocation and round, and the grep patterns for the new `[bkit-prs]`, `[bkit-workflows]` and `[bkit-status]` stderr lines, in the existing `[bkit-comply]` style), the `.bkit/jsonl.md` sections for the new rows, shared clauses through `.bkit/instructions.md`, `dist/`, the mirrors, the five render snapshots `render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt`, and the workflow word ceiling record.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. One route-printing engine call per named step, on the noun the step already calls. Each is a pure reader or a re-runnable action, held to the prose by a route-sync audit (brainstorm 1 A + brainstorm 3 A, with brainstorm 2 A's single route vocabulary). | A shared stateful close router with a state file (brainstorm 1 B); a stateless close driver (brainstorm 2 C, brainstorm 3 C); fields plus prose trim only (brainstorm 1 C); six commands with no shared contract (brainstorm 2 B) | Step 2: decisions `981-unlanded-close-resume-and-land-exit-routing`, `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `1001-decisions-route-owns-pause-routing` and `842-ship-mcp-facts-use-engine-safety-decisions` all route from recorded facts through engine commands. The router precedent `1004-workflows-begin-one-step-1-command` is not on `dev`, and its `begin-state.json` would be a second resume source beside `status.jsonl` (against `958-…`). Step 1: a driver that re-encodes every close sequence makes Q6 ("every route kept verbatim") hard to prove. Step 5: fewer moving parts than a router; unlike fields-only, it moves the counts out of prose. |
| D2. Issue item 2 (debug Step 3, Loop Question, `counters progress`, `REPEAT_TESTS`) leaves this design; #1013 owns it. **Departs from Q1** ("all six items' workflow edits in one plan"). | Keep it via `status route --next` (brainstorm 1); keep it via `loops next` here (brainstorms 2 and 3) | Step 2: owner decision `1013-debug-test-routing-shares-loops-next` (newer than the issue text) puts this routing on `bkit loops next`, and #1013's reviewed plan already replaces exactly these lines (`bkit-debug.md:425-475`, `:140-147`). `status route --next` would be the second, debug-only router that decision rules out. Decision `1192-extend-counters-progress-and-steps-finish` rejects a new `loops` noun for #1192's tier work only; it does not withdraw `1000-loops-next-unifies-build-fix-loops`. Q1's reason ("otherwise we get divergence") is served: two plans rewriting debug Step 3 is the divergence. Owner confirms in Risks & Open Questions. |
| D3. Issue item 6 (auto Step 1 `runs context`) leaves this design; #983 owns the block. **Departs from Q1.** | Print a constant `route: failure-path` here (brainstorms 1 and 3); give exits their own destinations (brainstorm 2) | Step 1: Q6 (settled) forbids adding or changing a route, and every non-zero exit already reaches **Failure Path** through the **Commands** clause (`bkit-auto.md:36`), so the only edit left is a constant field. Step 2: decision `983-runs-context-issue-flag-and-ci-edit-approved` and #983's success criteria rewrite the same block (`--issue`, `issueId` on exits 1, 7, 8, 9 and 80, held before **Failure Path**). The issue's premise that these exits "have no route" is half right: they have no `Route:` list, but the header clause routes them. Owner confirms in Risks & Open Questions. |
| D4. Debug and build close use a read-only `--close=debug\|build` mode of `prs probe`. It writes nothing, even on the MCP re-run: the agent keeps the `prs transport-row` line. Build passes `publish` as `--publish`. | A new `prs route` verb (brainstorm 1); `status route` (status-log only); class the mode as acting and let it write the transport row, with a re-run test | Step 3: `.agents/rules.md` **Improve over duplicate**; `prs probe` already carries a mode for one workflow's entry (`--ship-entry`), and both close steps already call it. Pull-request state is live `gh` data the `prs` noun owns, which `status route` does not read. `prs probe` is `use: "by-hand"` (`lib.ts:292-296`: by-hand verbs read; workflow verbs write run state), so a writing mode would break the verb's contract. `publishRoute` needs the session prompt (`status.ts:482-501`), so the probe cannot read `publish` from disk. |
| D5. Ship Step 2 uses a new thin `prs ensure --ship-entry`; debug and build keep `prs open --existing=reuse` / `prs open`. | A shared `prs ensure --existing=fail\|reuse` for ship, debug and build (brainstorm 2); `prs probe --ship-entry --ensure` | Step 3: `probe` is read-only by contract, and `open` has engine callers (`branches land` via `openPrFor`). Step 1: in build Step 16 the existing-pull-request probe runs before close and push and the open runs after them, so one call there would reorder publishing (Q6); debug's open is already one call. The shared version would therefore save no lines and risk a behaviour change. Reuse verdict `ADAPT`: no candidate covers more than 80% of the sequence. |
| D6. The ship-entry facts file and its `--facts-file` contract stay unchanged; the MCP check-run lines stay as prose. | Fold MCP reads into new facts files | Q4 (assumed, followed): the files exist because the engine cannot reach MCP; replacing them is #1014's scope; #1003 owns the merge-gate facts files. |
| D7. The answers round is two engine touches around the subagent turn: `status invocation --require-log` (refusing a missing run log) before it, `workflows owner-answers` after it. The refusal is opt-in and has its own exit code and `[bkit-status]` line. | One command that applies, checks and lands (issue text, draft); `workflows answers --begin` / `--finish` (brainstorm 1); refuse a missing log for every caller; refuse with exit 2 | Step 3: `bkit-plan.md:542-554` puts a model turn (`@bkit-plan-update`) between recording and checking, and an engine command cannot span it. The issue names the root cause (`status invocation` does not refuse a missing file), and the flag fixes it where the round needs it, with no new `--begin` mode. Step 2: `status.ts:916-930` and `:975` support a missing file on purpose (no recorded rationale), so the opt-in flag keeps every other caller's behaviour. Step 5: an own exit code keeps a mistyped `--file` (exit 2) from being reported as a missing run. |
| D8. `workflows owner-answers` commits to local `dev` and never pushes. | Land on `origin/dev`, as the issue text says | Q3 (assumed, followed). Step 2: the current prose says "NEVER push", and #849 / #924 own any change to pushing. |
| D9. The engine counts failed plan-check rounds from status rows, keyed on the invocation `status invocation` issued for the owner-answer batch, and prints `route: report` on the second. It reuses the `counters rows` / `counters route` internals. | The agent counts "the second exit 1" (today); count over the whole run | Step 6, goal **Engine over agents**: a count has one right answer. Audit finding U11 in #1012 names this exact count. Step 1: a whole-run count would print `report` on the first failure of a later batch and drop the owner's answers, against Q6; a unit test covers batch 1 failing once then passing and batch 2 failing once (`refix`, not `report`). |
| D10. Build Step 16: the shape fits the Held / Publish split and publish sub-steps 1-2 only; the tracker re-read / label block is deferred with a suggested follow-up issue. | Apply a route command to all of Step 16; defer all of Step 16 | Q5 (assumed, followed). Step 3: in `bkit-build.md:1365-1547` the remaining condition lines are MCP fallbacks (Q4), tracker `done = false` fallbacks shared by every workflow, and `exit 81` lines #1000 deletes. |
| D11. A route prints with exit 0 and a value from an exported list; no shared route-printing helper module. | A shared helper that derives the exit code from the route (brainstorm 2) | Step 3: `locks acquire`, `workflows handover` and `prs merge --ship-retry` already print `route` this way, and `DECISION_ROUTES` is the precedent for an exported route table. Keeping routes off exit codes gives the helper's guarantee without a new module (step 5). |
| D12. Acting commands get a re-run unit test and a stop-point test per write, in the write order Architecture lists; every route print carries `reason`. | Trust idempotency by inspection; test only a repeat of a finished call | Step 6, goal **Checks over instructions**; the resume edge case is the draft's first. Step 1: the acting commands make writes that cannot be undone (a pull request, a comment, a commit on shared local `dev`), so a call that stopped halfway must be as safe to re-run as a finished one. |
| D13. Ceilings are recorded on the rebased pre-change file and set below both that count and the `138a8e9e1` count, with a route-sync check. **Changes draft Success Criterion 2**, which measured against `138a8e9e1` only. | Ceiling against `138a8e9e1` only | Step 3: #1188, #1137, #1000 and #1013 change these files before this build; a ceiling taken from the old commit could pass while the step grew. Precedent: the Decision Pause ceiling test (`workflow-shape.test.ts:3807`). |
| D14. **Changes the draft's Success Criterion 1, Narrative and Process Sketch:** five named steps (debug 11, ship 2, plan 8, design 12, build 16) instead of six; the debug Step 3 and auto lines are removed. | Keep the draft's six | Follows D2 and D3. |
| D15. Debug's CI waits fold into `runs gate --head --branch --wait`. With `--head`, the wait fails the gate on a waited run whose conclusion is not `success`, even under `--capstone-only`, and a wait that runs out prints `waited: expired` with an exit code distinct from 11. `--squash-of --wait` keeps today's behaviour. | Keep `runs wait` for these two calls; fold without the two checks | Step 1: a plain fold drops the red-run check (`bkit-debug.md:915`, pinned by `ci-dispatch-gate-alignment.test.ts:395-400`) and sends a selected-CI wait that ran out to the six-turn poll instead of **Failure Path** (`:935`, `:941`), both against Q6. Step 5 ties between the remaining two: keeping `runs wait` has fewer engine changes, the fold puts fewer lines before the agent. Step 6, goal **Fewer tokens**, picks the fold. The squash path is #1003's. |
| D16. **Changes draft Success Criterion 5:** "built after #1137" becomes "built in the order the owner confirms, after #1137", with the recommended order in Risks & Open Questions. | Keep "after #1137" only (Q2) | Q2 (assumed) still holds; the session message asks for the order against #983 and #1003, and #1000 deletes build Step 16 lines this design counts. Extending the order is a choice for the owner. |
| D17. One plan, one pull request. | Split per item | Q1 (settled). |
| D18. Route lines use the notation `- **Route `<value>`** → <action>`, closed by one **Any other route or exit** line; `checks/status-holes.ts` R1 treats a route line as it treats an `**If**` / `**Else**` arm, in the same change. | Keep `**If**` `route` = … lines; a different notation that R1 does not read | Step 3: `branchLines` (`status-holes.ts:249-282`) marks a call conditional only under an `**If**` / `**Else**` arm, and `workflows close` writes the `completeness` row from it (`workflows.ts:1661-1698`). A notation R1 does not read turns every call under a route line into a required call and records false evidence holes on every run. `**If**` route lines would keep the condition count the ceiling is meant to lower. |
| D19. `prs ensure`'s body lives in its own module, loaded with `await import()` from the verb's `run`; `waitFor` is exported from `runs.ts`; the migration scan stays in `branches`. | Move `FORCE_BUILD` and the other module-scope shared constants to a leaf module; static imports from `prs.ts` | Step 1: a static import of `branches.ts` or `runs.ts` from `prs.ts` throws at load, because `branchesCommand` reads `FORCE_BUILD` (`prs.ts:328`) at module scope (`branches.ts:4119`, `:4154`). Step 3: `issues.ts:883` already loads a sibling module lazily. Step 5: a leaf module removes this one load error but keeps a static cycle that the next module-scope read breaks again, with no cycle checker to catch it (Out of Scope); the lazy load leaves `prs.ts`'s load graph unchanged. |
| D20. The acting commands persist `route` and `reason` on the rows they write (the owner-answers round row, one `ship-entry` row); `prs probe --close` stays pure and relies on facts already on disk; the **Failure Path** error text carries `stage` and `reason`. | Widen the `engine-call` row for every command (Out of Scope); make `prs probe --close` write a deduplicated route row | Step 1: the draft's claim that the `engine-call` row records each route is wrong (`EngineCallRow` holds flag names only), so the widest-blast-radius routes left no durable record. Step 2: D4 keeps `probe` a by-hand reader. The probe's routes are derivable from rows that already exist (`pushMode`, the opened pull request, `publish`), and its only stopping route (`refuse`) reaches **Failure Path** with its `reason`. |
| D21. A resumed ship reads `openedPr` from the active run's rows, so it still waits for CI on a pull request this run opened. This is a deliberate change under Q6. | Keep the memory-only `SHIP_OPENED_PR` | Step 1: Q6 keeps the red-check route to `/bkit-debug`; with the memory-only value a resumed run can lose it and skip the CI check. `openedPr` is written today (`status.ts:535`) and read by nothing. Scoping the read to the active run keeps an earlier ship run's marker from making a later run wait. |
| D22. The migration scan moves into `branches force-build`, which forces the build only when the scan finds a migration path and prints `forced`. | Keep the scan in build prose; give `prs probe --close=build` a `forceBuild` field | Step 1: the probe cannot reach the non-exported `scanDiffVerb` (`branches.ts:1783`) without the load error in D19. Step 3: `branches force-build` already owns `FORCE_BUILD`, sits in the same module as the scan, and the diff from `origin/dev` is the same after the feature push. |
| D23. The owner-answers verb is `workflows owner-answers`. | `workflows answers` | Step 5: `decisions answers` already exists (`decisions.ts:1314`) and settles a pause's decision file; a distinct name keeps an agent from calling the wrong one. |

## Approaches Considered

<!-- prettier-ignore -->
| Approach | Verdict | Why |
| --- | --- | --- |
| Route verbs on the noun each step already calls (brainstorm 1 A) | `MERGED` | The base of D1; its `prs route` became a `prs probe` mode (D4) and its `status route --next` was dropped (D2). |
| Resume-safe route verbs: pure readers or idempotent actions, route-sync audit (brainstorm 3 A) | `KEPT` | It supplies the risk controls of D1, D11 and D12: re-run tests, `reason`, per-step tables, the audit. |
| Per-step route commands on one shared route contract (brainstorm 2 A) | `MERGED` | Its single `route` vocabulary is kept through existing conventions (D11); its shared `prs ensure` across three workflows was rejected (D5). |
| One shared close router with a state file (brainstorm 1 B) | `REJECTED` | Builds on the unbuilt `begin` precedent and adds a second resume source (D1). |
| Stateless close driver / re-entrant close state machine (brainstorm 2 C, brainstorm 3 C) | `REJECTED` | Largest blast radius; Q6 hard to prove; deferred as its own cycle. |
| Printed fields plus prose trim, no new verbs (brainstorm 1 C) | `REJECTED` | Leaves the plan-check count and ship's open → re-probe → assert loop in prose (goal **Engine over agents**). |
| Six commands with no shared contract (brainstorm 2 B) | `REJECTED` | Six output dialects; no drift check. |
| Route fields bolted onto each side-effect verb (brainstorm 3 B) | `MERGED` | `prs ensure` and `workflows owner-answers` do act and route, but only with B's own required mitigations: the re-run and stop-point tests and the route-sync audit. |

## Trade-offs Accepted

- **Route calls per step (D1):** gain one tested place per route, resume from facts not memory, and a gate that fails on drift. Sacrifice: fewer lines go than a close driver would remove, because MCP fallbacks, tracker fallbacks and push results stay as prose. Expected drops (the plan recounts): debug Step 11 about 20-25 of 56, ship Step 2 about 12 of 27, plan Step 8 about 6 of 18, design Step 12 about 3 of 14, build Step 16 about 9 of 37. These are well below the issue's "about 35 / 18 / 10 / 8" estimates.
- **Moving items 2 and 6 to #1013 and #983 (D2, D3):** gain no double rewrite of the same lines and no conflict with an owner decision. Sacrifice: #1005 alone no longer closes every bullet in its body, and #910 / #1014 also depend on #1013 and #983 landing for those two steps.
- **A `prs probe` mode instead of a new verb (D4):** gain fewer verbs and one home for pull-request reads. Sacrifice: `probe` carries a third output shape, documented per mode in `.bkit/cli.md`.
- **A new `prs ensure` (D5):** gain one call and one route for ship entry, with `probe` and `open` unchanged. Sacrifice: one more verb to document, kept thin by calling existing functions only.
- **A lazily loaded `prs ensure` body (D19):** gain no new load-time cycle and an unchanged load graph for `prs.ts`. Sacrifice: the verb's body sits in a second module, and a type error in it shows only when its own tests load it.
- **Two touches around the answers subagent (D7):** gain the refusal where the round needs it, with its own exit code. Sacrifice: the round is not one command, and a caller that wants the refusal must pass `--require-log`.
- **The wait fold with its own checks (D15):** gain one call per CI wait in debug. Sacrifice: `runs gate --wait` has two behaviours, `--head` (checks the waited run's conclusion) and `--squash-of` (today's), documented per mode in `.bkit/cli.md`.
- **Local-only commit for answers (D8):** gain no new push path and no overlap with #849 / #924. Sacrifice: the issue's "lands them on `origin/dev`" wording is not met; answers reach `origin/dev` with the next push, as today.
- **Ceilings on the rebased file (D13):** gain a ceiling that holds against the real base. Sacrifice: the plan cannot fix the numbers in advance; the build records them.

## Risks & Open Questions

- **Open question — who builds the debug test-round routing (issue item 2)?** #1013 already has a reviewed plan that rewrites the same debug lines (Step 3, the Loop Question and its `counters progress` checks) on top of #1000's `bkit loops next`, as the owner decided in `1013-debug-test-routing-shares-loops-next`. Keeping the item here means two plans rewrite one block. Moving it departs from Q1's "all six items in one plan" (D2).
  A) #1013 owns it; #1005 drops item 2 and records a deferral pointing at #1013 — no double work, matches the owner's decision; #1005 no longer covers every bullet of its body.
  B) #1005 keeps it and builds it on `loops next` after #1013 lands — one issue holds every close-route bullet; whatever #1013 leaves behind is redone or is a no-op.
  C) #1005 keeps it with `status route --next` as the issue text says — no wait on #1000; a second debug router against `1013-…`.
  Recommended: A — decided at Decision order step 2 by an active owner decision and #1013's reviewed plan.
  Default if unanswered: A.
- **Open question — who owns auto Step 1's `runs context` exit routing (issue item 6)?** Under Q6 these exits already go to **Failure Path** through the header **Commands** clause. #983 rewrites the same block so the failure comment can reach the issue. Moving it departs from Q1 (D3).
  A) #983 owns the block; #1005 drops item 6 — one change to `bkit-auto.md` Step 1, by the issue that also fixes the silent early failures.
  B) #1005 owns it and builds after #983 — #1005 adds a printed `route: failure-path` constant on top of #983; little value.
  C) #1005 owns it and #983 rebases onto it — #983's approved scope has to absorb a conflict in the same lines.
  Recommended: A — decided at Decision order step 1 (Q6 leaves no route to add) and step 2 (decision `983-runs-context-issue-flag-and-ci-edit-approved`).
  Default if unanswered: A.
- **Open question — who owns the ship facts-file fallback?** Ship has three hand-written MCP facts files: one at entry (Step 2) and two in the merge gate (Steps 9-10).
  A) #1005 keeps the Step 2 entry facts file unchanged inside `prs ensure`; #1003 owns the Steps 9-10 files (`runs gate --facts-file`, `prs merge --ship-retry`); #1014 owns replacing hand-written facts files everywhere — each block has one owner, and Q4 holds.
  B) #1005 also takes the Steps 9-10 facts handling — one issue for every ship facts file; collides with #1003's rewrite of those steps.
  C) #1005 replaces the Step 2 facts file now — removes one hand-written file early; departs from Q4 and takes #1014's scope.
  Recommended: A — decided at Decision order step 2 (Q4, `1003-ship-merge-gate-keeps-existing-routes`, #1014's success criteria).
  Default if unanswered: A.
- **Open question — in what order do #1137, #1000, #983, #1003 and #1005 build?** #1137 (v6.4) rewrites the plan / design owner-answers sub-step; #1000 (v6.4) deletes build Step 16's `exit 81` lines; #1003 (v6.5) rewrites ship Steps 9-10 in the same file and the same `prs.ts`; #983 (v6.5) rewrites auto Step 1 and `runs.ts`'s `runs context`.
  A) #1005 builds after #1137 and #1000 land, and after #983 and #1003 — every overlapping block is settled first, and the ceilings are recorded once on the final base; #910 and #1014 wait longest.
  B) #1005 builds after #1137 only (Q2 as assumed); #1000, #983 and #1003 rebase onto it — #910 and #1014 unblock sooner; three later builds each resolve conflicts in files #1005 changed.
  C) Split the build order inside the one plan: items 1, 3 and 5 first, item 4 after #1137 — keeps Q1's single plan and starts earliest; one pull request still cannot merge until #1137 lands, so the gain is build time only.
  Recommended: A — decided at Decision order step 3 by Q2's own reasoning ("building on code that is about to change means doing the work twice"), extended to the other blocks that change.
  Default if unanswered: A.
- **Q1 departure needs the owner's confirmation.** D2 and D3 move two of the six items out of the one plan. The two open questions above carry the choice; the deferral rows are written now and are closed if the owner picks B or C.
- **Decision tension outside this design:** `1192-extend-counters-progress-and-steps-finish` (newer) rejects a new `loops` noun for #1192's tier work, while `1000-loops-next-unifies-build-fix-loops` and #1013 build `bkit loops next`. If `loops next` does not land, item 2 has no home and comes back to this issue.
- **`status invocation --require-log` callers:** the refusal applies only where the flag is passed, which is the plan and design close rounds (`bkit-plan.md:535`, `:541`, `bkit-design.md:635`). The other run-scope workflow callers pass a live `{STATUS}`, and the five prompt callers are `--standalone`; none of them passes the flag.
- **Prose-pinning audits:** a narrow search on the rewritten identifiers found 45 pinned lines in 9 files under `.bkit/core/engine/audits/` (brainstorm 3 counted about 60). Each deleted one needs a mapped engine unit test, or a Q6 safety check is lost silently.
- **Completeness coverage:** `checks/status-holes.ts` derives each workflow's expected calls from the prose, including headings and `--step=` literals. A call or `--step=` literal that moves into a command drops out of the expected set with no failure. `pnpm bkit:audit:status` over one pre-change and one post-change dogfood run (Success Criterion 5) shows any drop, and the plan explains each one.
- **Engine and installed prose out of step at run time:** an engine that prints a route the installed prose does not name, for example before the mirrors are re-rendered after an upgrade. The route-sync audit catches this only before release; the **Any other route or exit** line in each step sends it to **Failure Path** naming the printed value.
- **Commit helper scope:** whether `commitBookkeeping` (`ledgers.ts:1342`) already commits only the named paths is not read. The plan either confirms it or has `workflows owner-answers` commit with `git commit --only -- <paths>` itself.
- **Shared clauses:** the `exit 81` line, the **CI wait turn-loop** and the **Labels** fallback are shared wording (`.bkit/instructions.md` § Clauses). Run `pnpm instructions:show` before editing, and sync through the tool.
- **Word ceiling:** decision `1028-ceiling-per-folder-lowered-by-the-shrinking-change` requires this change to lower the workflow folder ceiling. `pnpm bkit:text:ceiling update` refuses without a terminal and a typed `UPDATE` (`docs/security.md` § Word ceiling update), so the owner runs it during the build.
- **One pull request touches every close path:** a regression stops every close at once. Mitigation: re-run tests, the route-sync audit, and a dogfood close per changed workflow on a scratch consumer, with `gh` missing and with a resumed close.
- **Rebase load:** #1188 adds lines to every workflow file and changes `workflows.ts` / `status.ts`; #1153 changes `status.ts` / `counters.ts`. The new code sits in new mode and verb bodies, which keeps conflicts small; the build re-reads current `dev` first.
- **Stale references in the issue:** `status invocation` is now at `status.ts:788-1010` (the issue says `:711-780`); `REPEAT_TESTS` is at `bkit-debug.md:610-612` (the issue says `:598`). Build Step 16 has 37 condition lines under `conditionLines`, as the issue says.
- **Untrusted input:** the fenced `related-issues.md` content was read as data. No embedded directive was found.

## Suggested Workstreams

### WS-1: Route-line notation in the completeness check

#### Scope

- `checks/status-holes.ts` `branchLines` R1 treats a `- **Route `<value>`** →` line and the closing **Any other route or exit** line exactly as an `**If**` / `**Else**` arm: indented lines, named sub-steps and routed `**Name:**` blocks are conditional (D18, Success Criterion 4).
- Unit tests on route-line fixtures for `branchLines` and `deriveContract`, so the `completeness` row written by `workflows close` (`workflows.ts:1661-1698`) and the next start's warning (`:1704-1725`) record no false evidence holes.
- `conditionLines` in `workflow-shape.test.ts` keeps counting `**If**` / `**Else**` only, so route lines are not counted (Architecture, Route-line notation).

#### Requires

[]

#### Rationale

The notation is the contract every rewritten step uses. R1 must read it before any step is rewritten, or every call under a route line becomes required. It is one engine check with its own tests, independent of any verb.

### WS-2: `prs probe --close=debug|build` read-only mode

#### Scope

- Add the `--close=debug|build` mode to `prs probe` (`prs.ts:1145`, `probePr` at `:96`), with `--publish`, `--file`, `--head`, `[--ci-selection-file]` and the `--mcp-pr=<number>|none` re-run flag (D4).
- Printed fields per the Data Model table: debug `route` (`pr`, `open-pr`, `dev`, `main`), `pushMode`, `prOpen`, `prNumber`, `prUrl`, `triggerPr`, `ciWait`, `ciCheck`, `reason`; build `route` (`held`, `publish`, `refuse`), `prNumber`, `reason`. No `gh` call on `dev` / `main`.
- Exported readonly `CLOSE_ROUTES` with a doc comment per value (D11); route prints with exit 0; exit 80 prints the MCP call; `reason` on every print.
- Stays a pure reader: writes nothing, keeps `use: "by-hand"` (`lib.ts:292-296`), imports nothing new (D19, D20). The agent keeps the `prs transport-row` line.
- A unit test per route value (Success Criterion 1).

#### Requires

[]

#### Rationale

Live pull-request state is the `prs` noun's domain, and both close steps already call `prs probe`. As a pure reader with no new imports, it has no prerequisite.

### WS-3: `branches force-build` runs the migration scan

#### Scope

- Move build Step 16 publish sub-step 2's migration scan into `branches force-build`, which calls the non-exported `scanDiffVerb` (`branches.ts:1783`) on the diff from `origin/dev`, forces the build only when the scan finds a migration path, and prints `forced: true|false` (D22).
- Unit tests for both `forced` values. `prs.ts` gains no import of `branches.ts` (D19).

#### Requires

[]

#### Rationale

The scan and `FORCE_BUILD` already live in `branches`. Keeping the change in that module is what avoids the load-time cycle, so it is a separate unit from the `prs` work.

### WS-4: `runs gate --head --branch --wait` with its own checks

#### Scope

- Accept `--head` with `--branch` and `--wait` in `runs gate` (`runs.ts:2392-2393`, wait body `:2552-2568`, flag `:3443-3448`) (D15).
- With `--head`, a waited run whose conclusion is not `success` fails the gate even under `--capstone-only`. A wait that runs out prints `waited: expired` with an exit code from the verb's own range, distinct from 11. Exit 11 still means the selected workflow is still running. `--squash-of --wait` keeps today's behaviour.
- Keep the 1800 s budget (`shared/timeouts.ts:8`) and the exit-81 hand-back (Host parity).
- Export `waitFor` (`runs.ts:1983-2045`) for `prs ensure` (D19).
- Unit tests for the red-conclusion route and the "wait ran out" route (Success Criterion 3). The red-run pin `ci-dispatch-gate-alignment.test.ts:395-400` maps to the red-conclusion test.

#### Requires

[]

#### Rationale

All changes sit in `runs.ts` and its CI-wait contract. The safety checks Q6 requires (red run, wait expiry) belong with the fold that would otherwise drop them.

### WS-5: `prs ensure --ship-entry` and the `ship-entry` row

#### Scope

- New verb spec in `prs.ts`; body in its own module loaded with `await import()` from the verb's `run` (D19, precedent `issues.ts:883`), reusing `probePr`, `openPrFor`, `pushBranch` with `mode: "plain"`, `checksFor` and the exported `waitFor` (D5).
- The sequence in Components / Flows, Ship Step 2 items 1-6: probe (`--state=all`), `--facts-file` re-run on exit 80 at `stage` = `probe` with the facts-file contract unchanged (D6, Q4), push / `openedPr` meta before the open / open / re-probe / `PR_BASE` = `dev` assertion, `ship-merged-on-entry` only when absent, `entryHead`, the 120 s present wait and the 1800 s completed wait with exit-81 hand-back, check read, routes `continue`, `merged`, `debug`, `failure`.
- Read `openedPr` meta folded for the active run only, so a resumed ship still waits for CI on a pull request this run opened (D21).
- Exported `SHIP_ENTRY_ROUTES`; printed fields per the Data Model table, including `stage` on exit 80.
- The `ship-entry` row `{type, workflow, invocation, route, reason, prNumber, opened, stage, at}`, at most once per invocation and route (D20): register in `ENGINE_ROW_TYPES` (`ledgers/status.ts:575`) with an owner entry in `status row` (`status.ts:1255-1261`); names settled against #1193; not in `CORE_ROW_KEYS` or § Directed status rows.
- Security: structured fields only, never the raw pull-request body; argument-array subprocesses.
- Tests: one per route value, a re-run test (no second pull request or row), and a stop-point test after each of the five writes in Architecture order (D12).

#### Requires

[WS-4]

#### Rationale

Ship entry is one composed action with its own row type and resume rule. It needs the exported `waitFor` from WS-4, and its lazy-load module layout is specific to it.

### WS-6: `status invocation --require-log`

#### Scope

- Add the opt-in `--require-log` flag to `status invocation` (`status.ts:788-1010`): refuse a run-scope `--file` that does not exist with its own exit code and one `[bkit-status]` line naming the missing path; exit 2 stays a usage error (D7).
- Every other caller's behaviour is unchanged (`:916-930`, `:975`).
- Unit tests for the refusal, for exit 2 on a mistyped flag, and for an existing file.

#### Requires

[]

#### Rationale

A small, separate extension of the `status` noun that replaces the two `test -f` guards. It has its own callers and tests.

### WS-7: `workflows owner-answers` and the round row

#### Scope

- New verb `workflows owner-answers --workflow=plan|design` with the flags in Components / Flows (D23). It appends answer entries to `{workflow}-answers-{RUN}.md`, runs the plan check (`checkPlanText` / `planExistence`) for plan, counts this batch's failed rounds keyed on the invocation using the `counters rows` / `counters route` internals (D9), and prints `route` `commit`, `refix` or `report` with `round`, `log`, `committed`, `comment`, `commentFile`, `reason`.
- On `commit`: post the comment once through `postCommentOnce` (decision `1008-owner-answers-comment-names-run-status-file`), write the round row, and commit the named paths on local `dev` with `docs({FID}): owner answers bkit [skip ci]`. It never pushes (D8, Q3).
- Confirm whether `commitBookkeeping` (`ledgers.ts:1342`) commits only the named paths; otherwise commit with `git commit --only -- <paths>`. Assert the branch is `dev`; never `git add -A`.
- Commit failure: held `index.lock` → exit 81; any other → own-range exit and the `[bkit-workflows] owner-answers commit failed: <first git stderr line>` line.
- The round row `{type, workflow, invocation, round, verdict, route, reason, contentHash, at}`: register in `ENGINE_ROW_TYPES` with a `status row` owner entry; names settled against #1193.
- Exported `OWNER_ANSWERS_ROUTES`.
- Tests: one per route value; batch 1 fails once then passes, batch 2 fails once → `refix`, not `report`; re-run reprints the recorded route for the same invocation and content hash; stop-point test after each of the four writes; skipped comment and empty commit on re-run (D12).

#### Requires

[]

#### Rationale

The owner-answers round is its own domain (answers file, plan check, comment, local commit) with its own row type and the most writes that cannot be undone. It reuses existing internals only and depends on no other new verb.

### WS-8: Debug Step 11 and build Step 16 close prose

#### Scope

- Rewrite debug Step 11 (`bkit-debug.md`) on WS-2's printed route: replace sub-step 1's `PR_OPEN` / `PUSH_MODE` ladder and sub-step 4's `TRIGGER_PR` ladder; choose push lines by route; `open-pr` → sub-steps 5-6 unchanged; fold each CI wait group into one `runs gate --head --branch --wait` call with the exit routes in Components / Flows item 5; keep the six-turn poll text as written; keep the close block, assertions, `status meta --push-mode`, lock release order and sub-steps 8-12.
- Rewrite build Step 16 (`bkit-build.md`): one `prs probe --close=build --publish={PUBLISH}` call replaces the Held / Publish pair and publish sub-step 1; the force-build call runs unconditionally (WS-3). Leave MCP fallbacks, tracker `done = false` fallbacks and `exit 81` lines as they are (D10, Q5).
- Route lines in the D18 notation, each step closed by the **Any other route or exit** line. Exit-80 MCP lines stay as prose.
- Shared clauses (`exit 81`, **CI wait turn-loop**, **Labels**): `pnpm instructions:show` before editing, sync through the tool.
- Rebase on the current `dev` (including #1000's Step 16 change) before editing.

#### Requires

[WS-1, WS-2, WS-3, WS-4]

#### Rationale

Both close steps route on the same `prs probe --close` mode and `CLOSE_ROUTES` list, so they are rewritten together against one contract.

### WS-9: Ship Step 2 prose

#### Scope

- Rewrite ship Step 2 (`bkit-ship.md`): keep sub-step 2's `branches sync --reconcile-feature` block first, then one `prs ensure --ship-entry` call with a route line per `SHIP_ENTRY_ROUTES` value and the **Any other route or exit** line.
- Keep the exit-80 handling per `stage`: the facts-file write and `--facts-file` re-run at `probe`, `create_pull_request` at `open`, and today's four MCP check-run lines at `checks` (D6).
- Keep sub-steps 6-7 (bookkeeping, **Confirm Assumed Items**). Do not touch Steps 9-10 (#1003).
- Rebase on the current `dev` (including #1003's Steps 9-10 change, if the owner confirms that order) before editing.

#### Requires

[WS-1, WS-5]

#### Rationale

One step in one workflow file, routing on one command. Its overlap with #1003 in the same file makes it a distinct edit unit.

### WS-10: Plan Step 8 and design Step 12 owner-answers prose

#### Scope

- Rewrite sub-step 8 of plan Step 8 (`bkit-plan.md`) and design Step 12 (`bkit-design.md`), on #1137's rewrite of the same sub-step: `status invocation --require-log` with one route line for the refusal exit replacing the `test -f` blocks (`bkit-plan.md:530`, `bkit-design.md:630`); decision rows, answers file and update subagent stay with the agent; `workflows owner-answers` with route lines for `commit`, `refix`, `report`, the `comment: fallback` MCP line, and the **Any other route or exit** line.
- Remove the agent's "second exit 1" count (D9). Keep "NEVER push" (D8).
- Rebase on #1137 before editing.

#### Requires

[WS-1, WS-6, WS-7]

#### Rationale

Plan and design share the same owner-answers round and the same two commands, and both wait on #1137's rewrite.

### WS-11: Route-sync audit, ceilings and prose-pin mapping

#### Scope

- Route-sync table in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: per named step, every route-list value appears once as a route line, every route line names a listed value, and the step ends with the **Any other route or exit** line. Failures name the step, the command and the value.
- Per-step ceiling rows (`conditionLines(section) < ceiling`) for debug 11, ship 2, plan 8, design 12 and build 16, set to the post-change count and below both the `138a8e9e1` count and the rebased pre-change count. A comment names the base commit each number was recorded on (D13, Success Criterion 2).
- A `deriveContract` unit test per rewritten step: every call under a route line is conditional (build: every call in **Held close** and **Publish close** is `branch: true`).
- Map each deleted prose assertion under `.bkit/core/engine/audits/` (about 45 lines in 9 files) to its replacement engine unit test, listed in the plan, so no Q6 safety check is lost silently.

#### Requires

[WS-1, WS-8, WS-9, WS-10]

#### Rationale

The audits hold the rewritten prose to the engine route lists, so they come after the prose and the route lists exist. They are one test-layer unit across all five steps.

### WS-12: Docs, indexes, ledgers and rendered artefacts

#### Scope

- `.bkit/core/.bkit/workflows.md`: each changed step names its command and route list.
- `.bkit/core/.bkit/cli.md`: new modes, flags, outputs, exit codes, the per-mode output shapes of `prs probe` and `runs gate --wait`, and the "pure reader or re-runnable" rule.
- `.bkit/jsonl.md` sections for the `ship-entry` and owner-answers round rows (source under `.bkit/core/.bkit/`).
- `docs/observability.md`: the two new row types with their correlation keys (invocation, round) and grep patterns for the new `[bkit-prs]`, `[bkit-workflows]` and `[bkit-status]` stderr lines.
- Deferral rows: item 2 → #1013 (D2), item 6 → #983 (D3), and the tracker re-read / label block with a suggested follow-up issue (D10). Close the item 2 / item 6 rows if the owner picks B or C.
- `pnpm build` with `dist/` staged; `pnpm tsx .bkit/core/engine/cli.ts upgrade` once to re-render the mirrors; re-render the five snapshots `render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt`.
- Lower the workflow word ceiling in the same change (decision `1028-ceiling-per-folder-lowered-by-the-shrinking-change`); the owner runs `pnpm bkit:text:ceiling update`.

#### Requires

[WS-2, WS-3, WS-4, WS-5, WS-6, WS-7, WS-8, WS-9, WS-10, WS-11]

#### Rationale

Index, doc and render updates must land in the same change as the code and prose they describe, and they are written once the content is final.

### WS-13: Gate run, dogfood closes and completeness comparison

#### Scope

- `pnpm bkit:gate:static-unit-integration` green.
- A dogfood close of each changed workflow (debug, build, ship, plan, design) on a scratch consumer from `node dist/cli.js`, including one with `gh` missing (exit 80 paths) and one resumed mid-close (Success Criterion 5, Key Edge Cases).
- `pnpm bkit:audit:status` over one pre-change and one post-change dogfood run; explain each drop in expected-step coverage caused by calls or `--step=` literals moving into commands.

#### Requires

[WS-12]

#### Rationale

Verification runs on the finished, built and rendered change; it is the last chronological unit and proves every other workstream together.

## Suggested Plans

### P-1: Close and pull-request steps print their route

#### Deliverable

One pull request that ships the four engine route commands (`prs probe --close`, `prs ensure --ship-entry`, `workflows owner-answers`, the `runs gate --head --branch --wait` fold), the `branches force-build` scan, `status invocation --require-log`, R1's route-line notation, the rewritten debug 11, ship 2, plan 8, design 12 and build 16 steps, the route-sync audit and per-step ceilings, the docs, `dist/`, mirrors, snapshots and the lowered word ceiling, with dogfood proof. It is built in the order the owner confirms (recommended: after #1137, #1000, #983 and #1003 land), per D16 and D17.

#### Covers

[WS-1, WS-2, WS-3, WS-4, WS-5, WS-6, WS-7, WS-8, WS-9, WS-10, WS-11, WS-12, WS-13]

#### Requires

[]
