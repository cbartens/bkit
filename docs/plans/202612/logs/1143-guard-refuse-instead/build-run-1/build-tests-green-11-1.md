Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 32 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a failed or timed-out git status check counts as at risk" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 32 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a failed or timed-out git status check counts as at risk" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
  -it("lost work › a failed or timed-out git status check counts as at risk", () => {
  -  // a working git on a clean tree is not at risk, so a later "at risk" comes from the broken git
  -  expect(riskAt(worktree)).toBe(false);
  -  const bin = path.join(base, "bin");
  -  fs.mkdirSync(bin);
  -  const original = String(process.env.PATH);
  -  // afterEach puts PATH back
  -  process.env.PATH = `${bin}${path.delimiter}${original}`;
  -  for (const body of ["exit 1", "exec /bin/sleep 10"]) {
  -    fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  -    expect({ body, risk: riskAt(worktree) }).toEqual({ body, risk: true });
  -    expect({ body, verdict: verdictAt(worktree, RESET_HARD) }).toMatchObject({
  -      body,
  -      verdict: { tier: "deny", table: "hard" },
  -    });
  -  }
  -}, 30_000);
  +it(
  +  "lost work › a failed or timed-out git status check counts as at risk",
  +  () => {
  +    // a working git on a clean tree is not at risk, so a later "at risk" comes from the broken git
  +    expect(riskAt(worktree)).toBe(false);
  +    const bin = path.join(base, "bin");
  +    fs.mkdirSync(bin);
  +    const original = String(process.env.PATH);
  +    // afterEach puts PATH back
  +    process.env.PATH = `${bin}${path.delimiter}${original}`;
  +    for (const body of ["exit 1", "exec /bin/sleep 10"]) {
  +      fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
  +      expect({ body, risk: riskAt(worktree) }).toEqual({ body, risk: true });
  +      expect({ body, verdict: verdictAt(worktree, RESET_HARD) }).toMatchObject({
  +        body,
  +        verdict: { tier: "deny", table: "hard" },
  +      });
  +    }
  +  },
  +  localLimit(30_000),
  +);
  ```

