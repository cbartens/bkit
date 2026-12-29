Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1135-keep-next-labels-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/tools/instructions.test.ts` "auto Linear failure fallback writes labels and state in separate calls" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 15 `.bkit/core/engine/tools/instructions.test.ts` "auto Linear failure fallback writes labels and state in separate calls" — taken over from Task 14; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("auto Linear failure fallback writes labels and state in separate calls", () => {
     const auto = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-auto.md"), "utf8");
     const start = auto.indexOf("Add `bkit:failed`");
     expect(start).toBeGreaterThan(-1);
     const end = auto.indexOf("**STOP**, no further downstream steps", start);
     expect(end).toBeGreaterThan(start);
     const step = auto.slice(start, end);
     const linear = step.slice(
       step.indexOf("<!-- bkit:tracker linear start -->"),
       step.indexOf("<!-- bkit:tracker linear end -->"),
     );
     expect(linear).toContain("mcp__linear__save_issue_label");
  -  const calls = [...linear.matchAll(/mcp__linear__save_issue\(\{[^}]*\}\)/g)].map((m) => m[0]);
  +  const calls = [...linear.matchAll(/mcp__linear__save_issue\(\{.*?\}\)/g)].map((m) => m[0]);
     expect(calls).toHaveLength(2);
     const labelsCall = calls.findIndex((c) => c.includes("labels: [{LABELS_OUT}]"));
     const stateCall = calls.findIndex((c) => c.includes('state: "{TRACKER_STATE}"'));
     expect(labelsCall).toBeGreaterThan(-1);
     expect(stateCall).toBeGreaterThan(labelsCall);
     expect(calls[labelsCall]).not.toContain("state:");
     expect(calls[stateCall]).not.toContain("labels:");
   });
  ```

