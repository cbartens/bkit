Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" | taken-over | passed |
| 7 | `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("only applicable completed full report clears pending expansion", () => {
       const { input, coverage, current } = candidateFixture();
       persistCandidateFullReview({ ...input, reason: "coverage uncertainty", requiredScope: "full" });
       const full = {
         ...coverage,
         scope: "full",
         observational: false,
         retained: [],
         fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
       };
       const before = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
       for (const invalid of [
         coverage,
         { ...full, run: 9 },
         { ...full, invocation: "another-invocation" },
         { ...full, currentRevision: input.reviewedRevision },
         { ...full, fresh: [full.fresh[0]] },
       ]) {
         write(CANDIDATE_DEST, reviewBody(invalid));
         const rejected = candidateFinish();
         expect(rejected.status).not.toBe(0);
         expect(rejected.stderr + rejected.stdout).toMatch(
           /full|pending|candidate|coverage|identity|revision/i,
         );
         expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).toContain(
           "## Pending Full Review",
         );
         expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(before);
       }
       write(CANDIDATE_DEST, reviewBody(full));
       expect(bkit("status", "resume", `--file=${STATUS}`, "--workflow=build").json).toMatchObject({
         step: "build-plan-verify",
       });
       const completed = candidateFinish();
       expect(completed.status, completed.stderr).toBe(0);
       expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
         "## Pending Full Review",
       );
  +    const beforeGate = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
  +    expect(beforeGate.status, beforeGate.stderr).toBe(0);
  +    expect(beforeGate.json).toMatchObject({ step: "build-plan-verify", group: 1 });
  +    writeStatusRows([
  +      ...readStatusRows(),
  +      {
  +        type: "step-done",
  +        workflow: "build",
  +        step: "build-group-gate",
  +        status: "DONE",
  +        at: new Date(Date.now() + 1000).toISOString(),
  +        group: 1,
  +        attempt: 2,
  +        parentSha: current,
  +        verdict: "PASS",
  +        artifacts: [],
  +      },
  +    ]);
       const resumed = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
       expect(resumed.status, resumed.stderr).toBe(0);
       expect(resumed.json?.step).not.toBe("build-plan-verify");
  +    expect(resumed.json).toMatchObject({ step: "build-plan-tasks" });
       expect(
         readStatusRows()
           .filter((row) => row.type === "step-done")
           .filter((row) => row.step === "build-plan-verify"),
       ).toHaveLength(2);
     });
  ```

- Task 7 `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("production full contract remains in every rendered verifier", () => {
       const { source, rendered } = disabledCandidateVerifiers();
  -    expect(source).toContain("model: claude-opus-5-5");
  +    expect(source).toContain("model: claude-opus-5-6");
       expect(source).toContain("effort: high");
       expect(source).toContain("maxTurns: 100");
       for (const { host, text, body, pin } of rendered) {
         expect(pin, host).toBeDefined();
         expect(text, host).toContain(verifierModelPin(pin, host));
         expect(body, host).toMatch(/production[^.\n]{0,180}full/i);
         expect(body, host).toMatch(/first[^.\n]{0,180}full/i);
         expect(body, host).toMatch(
           /candidate[^.\n]{0,180}(?:cannot|never|must not|does not)[^.\n]{0,180}(?:tick|complet)/i,
         );
         expect(body, host).toContain("Group");
         expect(body, host).toContain("Holistic");
         expect(body, host).toContain("Loosened");
         expect(body, host).toContain("## Identified Gaps Log");
       }
     });
  ```

