Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/907-fix-loops-drop-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 17 `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -it("retired strategy clauses stay recorded and synced carriers match instructions.md", () => {
  -  const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
  -  for (const name of [
  -    "strategy-from-context",
  -    "strategy-header-set",
  -    "strategy-header-missing",
  -    "workflow-strategy-read",
  -    "workflow-strategy-held",
  -    "workflow-strategy-row-held",
  -  ]) {
  -    expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
  -  }
  +it(
  +  "retired strategy clauses stay recorded and synced carriers match instructions.md",
  +  CORPUS_CASE,
  +  () => {
  +    const retiredNames = new Set(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name));
  +    for (const name of [
  +      "strategy-from-context",
  +      "strategy-header-set",
  +      "strategy-header-missing",
  +      "workflow-strategy-read",
  +      "workflow-strategy-held",
  +      "workflow-strategy-row-held",
  +    ]) {
  +      expect(retiredNames.has(name), `${name} recorded as fullyRetired`).toBe(true);
  +    }
   
  -  for (const name of [
  -    "workflow-status",
  -    "workflow-gate-source-modified",
  -    "decision-record-owner-words",
  -    "remediate-verdict-fail",
  -    "steps-finish-derives",
  -  ]) {
  -    const entry = CLAUSES.find((c) => c.name === name);
  -    expect(entry, name).toBeDefined();
  -    expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
  -    expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
  -      /Strategy|strategy|STANDARD|PIVOT|FINAL/,
  -    );
  -  }
  +    for (const name of [
  +      "workflow-status",
  +      "workflow-gate-source-modified",
  +      "decision-record-owner-words",
  +      "remediate-verdict-fail",
  +      "steps-finish-derives",
  +    ]) {
  +      const entry = CLAUSES.find((c) => c.name === name);
  +      expect(entry, name).toBeDefined();
  +      expect(entry!.retired.length, `${name} retains retired wording`).toBeGreaterThan(0);
  +      expect(entry!.texts.join("\n"), `${name} drops Strategy wording`).not.toMatch(
  +        /Strategy|strategy|STANDARD|PIVOT|FINAL/,
  +      );
  +    }
   
  -  expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
  -  expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
  -});
  +    expect(checkClauses(CLAUSES, CORPUS)).toEqual([]);
  +    expect(syncClauses(CLAUSES, CORPUS).size).toBe(0);
  +  },
  +);
  ```

