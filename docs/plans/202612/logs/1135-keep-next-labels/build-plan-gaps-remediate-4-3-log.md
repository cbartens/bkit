Verdict: CONCERNS
Strategy: STANDARD
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 11 auto failure label fallback wording — restored "null: one read via MCP" in Failure Path step 2 and recovered the word in the same step ("create each `add` label with" → "create `add` labels with"); mirrors regenerated with cli.ts upgrade; text ceiling ok, workflows 56663, ceiling unchanged; test "auto failure label fallback reads labels before applying the delta" passes (.bkit/core/workflows/bkit-auto.md)
BLOCKED — TASK 14: test "auto Linear failure fallback writes labels and state in separate calls" in .bkit/core/engine/tools/instructions.test.ts — the fix needs a planned-test rewrite (match /mcp__linear__save_issue\(\{[^}]*\}\)/g stops at the first } inside {ISSUE_ID} and matches 0 calls; lazy /mcp__linear__save_issue\(\{.*?\}\)/g matches the two calls); bkit steps finish refused the edit (exit 11) and handed the rewrite to takeover TASK 15; the test is restored to its recorded baseline blob 44ba635293bd0032611e711ffca43479fabcfd8b and stays red until TASK 15
DONE — bkit:generate: exit 0
DONE — Local tests: bkit tests changed → bkit:gate:changed exit 0 (lint, format, typecheck, tests); targeted vitest instructions.test.ts + render/trackers.test.ts + audits/workflows/workflow-shape.test.ts 616 passed
DONE — Local tests after restore: instructions.test.ts 141 passed, 1 failed ("auto Linear failure fallback writes labels and state in separate calls", the restored baseline owned by takeover TASK 15)
