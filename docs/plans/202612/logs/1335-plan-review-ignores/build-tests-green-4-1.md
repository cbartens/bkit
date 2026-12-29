Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-answered item keeps the verdict at CONCERNS" | red | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("plan review is owner-only only when saved ask is enabled", () => {
       const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
       const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
       for (const { rows } of [core, rendered]) {
         const row = rows.find((r) => r.point === "ask:build.plan");
         expect(row, "missing ask:build.plan row").toBeDefined();
  -      expect(row!.group).toBe("4");
  -      expect(stripBackticks(row!.attribution)).toBe("owner");
  +      // An enabled plan review is answered by the manager, not held for the owner.
  +      expect(row!.group).toBe("2");
  +      expect(stripBackticks(row!.attribution)).toBe("manager");
         const prose = `${row!.trigger} ${row!.why}`;
  -      // The owner hold applies only while the saved ask is on and the run is attended.
         expect(prose).toMatch(/saved `?ask`?[^.|]*(true|enabled)|`?ask`? (is )?(true|enabled)/i);
         expect(prose).toMatch(/headless/i);
         expect(prose).toMatch(/disabled|false|off|unreviewed/i);
  -      // The manager relays the question; only the owner answers it.
  -      expect(prose).toMatch(/manager relays/i);
  -      expect(prose).toMatch(/only the owner answers/i);
  -      expect(prose).not.toMatch(/always require the owner/i);
  +      expect(prose).toMatch(/Decision order/);
  +      expect(prose).toMatch(/by: manager/);
  +      // The owner is asked only in the escalation cases.
  +      expect(prose).toMatch(/owner/i);
  +      expect(prose).toMatch(/unsure|escalat|no recommended option|cannot classify/i);
  +      expect(prose).not.toMatch(/only the owner answers/i);
  +      // Safety rows stay owner-only.
  +      for (const point of [
  +        "workflow:build.sensitive-file",
  +        "workflow:build.test-exception",
  +        "workflow:build.hard-blocker-accept",
  +      ]) {
  +        const safety = rows.find((r) => r.point === point);
  +        expect(safety, `missing ${point} row`).toBeDefined();
  +        expect(safety!.group, `${point} left Group 4`).toBe("4");
  +        expect(stripBackticks(safety!.attribution)).toBe("owner");
  +      }
       }
       expect(rendered.rows.find((r) => r.point === "ask:build.plan")?.cells).toEqual(
         core.rows.find((r) => r.point === "ask:build.plan")?.cells,
       );
  +    // The Owner-only questions clause no longer lists the plan review.
  +    const ownerOnly = readRepo(".agents/rules.md")
  +      .split("\n")
  +      .filter((line) => line.includes("Owner-only questions"))
  +      .join("\n");
  +    expect(ownerOnly).not.toMatch(/a plan review whose `?ask`? is `?true`?/);
     });
  ```

