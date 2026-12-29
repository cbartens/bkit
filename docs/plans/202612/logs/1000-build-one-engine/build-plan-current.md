Verdict: CONCERNS
Affected: 2

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### Task 4 — Unify the build fix loops and synchronize the instruction store

- class: Reword
- Landed change: `.bkit/instructions.md:7704` retires `workflow-strategy-held`, and `.bkit/instructions.md:7714` introduces the active `workflow-repeat-tests-held` clause shared by `bkit-build` and `bkit-debug`. Commit `9a459e06a`, `feat(907-fix-loops-drop): drop STANDARD, PIVOT, and FINAL fix-loop strategy labels`, made these changes.
- Re-run must resolve: Update Task 4's clause inventory for the current no-strategy store. Replacing build's repeated-test read with `loops next` also removes its use of `workflow-repeat-tests-held`; specify how that clause and its remaining debug carrier stay consistent with instruction synchronization, and distinguish the retired strategy entry from active clauses. The loop-routing approach remains executable.

### Task 1 — Extract loop definitions and register `bkit loops next`

- class: Reword
- Landed change: `.bkit/core/engine/commands/workflow/counters.ts:40` imports only `LOOPS` from `./loops.js`; the `fixTestStep` and `gatedCheckStep` imports and their strategy-only calls were removed by `9a459e06a`, `feat(907-fix-loops-drop): drop STANDARD, PIVOT, and FINAL fix-loop strategy labels`.
- Re-run must resolve: Change the counter-module import instruction to move its surviving `LOOPS` import to `./loop-defs.js`, while preserving the separate helper imports still used by `status.ts`. Do not restore the removed counter imports. Exporting `limitOf` and implementing the new router remain executable.
