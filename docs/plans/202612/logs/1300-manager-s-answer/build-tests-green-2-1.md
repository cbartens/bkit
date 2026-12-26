Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("route --rerun records Try again by owner with why rerun", async () => {
       const f = fixture({ pause: redGatePause() });
       const r = await f.route("--rerun");
       expect(r.code, r.err).toBe(0);
       const lines = rawAnswers(f.status);
       expect(lines).toHaveLength(1);
  -    expect(lines[0]).toContain('"by":"owner"');
  -    expect(lines[0]).toContain('"why":"rerun"');
  -    expect(lines[0]).not.toContain('"by":"rerun"');
  +    const row = JSON.parse(String(lines[0])) as Record<string, unknown>;
  +    expect(row["by"]).toBe("owner");
  +    expect(row["why"]).toBe("rerun");
     });
  ```

