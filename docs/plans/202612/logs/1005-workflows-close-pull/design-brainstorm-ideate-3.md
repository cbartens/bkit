# Design Brainstorm & Ideas

Lens: Risk premortem — failure modes, scale, time, handover.

## Approach A — Resume-safe route verbs: pure readers or idempotent actions, held to the prose by an audit ⭐ Recommended

**Summary:** Each of the six steps routes on a closed `next` value printed by one verb on an existing noun. That verb either reads `status.jsonl` plus flags and has no side effects, or does an action that is safe to re-run, proved by a re-run unit test. Each verb keeps its `next` values in an exported per-step table, and a workflow audit asserts that every value has exactly one route line in the step and that every route line names a printed value. This targets the two failures the prose causes today: a resumed run routing from memory, and engine and prose drifting apart.

Decided at `Decision order` step 2. Earlier decisions point at routes read from the status log and engine-owned routing: `981-unlanded-close-resume-and-land-exit-routing` (a resume routes from `status.jsonl` and `origin/dev` checks), `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `1001-decisions-route-owns-pause-routing`, and `842-ship-mcp-facts-use-engine-safety-decisions` (MCP facts feed the same engine decision). Goal: **Runs finish unattended**, with **Engine over agents** and **Checks over instructions**.

Item mapping under A:

- Item 1, debug Step 11: `prs probe` (read) and `workflows close` stay. A read-only route call prints `pushMode`, `triggerPr` and the CI check (`capstone` / `selected`). The wait uses the existing bounded `runs gate --wait`, which ends with exit 11 when the budget runs out (`.bkit/core/engine/commands/workflow/runs.ts:3443`).
- Item 2, debug Step 3: routes through `bkit loops next --workflow=debug`, as owner decision `1013-debug-test-routing-shares-loops-next` requires. The issue text names `status route --next`; that text is older than the decision, so the decision wins (see Cross-Approach Risks 1).
- Item 3, ship Step 2: the probe stays read-only (`prs probe --ship-entry`, including `--facts-file` for the MCP path). The "open if missing" leg reuses `prs open --existing=reuse`, which is already idempotent, so a find-or-open verb is safe to re-run.
- Item 4, plan Step 8 and design Step 12 owner answers: two calls around the `@bkit-plan-update` / `@bkit-design-update` subagent, because one command cannot span a model turn. The first call refuses when the run's status log is missing, which replaces the `test -f` guards. The second call checks, comments and commits on local `dev` only.
- Item 5, build Step 16: a read-only publish preflight (existing open PR + migration scan) prints `next` and `forceBuild` for publish sub-steps 1-2. The held path and the MCP / tracker fallbacks stay.
- Item 6, auto Step 1: `runs context` is already read-only. Add a `route` field on every exit, mapped to the existing **Failure Path**.

### Premortems

- **10x scale:**
  - *Breaks:* route readers scan the whole run log on every call. At 10x rows (the `1000-build-one-engine` log already has 117 rows) a scan is still linear and cheap. The real hotspot is the shared per-step tables: one wrong entry misroutes every run of that workflow on every host at once.
  - *Observability:* each route call writes its `engine-call` row with `next` and the inputs it used, so a misroute shows up across runs in `bkit stats` / harvest.
  - *Recovery:* one table per step, not one global table, so a bad entry affects one step only. Golden tests per value catch it before release.
- **6 months later:**
  - *Breaks:* a new exit code or `next` value is added in the engine without a prose line, or prose gains a route the engine never prints. The route-count ceiling is a magic number that parallel builds push past.
  - *Observability:* the route-sync audit fails in `pnpm bkit:gate:static-unit-integration`.
  - *Recovery:* edit the table and the prose in the same change. Recompute the ceiling from the post-change count and lower it in the same shrinking change (the pattern of `1028-ceiling-per-folder-lowered-by-the-shrinking-change`).
- **On-call at 3am:**
  - *Page shape:* the run stops at **Failure Path** with the step number, or the owner sees a close that did not push.
  - *Diagnosability:* the route verb prints `next`, a one-line `reason` and the rows it read (step, attempt, timestamp). A pure reader re-run gives the same answer, so the owner or the next session can reproduce the decision without guessing.
  - *Recovery:* resume. The route comes from the status log, not session memory. Idempotent actions re-run safely (`prs open --existing=reuse`, `branches push` exit 81 re-run).
- **Author leaves:**
  - *Breaks:* why the route order is "first match wins", and what each exit means (80 = use MCP, 81 = lock wait), moves from prose into engine code.
  - *Bus factor:* the tables are data with a doc comment per value, `.bkit/cli.md` documents each verb's printed fields, and the audit names any value that has no route.
  - *Residual:* the idempotency contract ("a route verb is pure or re-runnable") is an invariant nobody sees unless it is written down. It goes in `.bkit/cli.md` and is held by one re-run test per acting verb.

### Risk-mitigation guidance

- One exported `next` table per step, as data with no cycles (the shape `#1000` plans for `loop-defs.ts`). No global route module.
- Route-sync audit in `.bkit/core/engine/audits/workflows/`: the printed values of a step must equal its routed values. Plus the per-step condition-line ceiling the draft Success Criterion 2 asks for, recorded after the change and lowered by each later change that shrinks the step.
- A verb that both acts and prints a route needs a re-run unit test: same inputs → same `next`, and no duplicate PR, commit or status row.
- Every route print carries `reason` and `basis` (the row keys it read). The engine writes the `engine-call` row itself.
- Move prose magic numbers that decide a route into engine constants (`.bkit/core/engine/shared/timeouts.ts`). Example: "poll this exact-head gate once per turn for at most six turns" at `bkit-debug.md:941`.
- Keep every exit-80 MCP hand-back as it is today (Q4). Where an MCP read feeds a route, feed it back through the existing `--facts-file` contract rather than adding a new hand-written file.

## Approach B — Route fields bolted onto each existing side-effect verb

**Summary:** No shared route contract. Each verb that already does the work also prints its own route: `workflows close` prints `pushMode` / `triggerPr`, `prs probe --ship-entry` gains an open-if-missing mode, `runs context` prints `route`, and a new answers verb wraps append, check, comment and commit. This gives the fewest calls per step and the fewest new modules. It matches the "extend, do not add a noun" pointer in `1192-extend-counters-progress-and-steps-finish`.

### Premortems

- **10x scale:**
  - *Breaks:* six verbs each own a slice of routing, so one fix to the route rules has to be made six times. Side-effect verbs that also route get re-run on every resume. At 10x parallel runs, a re-run that opens a PR or commits twice becomes a real collision. The design and plan close is already a shared-`dev` push race (`design-plan-close-throwaway-origin-dev-worktree`).
  - *Observability:* only what each verb happens to print. Nothing shared shows misroutes across verbs.
  - *Recovery:* by hand, per verb.
- **6 months later:**
  - *Breaks:* a route value is renamed in one verb, and the prose in two workflows still matches the old string. Exit-code meanings drift per verb (exit 1 means "no PR" in `prs probe` but "red" in `prs checks`).
  - *Observability:* only the prose-pinning tests that happen to quote the old string. About 60 of these sit across 9 audit files today (`workflow-shape.test.ts` 36, `ship-invariants.test.ts` 9).
  - *Recovery:* hunt across verbs and workflows.
- **On-call at 3am:**
  - *Page shape:* a duplicate PR, a double commit on `dev`, or a stop after a partial action.
  - *Diagnosability:* poor. The verb did the action and decided the route in one call, so a failure mid-call leaves it unclear which half ran.
  - *Recovery:* inspect `git log`, the open PRs and `status.jsonl` by hand before re-running.
- **Author leaves:**
  - *Breaks:* the routing rules live as scattered `if` branches inside large verbs (`runs.ts` is over 3,400 lines). Only the author knows which verb owns which route.

### Risk-mitigation guidance

- If B is picked, require the Approach A re-run test for every verb that both acts and routes, and use one shared exit-code vocabulary document in `.bkit/cli.md`.
- Add the route-sync audit from Approach A anyway. It is cheap, and it is the only defence against drift between verb and prose.
- Split the answers verb around the subagent turn, as in A item 4.

## Approach C — One re-entrant close state machine per workflow

**Summary:** `bkit <noun> next --workflow=X` advances a state machine stored in the status log by one transition per call: probe → close → push → open PR → dispatch → wait → comment. It hands back to the agent only at exit 80 (MCP), exit 81 (lock wait), a subagent turn or an owner question. This removes the most condition lines.

### Premortems

- **10x scale:**
  - *Breaks:* one engine module sits on every workflow's close path, so one bug stops every close on every host at once. That is the largest blast radius of the three. The MCP fallback splits the machine into many hand-back states, and each one is a new resume point.
  - *Observability:* a state row per transition gives good per-run visibility.
  - *Recovery:* a bad transition table needs an engine release. Prose cannot route around it.
- **6 months later:**
  - *Breaks:* states added for one workflow leak into the others. The machine re-encodes push rules owned elsewhere (`#849` / `#924` local landing, `#1003` merge gate). Proving Q6 ("every route kept verbatim") through a state machine is hard, because routes are no longer readable in the workflow.
  - *Observability:* the state graph is visible only in code.
  - *Recovery:* by migration, if stored state shapes change (`bkit migrations` rule: owner-confirmed only).
- **On-call at 3am:**
  - *Page shape:* "stuck in state X".
  - *Diagnosability:* good per transition, but the owner cannot read the workflow to see what should happen next.
  - *Recovery:* hand-editing state rows, which the threat model treats as a guard bypass.
- **Author leaves:**
  - *Breaks:* the highest concentration of knowledge of the three. One module encodes six workflows' close semantics, CI-wait turn limits and host timeouts.

### Risk-mitigation guidance

- If C is picked, limit it to debug Step 11 first, which has the most condition lines and the most push modes. Keep the others on A.
- Keep each `runs gate --wait` budget under the smallest host's command timeout. Keep the exit 11 / **CI wait turn-loop** hand-back.
- Keep every state transition a pure function of the stored rows, so a re-run is the recovery path.

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Approach A: route verbs are pure readers or proven-idempotent actions, held to the prose by a route-sync audit | B: route fields on each side-effect verb; C: one re-entrant close state machine | `Decision order` step 2: `981-unlanded-close-resume-and-land-exit-routing`, `958-engine-facts-go-to-status-jsonl-md-is-prose-only`, `1001-decisions-route-owns-pause-routing` and `842-ship-mcp-facts-use-engine-safety-decisions` route from recorded facts. B loses resume safety and drift detection. C has the largest blast radius and makes Q6 hard to prove. Goal: Runs finish unattended. |
| Item 2 routes through `bkit loops next --workflow=debug`, not `status route --next` | A new debug-only `status route --next` | Step 2: owner decision `1013-debug-test-routing-shares-loops-next` (ACTIVE) is newer than the issue text, and `1000-loops-next-unifies-build-fix-loops` builds the same verb. Two routing verbs would duplicate logic. |
| Item 4 is two calls around the update subagent: open (refuses a missing status log, issues invocations) and finish (plan-check route, comment, commit on local `dev`, never push) | One command that applies, checks and lands | Step 3: `bkit-plan.md:542-554` puts a model turn (`@bkit-plan-update`) between the record and the check, and an engine command cannot span it. Q3 (newer than the issue's "lands them on `origin/dev`") keeps the commit local. |
| Item 6 maps `runs context` exits 3, 7, 8 and 9 to the existing **Failure Path**, with the engine's printed reason | Give an exit a new destination (for example, exit 8 "no CI run yet" → wait) | Step 1: Q6 settled refactor-only, so a new destination is a behaviour change and goes to the human. Mapping onto the existing **Failure Path** (`bkit-auto.md:79`) adds no destination. |
| Item 5 fits in part: a read-only publish preflight for build Step 16 sub-steps 1-2 (existing PR + migration scan → `next`, `forceBuild`). The held path and the MCP / tracker fallback lines stay | Defer all of Step 16; or fold the whole publish path into one verb | Step 3: in `bkit-build.md:1365-1547`, most condition lines are exit-80 MCP branches, tracker `done = false` fallbacks and exit-81 re-runs, which no engine command can absorb (Q4). Sub-steps 1-2 have one right answer. |
| Acting verbs that print a route each get a re-run unit test | Trust idempotency by inspection | Goal: Checks over instructions. A resumed close is the draft's first edge case. |

## Cross-Approach Risks

1. **Items 2 and 5 overlap planned, unbuilt work.**
   - `docs/plans/202612/1013-tests-workflows-engine-plan.md` already plans to replace `bkit-debug.md` Step 3's routing with `loops next`.
   - `docs/plans/202612/1000-build-one-engine-plan.md` (plan re-closed 2026-12-15 per its status log) deletes Step 16's exit-81 lines and adds `loop-defs.ts`.
   - Neither verb exists on this branch: no `loops next` in `.bkit/core/workflows/`, and no `loop-defs.ts`.
   - With one plan (Q1), #1005 either waits on #1000 and #1013 as well as #1137, or drops item 2. Dropping it is a scope change, so it goes to the human.
2. **Q6 against item 6.** "No route is added" (Q6) and "exits 3, 7, 8 and 9 each get a route" (draft edge case) are reconciled only by mapping every exit to the existing **Failure Path**. Any other destination needs the owner. `runs context` also returns exit 1 (PR unreadable) and exit 80 (`gh` missing). Exit 80 is already routed by `bkit-auto.md:48`; exit 1 is not routed. The design should state where exit 1 goes.
3. **Prose-pinning audits.** About 60 references across 9 files in `.bkit/core/engine/audits/` quote the exact sentences these steps use. When a prose assertion is deleted, the safety invariant it pinned (Q6) must move into an engine unit test. The plan should map each deleted assertion to its replacement, or the refactor silently drops a check.
4. **Shared clauses and the word ceiling.**
   - Lines such as `**If** exit 81 → end turn, re-run this block.`, the **CI wait turn-loop** protocol and the **Labels** fallback are shared clauses (`.bkit/instructions.md` § Clauses), so the `Shared instructions` rule applies before editing them.
   - The workflow word ceiling must be lowered in this change (`1028-ceiling-per-folder-lowered-by-the-shrinking-change`), and its record can conflict with parallel builds.
5. **Condition counts are stale.** The baseline is `138a8e9e1`. `#1188` adds lines to every workflow file and `#1137` rewrites plan and design Step 12 sub-step 8. The ceiling test must be recorded against the rebased post-change file, not the issue's numbers.
6. **MCP fallback limits the saving.** The engine cannot call MCP (Q4), so every exit-80 branch stays as prose. The issue's "about 35 go" for debug Step 11 counts lines that may have to stay. The plan should recount after classifying each line.
7. **One PR, every close path.** A regression stops the close of all six workflows at once. `Verify before complete` should cover a dogfood close of each workflow on a scratch consumer, including a `gh`-missing (MCP) close and a resumed close.
8. **Host parity.** Any blocking wait (`runs gate --wait`, `--budget-s`) must stay under the shortest host command timeout (`Provider parity`), with the exit 11 hand-back kept.
9. **Same-file divergence from other plans.** `#1004` rewrites Step 1 of the five phase workflows (auto excluded, per its deferral `1004-auto-and-router-step-1-outside-workflows-begin`). `#1003` owns ship's merge gate. Both touch the same files this plan edits.
10. **Stale reference.** The issue cites `bkit status invocation` at `status.ts:711-780`. It now sits at `.bkit/core/engine/commands/workflow/status.ts:788-1008`.
