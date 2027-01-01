# Brief: group 2 — Correct two planned tests and put `next` first in one Step 10 line (tests)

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

- Group 1: Engine-computed ship merge-gate next routes, Step 9–10 simplification, tests, and mirrors — done
  - TASK 1: Extract a shared `ship.merge` attempt-routing helper in `counters.ts` — done
  - TASK 2: Emit `next`, `nextStep`, and `limitNext` from `bkit runs gate`, `bkit runs revalidate`, and `bkit prs merge --ship-retry` — gaps carried by TASK 6 — done
  - TASK 3: Replace the seven pasted `MERGE_ATTEMPT` blocks in `bkit-ship.md` Steps 9 and 10 with printed `next` routing — done
  - TASK 4: Update workflow invariant audits and render snapshots for engine-routed `MERGE_ATTEMPT` — gaps carried by TASK 6 — done
  - TASK 5: Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check` — gaps carried by TASK 6 — done
- Group 2: Correct two planned tests and put `next` first in one Step 10 line — this group
  - TASK 6: Correct the two planned tests that expect the wrong thing, and open one Step 10 line with `next` — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Correct the two planned tests that expect the wrong thing, and open one Step 10 line with `next`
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

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Rebuild `dist/`, refresh installed mirrors via `bkit upgrade`, and verify `bkit check` — gaps carried by TASK 6 — `dist/commands/workflow/counters.js`, `dist/commands/workflow/runs.js`, `dist/commands/workflow/prs.js`, `.bkit/workflows.md`, `.bkit/cli.md`, `.claude/commands/bkit-ship.md`, `.cursor/commands/bkit-ship.md`, `.opencode/commands/bkit-ship.md`, `.agents/skills/bkit-ship/SKILL.md`, `.agents/plugins/bkit/skills/bkit-ship/SKILL.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit runs gate` emits every `next` (`merge`, `step-3`, `step-9`, `regenerate`, `ask`, `failure`), `nextStep`, `limitNext`, `reconcileRequired` and `revalidateReason` across all gate codes and limit exhaustion, and no routing fields without `--record` / `--file` or with `--capstone-only` | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| A used-up limit on `runs gate` prints `ask` for `ask: true`, `ask: false` and headless, with `mergeAsk` carrying the setting and `reconcileRequired` / `revalidateReason` kept | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| Exit 80 prints `next: null` from `runs gate` and `runs revalidate`; an unreadable PR head prints `failure` and writes no row | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| `bkit runs revalidate` on exit 21 emits `next` (`step-3`, `ask`) and `limitNext` using the shared `ship.merge` counter | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 2 |
| The gate-refusal re-entry is bounded by the printed route, and no routing block is left in the workflow | Unit | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` | 4 |
| exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| one count covers refusals and failed merges: the workflow holds no routing block of its own | Unit | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` | 6 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 6 `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` — taken over from TASK 4; rewrite that test case so it fails until this task's code exists
