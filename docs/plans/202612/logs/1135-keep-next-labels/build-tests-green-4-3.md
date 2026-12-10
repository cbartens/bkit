Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/tools/instructions.test.ts` "auto failure label fallback reads labels before applying the delta" | red | not passed |
| 12 | `.bkit/core/engine/tools/instructions.test.ts` "Tracker Integration label fallback matches the workflow-labels-transition clause" | red | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "workflow-labels-transition fallback writes only the rule additions from an empty snapshot" | red | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "phase-start label write keeps the snapshot when labels is null" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "auto Linear failure fallback writes labels and state in separate calls" | red | not passed |

## Gaps

- Task 11 `not-green` — "auto failure label fallback reads labels before applying the delta" failure: expected 'Add `bkit:failed`. `{LABELS_OUT}` = `…' to match /one read[^\n]*MCP|MCP[^\n]*one read/i — Fixable: true — log: TASK 11: `.bkit/core/engine/tools/instructions.test.ts` `auto failure label fallback reads labels before applying the delta` — not-green — Fixable: true
- Task 14 `not-green` — "auto Linear failure fallback writes labels and state in separate calls" failure: expected [] to have a length of 2 but got +0 — Fixable: true — log: TASK 14: `.bkit/core/engine/tools/instructions.test.ts` `auto Linear failure fallback writes labels and state in separate calls` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```
   <!-- bkit:tracker jira end -->
3. "

 ❯ .bkit/core/engine/tools/instructions.test.ts:161:16
    159|   expect(end).toBeGreaterThan(start);
    160|   const step = auto.slice(start, end);
    161|   expect(step).toMatch(/one read[^\n]*MCP|MCP[^\n]*one read/i);
       |                ^
    162|   expect(step).toMatch(/labels read[^\n]*plus[^\n]*add[^\n]*minus[^\n]…
    163|   expect(step).not.toContain("labels: [{LABELS}]");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > auto Linear failure fallback writes labels and state in separate calls
AssertionError: expected [] to have a length of 2 but got +0

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/tools/instructions.test.ts:2267:17
    2265|   expect(linear).toContain("mcp__linear__save_issue_label");
    2266|   const calls = [...linear.matchAll(/mcp__linear__save_issue\(\{[^}]*\…
    2267|   expect(calls).toHaveLength(2);
       |                 ^
    2268|   const labelsCall = calls.findIndex((c) => c.includes("labels: [{LABE…
    2269|   const stateCall = calls.findIndex((c) => c.includes('state: "{TRACKE…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 140 passed (142)
   Start at  19:17:06
   Duration  44.85s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ArGon3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
