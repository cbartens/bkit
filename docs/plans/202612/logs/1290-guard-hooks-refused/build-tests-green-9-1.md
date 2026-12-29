Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 29 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny", () => {
  -  const { secretFileKind, classifyShell } = loadParts(TIER_PARTS, [
  +  const { secretFileKind, classifyShell } = loadParts(FETCH_PARTS, [
       "secretFileKind",
       "classifyShell",
     ]) as {
       secretFileKind: (filePath: string) => string | null;
       classifyShell: Classify;
     };
     const cases: [string, string][] = [
       ["50 KiB unclosed brackets", "{" + "*[,".repeat(17000) + "}"],
       ["50 KiB unclosed braces", "{" + "*{,".repeat(17000) + "}"],
     ];
     for (const [label, crafted] of cases) {
       const start = performance.now();
       expect(secretFileKind(crafted), label).toBeNull();
       expect(performance.now() - start, label).toBeLessThan(100);
     }
   
     fs.mkdirSync(path.join(tmp, ".git"));
     const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
     const arg = "{" + "*[,".repeat(14000) + "}";
     const verdict = classifyShell(`cat ${arg} && echo x > .claude/settings.json`, "claude", ctx);
     expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "live-file-write" });
   });
  ```

