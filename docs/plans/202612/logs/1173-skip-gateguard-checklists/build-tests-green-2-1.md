Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout", () => {
     const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
       classifyShell: Classify;
     };
     const repo = scratchRepo("scratch-repo");
     fs.mkdirSync(path.join(repo, "tmp"));
  -  const outside = path.join(tmp, "elsewhere", "notes.ts");
  +  const outside = "/opt/bkit-scratch/notes.ts";
     for (const command of ["echo x > tmp/notes.md", `echo x > ${outside}`, "prettier --write tmp/"]) {
       const verdict = classifyShell(command, "claude", checkoutCtx(repo)) as EditVerdict;
       expect({ command, edit: verdict?.tier === "edit" }).toEqual({ command, edit: false });
     }
     // a repo file still gets the edit verdict
     const repoWrite = classifyShell("echo x > src/a.md", "claude", checkoutCtx(repo)) as EditVerdict;
     expect(repoWrite?.tier).toBe("edit");
     // with no checkout found, a tmp/ target keeps its verdict
     const noCheckout = classifyShell(
       "echo x > tmp/notes.md",
       "claude",
       guardedCtx(tmp),
     ) as EditVerdict;
     expect(noCheckout?.tier).toBe("edit");
   });
  ```

