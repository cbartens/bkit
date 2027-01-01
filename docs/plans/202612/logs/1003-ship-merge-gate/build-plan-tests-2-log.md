Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: revalidated true once the head moved, before the probe, from .bkit/core/engine/commands/workflow/runs.ts:2960
SOURCE — TASK 6: the post-merge gate call with --capstone-only and --record from .bkit/core/workflows/bkit-ship.md:904
PASSES — TASK 6: `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row`: passes at once because TASK 2 code already exists (runs.ts revalidate prints next null on exit 80); Rewrite 1 applied exactly; whole file 237 of 237 passed by name, lint and prettier exit 0; `CLI: gh not on PATH exits 80; budget exhausted exits 1` passed in that run and again on its own
PASSES — TASK 6: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own`: passes at once because TASK 3 already removed the routing blocks from bkit-ship.md; whole file 38 of 38 passed by name, lint and prettier exit 0; one change from the Rewrite 2 text: its `gate.test(f) && !fences(step10).includes(f)` filter failed lint (vitest(no-conditional-in-test)), so it is two chained `.filter` calls that select the same fences
