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

1. Debug Step 11, ship Step 2, plan Step 8, design Step 12 and build Step 16 (Held / Publish split and publish sub-steps 1-2) each route on a `route` value an engine command prints. Every value in each command's closed route list has a unit test, and every command that acts as well as routes has a re-run test (same inputs, same route, no second pull request, commit, comment or status row).
2. Each of those five steps has fewer condition lines (`**If**` / `**Else if**` / `**Else**`) than at `138a8e9e1` and than on the rebased base the build starts from. A per-step ceiling row and a route-sync check in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` hold both.
3. Every existing route, pause, limit and safety check stays. No step pushes where it does not push today, and the owner-answers round commits to local `dev` only.
4. `pnpm bkit:gate:static-unit-integration` is green, `dist/` is rebuilt, the mirrors are re-rendered, the workflow word ceiling is lowered in the same change, and a dogfood close of each changed workflow runs on a scratch consumer, including one with `gh` missing and one resumed mid-close.
5. The work is one plan and one pull request, built in the order the owner confirms (Risks & Open Questions, build order), after #1137 lands.

### Key Edge Cases

- **Resume mid-close:** a debug or build close interrupted after its push re-runs the close probe and gets the same route, because the route comes from the live pull request and the status log. A ship run interrupted after `prs ensure` opened the pull request but before the CI wait re-runs `prs ensure`, finds the pull request, reads `openedPr` from the status log and still waits for CI and checks the verdict.
- **No `gh` (exit 80):** each command prints the MCP call to make, exactly as today. The ship-entry facts file (`{OUTBOX}/ship-entry-facts.json`) and its `--facts-file` contract stay unchanged (Q4). The MCP check-run reading in ship Step 2 stays as prose.
- **Lock wait (exit 81):** an acting command that hits the tests lock or machine load ends the turn and is re-run; the re-run test proves it opens no second pull request and writes no second row.
- **Answers after close, status log missing:** `status invocation` refuses a run-scope invocation whose `status.jsonl` does not exist, so the round records nothing. This replaces the `test -f` guards at `bkit-plan.md:530` and `bkit-design.md:630`.
- **Plan answers fail the plan check twice:** the engine counts the failed rounds from status rows and prints `route: report` on the second, so the agent no longer counts "the second exit 1".
- **Cross-feature overlap:** #1137 rewrites plan/design Step 12 sub-step 8; #1000 deletes build Step 16's `exit 81` lines; #1013 rewrites debug Step 3 and the Loop Question; #1003 rewrites ship Steps 9-10 in the same file as ship Step 2; #983 rewrites auto Step 1; #1188 and #1153 change `status.ts`, `counters.ts`, `workflows.ts` and every workflow file. Ceilings are recorded against the rebased file.

### Process Sketch

- WHEN debug reaches close → THEN `prs probe --close=debug` prints `route` (`pr`, `open-pr`, `dev` or `main`), `pushMode` and `triggerPr`; the agent runs that route's push and pull-request lines, and `runs gate --head --wait` waits for and judges the CI run.
- WHEN build reaches close → THEN `prs probe --close=build` prints `route` (`held`, `publish` or `refuse`) and `forceBuild`; an open pull request already on the branch refuses the publish exactly as today.
- WHEN ship enters Verify PR → THEN `prs ensure --ship-entry` finds or opens the pull request and prints `route` (`continue`, `merged`, `debug` or `failure`) with `prNumber`, `state`, `opened`, `entryHead` and the check verdict.
- WHEN the owner answers open questions after a design or plan close → THEN `status invocation` refuses a missing status log, the agent records the decision rows and runs the update subagent, and `workflows answers` checks the result and prints `route` (`commit`, `refix` or `report`); on `commit` it posts the comment and commits on local `dev`, without pushing (Q3).
- WHEN a printed route is not one the step names → THEN the route-sync audit fails the gate before release.

## Out of Scope

- **Debug Step 3 and the Loop Question routing (issue item 2).** #1013 owns it: its reviewed plan (`docs/plans/202612/1013-tests-workflows-engine-plan.md`) replaces the routing blocks and the `counters progress` pre-checks with `bkit loops next --workflow=debug`, per decision `1013-debug-test-routing-shares-loops-next`. The `REPEAT_TESTS` line goes with #1013's follow-up on the Step 6-7 strategy reads. Building it here too would rewrite the same lines twice. Needs owner confirmation (Risks & Open Questions, item 2 ownership).
- **Auto Step 1 `runs context` routing (issue item 6).** #983 owns the block: it adds `--issue`, fills `issueId` on exits 1, 7, 8, 9 and 80, and makes Step 1 hold the printed `issueId` before **Failure Path**. Under Q6 every exit already reaches **Failure Path** through the **Commands** clause (`bkit-auto.md:36`), so this design has no route left to add. Needs owner confirmation (Risks & Open Questions, auto Step 1 ownership).
- **The repeated tracker re-read and label-write block and its `done = false` MCP fallback** in build Step 16, debug Step 11 and the plan / design closes. It is shared by every workflow and is not close routing (Q5); deferred with a suggested follow-up issue.
- **The "six turns" poll count for a still-running selected CI workflow** (`bkit-debug.md:941`). The limit stays verbatim (Q6); moving the count into the engine needs a status row per poll, a new mechanism.
- **Replacing hand-written MCP facts files.** #1014 owns it ("No agent hand-writes a file the engine then parses"); #1003 owns the merge-gate facts files in ship Steps 9-10 (Q4).
- **Engine-printed exit-80 fallback calls.** #1017 owns them; every exit-80 MCP line in these steps stays as prose.
- **A stateless close driver for every workflow** (brainstorm 2 Approach C, brainstorm 3 Approach C): plan-sized; deferred as its own cycle.

## Reuse & Prior Art

<!-- prettier-ignore -->
| Capability | Prior art | Verdict | Why |
| --- | --- | --- | --- |
| Debug and build close route (push mode, open / create / refuse pull request, CI wait kind, `forceBuild`) | `prs probe` and its `--ship-entry` mode (`.bkit/core/engine/commands/workflow/prs.ts:1220-1240`, `probePr` at `:416`); `branches scan-diff --paths` (`branches.ts`); `status route` `publish` (`status.ts`) | `EXTEND` | Add a read-only `--close=debug\|build` mode to `prs probe`, the same way `--ship-entry` is a mode. Probe is already the read-only "what is the pull request state" verb, and both close steps call it today. |
| Wait for and judge the CI run at a pushed head | `runs gate --wait` (only with `--squash-of`, `runs.ts:2393`, `:3443-3448`) | `EXTEND` | Accept `--head` with `--wait`, so each `runs wait --until=completed` + `runs gate` pair becomes one call. The budget and the exit-11 hand-back stay. |
| Ship entry: find or open the pull request, then the CI verdict on a pull request it opened | `prs probe --ship-entry` (incl. `--facts-file`), `prs open --existing=reuse` (`prs.ts:346-420`), `branches push --mode=plain`, `status meta --opened-pr` (`status.ts:535`), `runs wait`, `prs checks` | `NEW` (`prs ensure --ship-entry`, a thin composition) | Nothing prints one route for this sequence. Extending `probe` would break its read-only contract. Extending `prs open` with a CI wait would change what `open` means for its callers (the build, debug and ship workflows, and `branches land` through `openPrFor`, `branches.ts:3395`). The new verb calls the existing exported functions and duplicates no logic. |
| Refuse an owner-answers round when local `dev` lacks the run's status log | `status invocation` (`status.ts:788-1008`), which reads a missing file without refusing (`readRuns`, `:957`) | `EXTEND` | Make a run-scope invocation refuse a `--file` that does not exist. This fixes the root cause the issue names and removes both `test -f` guards. |
| Owner-answers round after a plan / design close: copy the answers, check, count failed rounds, comment, commit locally | `tests plan-check`, `issues comment --file` (decision `1008-owner-answers-comment-names-run-status-file`), the commit internals of `workflows close` | `NEW` (`workflows answers`) | No verb covers the round. `workflows close` deletes the session folder and writes telemetry, so it cannot be reused after close. The verb reuses `plan-check`, the comment post and the commit internals. |
| Closed route list per command, checked against the workflow prose | `DECISION_ROUTES` (`step-table.ts:218`) and its test; `route` outputs of `locks acquire`, `workflows handover`, `prs merge --ship-retry` | `EXTEND` | Each route-printing command exports its closed list as data, as `DECISION_ROUTES` does. No shared helper module. |
| Per-step condition-line ceiling | The Decision Pause ceiling test and the `conditionLines` helper (`workflow-shape.test.ts:3776`, `:3807`) | `EXTEND` | Add one table-driven test with a row per named step. |
| Debug Step 3 routing | `LOOPS` (`loops.ts`); `bkit loops next` planned by #1000 and extended by #1013 | — (out of scope) | Owned by #1013 (Out of Scope). |

## Architecture

The design keeps the current split: the workflow prose holds the sequence and the MCP fallbacks; the engine decides everything with one right answer. Each named step gets one engine call that prints a closed `route` value. Each command is either a pure reader or an action that is safe to re-run.

<!-- prettier-ignore -->
| Component | Kind | Where | Called by | Reuse verdict |
| --- | --- | --- | --- | --- |
| `prs probe --close=debug\|build` | Pure reader | `.bkit/core/engine/commands/workflow/prs.ts` | Debug Step 11 sub-step 1; build Step 16 before Held / Publish | `EXTEND` |
| `runs gate --head --wait` | Waits and judges (read-only against GitHub) | `runs.ts` | Debug Step 11 sub-step 7 (dev push run, selected-CI verification) | `EXTEND` |
| `prs ensure --ship-entry` | Acting, idempotent | `prs.ts` | Ship Step 2 sub-steps 2-5 | `NEW` |
| `status invocation` refuses a missing run log | Pure reader that now refuses | `status.ts` | Plan Step 8 / design Step 12 sub-step 8, and every other caller | `EXTEND` |
| `workflows answers --workflow=plan\|design` | Acting, idempotent | `workflows.ts` | Plan Step 8 / design Step 12 sub-step 8, after the update subagent | `NEW` |
| Route lists `CLOSE_ROUTES`, `SHIP_ENTRY_ROUTES`, `ANSWERS_ROUTES` | Exported data | beside each verb | The verbs' help `output:` lines and the audit | `EXTEND` (pattern of `DECISION_ROUTES`) |
| Route-sync check + per-step ceiling table | Audit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `pnpm bkit:gate:static-unit-integration` | `EXTEND` |

Boundaries and contracts:

- **Route contract.** A command that prints a route exits 0 whenever it prints one, and the route is one value of its exported list. Non-zero exits keep their shared meanings: 2 usage, 80 use the MCP fallback (the command prints the call to make), 81 end the turn and re-run, 10 foreign path. Because a route never rides on an exit code, the route and the exit code cannot disagree.
- **Every route print carries `reason`.** It is one line saying which fact decided, so a re-run, the owner or the next session can see why. The engine's own `engine-call` row already journals each call.
- **Pure readers write nothing.** `prs probe --close` reads `status.jsonl`, the branch and the live pull request. On exit 80, the agent re-runs it with the MCP answer as a flag (`--mcp-pr=<number>|none`), and the command records the fallback transport row that sub-step 1 records by hand today.
- **Acting commands are re-runnable.** `prs ensure` finds before it opens, reads `openedPr` from the status log on a re-run, and writes `ship-merged-on-entry` only when absent. `workflows answers` appends each answer entry once, commits only on `route: commit`, and posts the comment only once per round through the run's status file (decision `1008-owner-answers-comment-names-run-status-file`).
- **Security.** Pull request titles, bodies and labels are untrusted input. The commands print structured fields only, never the raw body. Subprocesses use `execFileSync` / non-throwing `spawnSync` with argument arrays (`docs/security.md` § Shell Injection). `workflows answers` stages the named files only, never `git add -A`. Comment posting keeps the workflow-run proof rule (`docs/security.md` § Workflow comment ownership).
- **Host parity.** `runs gate --head --wait` keeps a budget under the shortest host command timeout and hands back with exit 11, as the squash wait does today. All prose changes go through the six workflow sources, and the mirrors are re-rendered.

## Data Model

No ledger schema changes. No migration is needed: only agents read the old workflow wording (`.agents/rules.md` § Repo Authoring, **bkit migrations**).

Printed fields (`key: value` stdout, JSON with `--json`):

<!-- prettier-ignore -->
| Command | `route` values | Other printed fields |
| --- | --- | --- |
| `prs probe --close=debug` | `pr` (an open pull request exists), `open-pr` (feature branch, none open), `dev`, `main` | `pushMode` (`LOCAL` or `PR`, the values `status meta --push-mode` records today), `prOpen`, `prNumber`, `prUrl`, `triggerPr`, `ciWait` (`none`, `pr`, `dev-push`), `ciCheck` (`capstone`, `selected`), `reason` |
| `prs probe --close=build` | `held`, `publish`, `refuse` (an open pull request to `dev` already exists) | `prNumber` (the existing one on `refuse`), `forceBuild`, `reason` |
| `prs ensure --ship-entry` | `continue`, `merged` (→ Step 11), `debug` (a check concluded red → `/bkit-debug {FID}`), `failure` | `prNumber`, `prBase`, `state`, `opened`, `entryHead`, `checks` (`failed`, `cancelled`, verdict) when it opened the pull request, `stage` on exit 80 (`probe`, `open` or `checks`), `reason` |
| `workflows answers` | `commit`, `refix` (invoke the update subagent with the printed check log), `report` (second failed check, or another check error: tell the user, commit nothing) | `round`, `log`, `committed` (commit SHA or null), `comment` (posted / skipped), `reason` |

Status rows (`docs/plans/<YYYYMM>/logs/<FID>/status.jsonl`):

- **Read:** `openedPr` meta, `ship-merged-on-entry`, the build run's `publish` (as `status route` resolves it), transport rows.
- **Written by existing code paths, unchanged:** `ship-merged-on-entry` (now by `prs ensure`, at most once per run), the fallback transport row (now by `prs probe --close` on its MCP re-run).
- **New:** one row per owner-answers check round, written by `workflows answers`: `{type, workflow, invocation, round, verdict, at}`. Its type and field names follow the status-row naming reference in #1193; the plan settles the exact name and registers it in `CORE_ROW_KEYS` and `.bkit/jsonl.md` § Directed status rows.

Exported data: `CLOSE_ROUTES`, `SHIP_ENTRY_ROUTES` and `ANSWERS_ROUTES` are readonly records, keyed by route value, with a one-line doc comment per value, beside each verb.

## Components / Flows

**Debug Step 11 (item 1).**

1. `prs probe --close=debug --head={BRANCH} --file={STATUS} [--ci-selection-file]` replaces sub-step 1's eight-line `PR_OPEN` / `PUSH_MODE` ladder and sub-step 4's `TRIGGER_PR` ladder. On `dev` / `main` it does not call `gh`, matching "with no probe".
2. The close block, the No-leak Assertion, the HEAD-Subject Assertion and the lock release order stay as they are. They consume the printed `pushMode`, `prOpen` and `prNumber`.
3. Push lines are chosen by route (`dev` versus the rest). The push's own exit routes (81, `skipped`, 8 / 10 / 11 / 20) stay because they report an action's result.
4. `route` = `open-pr` → sub-steps 5-6 unchanged (`prs open --existing=reuse`, trigger push).
5. CI wait: each `runs wait --until=completed` + result / conclusion check + `runs gate` group becomes one `runs gate --head="{...}" --wait` call. Its exit 0 / 11 / else map to the same destinations. The "six turns" limit stays as written (Out of Scope).
6. Tracker, comment and final-return sub-steps 8-12 are unchanged.

**Build Step 16 (item 5).** One `prs probe --close=build --file={STATUS}` call replaces the Held / Publish `**If**` / `**Else**` pair, publish sub-step 1 (existing pull request → refuse, incl. its MCP branch) and sub-step 2 (migration scan → `FORCE_BUILD`). The rest of Step 16 is a linear close → push → release → open → force-build → dispatch chain whose remaining condition lines are MCP fallbacks (Q4), tracker `done = false` fallbacks (Out of Scope) and `exit 81` lines that #1000 deletes. The shape does not fit there, so no route command is added for it (Q5).

**Ship Step 2 (item 3).** Sub-step 2's `branches sync --reconcile-feature` block stays first, because its routes (exit 24 → Step 4) are not pull-request routes. Then one `prs ensure --ship-entry --head={SHIP_BRANCH} --base=dev --fid={FID} --title-file=... --file={STATUS} --owner-repo={OWNER_REPO}` call runs:

1. The probe (`--state=all`, open first, then merged). On exit 80 at `stage` = `probe`, the agent writes `{OUTBOX}/ship-entry-facts.json` exactly as today and re-runs with `--facts-file`.
2. When no pull request exists: plain push, open, `status meta --opened-pr`, re-probe, and the `PR_BASE` = `dev` assertion. On exit 80 at `stage` = `open`, the agent calls `create_pull_request` with the printed fields and re-runs.
3. On MERGED: writes `ship-merged-on-entry` if absent and prints `route: merged`.
4. Reads `entryHead`.
5. When it opened the pull request (this call or an earlier one, from `openedPr`): waits present (120 s budget) and completed, then reads the checks. A red check → `route: debug`. On exit 80 at `stage` = `checks`, the agent reads the check runs through MCP with today's four lines and routes as today.

Sub-steps 6-7 (bookkeeping, **Confirm Assumed Items**) stay.

**Plan Step 8 and design Step 12, sub-step 8 (item 4).** Built on #1137's rewrite of the same sub-step.

1. `status invocation ... --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"` now refuses a missing log. One route line replaces the `test -f` block: refused → tell the user that local `dev` does not hold the landed run, record nothing.
2. Decision rows (`bkit ledgers append --invocation`), the answers file and the update subagent stay with the agent, because they need judgement or a model turn.
3. `workflows answers --workflow=plan|design --fid={FID} --month={YYYYMM} --run={RUN} --answers-file="{OUTBOX}/{workflow}-answers.md" [--issue] [--decisions]` appends the entries to `{workflow}-answers-{RUN}.md` (creating the heading), runs `tests plan-check --existence=refuse` for plan, records the round row, and prints `route`. On `refix` the agent re-invokes `@bkit-plan-update` with the printed log and re-runs. On `commit` the command posts the Owner Answers comment through the status file and commits the named files with `docs({FID}): owner answers bkit [skip ci]`. It NEVER pushes (Q3).

**Audits.**

- A route-sync table in `workflow-shape.test.ts` asserts, per named step, that every value of the step's route list appears once as a route line and that every route line names a listed value.
- The per-step ceiling rows (`conditionLines(section) < ceiling`) are set to the post-change count, and each is below both the `138a8e9e1` count and the rebased pre-change count.
- Each deleted prose assertion in `.bkit/core/engine/audits/` maps to its replacement engine unit test. The plan lists the mapping, so no safety invariant is dropped silently.

**Docs and indexes, in the same change.** `.bkit/core/.bkit/workflows.md` (each changed step names the command and its route list instead of retelling the routes), `.bkit/core/.bkit/cli.md` (new flags, outputs, exit codes and the "pure reader or re-runnable" rule), shared clauses through `.bkit/instructions.md`, `dist/`, the mirrors, and the workflow word ceiling record.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| D1. One route-printing engine call per named step, on the noun the step already calls. Each is a pure reader or a re-runnable action, held to the prose by a route-sync audit (brainstorm 1 A + brainstorm 3 A, with brainstorm 2 A's single route vocabulary). | A shared stateful close router with a state file (brainstorm 1 B); a stateless close driver (brainstorm 2 C, brainstorm 3 C); fields plus prose trim only (brainstorm 1 C); six commands with no shared contract (brainstorm 2 B) | Step 2: decisions `981-unlanded-close-resume-and-land-exit-routing`, `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `1001-decisions-route-owns-pause-routing` and `842-ship-mcp-facts-use-engine-safety-decisions` all route from recorded facts through engine commands. The router precedent `1004-workflows-begin-one-step-1-command` is not on `dev`, and its `begin-state.json` would be a second resume source beside `status.jsonl` (against `958-…`). Step 1: a driver that re-encodes every close sequence makes Q6 ("every route kept verbatim") hard to prove. Step 5: fewer moving parts than a router; unlike fields-only, it moves the counts out of prose. |
| D2. Issue item 2 (debug Step 3, Loop Question, `counters progress`, `REPEAT_TESTS`) leaves this design; #1013 owns it. **Departs from Q1** ("all six items' workflow edits in one plan"). | Keep it via `status route --next` (brainstorm 1); keep it via `loops next` here (brainstorms 2 and 3) | Step 2: owner decision `1013-debug-test-routing-shares-loops-next` (newer than the issue text) puts this routing on `bkit loops next`, and #1013's reviewed plan already replaces exactly these lines (`bkit-debug.md:425-475`, `:140-147`). `status route --next` would be the second, debug-only router that decision rules out. Decision `1192-extend-counters-progress-and-steps-finish` rejects a new `loops` noun for #1192's tier work only; it does not withdraw `1000-loops-next-unifies-build-fix-loops`. Q1's reason ("otherwise we get divergence") is served: two plans rewriting debug Step 3 is the divergence. Owner confirms in Risks & Open Questions. |
| D3. Issue item 6 (auto Step 1 `runs context`) leaves this design; #983 owns the block. **Departs from Q1.** | Print a constant `route: failure-path` here (brainstorms 1 and 3); give exits their own destinations (brainstorm 2) | Step 1: Q6 (settled) forbids adding or changing a route, and every non-zero exit already reaches **Failure Path** through the **Commands** clause (`bkit-auto.md:36`), so the only edit left is a constant field. Step 2: decision `983-runs-context-issue-flag-and-ci-edit-approved` and #983's success criteria rewrite the same block (`--issue`, `issueId` on exits 1, 7, 8, 9 and 80, held before **Failure Path**). The issue's premise that these exits "have no route" is half right: they have no `Route:` list, but the header clause routes them. Owner confirms in Risks & Open Questions. |
| D4. Debug and build close use a read-only `--close=debug\|build` mode of `prs probe`. | A new `prs route` verb (brainstorm 1); `status route` (status-log only) | Step 3: `.agents/rules.md` **Improve over duplicate**; `prs probe` already carries a mode for one workflow's entry (`--ship-entry`, `prs.ts:1224`), and both close steps already call it. Pull-request state is live `gh` data the `prs` noun owns, which `status route` does not read. |
| D5. Ship Step 2 uses a new thin `prs ensure --ship-entry`; debug and build keep `prs open --existing=reuse` / `prs open`. | A shared `prs ensure --existing=fail\|reuse` for ship, debug and build (brainstorm 2); `prs probe --ship-entry --ensure` | Step 3: `probe` is read-only by contract, and `open` has engine callers (`branches land` via `openPrFor`). Step 1: in build Step 16 the existing-pull-request probe runs before close and push and the open runs after them, so one call there would reorder publishing (Q6); debug's open is already one call. The shared version would therefore save no lines and risk a behaviour change. |
| D6. The ship-entry facts file and its `--facts-file` contract stay unchanged; the MCP check-run lines stay as prose. | Fold MCP reads into new facts files | Q4 (assumed, followed): the files exist because the engine cannot reach MCP; replacing them is #1014's scope; #1003 owns the merge-gate facts files. |
| D7. The answers round is two engine touches around the subagent turn: `status invocation` (now refusing a missing run log) before it, `workflows answers` after it. | One command that applies, checks and lands (issue text, draft); `workflows answers --begin` / `--finish` (brainstorm 1) | Step 3: `bkit-plan.md:542-554` puts a model turn (`@bkit-plan-update`) between recording and checking, and an engine command cannot span it. The issue names the root cause (`status invocation` does not refuse a missing file); fixing it there removes the guards in every caller, with no new `--begin` mode. |
| D8. `workflows answers` commits to local `dev` and never pushes. | Land on `origin/dev`, as the issue text says | Q3 (assumed, followed). Step 2: the current prose says "NEVER push", and #849 / #924 own any change to pushing. |
| D9. The engine counts failed plan-check rounds from a status row and prints `route: report` on the second. | The agent counts "the second exit 1" (today) | Step 6, goal **Engine over agents**: a count has one right answer. Audit finding U11 in #1012 names this exact count. |
| D10. Build Step 16: the shape fits the Held / Publish split and publish sub-steps 1-2 only; the tracker re-read / label block is deferred with a suggested follow-up issue. | Apply a route command to all of Step 16; defer all of Step 16 | Q5 (assumed, followed). Step 3: in `bkit-build.md:1365-1547` the remaining condition lines are MCP fallbacks (Q4), tracker `done = false` fallbacks shared by every workflow, and `exit 81` lines #1000 deletes. |
| D11. A route prints with exit 0 and a value from an exported list; no shared route-printing helper module. | A shared helper that derives the exit code from the route (brainstorm 2) | Step 3: `locks acquire`, `workflows handover` and `prs merge --ship-retry` already print `route` this way, and `DECISION_ROUTES` is the precedent for an exported route table. Keeping routes off exit codes gives the helper's guarantee without a new module (step 5). |
| D12. Acting commands get a re-run unit test; every route print carries `reason`. | Trust idempotency by inspection | Step 6, goal **Checks over instructions**; the resume edge case is the draft's first. |
| D13. Ceilings are recorded on the rebased pre-change file and set below both that count and the `138a8e9e1` count, with a route-sync check. **Changes draft Success Criterion 2**, which measured against `138a8e9e1` only. | Ceiling against `138a8e9e1` only | Step 3: #1188, #1137, #1000 and #1013 change these files before this build; a ceiling taken from the old commit could pass while the step grew. Precedent: the Decision Pause ceiling test (`workflow-shape.test.ts:3807`). |
| D14. **Changes the draft's Success Criterion 1, Narrative and Process Sketch:** five named steps (debug 11, ship 2, plan 8, design 12, build 16) instead of six; the debug Step 3 and auto lines are removed. | Keep the draft's six | Follows D2 and D3. |
| D15. Debug's CI waits fold into `runs gate --head --wait`. | Keep each `runs wait` + `runs gate` pair | Step 5: one call per wait with the same destinations; the budget and exit-11 hand-back keep host parity. |
| D16. **Changes draft Success Criterion 5:** "built after #1137" becomes "built in the order the owner confirms, after #1137", with the recommended order in Risks & Open Questions. | Keep "after #1137" only (Q2) | Q2 (assumed) still holds; the session message asks for the order against #983 and #1003, and #1000 deletes build Step 16 lines this design counts. Extending the order is a choice for the owner. |
| D17. One plan, one pull request. | Split per item | Q1 (settled). |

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
| Route fields bolted onto each side-effect verb (brainstorm 3 B) | `MERGED` | `prs ensure` and `workflows answers` do act and route, but only with B's own required mitigations: the re-run test and the route-sync audit. |

## Trade-offs Accepted

- **Route calls per step (D1):** gain one tested place per route, resume from facts not memory, and a gate that fails on drift. Sacrifice: fewer lines go than a close driver would remove, because MCP fallbacks, tracker fallbacks and push results stay as prose. Expected drops (the plan recounts): debug Step 11 about 20-25 of 56, ship Step 2 about 12 of 27, plan Step 8 about 6 of 18, design Step 12 about 3 of 14, build Step 16 about 9 of 40. These are well below the issue's "about 35 / 18 / 10 / 8" estimates.
- **Moving items 2 and 6 to #1013 and #983 (D2, D3):** gain no double rewrite of the same lines and no conflict with an owner decision. Sacrifice: #1005 alone no longer closes every bullet in its body, and #910 / #1014 also depend on #1013 and #983 landing for those two steps.
- **A `prs probe` mode instead of a new verb (D4):** gain fewer verbs and one home for pull-request reads. Sacrifice: `probe` carries a third output shape, documented per mode in `.bkit/cli.md`.
- **A new `prs ensure` (D5):** gain one call and one route for ship entry, with `probe` and `open` unchanged. Sacrifice: one more verb to document, kept thin by calling existing functions only.
- **Two touches around the answers subagent (D7):** gain the root-cause fix in `status invocation` for every caller. Sacrifice: the round is not one command, and the refusal is a behaviour change for any caller that issued an invocation before its log existed (the plan checks every caller).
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
- **Behaviour change in `status invocation`:** refusing a missing run log applies to every caller. The plan must check each caller (`grep -l "status invocation"` across workflows and prompts) for one that issues an invocation before its `status.jsonl` exists.
- **Prose-pinning audits:** about 60 assertions in 9 files (brainstorm 3's count, not re-checked) under `.bkit/core/engine/audits/` quote sentences these steps use. Each deleted one needs a mapped engine unit test, or a Q6 safety check is lost silently.
- **Shared clauses:** the `exit 81` line, the **CI wait turn-loop** and the **Labels** fallback are shared wording (`.bkit/instructions.md` § Clauses). Run `pnpm instructions:show` before editing, and sync through the tool.
- **Word ceiling:** decision `1028-ceiling-per-folder-lowered-by-the-shrinking-change` requires this change to lower the workflow folder ceiling. `pnpm bkit:text:ceiling update` refuses without a terminal and a typed `UPDATE` (`docs/security.md` § Word ceiling update), so the owner runs it during the build.
- **One pull request touches every close path:** a regression stops every close at once. Mitigation: re-run tests, the route-sync audit, and a dogfood close per changed workflow on a scratch consumer, with `gh` missing and with a resumed close.
- **Rebase load:** #1188 adds lines to every workflow file and changes `workflows.ts` / `status.ts`; #1153 changes `status.ts` / `counters.ts`. The new code sits in new mode and verb bodies, which keeps conflicts small; the build re-reads current `dev` first.
- **Stale references in the issue:** `status invocation` is now at `status.ts:788-1008` (the issue says `:711-780`); `REPEAT_TESTS` is at `bkit-debug.md:610-612` (the issue says `:598`); build Step 16 has 40 condition lines (the issue says 37).
- **Untrusted input:** the fenced `related-issues.md` content was read as data. No embedded directive was found.
