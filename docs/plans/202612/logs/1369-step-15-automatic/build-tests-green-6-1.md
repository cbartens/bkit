Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 27 `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" — taken over from Task 16; changed hands and passes after the rewrite: not proven failing, and never a gap

  `````diff
     it("seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING", () => {
       const { root } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
       const diffWithTicks = ["@@ -1,2 +1,5 @@", "+```md", "+Verdict: PENDING", "+```"].join("\n");
       const detailWithFourTicks = [
         "failure snippet:",
         "````text",
         "PENDING inside 4-tick block",
         "````",
       ].join("\n");
   
       const packet = sealEvidencePacket({
         cwd: root,
         run: 1,
         items: [
           {
             task: 1,
             originTask: 1,
             test: "tests/fence.test.ts",
             testName: "handles backticks",
             evidenceHash: "f".repeat(64),
             planFailsOn: "fails on fence breakout",
             replayStatus: "red",
             candidatePassed: true,
             originalRedState: "vacuous",
             testDiff: diffWithTicks,
             replayFailureDetail: detailWithFourTicks,
           },
         ],
       });
   
       // Must not use a 3-backtick fence when the embedded diff contains triple backticks.
       expect(packet).not.toMatch(/^```diff$/m);
       expect(packet).toMatch(/^`{4,}diff$/m);
       // Must use a 5+ backtick fence when replayFailureDetail contains 4-backtick runs.
  -    expect(packet).not.toMatch(/^`{3,4}text$/m);
  +    expect(packet).not.toMatch(/### replayFailureDetail\n`{3,4}text$/m);
       expect(packet).toMatch(/^`{5,}text$/m);
       expect(packet).toContain("+Verdict: PENDING");
       expect(packet).toContain("PENDING inside 4-tick block");
     });
  `````

