Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 15: two `mcp__linear__save_issue({ id: "{ISSUE_ID}", ... })` calls (labels `[{LABELS_OUT}]`, then state `"{TRACKER_STATE}"`) from .bkit/core/workflows/bkit-auto.md:98
PASSES — TASK 15: `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls`: the TASK 14 change already on the branch (`.bkit/core/workflows/bkit-auto.md:98`, commit ebcd61d08) makes the save_issue_label create step, then a labels-only `save_issue` call, then a state-only `save_issue` call; with the lazy match `/mcp__linear__save_issue\(\{.*?\}\)/g` the test finds exactly those two calls
