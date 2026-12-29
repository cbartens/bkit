Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1215-verifiers-flag-owner-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic integration step exempts a reason-carrying ceiling raise" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's ceiling bullet says a lowered ceiling is no gap" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify reads the ceiling record from git when a partial diff leaves it out" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 7 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json", () => {
       const bullet = step9Bullet();
       expect(bullet).toContain("partial diff coverage");
  -    expect(bullet).toContain("-- scripts/gate/bkit-text-ceiling.json");
  -    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+scripts\/gate\/bkit-text-ceiling\.json/);
  +    expect(bullet).toContain("-- ':(glob)**/bkit-text-ceiling.json'");
  +    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+':\(glob\)\*\*\/bkit-text-ceiling\.json'/);
  +    expect(bullet).not.toContain("scripts/gate/bkit-text-ceiling.json");
       expect(bullet).not.toContain("origin/dev");
     });
  ```

