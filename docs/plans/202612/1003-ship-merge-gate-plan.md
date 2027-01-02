# Ship: the merge gate prints the next step Implementation Plan

## Context

Ship Step 10 (the Merge Gate) has 34 condition lines, mostly from one `bkit counters route --name=MERGE_ATTEMPT` block pasted seven times across Steps 9 and 10. This plan moves that choice into `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry`; every existing `/bkit-ship` route stays as it is ([#1003](https://github.com/cbartens/bkit/issues/1003), [spec corrections](https://github.com/cbartens/bkit/issues/1003#issuecomment-8212060660), finding G6 of [#964](https://github.com/cbartens/bkit/issues/964)).

## Narrative

When `/bkit-ship` cannot merge a pull request, the `bkit` command that found the problem also prints the next step, and ship follows it. What happens in each case stays the same.

## Success Criteria

1. `bkit runs gate` (with `--file` / `--record`, without `--capstone-only`), `bkit runs revalidate` (on exit 21) and `bkit prs merge --ship-retry --file` apply the `ship.merge` counter themselves and print `next` (`merge` / `merged`, `step-3`, `step-9`, `regenerate`, `ask` or `failure`; `null` on exit 80), `nextStep`, `limitNext`, `mergeRounds`, `mergeMax` and `mergeAsk`, matching every existing route. No exit code and no gate condition changes.
2. `runs.test.ts` and `prs.test.ts` cover every `next` value and boundary, including the attempt that uses up `ship.merge.maxAttempts` with `ask: true`, `ask: false` and headless (all print `next: "ask"`), and after an `allowance-granted` row.
3. `.bkit/core/workflows/bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls left in Step 9 or Step 10, and Step 10 has fewer condition lines than the 34 on `dev` at `028a97089`.
4. `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, `docs/observability.md`, `docs/testing.md`, `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `owner-wait-rows.test.ts`, the `bkit-ship` render snapshot, `dist/` and the installed mirrors (`bkit upgrade`) are updated, with `bkit check` and `pnpm bkit:gate:static-unit-integration` green.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `runs gate` passes (exit 0) | `next: "merge"`, `nextStep: null`, `limitNext: null` |
| `runs gate` refuses with stale base (exit 19) or non-bookkeeping change (exit 17) within limit | `next: "step-3"` (and `reconcileRequired: true` on exit 17) |
| `runs gate` refuses with no run / in progress / stale green (exit 10, 11 or 14) within limit | `next: "step-9"`, `revalidateReason: "gate-refusal"` |
| `runs gate` refuses with red CI (exit 12) and `regenerable: true` | Within limit: `next: "regenerate"`, `mergeRounds` = current count. Used up: `next: "ask"`, `limitNext: "sub-step-1"`, `nextStep: "/bkit-debug {FID}"`, whatever `mergeAsk` is |
| `runs gate` refuses with red CI (exit 12) and `regenerable: false` | `next: "failure"`, `nextStep: "/bkit-debug {FID}"` at once, without asking |
| `runs gate` refuses with a terminal gate error (exit 13, 15, 16, 18 or 20) | `next: "failure"`, `nextStep: null` at once, without asking |
| `runs gate` exit 20 because the PR head is unreadable | `next: "failure"`; no refusal row, as today |
| Any bounded refusal (10, 11, 12 regenerable, 14, 17, 19, 21, or `prs merge` `revalidate` / `integrate`) uses up `ship.merge.maxAttempts` | Always `next: "ask"` with the exact `limitNext` (`step-3`, `step-9` or `sub-step-1`), `mergeRounds`, `mergeMax`; `mergeAsk` carries the setting (`false` when `ask: false` or headless). `reconcileRequired` (17) and `revalidateReason` (10, 11, 14) are still printed |
| `prs merge` route `revalidate` (within limit or used up) | `reconcileRequired: true`, `revalidateReason: "gate-refusal"` |
| `prs merge` route `stop` | `next: "failure"` |
| A PR that was merged into the wrong base | Still reads as `next: "merged"`, as today |
| Exit 80 from `runs gate`, `runs revalidate` or `prs merge` | `next: null`, so the existing MCP fallback still runs |
| `runs gate` without `--file` / `--record` (e.g. a standalone debug call), or with `--capstone-only` | Keeps the existing output shape, with no `status.jsonl` needed |
| An `allowance-granted` row from **Merge Question** `Try again` | Raises the effective `mergeMax` to `allowance * (1 + grants)`, exactly as `counters route` did |
| A `runs gate`, `runs revalidate` (exit 21) or `prs merge` call prints no `next`, outside exit 80 | Ship takes the **Failure Path**, as a failed count does today |
| A regeneration ends `unchanged` or `undeclared` | The workflow still holds `/bkit-debug {FID}` as `NEXT_STEP` itself |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Shared `ship.merge` helper counts `ship-merge-pr` + `ship-gate-refusal` rows (plus optional `extraAttempts`), honours frozen run limits, `allowance-granted` and headless `ask: false` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `bkit runs gate` emits every `next` (`merge`, `step-3`, `step-9`, `regenerate`, `ask`, `failure`), `nextStep`, `limitNext`, `reconcileRequired` and `revalidateReason` across all gate codes and limit exhaustion, and no routing fields without `--record` / `--file` or with `--capstone-only` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| A used-up limit on `runs gate` prints `ask` for `ask: true`, `ask: false` and headless, with `mergeAsk` carrying the setting and `reconcileRequired` / `revalidateReason` kept | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| Exit 80 prints `next: null` from `runs gate` and `runs revalidate`; an unreadable PR head prints `failure` and writes no row | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| `bkit runs revalidate` on exit 21 emits `next` (`step-3`, `ask`) and `limitNext` using the shared `ship.merge` counter | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| `bkit prs merge --ship-retry --file` emits `next` (`merged`, `step-9`, `step-3`, `ask`, `failure`) and `limitNext`, including limit exhaustion and a merge into the wrong base | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 2 |
| `prs merge --ship-retry` counts the pending attempt and `allowance-granted` rows | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 2 |
| `prs merge --ship-retry` prints `reconcileRequired` and `revalidateReason` on `revalidate`, and `next: null` on exit 80 | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 2 |
| `bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls in Steps 9–10, fewer than 34 Step 10 condition lines, and keeps all merge-safety and reconciliation invariants | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| Step 10 holds `NEXT_STEP` on every red-run route and on no other | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| The gate-refusal re-entry is bounded by the printed route, and no routing block is left in the workflow | Unit | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` | 4 |
| Counter-prose audit accepts engine-owned `MERGE_ATTEMPT` routing alongside `counters grant --name=MERGE_ATTEMPT` | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 4 |
| A used-up merge limit still reaches the **Merge Question**, which records its unasked Stop | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | 4 |
| Rendered `bkit-ship` workflow snapshot stays synced | Unit | `.bkit/core/engine/render/trackers.test.ts` | 4 |
| exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| one count covers refusals and failed merges: the workflow holds no routing block of its own | Unit | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` | 6 |
| Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |

## Out of Scope

- Adding base-commit red-CI detection (`bkit tests base` / `fix dev first` route), explicitly excluded by `1003-ship-merge-gate-keeps-existing-routes`.
- Deciding whether an earlier Step 5/6 check can be reused (tracked in [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982)).
- A PR that was merged into the wrong base still reads as merged, as today. Changing that is out of scope.
- Any change to exit codes or gate conditions, CI workflows or hooks.

## Open Questions & Assumptions

- **Assumption:** [check this first] a wrong `next` value could allow an unsafe merge → every gate / revalidate / merge exit code and limit boundary is pinned in `counters.test.ts`, `runs.test.ts` and `prs.test.ts` before the Step 9–10 prose is deleted.
- **Assumption:** `runs gate` counts rows from `--record`, else `--file`; `prs merge --ship-retry` without `--file` prints no routing fields → ship passes both on every merge-gate call.
- **Assumption:** [#982](https://github.com/cbartens/bkit/issues/982) shares `bkit-ship.md`, `ship-invariants.test.ts`, the `bkit-ship.none.txt` snapshot, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `dist/cli.js` → whichever lands second updates its branch from `dev` first.
- **Assumption:** other test files may hold a check tied to the text Steps 9 and 10 lose → each may change under `1003-tests-pinned-to-removed-merge-text-approved` (owner, 2026-12-30, "Q3 A"): test files only, only such checks, each replaced by an equal one, never removed or loosened, and every such file named in the build report.

## Breaking Changes & Naming Review

No breaking change: the outputs and the flag are additions, and no exit code or gate condition changes.

Names: output keys `next`, `nextStep`, `limitNext`, `reconcileRequired`, `revalidateReason`, `mergeRounds`, `mergeMax`, `mergeAsk`; optional flag `--file` on `bkit prs merge`; engine function `routeShipMergeAttempt`.

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json`: lower the `workflows` count to the total that `pnpm bkit:text:ceiling lower` writes. Never raise it.
- `.bkit/core/engine/commands/workflow/counters.ts`, `runs.ts`, `prs.ts`: the shared helper, the printed fields above and the optional `--file` on `prs merge --ship-retry`. No exit code changes, and no gate condition changes.
- `.bkit/core/workflows/bkit-ship.md`: Step 9, Step 10 and the **Limits** line, plus the matching text in `.bkit/instructions.md`, the rendered host copies and the `bkit-ship` snapshots.
- `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`: assertions pinned to the seven removed blocks move to the printed route.
- `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the one `**If** exit 1 →` check moves to the printed `ask` route; its other checks stay as they are (owner decision `1003-tests-pinned-to-removed-merge-text-approved`).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Alternative Approaches & Recommendations

1. **Smallest approach — keep the routing in the workflow and merge the seven pasted blocks into one shared prose block.** It leaves out any engine change. It gives up the engine deciding the route, so the model still reads exit codes and counter results. Not taken: `Decision order` step 4, goal "Engine over agents".
2. **Also add a base-commit red-CI `fix dev first` route.** Rejected by the owner: "Owner scope decision: keep the existing `/bkit-ship` merge-gate routes only (do not add a `fix dev first` base-CI route in this issue)." `Decision order` step 7.
3. **Print `failure` for a used-up limit when `ask` is off or headless.** Rejected: today that case goes to the **Merge Question**, records the recommended Stop and hands over without running `workflows fail`. `Decision order` step 7, goal "Runs finish unattended".

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries | partial | Says verbs live in `commands/`; nothing on routing. The source files are the evidence. No doc change. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None. |
| security | `docs/security.md` | no — no auth, secret or untrusted-input change, and no gate condition changes | `docs/security.md` § Trust boundaries | covered | None. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Ship merge-gate + bookkeeping test coverage | covered | Describes `counters route --point=ship.merge`. Update in TASK 3. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § `[bkit-runs]` prefix — ship merge gate | covered | Lacks the printed route. Update in TASK 3. |
| data schema | `docs/data-schema.md` | no — no database change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI behaviour change | none | none | None. |
| noise, setup | `docs/noise.md`, `docs/setup.md` | no — no log level or setup change | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Count merge arrivals against `ship.merge` inside the engine | `.bkit/core/engine/commands/workflow/counters.ts` | `grep -n 'pointLimit\|counterValue\|limitOf\|grantCount' counters.ts`; `grep -rn 'ship\.merge\|MERGE_ATTEMPT' .bkit/core/engine --include='*.ts'`; `grep -n -i 'counter\|merge gate\|ship' docs/capabilities.md` (no capability row) | `limitOf`, `pointLimit`, `derivedRows`, `typedRowCount` — cover the limit, grants and counting; no one call for the ship merge count | EXTEND | Export `routeShipMergeAttempt`, built from `limitOf`, `activeDoneSteps` and `typedRowCount`. |
| Print the next route from the gate and revalidation | `.bkit/core/engine/commands/workflow/runs.ts` | `grep -n 'runGate\|runRevalidate\|ship-gate-refusal' runs.ts` | `runGate`, `runRevalidate` — classify and record every refusal; print no route | EXTEND | Add the routing fields to both outputs. |
| Print the next route from a refused merge | `.bkit/core/engine/commands/workflow/prs.ts` | `grep -n 'mergePr\|ship-retry\|route:' prs.ts` | `mergePr` — prints `route` (`merged` / `revalidate` / `integrate` / `stop`); no limit applied | EXTEND | `prsCommand` accepts `--file` and adds the routing fields. |
| Ship follows the printed route | `.bkit/core/workflows/bkit-ship.md` | `grep -n 'MERGE_\|NEXT_STEP\|LIMIT_NEXT' bkit-ship.md` | Steps 9 and 10 — seven pasted `counters route` blocks | EXTEND | Replace the blocks with routing on `next`. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extract a shared `ship.merge` attempt-routing helper in `counters.ts`
  - **READ:** `pointLimit` in `.bkit/core/engine/commands/workflow/counters.ts`: frozen `workflow-started` limit lookup, `grantCount` and `headlessRun` handling
  - **READ:** `limitOf` in `.bkit/core/engine/commands/workflow/counters.ts`: the limit, `ask` and grant maths to reuse
  - **READ:** `counterValue` in `.bkit/core/engine/commands/workflow/counters.ts`: how `ship-merge-pr:count` + `ship-gate-refusal:count` is derived
  - **READ:** `docs/architecture.md`: § Package boundaries
  - **READ:** `docs/technology.md`: § Conventions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: export `routeShipMergeAttempt({ cwd, file, extraAttempts? })` that counts active-run `ship-merge-pr` DONE rows + `ship-gate-refusal` rows (+ `extraAttempts`), applies the frozen `ship.merge` max and `allowance-granted` rows, and returns `{ value, max, ask, exceeded }`
  - **DONE WHEN:** the helper matches `bkit counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --workflow=ship --point=ship.merge` on every boundary, and `counters.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression` fails on a used-up merge limit reading as still within it, or a headless run reading as askable

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Emit `next`, `nextStep`, and `limitNext` from `bkit runs gate`, `bkit runs revalidate`, and `bkit prs merge --ship-retry` — gaps carried by TASK 6
  - **DEPENDS ON:** 1
  - **READ:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: every gate exit code, both early returns (exit 80, unreadable PR head), `ship-gate-refusal` recording and emitted fields
  - **READ:** `runRevalidate` in `.bkit/core/engine/commands/workflow/runs.ts`: exit 21 recording and output, and the exit 80 paths
  - **READ:** `mergePr` in `.bkit/core/engine/commands/workflow/prs.ts`: the `--ship-retry` routes (`merged`, `revalidate`, `integrate`, `stop`) and exit 80 paths
  - **UPDATE:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: when `--record` or `--file` is passed without `--capstone-only`, after recording the refusal emit `next` (`merge` | `step-3` | `step-9` | `regenerate` | `ask` | `failure` | `null`), `nextStep`, `limitNext`, `reconcileRequired` (17), `revalidateReason` (`gate-refusal` on 10, 11, 14), `mergeRounds`, `mergeMax`, `mergeAsk`; call `routeShipMergeAttempt` only for bounded refusals (10, 11, 12 regenerable, 14, 17, 19). A used-up limit is always `ask` with `limitNext` `step-3` (17, 19), `step-9` (10, 11, 14) or `sub-step-1` (12). `failure` is only 12 not regenerable, 13, 15, 16, 18, 20; the unreadable-head return prints `failure` and writes no row; exit 80 prints `next: null`, including the early return. `nextStep` is `/bkit-debug {FID}` only on 12 not regenerable and on a used-up 12 regenerable, else `null`
  - **UPDATE:** `runRevalidate` in `.bkit/core/engine/commands/workflow/runs.ts`: on exit 21, after recording the refusal, emit `next` (`step-3` | `ask`), `nextStep: null`, `limitNext`, `mergeRounds`, `mergeMax`, `mergeAsk`; every exit 80 path prints `next: null`
  - **UPDATE:** `runsCommand` in `.bkit/core/engine/commands/workflow/runs.ts`: declare the new output keys on `gate` and `revalidate`
  - **UPDATE:** `prsCommand` in `.bkit/core/engine/commands/workflow/prs.ts`: accept optional `--file` with `--ship-retry` and emit `next` (`merged` | `step-9` | `step-3` | `ask` | `failure` | `null`), `nextStep: null`, `limitNext`, `mergeRounds`, `mergeMax`, `mergeAsk`. State `MERGED` is `merged` first, whatever the exit code. `revalidate` and `integrate` call `routeShipMergeAttempt` with `extraAttempts: 1` for the pending `ship-merge-pr` row; `revalidate` also prints `reconcileRequired: true` and `revalidateReason: "gate-refusal"`, used up or not. `stop` is `failure`. Exit 80 is `next: null`, including the early subject-lookup return
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate with `pnpm cli:sync` for the new `--file` flag (and any changed verb summary); never hand-edit the generated region
  - **DONE WHEN:** every gate / revalidate / merge exit and exhaustion path emits the existing route, no call changes its exit code (an unreadable status file only leaves `next` out), and `runs.test.ts`, `prs.test.ts` and `tools/cli-doc.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes` fails on a gate result that names no next route, or sends a terminal code anywhere but failure
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless` fails on a used-up limit ending as failure, or dropping the reconcile or revalidate reason
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` fails on either output naming no next field, or a refusal row written for an unreadable head
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs revalidate exit 21 emits next and limitNext against ship.merge limit` fails on exit 21 naming no next route
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure` fails on the merge refusing the file flag or naming no next route
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge` fails on the pending attempt being left out, so a used-up limit routes onward
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80` fails on a revalidate route that drops reconciliation

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Replace the seven pasted `MERGE_ATTEMPT` blocks in `bkit-ship.md` Steps 9 and 10 with printed `next` routing
  - **DEPENDS ON:** 2
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: **Limits** (`:83`), Step 9 (`:686-720`), Step 10 (`:722-839`), Merge Question (`:841-920`); run `pnpm instructions:show --file bkit-ship.md` before editing
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: remove all seven `counters route --name=MERGE_ATTEMPT` calls, pass `--file="{STATUS}"` to both `prs merge --ship-retry` calls, and route Steps 9 and 10 on the printed `next`, holding `nextStep`, `limitNext`, `reconcileRequired`, `revalidateReason`, `mergeRounds`, `mergeMax` and `mergeAsk` as `NEXT_STEP`, `LIMIT_NEXT`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `MERGE_ROUNDS`, `MERGE_MAX` and `MERGE_ASK`. Keep `--fresh-base`, `--facts-file`, `--match-head`, the exit 80 MCP fallbacks, `branches regenerate`, the `NEXT_STEP` held after an `unchanged` / `undeclared` regeneration, and Merge Question `counters grant`. No `next` printed, outside exit 80 → **Failure Path** (manager direction, 2026-12-30, `Decision order` step 7: a count that cannot be read goes there today). Update the **Limits** line and the Gate 10 box that name `counters route`
  - **UPDATE:** `.bkit/instructions.md`: the copies of the removed and changed lines, and the shared **Limits** clause where it differs
  - **UPDATE:** `docs/observability.md`: § `[bkit-runs]` prefix — ship merge gate, the printed route where this routing is described
  - **UPDATE:** `docs/testing.md`: § Ship merge-gate + bookkeeping test coverage and the test rows that describe this routing
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Ship Steps 9–10 and limit notes now say the engine computes `next`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `next` / `nextStep` / `limitNext` on `runs gate`, `runs revalidate` and `prs merge --ship-retry` are described, through the verb summaries and `pnpm cli:sync` if the generated table does not show them
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: with the workflow edits staged, lower the `workflows` count with `pnpm bkit:text:ceiling lower`; never raise it, and never run the script to see help
  - **DONE WHEN:** `bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls in Steps 9–10, Step 10 has fewer than 34 condition lines, `tools/instructions.test.ts` passes and `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:** n/a — workflow prose and doc edits, verified by Task 4's invariant tests and snapshot

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Update workflow invariant audits and render snapshots for engine-routed `MERGE_ATTEMPT` — gaps carried by TASK 6
  - **DEPENDS ON:** 3
  - **READ:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the three tests that assert `counters route` in Steps 9 and 10, and the `NEXT_STEP` red-run test
  - **READ:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: `counterNames` and § completeness
  - **READ:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: § Step 10 gate-refusal re-entry, which pins the old text and exactly 7 routing blocks
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: the `bkit-ship` baseline and Merge Question tests
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: replace each old assertion with an equal one on the printed route, deleting none: zero routing calls, fewer than 34 Step 10 condition lines, `step-3` / `step-9` routes, codes 10 / 11 / 14 / 17 / 19 / 21, `--fresh-base`, `RECONCILE_REQUIRED`, `branches regenerate`, Merge Question, and `NEXT_STEP` on every red-run route and no other
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: assert `counters grant --name=MERGE_ATTEMPT` in the Merge Question and engine-owned routing through `runs gate` / `runs revalidate` / `prs merge`; keep `MERGE_ATTEMPT` in the guarded `names` list so the non-vacuity and red-proof tests still cover it
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: move the re-entry, bound and seven-block assertions to the printed route, deleting none
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: move the one `**If** exit 1 →` Merge Question check to the printed `ask` route; keep its other checks as they are (`1003-tests-pinned-to-removed-merge-text-approved`)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerate through `render/trackers.test.ts`
  - **DONE WHEN:** `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `owner-wait-rows.test.ts` and `render/trackers.test.ts` all pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines` fails while pasted routing blocks remain
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes stale bases and refused merges through the bounded integration or validation loop` fails on integration or validation not being reached from the printed route
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes late revalidation code and gate seventeen through reconciliation before merge` fails on late code reaching the merge without following the printed route to reconciliation
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14` fails on a poll code not reaching Step 9 through the printed route
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other` fails on a red-run route that does not hold the printed next step
    - `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value` fails on the workflow counting the re-entry itself
    - `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` fails on any pasted routing block left behind
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `MERGE_ATTEMPT is granted via counters grant and routed by the engine` fails on a workflow block still routing the merge counter

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check` — gaps carried by TASK 6
  - **DEPENDS ON:** 1, 2, 3, 4
  - **UPDATE:** `dist/commands/workflow/counters.js`: rebuild with `pnpm build`
  - **UPDATE:** `dist/commands/workflow/runs.js`: rebuild with `pnpm build`
  - **UPDATE:** `dist/commands/workflow/prs.js`: rebuild with `pnpm build`
  - **UPDATE:** `.bkit/workflows.md`: re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/cli.md`: re-rendered by the same upgrade
  - **UPDATE:** `.claude/commands/bkit-ship.md`: re-rendered by the same upgrade
  - **UPDATE:** `.cursor/commands/bkit-ship.md`: re-rendered by the same upgrade
  - **UPDATE:** `.opencode/commands/bkit-ship.md`: re-rendered by the same upgrade
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: re-rendered by the same upgrade
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: re-rendered by the same upgrade
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `bkit check`, `pnpm bkit:lint:prose` and `pnpm bkit:gate:static-unit-integration` all pass with zero drift
  - **TEST FIRST:** n/a — build output and rendered mirror sync

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Correct two planned tests and put `next` first in one Step 10 line

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Correct the two planned tests that expect the wrong thing, and open one Step 10 line with `next`
  - **DEPENDS ON:** 5
  - **READ:** `docs/plans/202612/logs/1003-ship-merge-gate/build-plan-gaps-remediate-1-1-log.md`: § Required planned-test rewrites, Rewrite 1 and Rewrite 2
  - **READ:** `docs/plans/202612/logs/1003-ship-merge-gate/build-decision-1-2.md`: the owner's approval of the sensitive-file changes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/runs.test.ts`: the tests step applies Rewrite 1 as it stands, so `gh` is gone when the second `revalidate` case polls. Keep every other case. `pollOnce` and every exit code stay as they are
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`: the tests step applies Rewrite 2 as it stands, so the two `runs gate` calls are counted inside Step 10 and the only other call must be the post-merge `--capstone-only` one
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in Step 10 sub-step 1, reword the one line that routes exit 11, 14 and 10 to ``**If** `next` = step-9 (exit 11 in progress — poll, 14 stale green, or 10 no run) → Step 9.`` The route and the codes stay the same. A used-up limit has the same exit codes with `next` = ask, so the line opens with `next`, like its sibling lines
  - **UPDATE:** `.bkit/instructions.md`: the copy of that line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerate through `render/trackers.test.ts`
  - **UPDATE:** `.claude/commands/bkit-ship.md`: re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.cursor/commands/bkit-ship.md`: re-rendered by the same upgrade
  - **UPDATE:** `.opencode/commands/bkit-ship.md`: re-rendered by the same upgrade
  - **UPDATE:** `.agents/skills/bkit-ship/SKILL.md`: re-rendered by the same upgrade
  - **UPDATE:** `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`: re-rendered by the same upgrade
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: only if the `workflows` total falls, lower it with `pnpm bkit:text:ceiling lower`; never raise it
  - **DONE WHEN:** both corrected tests, the `F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14` test in `ship-invariants.test.ts`, and the whole of `runs.test.ts` and `ci-dispatch-gate-alignment.test.ts` pass by file name; `bkit check` reports 0 writes and every mirror carries the new line. The full gate `pnpm bkit:gate:static-unit-integration` runs at Step 12
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` fails on `runs revalidate` naming no next field when `gh` is gone before its probe polls
    - `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` fails on a pasted routing block left behind, or on Step 10 holding any number of `runs gate` calls other than two

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** The PR merges, `prs merge` prints none of the limit fields Step 10 tells ship to hold, and "Missing output fields → Failure Path" ends the shipped run as failed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:769` · **Round:** 1
  - **DONE WHEN:** the line says which missing fields fail the run (`next`, `verdict`, `failures`) and holds the sub-step 1 fields only when they are printed and not null, so a merged PR always reaches Step 11. `.bkit/instructions.md`, the snapshot and the mirrors carry the same line, and the `workflows` text ceiling is not raised.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed` fails on the sub-step 2 line that sends any missing field to the Failure Path

<!-- bkit:task 7 end -->
<!-- bkit:group 3 end -->
