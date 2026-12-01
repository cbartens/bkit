Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1129-tighten-design-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" | passed-accepted | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "flags adjacent unticked groups that fit in one group" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "allows adjacent groups whose merged tasks or tests exceed caps" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "ignores packing when an adjacent group has completed tasks" | red | passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" | taken-over | passed |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks output passes checkPlanText under default caps after an open tail group" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "appends fresh round-2 findings without exit 23 when round-1 challenge group is still open" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "plan-check --no-packing skips packing problems while keeping cap and format checks" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing" | red | passed |

## Gaps

None.

## Already landed

- Task 2 `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" — passed at the group's red, and the tests step accepted it: .bkit/instructions.md § plan-runbook-tasks (lines 3884-3898) and all nine prompt carriers were already updated and synced on this branch in commit 105fe2472 before TASK 2 blocked on the earlier checkClauses([entry], CORPUS) call; no red is due

## Taken over

- Task 5 `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plan-runbook-tasks requires packing groups within caps", CORPUS_CASE, () => {
       const entry = clause("plan-runbook-tasks");
       const text = entry.texts[0]!;
       expect(text).toContain("within the per-group plan caps your Context names");
       expect(text).not.toMatch(/\(default\s+\d+\)/i);
       expect(text).toMatch(/\bpack/i);
       expect(text).toMatch(/fewest groups/i);
       expect(text).toMatch(/\b(?:0|zero)-test\b/i);
       expect(text).toMatch(/\bdocs\b/i);
       expect(text).toMatch(/\brebuild\b/i);
       expect(text).toMatch(/\b(?:tail|trailing)\s+group\b/i);
       expect(text).toMatch(/\broom\b/i);
       expect(entry.retired.join("\n")).toMatch(
         /within the per-group plan caps your Context names[^\n]*Behaviour tests come only from/,
       );
       for (const name of [
         "bkit-plan-generate",
         "bkit-plan-review-1",
         "bkit-plan-review-2",
         "bkit-plan-scope-check",
         "bkit-plan-update",
         "bkit-build-plan-convert",
         "bkit-build-plan-tasks",
         "bkit-build-plan-tests",
         "bkit-build-plan-verify",
       ]) {
         const body = fs.readFileSync(path.join(REPO_ROOT, `.bkit/core/prompts/${name}.md`), "utf-8");
         expect(body, name).toContain(text);
       }
       expect(entry.modes.prompt).toBe("where-used");
       expect(carriersLine(entry, CORPUS)).toBe(
         "prompt `bkit-plan-*`, `bkit-build-plan-convert`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`",
       );
       expect(checkClauses(CLAUSES, CORPUS).filter((f) => f.clause === entry.name)).toEqual([]);
     });
  ```

