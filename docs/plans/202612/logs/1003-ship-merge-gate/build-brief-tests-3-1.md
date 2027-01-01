# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 2: Correct two planned tests and put `next` first in one Step 10 line — done
  - TASK 6: Correct the two planned tests that expect the wrong thing, and open one Step 10 line with `next` — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: The PR merges, `prs merge` prints none of the limit fields Step 10 tells ship to hold, and "Missing output fields → Failure Path" ends the shipped run as failed — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The PR merges, `prs merge` prints none of the limit fields Step 10 tells ship to hold, and "Missing output fields → Failure Path" ends the shipped run as failed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:769` · **Round:** 1
  - **DONE WHEN:** the line says which missing fields fail the run (`next`, `verdict`, `failures`) and holds the sub-step 1 fields only when they are printed and not null, so a merged PR always reaches Step 11. `.bkit/instructions.md`, the snapshot and the mirrors carry the same line, and the `workflows` text ceiling is not raised.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed` fails on the sub-step 2 line that sends any missing field to the Failure Path

<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit-ship.md` has zero `counters route --name=MERGE_ATTEMPT` calls in Steps 9–10, fewer than 34 Step 10 condition lines, and keeps all merge-safety and reconciliation invariants | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| Step 10 holds `NEXT_STEP` on every red-run route and on no other | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 7 |
