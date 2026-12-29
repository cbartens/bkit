Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/audits/templates/template-shape.test.ts` "plan template names sensitive-file changes inside Breaking Changes" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plan template names sensitive-file changes inside Breaking Changes", () => {
       const text = planTemplate();
       const from = text.indexOf("## 👤 ⚠️ Breaking Changes & Naming Review");
       expect(from).toBeGreaterThan(-1);
       const section = text.slice(from + 1).split(/^## /m)[0]!;
       const listAt = section.indexOf("**Sensitive-file changes:**");
       expect(listAt, "Sensitive-file changes list inside Breaking Changes").toBeGreaterThan(-1);
       const boxAt = section.search(/^- \[ \] \*\*Breaking Changes confirmed:\*\*/m);
       expect(boxAt, "the existing Breaking Changes confirmed box").toBeGreaterThan(-1);
       expect(listAt).toBeLessThan(boxAt);
       const box = section.slice(boxAt).split("\n")[0]!;
       expect(box).toMatch(/sensitive/i);
  -    expect(text.match(/\*\*Breaking Changes confirmed:\*\*/g)).toHaveLength(1);
  +    expect(section.match(/^- \[[ x]\] \*\*Breaking Changes confirmed:\*\*/gm)).toHaveLength(1);
     });
  ```

