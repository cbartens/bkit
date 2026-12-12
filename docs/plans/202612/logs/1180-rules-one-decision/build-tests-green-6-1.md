Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 21 `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the decisions corrector leaves owner rows to the owner", () => {
       const lines = own(`${PR}/bkit-utility-update-decisions.md`);
       expect(
         lines.some((l) => both(l, /\bowner\b/i, /\bLeft\b/, /evidence/i)),
         "a contradicted owner row goes under Left with its evidence",
       ).toBe(true);
       expect(
         lines.some((l) => both(l, /legacy|accepted[- ]by[- ]owner/i, /\bowner\b/i)),
         "a legacy owner rationale counts as an owner row",
       ).toBe(true);
       expect(
         lines.some((l) =>
           both(l, /\bowner\b/i, /never|no |not |leave|without/i, /rewrit|correct|append/i),
         ),
         "no status, summary or locator correction rewrites an owner row",
       ).toBe(true);
  +    expect(
  +      lines.some((l) => both(l, /--agent=bkit-utility-update-decisions/, /\bAdd\b/)),
  +      "the corrector's invocation names its agent, so its rows are stamped decided.by agent",
  +    ).toBe(true);
     });
  ```

