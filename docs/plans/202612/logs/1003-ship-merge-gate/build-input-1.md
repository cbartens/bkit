## Session Prompt — this run's, newer than everything below

#1003 publish=false

## Issue description — oldest

### Narrative

Ship Step 10, the Merge Gate (the last check before the pull request is merged), has 34 `**If**` / `**Else if**` / `**Else**` condition lines on `dev` at `ea38fa3ff` (`bkit-ship.md:722-829`), the same number as at `028a97089` — the most branching prose of any step in `.bkit/core/workflows/bkit-ship.md`.

Most of those branches come from one `bkit counters route --name=MERGE_ATTEMPT` block pasted seven times across Steps 9 and 10, each followed by its own three-way exit route (`exit 0` / `exit 1 && MERGE_ASK` / `Else → Failure Path`):

- Step 9 (`runs revalidate` exit 21): `bkit-ship.md:700`
- Step 10 sub-step 1 (`runs gate` exits 19, 17, 11/14/10, and 12 with `regenerable=true`): `bkit-ship.md:736`, `:743`, `:750`, `:758`
- Step 10 sub-step 4 (`prs merge --ship-retry` `revalidate` and `integrate`): `bkit-ship.md:815`, `:823`

This is finding G6 in [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964). Per owner scope decision `docs/decisions.jsonl` key `` `1003-ship-merge-gate-keeps-existing-routes` ``, this task is a single-step refactor that moves the seven pasted `MERGE_ATTEMPT` routing blocks into the engine while keeping all existing `/bkit-ship` routes verbatim (no base-CI `fix dev first` route is added here):

- Extract one shared ship merge-attempt routing helper in `.bkit/core/engine/commands/workflow/counters.ts` that reads `ship-merge-pr:count + ship-gate-refusal:count` against the frozen `ship.merge` limit and `allowance-granted` rows (reusing `pointLimit` logic).
- Call it from `runGate` (and `runRevalidate` on exit 21) in `.bkit/core/engine/commands/workflow/runs.ts` so `bkit runs gate` emits `next` (`merge` | `step-3` | `step-9` | `regenerate` | `ask` | `failure`), `nextStep` (`"/bkit-debug {FID}"` | `null`), `limitNext` (`step-3` | `step-9` | `sub-step-1` | `null`), `reconcileRequired`, `revalidateReason`, `mergeRounds`, `mergeMax`, and `mergeAsk` (and `runs revalidate` emits `next`, `limitNext`, `mergeRounds`, `mergeMax`, `mergeAsk` on exit 21).
- Call the same helper from `prs merge --ship-retry` (accepting optional `--file="{STATUS}"` in `.bkit/core/engine/commands/workflow/prs.ts`, counting the pending `ship-merge-pr` attempt via `extraAttempts: 1`) so Step 10 sub-step 4 routes directly on `next` (`merged` | `step-9` | `step-3` | `ask` | `failure`) with zero `counters route --name=MERGE_ATTEMPT` calls left in Step 9 or Step 10.
- Simplify `.bkit/core/workflows/bkit-ship.md` Steps 9 and 10 to follow the printed `next` / `nextStep` / `limitNext` directly, removing all seven pasted `counters route --name=MERGE_ATTEMPT` blocks while preserving every existing safety check (`--fresh-base`, `--facts-file`, `--match-head`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `branches regenerate`, and **Merge Question** `counters grant`).

**Shared files with [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982):** the two issues change different steps, and neither waits for the other. `#982` is in v7.1 and this one is in v7. Both change `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, the `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` render snapshot, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `dist/cli.js`, so whichever lands second updates its branch from `dev` first.

### Success Criteria

- `bkit runs gate` (with `--file` / `--record`), `bkit runs revalidate` (on exit 21), and `bkit prs merge --ship-retry --file` apply the `ship.merge` counter directly and print `next` (`merge` / `merged`, `step-3`, `step-9`, `regenerate`, `ask`, or `failure`), `nextStep`, `limitNext`, `mergeRounds`, `mergeMax`, and `mergeAsk` matching every existing route verbatim.
- `runs.test.ts` and `prs.test.ts` cover every `next` value and boundary, including the attempt that exhausts `ship.merge.maxAttempts` with `ask: true` vs `ask: false` / headless and after an `allowance-granted` row.
- `.bkit/core/workflows/bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls left in Step 9 or Step 10, and Step 10 has fewer condition lines than the 34 on `dev` at `028a97089`.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, render snapshots (`render/trackers.test.ts`), `dist/`, and installed mirrors (`bkit upgrade`) are updated with `bkit check` and `pnpm bkit:gate:static-unit-integration` green.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `runs gate` passes (exit 0) | Emits `next: "merge"`, `nextStep: null`, `limitNext: null` |
| `runs gate` refuses with stale base (exit 19) or non-bookkeeping change (exit 17) within limit | Emits `next: "step-3"` (and `reconcileRequired: true` on exit 17) |
| `runs gate` refuses with no run / in progress / stale green (exit 10, 11, or 14) within limit | Emits `next: "step-9"`, `revalidateReason: "gate-refusal"` |
| `runs gate` refuses with red CI (exit 12) and `regenerable: true` within limit | Emits `next: "regenerate"`, `mergeRounds` = current count; on exhaustion with `ask: true` emits `next: "ask"`, `limitNext: "sub-step-1"`, `nextStep: "/bkit-debug {FID}"`; with `ask: false` or headless emits `next: "failure"`, `nextStep: "/bkit-debug {FID}"` |
| `runs gate` refuses with red CI (exit 12) and `regenerable: false` | Emits `next: "failure"`, `nextStep: "/bkit-debug {FID}"` immediately without asking |
| `runs gate` refuses with terminal gate error (exit 13, 15, 16, 18, or 20) | Emits `next: "failure"`, `nextStep: null` immediately without asking |
| Any bounded refusal (`10`, `11`, `12` regenerable, `14`, `17`, `19`, `21`, or `prs merge` `revalidate` / `integrate`) exhausts `ship.merge.maxAttempts` | With `ask: true` (non-headless): emits `next: "ask"` with the exact `limitNext` (`step-3`, `step-9`, or `sub-step-1`), `mergeRounds`, `mergeMax`; with `ask: false` or headless: emits `next: "failure"` |
| `runs gate` runs without `--file` / `--record` (e.g. `--capstone-only` or standalone debug call) | Keeps existing output shape cleanly without requiring `status.jsonl` |
| `allowance-granted` row exists in `status.jsonl` from **Merge Question** `Try again` | Raises effective `mergeMax` to `allowance * (1 + grants)` exactly as `counters route` did |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Shared `ship.merge` attempt-routing helper counts `ship-merge-pr` + `ship-gate-refusal` rows (plus optional `extraAttempts`), honours frozen run limits, `allowance-granted`, and headless `ask: false` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` |
| `bkit runs gate` emits every `next` (`merge`, `step-3`, `step-9`, `regenerate`, `ask`, `failure`), `nextStep`, `limitNext`, `reconcileRequired`, and `revalidateReason` across all gate codes and limit exhaustion | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` |
| `bkit runs revalidate` on exit 21 emits `next` (`step-3`, `ask`, `failure`) and `limitNext` using the shared `ship.merge` counter | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` |
| `bkit prs merge --ship-retry --file` emits `next` (`merged`, `step-9`, `step-3`, `ask`, `failure`) and `limitNext` including limit exhaustion | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` |
| `bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls in Steps 9–10, fewer than 34 Step 10 condition lines, and keeps all merge-safety and reconciliation invariants | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` |
| Counter-prose audit accepts engine-owned `MERGE_ATTEMPT` routing alongside `counters grant --name=MERGE_ATTEMPT` | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` |
| Rendered `bkit-ship.*` workflow snapshots stay synced after `bkit upgrade` | Integration | `.bkit/core/engine/render/trackers.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Extract a shared `ship.merge` attempt-routing helper in `counters.ts`
  - **READ:** `pointLimit` in `.bkit/core/engine/commands/workflow/counters.ts`: inspect frozen `workflow-started` limit lookup, `grantCount`, and `headlessRun` handling
  - **READ:** `counterValue` in `.bkit/core/engine/commands/workflow/counters.ts`: inspect `ship-merge-pr:count` + `ship-gate-refusal:count` derivation
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: export a shared helper (e.g. `routeShipMergeAttempt`) taking `{ cwd, file, extraAttempts? }` that counts active-run `ship-merge-pr` + `ship-gate-refusal` rows (+ `extraAttempts`), evaluates frozen `ship.merge` max and `allowance-granted` rows, and returns `{ value, max, ask, exceeded }`
  - **DONE WHEN:** the shared helper matches `bkit counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --workflow=ship --point=ship.merge` on every boundary and `counters.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression` fails on missing `routeShipMergeAttempt` export
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Emit `next`, `nextStep`, and `limitNext` from `bkit runs gate`, `bkit runs revalidate`, and `bkit prs merge --ship-retry`
  - **DEPENDS ON:** 1
  - **READ:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: inspect all gate exit codes (`0`, `10`, `11`, `12` with `regenerable`, `13`, `14`, `15`, `16`, `17`, `18`, `19`, `20`), `ship-gate-refusal` recording, and emitted fields
  - **READ:** `runRevalidate` in `.bkit/core/engine/commands/workflow/runs.ts`: inspect exit `21` `ship-gate-refusal` recording and output
  - **READ:** `mergePr` in `.bkit/core/engine/commands/workflow/prs.ts`: inspect `--ship-retry` routes (`merged`, `revalidate`, `integrate`, `stop`)
  - **UPDATE:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: when `--file` / `--record` is passed (non-`capstoneOnly`), call the shared `ship.merge` helper after recording `ship-gate-refusal` and emit `next` (`merge` | `step-3` | `step-9` | `regenerate` | `ask` | `failure`), `nextStep`, `limitNext`, `reconcileRequired`, `revalidateReason`, `mergeRounds`, `mergeMax`, `mergeAsk`
  - **UPDATE:** `runRevalidate` in `.bkit/core/engine/commands/workflow/runs.ts`: on exit `21`, call the shared helper after recording `ship-gate-refusal` and emit `next` (`step-3` | `ask` | `failure`), `limitNext`, `mergeRounds`, `mergeMax`, `mergeAsk`
  - **UPDATE:** `runsCommand` in `.bkit/core/engine/commands/workflow/runs.ts`: document the new emitted routing fields on `gate` and `revalidate`
  - **UPDATE:** `prsCommand` in `.bkit/core/engine/commands/workflow/prs.ts`: accept optional `--file` with `--ship-retry` and emit `next` (`merged` | `step-9` | `step-3` | `ask` | `failure`), `limitNext`, `mergeRounds`, `mergeMax`, `mergeAsk` (using `extraAttempts: 1` for the pending `ship-merge-pr` row)
  - **DONE WHEN:** every gate/revalidate/merge exit and exhaustion path emits the exact existing route, and `runs.test.ts` and `prs.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes` fails on missing `next` / `nextStep` fields in `runs gate` output
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs revalidate exit 21 emits next and limitNext against ship.merge limit` fails on missing `next` field in `runs revalidate` exit 21 output
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure` fails on missing `--file` / `next` routing in `prs merge`
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Replace the seven pasted `MERGE_ATTEMPT` blocks in `bkit-ship.md` Steps 9 and 10 with printed `next` routing
  - **DEPENDS ON:** 2
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: inspect Step 9 (`:686-710`), Step 10 (`:722-829`), Merge Question (`:841-911`), and Contract **Limits** (`:83`)
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: remove all seven `counters route --name=MERGE_ATTEMPT` calls (`:700`, `:736`, `:743`, `:750`, `:758`, `:815`, `:823`), pass `--file="{STATUS}"` to `prs merge --ship-retry`, and route Steps 9 and 10 directly on the printed `next`, `nextStep`, `limitNext`, `reconcileRequired`, `revalidateReason`, `mergeRounds`, `mergeMax` while preserving `--fresh-base`, `--facts-file`, `branches regenerate`, and Merge Question `counters grant`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update Ship Steps 9–10 and **Limits** notes to reflect engine-computed `next` routing
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: document the `next` / `nextStep` / `limitNext` outputs on `runs gate`, `runs revalidate`, and `prs merge --ship-retry`
  - **DONE WHEN:** `bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls in Steps 9–10 and Step 10 has strictly fewer than 34 condition lines
  - **TEST FIRST:** n/a — workflow prose and doc edits verified by Task 4's invariant and snapshot tests
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Update workflow invariant audits and render snapshots for engine-routed `MERGE_ATTEMPT`
  - **DEPENDS ON:** 3
  - **READ:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: inspect the three tests that assert `counters route --name=MERGE_ATTEMPT` in Steps 9 and 10 (`:250-300` and `:816-829`)
  - **READ:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: inspect `:515-565`, asserting `MERGE_ATTEMPT` discovery and `counters route`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: assert that Steps 9 and 10 have zero `counters route --name=MERGE_ATTEMPT` calls, Step 10 has fewer than 34 condition lines, and Step 10 routes on `runs gate` / `prs merge` printed `next` while keeping all safety invariants (`--fresh-base`, `RECONCILE_REQUIRED`, codes 10/11/14/17/19, `branches regenerate`, Merge Question)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: update the `MERGE_ATTEMPT` assertion to verify `counters grant --name=MERGE_ATTEMPT` in Merge Question and engine-owned routing in `runs gate` / `runs revalidate` / `prs merge`
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: refresh `.bkit/core/engine/render/__snapshots__/` for `bkit-ship.*`
  - **DONE WHEN:** `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, and `render/trackers.test.ts` all pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines` fails while pasted `counters route --name=MERGE_ATTEMPT` blocks remain
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `MERGE_ATTEMPT is granted via counters grant and routed by the engine` fails on stale `counters route` prose expectation
    - `.bkit/core/engine/render/trackers.test.ts` `rendered bkit-ship snapshots reflect engine-routed Step 9 and Step 10` fails on stale `bkit-ship.*` snapshots
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **UPDATE:** `dist/cli.js`: rebuild compiled engine via `pnpm build`
  - **UPDATE:** `.bkit/workflows.md`: re-rendered alongside `.bkit/cli.md` and host `bkit-ship` mirrors via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DONE WHEN:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `bkit check`, and `pnpm bkit:gate:static-unit-integration` all pass with zero drift
  - **TEST FIRST:** n/a — build output and rendered mirror sync
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Locked scope (`docs/decisions.jsonl` key `` `1003-ship-merge-gate-keeps-existing-routes` ``):** Keep all existing `/bkit-ship` merge-gate routes verbatim; do NOT add a base-commit red-CI `fix dev first` route in this issue.
- **Shared files:** [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982) edits ship Steps 5-6 and `branches.ts` but shares `.bkit/core/workflows/bkit-ship.md`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, the `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` render snapshot, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `dist/cli.js` with this issue. The one that lands second updates its branch from `dev` first.
- **Merge safety risk:** A wrong `next` value could allow an unsafe merge. Pin every gate/revalidate/merge exit code and limit-exhaustion boundary in `runs.test.ts`, `prs.test.ts`, and `counters.test.ts` before deleting the Step 9–10 prose.

### Out of Scope

- Adding base-commit red-CI detection (`bkit tests base` / `fix dev first` route), explicitly excluded by `1003-ship-merge-gate-keeps-existing-routes`.
- Deciding whether an earlier Step 5/6 check can be reused (tracked in [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982)).

### References

- `docs/decisions.jsonl` key `` `1003-ship-merge-gate-keeps-existing-routes` ``
- Related issues:
  - [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982)
  - [#997 — Workflows: five step routes move from prose into the engine](https://github.com/cbartens/bkit/issues/997)
  - [#905 — Feature: Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905)
- `.bkit/core/engine/commands/workflow/counters.ts` (`pointLimit`, `counterValue`, `countersCommand`)
- `.bkit/core/engine/commands/workflow/runs.ts` (`shipGate`, `runGate`, `runRevalidate`, `runsCommand`)
- `.bkit/core/engine/commands/workflow/prs.ts` (`mergePr`, `prsCommand`)
- `.bkit/core/workflows/bkit-ship.md` Step 9 (`:686-710`), Step 10 (`:722-829`), Merge Question (`:841-911`)
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`
- `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`

**Audit provenance:** [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964).

## Issue comment — posted 2026-11-17T04:47:58.000Z

**One idea for this issue's design to weigh, handed over at the owner's choice on 2026-11-17.**

When `/bkit-ship` stops on a red CI check, it does not say whether that same check also fails on the commit the branch started from. It names `/bkit-debug {FID}` as the next step (`bkit-ship.md:733`), and that run then chases a failure the feature did not cause.

`/bkit-build` already has the check: `bkit tests base` (`bkit-build.md:160`). The question for this design: should the merge gate's printed next step be "fix `dev` first" when the red check is also red on the base commit?

Background: when [#891 — Build: gate stuck on tests already red on dev, owner accept ignored](https://github.com/cbartens/bkit/issues/891) was rescoped, the owner left ship out of scope, so this is an idea to consider and not a requirement.

The idea was parked in `docs/deferrals.jsonl` under the key `891-ship-base-red-notice`. That row is now closed and points here.

## Issue comment — posted 2026-11-24T07:45:37.000Z

2026-11-24 · Tracker organisation

Filed [#1003 — Ship: the merge gate prints the next step](https://github.com/cbartens/bkit/issues/1003) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:33.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-01T02:08:18.000Z

2026-12-01 · Owner scope decision: keep the existing `/bkit-ship` merge-gate routes only (do not add a `fix dev first` base-CI route in this issue). Recorded in `docs/decisions.jsonl` under `1003-ship-merge-gate-keeps-existing-routes`. Ready for direct `/bkit-build`.

## Issue comment — posted 2026-12-01T08:07:02.000Z

2026-12-01 · Tightened into build-ready `change`-shape spec (`next:build`, board `Ready`) per decision `1003-ship-merge-gate-keeps-existing-routes`. Verified against `dev` (`c12808aa7`) with `bkit tests plan-check --existence=report` (5 tasks in 1 group, 7 tests, 0 open questions).

## Issue comment — posted 2026-12-21T02:01:32.000Z

Board size changed S → M (owner-approved size review, 21 Dec). A shared counters helper, three commands (`runs gate`, `runs revalidate`, `prs merge --ship-retry`), ship Steps 9-10 rewritten, plus snapshots, docs and mirrors: few files in one package.

## Issue comment — posted 2026-12-30T03:02:18.000Z

Issue updated. From the re-check of [#964 — Tech debt review](https://github.com/cbartens/bkit/issues/964).

- **Order:** the rule to land directly before or after [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982) is gone, because the two issues are in different releases. A note on the files they share replaces it.
- **Line numbers:** corrected. All seven copies are still in the workflow.

The tasks and success criteria are unchanged.

## Issue comment — posted 2026-12-30T06:16:10.000Z

## Spec corrections before the build (30 December 2026)

A check against `dev` at `a62a88357` found that all file names, functions and line numbers in the description are right, but some routes are not the ones `/bkit-ship` has today. The owner decided that every existing route stays as it is (`1003-ship-merge-gate-keeps-existing-routes`), so these corrections win over the description. The five tasks and their numbers do not change.

### Routes

1. **A used-up `ship.merge` limit always prints `next: "ask"`**, whether `ask` is true, false or the run is headless. `mergeAsk` carries that setting. Today every used-up limit goes to the **Merge Question**, which with `ask: false` records the recommended Stop and hands over; it never runs `workflows fail` (`bkit-ship.md:841-911`). This replaces every "with `ask: false` or headless: `failure`" in the Edge Cases, the matrix and the tasks.
2. **`next: "failure"` is only for terminal exits:** `runs gate` 12 with `regenerable: false`, 13, 15, 16, 18 and 20, and `prs merge` route `stop`. Exit 20 with an unreadable PR head returns early today without a refusal row; it prints `failure` too and still writes no row.
3. **`prs merge` route `revalidate`** also prints `reconcileRequired: true` and `revalidateReason: "gate-refusal"`, as `bkit-ship.md:818` sets them today.
4. **Exit 80 prints `next: null`** in `runs gate`, `runs revalidate` and `prs merge`, so that the existing MCP fallback still runs.
5. **`nextStep`** is `"/bkit-debug {FID}"` on exit 12 with `regenerable: false`, and on a used-up exit 12 with `regenerable: true`. It is `null` everywhere else. The `NEXT_STEP` held after a regeneration that ends `unchanged` or `undeclared` stays in the workflow.
6. **`reconcileRequired`** (exit 17) and **`revalidateReason`** (exits 10, 11, 14) are printed when the limit is used up too, as today.
7. A PR that was merged into the wrong base still reads as merged, as today. Changing that is out of scope.

### Files the tasks also change

- **Task 3:** `.bkit/instructions.md` (it holds copies of the removed lines and the shared **Limits** clause), `docs/observability.md` and `docs/testing.md` where they describe this routing.
- **Task 4:** `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` (it pins the old text and exactly 7 routing blocks), and the test `Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route…` in `ship-invariants.test.ts`. Each old assertion is replaced by an equal one on the printed route, not deleted.
- **Task 5:** the compiled files are `dist/commands/workflow/counters.js`, `runs.js` and `prs.js`.

### Sensitive-file changes

- `scripts/gate/bkit-text-ceiling.json`: lower the `workflows` count to the total that `pnpm bkit:text:ceiling lower` writes. Never raise it.
- `.bkit/core/engine/commands/workflow/counters.ts`, `runs.ts`, `prs.ts`: the shared helper, the printed fields above and the optional `--file` on `prs merge --ship-retry`. No exit code changes, and no gate condition changes.
- `.bkit/core/workflows/bkit-ship.md`: Step 9, Step 10 and the **Limits** line, plus the matching text in `.bkit/instructions.md`, the rendered host copies and the `bkit-ship` snapshots.
- `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`: assertions pinned to the seven removed blocks move to the printed route.

## Issue comment — posted 2026-12-30T06:16:11.000Z

### Q1 — May the #1003 build run to landing without stopping for a plan review?

[#1003 — Ship: the merge gate prints the next step](https://github.com/cbartens/bkit/issues/1003)

**Background:** when `/bkit-ship` cannot merge a pull request, the workflow text holds seven copies of the same block to work out what to do next. This issue moves that choice into the `bkit` command, which then prints the next step. What happens in each case stays the same.

**What changed since you called it ready:** a check found that the written spec would have changed one case by mistake. When the merge attempts are used up and questions are switched off, today's run stops with a handover that can be resumed. The spec would have ended the run as failed. The [corrected spec](https://github.com/cbartens/bkit/issues/1003#issuecomment-8212060660) keeps today's behaviour, as you decided on 1 December.

**Why only you can decide:** `build.plan` is set to ask you, and the build edits protected files that you have not approved yet.

**Options:**

- **A) Approve now.** You approve the protected edits listed under "Sensitive-file changes" in the [corrected spec](https://github.com/cbartens/bkit/issues/1003#issuecomment-8212060660), and the plan review in advance. This holds only if the build's own plan has the same five tasks with these corrections and no other protected file. Anything beyond that comes back to you as a new question.
- **B) Approve the edits, but show me the plan.** The build writes its plan, then waits for you.
- **C) Hold.** Nothing starts.

**Recommended: A** — Decision order step 4, goal "Runs finish unattended": the plan only carries out your recorded decision, and the limit keeps anything new with you.

**Meanwhile:** no build runs. The text of the #1013 plan is being corrected so that you can sign it.
**Default if unanswered:** the build waits.
