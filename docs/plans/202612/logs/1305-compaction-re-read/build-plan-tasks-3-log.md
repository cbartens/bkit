Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

RUN — pnpm bkit:lint:prose
RUN — pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts
RUN — pnpm typecheck
DONE — TASK 21: publish value of an ended run — +18 words (wc -w 16186 -> 16204); text added at the start of sub-step 1 of § After a compaction: "**If** this run ended → take `PUBLISH` from its last build `workflow-done` row, `ending` `done`: published, `held`: not published." (.bkit/core/workflows/bkit-build.md)
DONE — TASK 22: Failure Path reads publish back — +36 words (wc -w 16204 -> 16240); text added before step 1 of the Failure Path: "**If** compacted after Step 2 **and** `PUBLISH` is not held → first:", the `status route` block of Step 2 without `|| exit`, then "Hold `publish` as `PUBLISH`. A failed read leaves it not held: go on, never re-enter this path." (.bkit/core/workflows/bkit-build.md)
