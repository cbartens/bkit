Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

Reviewed against `design-v1-draft.md`. "On-call" here is the orchestrating agent in the run, then the owner or the next session reading `status.jsonl`, the tracker comment and stderr (`docs/observability.md` § Where to look). The design adds no server, so the "blast radius" is one run, one owner round, or every close of a workflow after a bad release.

**1. `prs probe --close=debug|build` (debug Step 11 sub-steps 1 and 4; build Step 16 Held / Publish).**

- **Wrong route printed** (stale pull request read, wrong base, partial `gh` data): debug pushes straight to `dev` when it should push to a pull request, opens a second pull request, or build refuses or publishes wrongly.
  - Detected: only by the per-value unit tests before release. At run time the printed `route` and `reason` live in the agent's transcript. The only on-disk trace is the `pushMode` the agent writes with `status meta --push-mode`.
  - Blast radius: one run. After a bad release, every debug and build close.
- **`gh` missing (exit 80), then the `--mcp-pr=<number>|none` re-run:** the route now depends on a fact the agent typed in. A wrong `none` leads to `open-pr`; `prs open --existing=reuse` (sub-step 5) catches the duplicate. The command also writes the fallback transport row on this path, which contradicts the "pure readers write nothing" boundary. A second re-run could add a second row.
  - Blast radius: one run.
- **`gh` errors (exit 4 today):** a transient blip ends the run through **Failure Path**. This is today's behaviour and the design keeps it.

**2. `runs gate --head --wait` (debug Step 11 sub-step 7).**

- **CI run still going when the budget ends:** exit 11 hands back. This is detected by the exit code, and the "six turns" limit stays in prose.
- **No run was ever created at the pushed head, or the gate picks the wrong run:** reuses today's `runs gate` selection logic, so no new failure. Blast radius: one run, and the verdict must stay "unverified", never "passed".

**3. `prs ensure --ship-entry` (ship Step 2 sub-steps 2-5).** This is the largest new failure surface. It pushes, opens a pull request, writes status, then waits on CI in one call.

- **Process ends between the open and the `openedPr` write:** on the re-run the pull request exists but is read as pre-existing, so the red-check route (`/bkit-debug`) is skipped.
- **Exit 80 at `stage: open`:** today's prose writes `openedPr` before the agent's MCP `create_pull_request` (`bkit-ship.md` Step 2: `case "$OPEN_EXIT" in 0 | 80)`). The design does not say `prs ensure` does the same, so the MCP-created pull request would be adopted as pre-existing.
- **CI wait budget:** one call now holds the push, the open, a 120 s present wait and a completed wait (default `TIMEOUTS.SHIP_CI_WAIT_TIMEOUT_S` = 1800 s). A host command timeout kills it with no output, so no `route` is printed. The re-run must recover.
- **Merged pull request with extra feature work (exit 1 today):** the route list has no value for it. It must map to `continue` after opening a new pull request, as today.
- **Detected:** by exit code, by `stage` on exit 80, and by the `reason` line. Nothing counts how often each stage fails.
- **Blast radius:** one ship run. A duplicate or wrongly adopted pull request is a public tracker write.

**4. `status invocation` refusing a missing run log (all callers).**

- **Refusal is indistinguishable from a usage error:** the design keeps exit 2 for usage. A typo in `--file` and a missing log would both be exit 2, and the prose line says "local `dev` does not hold the landed run".
- **A caller that issues an invocation before its log exists:** the sweep is small. All run-scope callers (13 workflow hits) pass a live `{STATUS}`, except the plan close (`bkit-plan.md:535`, `:541`) and design close (`bkit-design.md:635`), which are the intended refusals. The five prompt hits are `--standalone`, which is unaffected.
- **Blast radius:** every caller if a missed one exists; otherwise one owner round.

**5. `workflows answers` (plan Step 8, design Step 12 sub-step 8).**

- **Partial state:**
  - The comment posts, then the commit fails. Decision `1008-owner-answers-comment-names-run-status-file` puts the post before the commit so its `engine-action` row lands in the round's commit.
  - The commit step meets `index.lock` or a pre-commit hook failure. Parallel runs share the main checkout, and the round runs in `{REPO_ROOT}` with no per-FID lock held after close (`.bkit/workflows.md` § Concurrency lock).
  - The answers file gets its entries twice.
- **Commit sweeps unrelated staged files:** "stages the named files only" is not enough. A plain `git commit` after staging commits the whole index, including another run's staged files, onto shared local `dev`.
- **Failed-round counter:** "counts the failed rounds from status rows" does not say what a round is keyed on. A count over the whole run would print `route: report` on the first failure of a later owner round, dropping the owner's answers (a Q6 behaviour change).
- **Commit failure has no route:** the route list is `commit`, `refix`, `report` only.
- **Detected:** by the round row, `committed` null and `reason`. The commit-failure path is not specified.
- **Blast radius:** one owner round; shared local `dev` for the sweep case.

**6. Route-sync audit and per-step ceiling table (`workflow-shape.test.ts`).**

- **False green:** the audit passes while prose and engine disagree, if it matches route lines loosely.
- **Stale ceilings:** ceilings recorded on the rebased file drift after #1137, #1000, #1013, #1003, #983 and #1188 land in a different order than assumed.
- **Detected:** at the gate, before release.
- **Blast radius:** all four closing workflows at the next release.

**7. Cross-cutting.**

- **Engine and prose out of step at run time:** an engine that prints a route the installed prose does not name, or prose calling a verb the installed engine lacks. The audit only runs before release.
- **Completeness advisory:** `checks/status-holes.ts` derives its expected steps from workflow prose (headings and `--step=` literals). Moving calls and `--step=` literals into the engine changes what it expects, so coverage could shrink without any failure.

## Observability Coverage

bkit's own stack is: `[bkit-<noun>]` stderr lines (the dispatcher adds the prefix through `logTag(noun)` in `commands/lib.ts`, so new verbs get the `[Context]` prefix for free), `status.jsonl` rows, `engine-call` and `friction` journal rows, `.bkit/stats.jsonl` counters and outcomes, and the tracker comment. There is no metrics server. A "metric" here means a status row or stats counter, and a "trace or correlation id" means the invocation id or the FID / run / head-commit match from `docs/observability.md` § Correlation.

<!-- prettier-ignore -->
| Failure mode | Log at the failure point | Counter / row | Correlation | Gap |
| --- | --- | --- | --- | --- |
| 1. Wrong close route printed | `reason` on stdout; no stderr line named | None for the route. `pushMode` only, by the agent's `status meta` | Transcript only; `engine-call` has no values | **Yes (C1).** The design says the `engine-call` row journals each call so the route can be seen later. That row holds noun, verb and flag names only (`ledgers/journal.ts`, `EngineCallRow`): no values, no exit code, no output. |
| 1b. MCP re-run of `probe --close` | Fallback transport row | Same row | Run's `status.jsonl` | Re-run dedupe not stated; "pure reader" line contradicts the row write (C2). |
| 2. `runs gate --head --wait` hand-back | Existing `[bkit-runs]` lines, exit 11 | Existing `ci-handoff` rows | Head commit, run id | None new. |
| 3. `prs ensure`: partial open / exit 80 / budget | `stage` and `reason` on stdout | `openedPr` meta, `ship-merged-on-entry` | `openedPr` plus head commit | **Yes (C2).** Write order around exit 80 and the process-ends window is not specified; no `[bkit-prs]` stderr line is named for a spent budget or a killed wait. |
| 4. `status invocation` refusal | Not specified | None | None | Exit code shared with usage errors; no stable stderr text (O2). |
| 5. `workflows answers` partial state / sweep / counter | `reason`, `committed`, `comment` fields | New round row `{type, workflow, invocation, round, verdict, at}` | Invocation id, round | **Yes (C2, O1).** Round-key and commit pathspec are unspecified; a commit failure has no route. |
| 6. Audit false green / stale ceiling | Test failure text | The gate | Step name | Failure text should name step, command and the missing or extra value (O7). |
| 7. Engine and prose out of step | None | None | None | No fallback line in each step (O4); `status-holes` coverage not re-checked (O6). |

What the design already does well:

- Every route print carries a one-line `reason` (Architecture, Boundaries).
- Exit 80 prints the MCP call to make, and `stage` names where it stopped.
- The new round row is a durable, per-round fact that the failed-round count reads (D9). That removes an agent-side count (U11 in #1012).
- The re-run test (D12) and the route-sync audit (D1) are the right controls. The gaps above are in what they cover, not in having them.

## On-Call Ergonomics

bkit has no pager. The things an agent or owner reacts to are: a non-zero exit, a `route` that ends in **Failure Path** or "tell the user", the failure comment on the tracker, and a red gate at release. Each is reviewed below for runbook clarity, recovery kind and noise.

<!-- prettier-ignore -->
| Alert (what the agent or owner sees) | Runbook obvious from the payload? | Recovery | Noise tuning |
| --- | --- | --- | --- |
| `route: refuse` (build, a pull request to `dev` already open) | Yes. It prints the existing `prNumber`. | Human judgement, as today. | Not noisy; fires only on a real conflict. |
| `route: failure` / exit 4 from `prs ensure` | Partly. The route prints `stage` and `reason`, but the design does not say they reach the **Failure Path** error text, which the agent writes by hand (`bkit-debug.md:110`). | Human judgement. | A transient `gh` blip ends the run (same as today). `prs open` retries a create once; `probe` does not. |
| `route: report` (second failed plan check) | Yes if `log` names `{OUTBOX}/plan-answers-check.md`. | Human judgement: the owner re-answers. | The count key is undefined (O1). A wrong key reports on the first failure. |
| Exit 80 at a `stage` | Yes. The command prints the MCP call to make. | Automatic by the agent, then a re-run. Idempotent only if write order around exit 80 is pinned (C2). | None. |
| Exit 81 (tests lock, machine load) | Yes, shared meaning. | Automatic: end the turn, re-run. The D12 re-run test covers it for finished calls only (C2). | Existing. |
| Exit 11 from `runs gate --head --wait` | Yes, shared with the squash wait. | Hand back to the agent. | The "six turns" limit stays in prose. |
| `status invocation` refusal | No. It shares exit 2 with usage errors (O2). | Human judgement (tell the user local `dev` lacks the run). | None. |
| Route-sync or ceiling test fails at the gate | Only if the failure text names the step, the command and the missing or extra value (O7). | Human edit. | Intended to fail loudly; the cost is a recurring ceiling update after each rebase. |

Overall: a recovery that is automatic and idempotent exists for 80 and 81 and for the `refix` route. Decisions that need judgement keep the owner in the loop (`refuse`, `report`, `failure`). The design does not add an alert that pages on a blip.

## Operational Dependencies

No new dashboard, pager alert or hosted service. The burdens the design adds for maintainers and the owner:

- **A new status row type** for owner-answers rounds, registered in `CORE_ROW_KEYS` and `.bkit/jsonl.md` § Directed status rows. `workflows answers` reads it to count failed rounds, so its fields are a contract.
- **Three exported route lists** (`CLOSE_ROUTES`, `SHIP_ENTRY_ROUTES`, `ANSWERS_ROUTES`) plus the route-sync audit. Any later edit to the five steps must update list, prose and test together, or `pnpm bkit:gate:static-unit-integration` fails. This is the intended alert.
- **A per-step ceiling table** in `workflow-shape.test.ts`. The build records the numbers on the rebased file, and each later rebase over #1137, #1000, #1013, #1003, #983 or #1188 can force a re-record.
- **An owner step:** `pnpm bkit:text:ceiling update` needs a terminal and a typed `UPDATE` (`docs/security.md` § Word ceiling update).
- **A pre-release dogfood runbook:** one close per changed workflow on a scratch consumer, one with `gh` missing and one resumed mid-close. It is manual and repeats for any release that touches these steps.
- **Docs to keep in step:** `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/workflows.md` and, which the design omits, `docs/observability.md` (O3).

## Verdict Reasoning

**CONCERNS.** The design is operable in bkit's existing stack. It moves decisions from prose that left no trace into commands that print one closed `route` with a `reason`, are tested per value, and are held to the prose by an audit. That is a net gain in operability. Failure paths keep their shared exit meanings (80, 81, 11, 10), and every new command gets the `[bkit-<noun>]` stderr prefix from the dispatcher.

The verdict is not PASS for two reasons, both fixable by amending the design text before the plan is written:

- C1: the design says the engine's `engine-call` row lets a later reader see why a route was taken. That row holds only noun, verb and flag names, so the claim is wrong and the highest-blast-radius decisions (where a close publishes) leave no durable record of the printed route.
- C2: the re-run safety the design rests on (D12, resume edge cases) is tested only for a repeat of a finished call. The partial-state points of the two acting commands, which make public tracker writes and a commit on shared local `dev`, are not specified.

It is not FAIL: nothing here needs new monitoring, and no failure mode is unrecoverable. A bad route or a half-finished acting command can be re-run once the write order is pinned.

**Open-question check (step 8).** All four open questions give one option per line (A, B, C), a lettered `Recommended` and a `Default if unanswered`. No finding. Gaps in `Risks & Open Questions` against the enumerated failure modes: it covers the `status invocation` behaviour change, the pinning audits, shared clauses, the word ceiling, the single-pull-request regression risk and rebase load. It does not cover partial state in the acting commands (C2), route persistence (C1), the round-count key (O1), the new signals' documentation (O3), engine / prose skew (O4), or the completeness check's prose-derived expectations (O6). Each is a finding below.

## CRITICAL

**C1. The route and its `reason` are not recorded anywhere durable, and the design says they are.**

- **Where:** Architecture § Boundaries ("Every route print carries `reason`... The engine's own `engine-call` row already journals each call") and Acceptance Scenario § Key Edge Cases (resume).
- **What is wrong:** `ledgers/journal.ts` `EngineCallRow` stores `type`, `workflow`, `at`, `noun`, `verb` and `flags` (flag names only, "never values"). It has no exit code, no printed output and no route. After the session ends, the route that sent a close to `dev` instead of a pull request cannot be read back from the run's `status.jsonl`.
- **Why it matters:** this is the failure with the widest blast radius in the design. A wrong or misread publish route affects every debug and build close, and a wrong ship-entry route affects every ship. Detection today would be a user report.
- **Fix, in the design:**
  - Correct the claim.
  - Say which route prints are persisted. The acting commands (`prs ensure`, `workflows answers`) already write rows, so add `route` and `reason` to the row they write (the round row for answers; one ship-entry row for `prs ensure`).
  - For `prs probe --close`, either write one deduplicated row when `--file` is given, which means dropping "pure readers write nothing" (it already conflicts with the MCP re-run writing the transport row), or keep it pure and say the agent records `pushMode` and `triggerPr` with `status meta`.
  - Carry the printed `stage` and `reason` into the **Failure Path** error text for any `failure` route.
- **Not required:** changing `engine-call` rows for every command (see OUT OF SCOPE).

**C2. Re-run safety is specified for a repeat of a finished call, not for a call that stopped halfway.**

- **Where:** D12 and Key Edge Cases ("the re-run test proves it opens no second pull request and writes no second row").
- **What is missing:** a crash-point list per acting command, and tests that stop the command at each write and then re-run it. The acting commands make tracker writes that cannot be undone (a pull request, a comment) and a commit on shared local `dev`. Specific gaps:
  - `prs ensure`, exit 80 at `stage: open`: today's ship prose writes `openedPr` before the agent's MCP `create_pull_request` (`case "$OPEN_EXIT" in 0 | 80)`). State that `prs ensure` does the same before it returns exit 80. Otherwise the re-run adopts the MCP-created pull request as pre-existing (`opened` false), the CI check is skipped and the red-check route to `/bkit-debug` is lost. That is a Q6 violation with no signal.
  - `prs ensure`, a stop between the open and the `openedPr` write: pin the order and cover it with a test, or record the intent before the open.
  - `workflows answers` order: keep post, then round row, then commit, so the `engine-action` row and the round row land in the round's commit (decision `1008-owner-answers-comment-names-run-status-file`). Say what a re-run does after a post with no commit, after a commit failure, and on `index.lock` (exit 81 like the tests lock, or a named stderr line).
  - `workflows answers` commit scope: "stages the named files only" is not enough. The commit must take the same pathspec (for example `git commit --only -- <paths>`), because parallel runs share the main checkout and another run's staged files would otherwise land in the `owner answers` commit on shared local `dev`.
  - The commit-failure case has no route. Add one, or map it to a non-zero exit with a stable stderr line.
  - `prs probe --close` MCP re-run: say how the fallback transport row is deduplicated on a second re-run.

## OPTIONAL

- **O1. Define what a "round" is for the failed-check count (D9).** The new row carries `invocation` and `round`, but the design does not say the count resets per owner answer batch. Key it on the invocation id that `status invocation` issued for that batch. A count over the whole run would print `route: report` on the first failure of a later batch and drop the owner's answers. Add a unit test: batch 1 fails once and passes, batch 2 fails once, and the result is `refix`, not `report`.
- **O2. Give the `status invocation` refusal its own exit code and stderr line.** The design keeps exit 2 for usage. Use a code in the command's own range (3-79) and one `[bkit-status]` line naming the missing path, so "local `dev` does not hold the landed run" is never printed for a mistyped `--file`. List the call sites checked: the plan and design close rounds are the intended refusals; the other run-scope sites pass `{STATUS}`; the five prompt hits are `--standalone` and unaffected.
- **O3. Update `docs/observability.md` in the same change.** Its "Update when" line covers a changed signal, correlation key or alert. The design's "Docs and indexes" list omits it. Add the new round-row type and its correlation key (invocation, round), and the stderr grep patterns for the new stage and budget lines, under the `[bkit-prs]`, `[bkit-workflows]` and `[bkit-status]` prefixes (grep patterns follow the existing `[bkit-comply]` style).
- **O4. End each of the five steps with an explicit "any other route or exit → Failure Path" line that names the printed value.** The route-sync audit runs before release. It does not help when an engine and the installed prose are out of step at run time (for example mirrors not yet re-rendered after an upgrade). Without that line a model improvises at a publish step. Have the audit require the line.
- **O5. Name the waits and the budget-spent result of `prs ensure`.** State the 120 s present wait and the completed wait budget (default 1800 s, `TIMEOUTS.SHIP_CI_WAIT_TIMEOUT_S`), what route or exit a spent budget prints (the route list has no "still running" value), and that a host command timeout is recoverable by re-running. Say also how a `gh` error (exit 4) differs from `route: failure`, since the route contract says a printed route always exits 0.
- **O6. Re-run the completeness advisory before and after.** `checks/status-holes.ts` derives its expected steps from workflow prose (headings and `--step=` literals). When a `--step=` literal or an engine call moves into a command, the advisory stops expecting it and coverage shrinks quietly. Add `pnpm bkit:audit:status` over one pre-change and one post-change dogfood run to the verification list.
- **O7. Make the route-sync and ceiling failures self-explaining.** The failure text names the step, the command, the missing or extra route value and, for a ceiling, the base commit the number was recorded on. Put the base commit in a comment on the ceiling table so a later rebase knows what to re-record.
- **O8. Optional route-frequency signal.** A count of `failure`, `report`, `refuse` and exit 80 by stage would show which close paths fail in practice. Once C1 puts `route` on a row, `bkit stats` can read it with no new mechanism. Not a blocker.

## OUT OF SCOPE

- **Widening the `engine-call` journal row** for every bkit command to carry the exit code and printed route. It is a change to the dispatch seam (`ledgers/journal.ts`, `commands/lib.ts`) with its own privacy review (the row holds flag names only on purpose). C1 asks only for route persistence on the commands this design adds.
- **Retry or backoff for transient `gh` errors in `prs probe`.** Today's behaviour ends the run through **Failure Path**, and Q6 keeps it. A retry policy is its own change.
- **Consumer-side log-drain or alerting for the new stderr lines.** `docs/observability.md` § Log Format states that consumer CI grep alerting depends on the `[Context]` brackets. Documenting the new patterns is O3; building consumer alerts is not this design.
- **Cross-workflow stats on route frequency** beyond the single row that C1 asks for (O8 notes it as optional).
