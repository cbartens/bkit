# Brief: group 1 — Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors (tests)

Plan: Ship: the merge gate prints the next step Implementation Plan

## Why and what

### Context

Ship Step 10 (the Merge Gate) has 34 condition lines, mostly from one `bkit counters route --name=MERGE_ATTEMPT` block pasted seven times across Steps 9 and 10. This plan moves that choice into `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry`; every existing `/bkit-ship` route stays as it is ([#1003](https://github.com/cbartens/bkit/issues/1003), [spec corrections](https://github.com/cbartens/bkit/issues/1003#issuecomment-8212060660), finding G6 of [#964](https://github.com/cbartens/bkit/issues/964)).

### Narrative

When `/bkit-ship` cannot merge a pull request, the `bkit` command that found the problem also prints the next step, and ship follows it. What happens in each case stays the same.

### Success Criteria

1. `bkit runs gate` (with `--file` / `--record`, without `--capstone-only`), `bkit runs revalidate` (on exit 21) and `bkit prs merge --ship-retry --file` apply the `ship.merge` counter themselves and print `next` (`merge` / `merged`, `step-3`, `step-9`, `regenerate`, `ask` or `failure`; `null` on exit 80), `nextStep`, `limitNext`, `mergeRounds`, `mergeMax` and `mergeAsk`, matching every existing route. No exit code and no gate condition changes.
2. `runs.test.ts` and `prs.test.ts` cover every `next` value and boundary, including the attempt that uses up `ship.merge.maxAttempts` with `ask: true`, `ask: false` and headless (all print `next: "ask"`), and after an `allowance-granted` row.
3. `.bkit/core/workflows/bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls left in Step 9 or Step 10, and Step 10 has fewer condition lines than the 34 on `dev` at `028a97089`.
4. `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, `docs/observability.md`, `docs/testing.md`, `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`, `owner-wait-rows.test.ts`, the `bkit-ship` render snapshot, `dist/` and the installed mirrors (`bkit upgrade`) are updated, with `bkit check` and `pnpm bkit:gate:static-unit-integration` green.

### Out of Scope

- Adding base-commit red-CI detection (`bkit tests base` / `fix dev first` route), explicitly excluded by `1003-ship-merge-gate-keeps-existing-routes`.
- Deciding whether an earlier Step 5/6 check can be reused (tracked in [#982 — Ship: let the engine decide whether an earlier check can be reused](https://github.com/cbartens/bkit/issues/982)).
- A PR that was merged into the wrong base still reads as merged, as today. Changing that is out of scope.
- Any change to exit codes or gate conditions, CI workflows or hooks.

## Where it fits

- Group 1: Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors — this group
  - TASK 1: Extract a shared `ship.merge` attempt-routing helper in `counters.ts` — open
  - TASK 2: Emit `next`, `nextStep`, and `limitNext` from `bkit runs gate`, `bkit runs revalidate`, and `bkit prs merge --ship-retry` — open
  - TASK 3: Replace the seven pasted `MERGE_ATTEMPT` blocks in `bkit-ship.md` Steps 9 and 10 with printed `next` routing — no tests to write (code step still open)
  - TASK 4: Update workflow invariant audits and render snapshots for engine-routed `MERGE_ATTEMPT` — open
  - TASK 5: Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check` — no tests to write (code step still open)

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

- [ ] **TASK 1:** Extract a shared `ship.merge` attempt-routing helper in `counters.ts`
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

- [ ] **TASK 2:** Emit `next`, `nextStep`, and `limitNext` from `bkit runs gate`, `bkit runs revalidate`, and `bkit prs merge --ship-retry`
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

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update workflow invariant audits and render snapshots for engine-routed `MERGE_ATTEMPT`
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

### Earlier tasks this group depends on

- TASK 3 (group 1, no tests to write (code step still open)): Replace the seven pasted `MERGE_ATTEMPT` blocks in `bkit-ship.md` Steps 9 and 10 with printed `next` routing — `.bkit/core/workflows/bkit-ship.md`, `.bkit/instructions.md`, `docs/observability.md`, `docs/testing.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `scripts/gate/bkit-text-ceiling.json`

### Derived Test Matrix rows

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

### Planned tests that already exist

- TASK 4 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes stale bases and refused merges through the bounded integration or validation loop` — exists at `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:250`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes late revalidation code and gate seventeen through reconciliation before merge` — exists at `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:273`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14` — exists at `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:818`; update that test in place: add expectations, never remove or loosen one
- TASK 4 `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other` — exists at `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:1052`; update that test in place: add expectations, never remove or loosen one
